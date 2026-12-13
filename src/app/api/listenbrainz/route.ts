import { getListeningStatus } from '@/lib/listenbrainz'

export const runtime = 'nodejs'

export async function GET() {
  try {
    const status = await getListeningStatus()
    return Response.json(status, { headers: { 'Cache-Control': 'public, max-age=0, s-maxage=10' } })
  } catch {
    return Response.json({ error: 'ListenBrainz is unavailable.' }, {
      status: 503,
      headers: { 'Cache-Control': 'no-store' },
    })
  }
}
