type Song = {
  title: string
  artist: string
  url: string
  playing: boolean
  updatedAt: number
}

export type ListeningStatus = {
  song: Song | null
  listenbrainzProfile: string
  spotifyProfile: string | null
}

type Listen = {
  listened_at?: number
  track_metadata?: {
    track_name?: string
    artist_name?: string
    additional_info?: {
      origin_url?: string
      spotify_id?: string
      spotify_track_id?: string
    }
  }
}

function readSong(listen: Listen | undefined, playing: boolean): Song | null {
  const metadata = listen?.track_metadata
  if (typeof metadata?.track_name !== 'string' || typeof metadata.artist_name !== 'string') return null
  const title = metadata.track_name.trim()
  const artist = metadata.artist_name.trim()
  if (!title || !artist) return null

  // Live listens have no timestamp. History records use Unix seconds.
  const updatedAt = playing ? Date.now() : Number(listen?.listened_at) * 1000
  if (!Number.isFinite(new Date(updatedAt).getTime()) || updatedAt <= 0) return null

  // Rebuild the link from a Spotify ID rather than trusting arbitrary submitted URLs.
  const info = metadata.additional_info
  const id = [info?.origin_url, info?.spotify_id, info?.spotify_track_id]
    .map(value => typeof value === 'string' && value.match(/^(?:https:\/\/open\.spotify\.com\/track\/|spotify:track:)?([a-zA-Z0-9]{22})(?:[/?#].*)?$/)?.[1])
    .find(Boolean)
  const url = id ? 'https://open.spotify.com/track/' + id
    : 'https://open.spotify.com/search/' + encodeURIComponent(title + ' ' + artist)
  return { title, artist, url, playing, updatedAt }
}

const cacheMs = 20_000
let retryAt = 0
let expires = 0
let cached: ListeningStatus | undefined
let pending: Promise<ListeningStatus> | undefined

async function fetchSong(user: string, playing: boolean) {
  const path = playing ? 'playing-now' : 'listens?count=1'
  const response = await fetch('https://api.listenbrainz.org/1/user/' + user + '/' + path, {
    headers: { 'User-Agent': 'JerryWangPortfolio/1.0 (https://github.com/jwangg07/Portfolio)' },
    cache: 'no-store',
    signal: AbortSignal.timeout(5000),
  })
  if (!response.ok) {
    const seconds = Number(response.headers.get('Retry-After') || response.headers.get('X-RateLimit-Reset-In'))
    if (seconds > 0) retryAt = Date.now() + seconds * 1000
    throw new Error('ListenBrainz returned HTTP ' + response.status)
  }

  const { payload } = await response.json()
  if (!Array.isArray(payload?.listens)) throw new Error('ListenBrainz playback unavailable')
  if (playing && payload.playing_now === false) return null
  return readSong(payload.listens[0], playing)
}

async function readPlayback(username: string): Promise<ListeningStatus> {
  const user = encodeURIComponent(username)
  const song = await fetchSong(user, true) ?? await fetchSong(user, false)
  const spotify = process.env.SPOTIFY_PROFILE_URL?.trim()
  return {
    song,
    listenbrainzProfile: 'https://listenbrainz.org/user/' + user + '/',
    spotifyProfile: spotify?.match(/^https:\/\/open\.spotify\.com\/user\/[^/?#\s]+/)?.[0] ?? null,
  }
}

// Share one lookup across simultaneous visitors, including on cold starts.
export async function getListeningStatus(): Promise<ListeningStatus | null> {
  const username = process.env.LISTENBRAINZ_USERNAME?.trim()
  if (!username) return null
  if (cached && Date.now() < expires) return cached
  if (Date.now() < retryAt) throw new Error('ListenBrainz requests temporarily paused')
  if (!pending) {
    pending = readPlayback(username).then(status => {
      cached = status
      expires = Date.now() + cacheMs
      return status
    }).catch(error => {
      retryAt = Math.max(retryAt, Date.now() + cacheMs)
      throw error
    }).finally(() => { pending = undefined })
  }
  return pending
}
