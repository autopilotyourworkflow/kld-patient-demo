# Deploy to Cloudflare Pages (on your own domain)

This app is a **static export** (`output: "export"` → `./out`), so Cloudflare Pages serves it
as plain files. Two ways to deploy — pick one. Both end with a custom subdomain like
`tps.yourdomain.com` (or `kld-demo.yourdomain.com`).

> Node note: Cloudflare's build image must use **Node 20+** (Next 16 requires it). For the
> Git method, set the env var `NODE_VERSION = 20` (step B3).

---

## Option A — Direct upload with Wrangler (fastest, ~3 min)
Best when you just want the live link quickly and don't need a public repo.

```bash
# from the project folder
npm install
npm run build                      # creates ./out

npx wrangler login                 # opens browser, log into your Cloudflare account
npx wrangler pages deploy out --project-name=kld-patient-demo
```

Wrangler prints a `*.pages.dev` URL immediately. Then attach your domain:

1. Cloudflare dashboard → **Workers & Pages** → **kld-patient-demo** → **Custom domains** → **Set up a custom domain**.
2. Enter the subdomain you want, e.g. `tps.yourdomain.com`. Because the domain is already on
   Cloudflare, it creates the DNS record for you. Done in ~1 minute.

To redeploy later: `npm run build && npx wrangler pages deploy out --project-name=kld-patient-demo`.

---

## Option B — Connect a GitHub repo (auto-deploys + gives you a public artifact)
Best if you also want a **public GitHub repo** to link in your CV/LinkedIn (ticks the
"public artifacts" box). The repo is already git-initialized locally.

**B1. Push to GitHub**
```bash
git add -A && git commit -m "Total Pain Solution patient concept"
gh repo create kld-patient-demo --public --source=. --push
# (or create the repo on github.com and: git remote add origin <url> && git push -u origin main)
```

**B2. Create the Pages project**
- Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → pick the repo.

**B3. Build settings**
| Setting | Value |
|---|---|
| Framework preset | **Next.js (Static HTML Export)** — or "None" |
| Build command | `npm run build` |
| Build output directory | `out` |
| Environment variable | `NODE_VERSION` = `20` |

**B4. Custom domain** — same as Option A step 1–2 (Custom domains → add `tps.yourdomain.com`).

Every `git push` now redeploys automatically.

---

## Suggested subdomain
`tps.<yourdomain>` (Total Pain Solution) or `kld-demo.<yourdomain>`. Put this final URL in the
resume/cover letter/email as the live portfolio link.

## Sanity check before sharing
- Visit `/`, `/book`, `/dashboard` — all should load and the **TH/EN toggle** should switch text.
- The thin top banner + footer both say **"concept demo, not an official KLD site"** — keep them; they keep the artifact honest.
