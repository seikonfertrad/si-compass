# Sync server setup (one-time, ~10 minutes)

The tool works without a server (manual export/merge). With this Cloudflare Worker deployed, everyone gets **Submit my scores** / **Refresh team data** buttons instead.

You need: a free Cloudflare account (https://dash.cloudflare.com/sign-up) and Node.js installed.

## Deploy

From the repository root:

```bash
# 1. Authenticate (opens a browser window)
npx wrangler login

# 2. Create the storage namespace; copy the returned id
npx wrangler kv namespace create COMPASS

# 3. Paste that id into wrangler.toml (replace REPLACE_WITH_YOUR_KV_NAMESPACE_ID)

# 4. Set the team passphrase — you'll be prompted to type it.
#    Choose something easy to share verbally with the team.
npx wrangler secret put TEAM_KEY

# 5. Deploy. Note the printed URL, e.g.
#    https://si-compass-sync.<your-subdomain>.workers.dev
npx wrangler deploy
```

## Connect the tool

For yourself: open the tool → *Method & meeting guide* → *Live sync* → paste the worker URL → *Save URL* → *Set passphrase*.

For the whole team (so nobody has to paste anything): edit `index.html`, set

```js
const SYNC_DEFAULT_URL='https://si-compass-sync.<your-subdomain>.workers.dev';
```

and commit. Everyone still enters the passphrase once, in the tool, on first submit.

## How it behaves

- One submission per person, keyed by name (case-insensitive); resubmitting overwrites your previous one.
- *Refresh team data* pulls everyone's submissions. Your own local scores always win over the server's copy of you.
- Opportunities proposed by colleagues travel with their submissions.
- New quarter, clean slate: `curl -X POST -H "Authorization: Bearer <passphrase>" https://<worker-url>/reset` (export the merged state first for the archive).

## Security notes

The passphrase is a shared team secret sent as a bearer token over HTTPS — good enough to keep strangers out of a scoring tool, not a substitute for real auth. Don't reuse a password that matters. Scores are stored unencrypted in Cloudflare KV under your account.
