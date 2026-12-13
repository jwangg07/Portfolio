import assert from 'node:assert/strict'
import test from 'node:test'

const id = '3xKsf9qdS1CyvXSMEid6g8'
const metadata = { track_name: 'Pink + White', artist_name: 'Frank Ocean' }
const live = { track_metadata: { ...metadata, additional_info: { origin_url: 'https://open.spotify.com/track/' + id + '?si=abc' } } }
const recent = { track_metadata: metadata, listened_at: 1760000000 }
const response = (...listens) => ({ payload: { listens, count: listens.length } })

async function setup(t, ...responses) {
  process.env.LISTENBRAINZ_USERNAME = 'test listener'
  delete process.env.SPOTIFY_PROFILE_URL
  const requests = []
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    requests.push(url)
    assert.ok(!options.headers.Authorization)
    assert.ok(responses.length, 'Unexpected ListenBrainz call')
    const result = responses.shift()
    return result instanceof Response ? result : Response.json(result)
  })
  // Each test starts with a fresh server-side cache.
  const { getListeningStatus } = await import('../src/lib/listenbrainz.ts?test=' + encodeURIComponent(t.name))
  return { read: getListeningStatus, requests }
}

test('missing username disables lookups', async t => {
  const { read, requests } = await setup(t)
  process.env.LISTENBRAINZ_USERNAME = ' '
  assert.equal(await read(), null)
  assert.equal(requests.length, 0)
})

test('concurrent visitors share a public live lookup, without requests for history', async t => {
  const { read, requests } = await setup(t, response(live))
  const [first, second] = await Promise.all([read(), read()])
  assert.equal(first, second)
  assert.equal(await read(), first)
  assert.deepEqual(requests, ['https://api.listenbrainz.org/1/user/test%20listener/playing-now'])
  assert.deepEqual(first, {
    listenbrainzProfile: 'https://listenbrainz.org/user/test%20listener/',
    spotifyProfile: null,
    song: { title: 'Pink + White', artist: 'Frank Ocean', playing: true, url: 'https://open.spotify.com/track/' + id, updatedAt: first.song.updatedAt },
  })
  assert.ok(first.song.updatedAt > 0)
})

test('offline uses the latest listen, its Unix timestamp and optional profile', async t => {
  const { read, requests } = await setup(t, response(), response(recent))
  process.env.SPOTIFY_PROFILE_URL = 'https://open.spotify.com/user/example?si=tracking'
  const { song, spotifyProfile } = await read()
  assert.equal(requests[1], 'https://api.listenbrainz.org/1/user/test%20listener/listens?count=1')
  assert.equal(spotifyProfile, 'https://open.spotify.com/user/example')
  assert.equal(song.playing, false)
  assert.equal(song.updatedAt, 1760000000000)
  assert.equal(song.url, 'https://open.spotify.com/search/Pink%20%2B%20White%20Frank%20Ocean')
})

test('empty history leaves only the public profile', async t => {
  const { read } = await setup(t, response(), response())
  process.env.SPOTIFY_PROFILE_URL = 'https://open.spotify.com.example.org/user/fake'
  assert.deepEqual(await read(), {
    song: null, listenbrainzProfile: 'https://listenbrainz.org/user/test%20listener/', spotifyProfile: null,
  })
})

test('unsafe origin URLs are ignored and Spotify URIs are recognized', async t => {
  const additional_info = { origin_url: 'javascript:alert(1)', spotify_id: 'spotify:track:' + id }
  const { read } = await setup(t, response({ track_metadata: { ...metadata, additional_info } }))
  assert.equal((await read()).song.url, 'https://open.spotify.com/track/' + id)
})

test('a new poll after cache expiry clears the equalizer when playback ends', async t => {
  const { read } = await setup(t, response(live), { payload: { playing_now: false, listens: [live] } }, response(recent))
  const clock = t.mock.method(Date, 'now', () => 1760000000000)
  assert.equal((await read()).song.playing, true)
  clock.mock.mockImplementation(() => 1760000030000)
  assert.equal((await read()).song.playing, false)
})

test('malformed responses are rejected without exposing upstream details', async t => {
  const { read } = await setup(t, { error: 'confidential' })
  await assert.rejects(read(), /ListenBrainz playback unavailable/)
  await assert.rejects(read(), /temporarily paused/)
})

test('rate limiting respects Retry-After without requesting history', async t => {
  const { read, requests } = await setup(t, new Response(null, { status: 429, headers: { 'Retry-After': '120' } }))
  const clock = t.mock.method(Date, 'now', () => 1760000000000)
  await assert.rejects(read(), /HTTP 429/)
  clock.mock.mockImplementation(() => 1760000090000)
  await assert.rejects(read(), /temporarily paused/)
  assert.equal(requests.length, 1)
})
