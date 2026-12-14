# Iron Giant

## Google sign-in

1. Run `pnpm install`.
2. Create a **Web application** OAuth client in [Google Auth Platform](https://console.cloud.google.com/auth/clients).
3. Add `http://localhost:1337/api/auth/callback/google` to **Authorized redirect URIs**.
4. Copy `.env.example` to `.env`.
5. Set `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` from the OAuth client.
6. Run `openssl rand -base64 32` and save the result as `BETTER_AUTH_SECRET`.
7. Run `pnpm dev` and open `http://localhost:1337`.

Alchemy reads `.env` by default. Shell variables override this file.
`alchemy.run.ts` binds both secrets to the Worker with `Config.Redacted`.
`Cloudflare.Worker.URL` sets `BETTER_AUTH_URL` for each stage.

## Deploy

Use separate production credentials and a stable `BETTER_AUTH_SECRET`.
Set the three variables in your deployment environment, or use an ignored `.env.production` file:

```sh
pnpm run deploy --stage prod --env-file .env.production
```

Register `https://<worker-host>/api/auth/callback/google` with the production OAuth client.
Use the exact host from the deployment output.

## Database

Alchemy creates D1 and applies pending migrations during development and deployment.
After changes to `src/db/schema.ts`, run `pnpm db:generate` and commit the new migration directory.
