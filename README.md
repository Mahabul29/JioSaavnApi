# Jiosaavnapi

Unofficial JioSaavn API built with Hono and TypeScript: search, songs, albums, artists, playlists and more.

## API URL

https://cheerful-gianna-jsusuhdgdhd-5711db68.cloud.mistral.run

- Docs: https://cheerful-gianna-jsusuhdgdhd-5711db68.cloud.mistral.run/docs
- Search: https://cheerful-gianna-jsusuhdgdhd-5711db68.cloud.mistral.run/api/search/songs?query=Believer

## Run

```sh
npm ci
npm run dev   # http://localhost:3000
```

API docs are at `/docs`.

## Deploy

- Vercel: import this repo.
- Cloudflare Workers: `npx wrangler deploy`

## Upstream

Lyrics, trending, home, radio, podcast and other extended routes are forwarded to a third-party server,
`https://elitejiosaavn-api.vercel.app` by default. Set `JIOSAAVN_UPSTREAM_BASE_URL` to use another one.
Search, songs, albums, artists and playlists call JioSaavn directly.

## Limits

`limit`, `songCount` and `albumCount` accept up to 50 (playlist `limit` up to 500). There is no built-in rate limiter.

## Credits

Based on shnwazdev-jiosaavn-api. MIT licensed, see [LICENSE](LICENSE).
