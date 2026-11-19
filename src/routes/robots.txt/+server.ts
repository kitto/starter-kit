export const prerender = true

// Only production is crawlable, so preview deploys never get indexed.
export function GET() {
	const rule = import.meta.env.environment === 'production' ? 'Allow' : 'Disallow'

	return new Response(`User-agent: *\n${rule}: /\n`, { headers: { 'Content-Type': 'text/plain' } })
}
