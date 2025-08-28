# bullhorn-single-static-token-proxy

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

This will start the Bullhorn Refresher cron job and start a webserver on your specified port.

If this works, you can make API queries into your webserver and pass in the STATIC_TOKEN variable as a Bearer token.
