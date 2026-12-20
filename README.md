# schedule-collision

Find overlapping recurring execution windows in UTC.

## Usage

GET /example returns a sample request and result. POST /v1/analyze accepts the same JSON request shape. Paid calls cost 0.04 USDC on Base when a fresh PAY_TO Worker variable is configured. Until then, paid calls return 503 and discovery lists no paid resources.

The MCP endpoint at /mcp provides a free example tool. GET /health reports readiness.

## Development

Run npm ci, then npm run dev. Deploy with npm run deploy. Configure PAY_TO as a Worker variable only after confirming the recipient. Never commit wallet credentials.

MIT licensed. Support jeremy@jeremycarter.ca.
