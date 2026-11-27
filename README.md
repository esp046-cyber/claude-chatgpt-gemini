# 2026 Claude.ai or ChatGPT or Gemini Google Updates Daily

An installable, offline-first PWA that tracks **2026 Claude.ai updates**. Every entry links to an official Anthropic page.
Unofficial: not affiliated with or endorsed by Anthropic, OpenAI or Google.

Live URL after deploy: https://esp046-cyber.github.io/claude-chatgpt-gemini/

## Deploy to GitHub Pages (about 2 minutes)

1. Unzip `claude-chatgpt-gemini-pwa.zip`.
2. Upload **everything inside the unzipped folder** to the root of the `esp046-cyber/claude-chatgpt-gemini` repository.
   Include the hidden items `.nojekyll` and `.well-known/`. On github.com, drag the folder contents in, or use git:
   ```bash
   git clone https://github.com/esp046-cyber/claude-chatgpt-gemini.git
   cd claude-chatgpt-gemini
   cp -R /path/to/unzipped/. .
   git add -A && git commit -m "Add PWA" && git push
   ```
3. In the repo go to **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `/ (root)`** and save.
4. Wait a minute, then open the live URL.

`.nojekyll` matters: without it GitHub Pages' Jekyll step hides dot-folders such as `.well-known/`.

## Verify it is a working PWA

- Chrome DevTools → **Application → Manifest**: no errors, all icons load, both screenshots show.
- **Application → Service Workers**: `sw.js` is activated. Tick **Offline** and reload; the app should still open.
- Lighthouse → **Progressive Web App** category.
- Android Chrome / desktop Chrome: an **Install** button appears in the app. iOS Safari: Share → Add to Home Screen (the app shows the steps).

## Updating the feed

Feed data lives in `js/updates-data.js`. Add an object to `window.CLAUDE_UPDATES`:

```js
{ id: '2026-12-01-example', date: '2026-12-01', category: 'Models',
  headline: 'Short headline', summary: 'One or two sentences.',
  bullets: ['Optional detail'], url: 'https://support.claude.com/en/articles/12138966-release-notes' }
```

Categories: `Models`, `Claude Code`, `Cowork & Agents`, `Desktop & Mobile`, `MCP & API`, `Policy & Security`.
Then update `window.UPDATES_META.generated` to today's date and **bump `CACHE_VERSION` in `sw.js`**.
Installed copies will show an "Update available — Reload" toast.

Readers can also add their own entries in the app under **Feed** (paste JSON, upload a file, or point to a JSON feed URL).
Imported items and saved notes stay in that browser only.

## Files

| Path | Purpose |
|---|---|
| `index.html`, `css/styles.css`, `js/app.js` | App shell, design system, logic |
| `js/updates-data.js` | The 2026 Claude.ai updates dataset |
| `sw.js`, `offline.html` | Offline support |
| `manifest.webmanifest` | Install metadata, icons, screenshots |
| `icons/`, `favicon.*`, `apple-touch-icon.png`, `images/og-image.png`, `screenshots/` | Generated image assets |
| `robots.txt`, `sitemap.xml` | SEO |
| `.well-known/assetlinks.json` | **Template only.** Replace the package name and SHA-256 fingerprint before using it for an Android TWA / Play Store listing. Project sites on `github.io` serve this under the project path, not the domain root, so a TWA needs a custom domain or user-site to verify. |

## Not included

The feed has no automatic server. "Check daily updates" looks for a newer built-in feed and pulls your own JSON feed if you set one; it does not scrape Anthropic's site.
