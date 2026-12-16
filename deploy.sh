#!/bin/bash
# Weekly TradeMe rescrape → merge → build → deploy to GitHub Pages
# Run from: ~/Documents/British Audio Platform Web
set -euo pipefail
REPO="/Users/thehouse/Documents/British Audio Platform Web"
LOG="/Users/thehouse/Documents/British Audio/deploy.log"

echo "[$(date '+%Y-%m-%d %H:%M')] === Weekly rescrape started ===" >> "$LOG"

cd "$REPO"

# 1. Scrape TradeMe (Playwright)
echo "[$(date '+%H:%M')] Running Playwright scraper..." >> "$LOG"
python3 run_trademe_audio_scraper.py >> "$LOG" 2>&1 || echo "WARNING: scraper had errors (continuing)" >> "$LOG"

# 2. Merge fresh cache into listings.json
echo "[$(date '+%H:%M')] Merging cache into listings..." >> "$LOG"
python3 merge_trademe_to_listings.py >> "$LOG" 2>&1 || echo "WARNING: merge had errors (continuing)" >> "$LOG"

# 3. Build the site
echo "[$(date '+%H:%M')] Building with Vite..." >> "$LOG"
npx vite build >> "$LOG" 2>&1 || { echo "FATAL: build failed" >> "$LOG"; exit 1; }

# 4. Push to GitHub Pages (gh-pages branch)
echo "[$(date '+%H:%M')] Deploying to GitHub Pages..." >> "$LOG"
TMPDIR=$(mktemp -d)
cp -r dist/* "$TMPDIR/"
cd "$TMPDIR"
git init -q
git checkout -b gh-pages
git add -A
git commit -q -m "deploy: weekly rescrape $(date '+%Y-%m-%d')"
git push -f "https://dennis731:$(gh auth token)@github.com/dennis731/British-Audio-Web-site.git" gh-pages:gh-pages >> "$LOG" 2>&1
rm -rf "$TMPDIR"

echo "[$(date '+%H:%M')] === Deploy complete ===" >> "$LOG"