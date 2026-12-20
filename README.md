# schedule-collision

Find overlapping recurring execution windows in UTC.

## Usage

GET /example returns a sample request and result. POST /v1/analyze accepts the same JSON request shape. Paid calls cost 0.04 USDC on Base when a fresh PAY_TO Worker variable is configured. Until then, paid calls return 503 and discovery lists no paid resources.

The MCP endpoint at /mcp provides a free example tool. GET /health reports readiness.

## Development

Run npm ci, then npm run dev. Deploy with npm run deploy. Configure PAY_TO as a Worker variable only after confirming the recipient. Never commit wallet credentials.

MIT licensed. Support jeremy@jeremycarter.ca.

## Hosted endpoint

The live service runs on the shared Cloudflare Worker at https://gptenv-x402-catalog.defcronyke.workers.dev/utilities/schedule-collision. Append /health, /example, /mcp or /v1/analyze to that base URL. Paid calls remain disabled until a fresh recipient is configured. The hosting source is https://github.com/gptenv/x402-services/tree/main/utilities/schedule-collision.

Directory submission information is available at [ToolIndex](https://toolindex.org/).

## Support maintenance

Sponsor ongoing development through [GitHub Sponsors for gptenv](https://github.com/sponsors/gptenv).
