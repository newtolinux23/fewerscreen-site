# FewerScreen Website (`fewerscreen.com`)

Self-contained static website built for **GitHub Pages** at `https://fewerscreen.com`.

## What's included for GitHub Pages
- `CNAME` — automatically binds `fewerscreen.com` on GitHub Pages
- `.nojekyll` — serves static files directly with no Jekyll build step
- `404.html` — branded fallback page for unknown paths
- `robots.txt` & `sitemap.xml` — search engine metadata for `https://fewerscreen.com`
- `index.html`, `styles.css`, `app.js`, favicons, and the wire-mark wordmark inline in the HTML

> **Important:** Initialize Git inside this `website/` folder only (not the parent `~/tai-autofill` folder) so private client proposals and internal notes stay off GitHub.

## Preview locally

```bash
cd ~/tai-autofill/website
python3 -m http.server 8080
```

Open <http://localhost:8080>.

## Deploy to GitHub Pages

1. Create a new **public** GitHub repository (for example `fewerscreen-site`).
2. Push only the `website/` folder to `main`:

```bash
cd ~/tai-autofill/website
git init -b main
git add .
git commit -m "Launch FewerScreen site"
git remote add origin https://github.com/YOUR-USERNAME/fewerscreen-site.git
git push -u origin main
```

3. In GitHub, open **Settings → Pages**:
   - **Source:** Deploy from a branch
   - **Branch:** `main` / `/ (root)` → **Save**
   - **Custom domain:** `fewerscreen.com` (auto-detected from `CNAME`)
   - Once DNS propagates, check **Enforce HTTPS**

## DNS settings for `fewerscreen.com`

At your domain registrar (Cloudflare, Namecheap, Porkbun, GoDaddy, etc.), add these DNS records:

| Type | Host / Name | Value |
|---|---|---|
| `A` | `@` | `185.199.108.153` |
| `A` | `@` | `185.199.109.153` |
| `A` | `@` | `185.199.110.153` |
| `A` | `@` | `185.199.111.153` |
| `CNAME` | `www` | `YOUR-USERNAME.github.io` |

Optional IPv6 `AAAA` records for `@`:
- `2606:50c0:8000::153`
- `2606:50c0:8001::153`
- `2606:50c0:8002::153`
- `2606:50c0:8003::153`

## Customize contact email

Search and replace `hello@fewerscreen.com` in `index.html` and `app.js` if you want inquiries sent to a different address.
