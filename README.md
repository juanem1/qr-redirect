# QR Redirect

Cloudflare Worker that redirects QR codes printed (`https://<domain>/<SKU>`) to the matching page, adding UTM parameters (`utm_source=packaging&utm_medium=qr&utm_campaign=<SKU>`).

- SKUs are case-insensitive and a trailing slash is allowed.
- Unknown SKU or root path → store home page (`utm_campaign=unknown`).
- Always responds with `302` and `Cache-Control: no-store`.

## Environment variables

| Variable | Type | Description | Example |
|---|---|---|---|
| `STORE` | Text | Store URL. Only its origin is used. | `https://example.com` |
| `DESTINATIONS` | Text or JSON | `SKU → path` map within the store. Paths must start with `/`. | `{"SKU-1":"/page-1/","SKU-2":"/page-2/"}` |
