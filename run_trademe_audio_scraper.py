import os
import re
import json
import time
import urllib.parse
from datetime import datetime
from playwright.sync_api import sync_playwright

# Target British & Premium Hi-Fi Brands
BRANDS = [
    "Rega", "Linn", "Naim", "Chord", "KEF", "PMC", "Sugden", "Meridian",
    "Cambridge Audio", "Bowers & Wilkins", "Arcam", "Cyrus", "Spendor",
    "Harbeth", "ProAc", "ATC", "Roksan", "Creek", "Audiolab", "Musical Fidelity", "Quad"
]

# Strict Negative Keyword Blocklist
NEGATIVE_KEYWORDS = [
    "car audio", "subwoofer box only", "cable ties", "tv bracket",
    "mount", "case", "remote control only", "manual only", "stand only",
    "belt", "belts", "stylus", "needle", "replacement belt", "power lead",
    "wall bracket", "dust cover", "for parts", "not working", "spares"
]

EXCLUDED_COMPETITORS = [
    "audio-technica", "audio technica", "thorens", "sony", "pioneer", "denon",
    "marantz", "yamaha", "technics", "onkyo", "rotel", "sansui", "luxman", "pro-ject", "project"
]

CACHE_PATH = "/Users/thehouse/Documents/British Audio/trademe_audio_cache.json"
VAULT_PATH = "/Users/thehouse/Library/Mobile Documents/iCloud~md~obsidian/Documents/dd3955c769634b36/British Audio/Brands"


def clean_text(text):
    """Strip HTML formatting and collapse whitespace."""
    if not text:
        return ""
    clean = re.sub(r'<[^>]+>', ' ', text)
    return re.sub(r'\s+', ' ', clean).strip()


def extract_listing_id(url):
    """Extract clean Trade Me numeric listing ID from URL."""
    match = re.search(r'/listing/(\d+)', url) or re.search(r'-(\d+)(?:\?|\$)', url)
    if match:
        return match.group(1)
    numbers = re.findall(r'\d{7,11}', url)
    return numbers[-1] if numbers else None


def is_valid_component(title, description, price, target_brand):
    """Apply negative keyword, competitor, and price filters."""
    combined = f"{title} {description}".lower()

    # 1. Price floor (\$100 NZD)
    if price is not None and isinstance(price, (int, float)) and price < 100:
        return False

    # 2. Accessory blocklist check
    if any(neg in combined for neg in NEGATIVE_KEYWORDS):
        return False

    # 3. Competitor brand check
    if any(comp in combined for comp in EXCLUDED_COMPETITORS) and target_brand.lower() not in combined:
        return False

    return True


def save_to_obsidian(item):
    """Save structured Markdown note with frontmatter to Obsidian Vault."""
    brand = item["brand"]
    brand_dir = os.path.join(VAULT_PATH, brand)
    os.makedirs(brand_dir, exist_ok=True)

    filename = f"TM_{item['listing_id']}.md"
    filepath = os.path.join(brand_dir, filename)

    desc_clean = item["description"].replace('"', "'") if item["description"] else "No description available."

    md_content = f"""---
listing_id: "{item['listing_id']}"
brand: "{brand}"
title: "{item['title']}"
price_nzd: {item['price_nzd'] if item['price_nzd'] is not None else "null"}
price_display: "{item['price_display']}"
url: "{item['listing_url']}"
date_scraped: "{datetime.now().strftime('%Y-%m-%d')}"
---
# {brand} - {item['title']}

- **Brand:** {brand}
- **Price:** {item['price_display']}
- **Listing ID:** `{item['listing_id']}`
- **URL:** [View on TradeMe]({item['listing_url']})

## Description
{desc_clean}
"""
    with open(filepath, "w", encoding="utf-8") as f:
        f.write(md_content)

    return filepath


def launch_browser(p):
    """Attempt to launch Chrome system browser or fallback locations."""
    try:
        print("🌐 Launching System Google Chrome via Playwright...")
        return p.chromium.launch(channel="chrome", headless=True)
    except Exception:
        pass

    chrome_path = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    if os.path.exists(chrome_path):
        print(f"🌐 Launching Google Chrome directly from {chrome_path}...")
        return p.chromium.launch(executable_path=chrome_path, headless=True)

    # Secondary fallback for Edge if Chrome isn't installed
    try:
        return p.chromium.launch(channel="msedge", headless=True)
    except Exception:
        raise RuntimeError("Google Chrome not found in /Applications. Please install Google Chrome to run the scraper.")


def run_playwright_scraper():
    print("🚀 Starting Local Playwright Scraper...")
    all_listings = []
    seen_ids = set()

    # ponytail: load existing cache so we preserve all active listings
    if os.path.exists(CACHE_PATH):
        try:
            with open(CACHE_PATH) as f:
                existing = json.load(f)
            for e in existing:
                lid = str(e.get("listing_id") or "")
                if lid:
                    all_listings.append(e)
                    seen_ids.add(lid)
            print(f"  [i] Loaded {len(all_listings)} existing cache entries.")
        except Exception:
            pass

    os.makedirs(VAULT_PATH, exist_ok=True)

    with sync_playwright() as p:
        browser = launch_browser(p)
        context = browser.new_context(
            user_agent="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
            viewport={"width": 1280, "height": 800}
        )
        page = context.new_page()

        for brand in BRANDS:
            print(f"\n▸ Scraping Brand: {brand}")
            encoded_brand = urllib.parse.quote(brand)
            search_url = f"https://www.trademe.co.nz/a/marketplace/electronics-photography/home-audio/search?search_string={encoded_brand}"

            try:
                page.goto(search_url, wait_until="domcontentloaded", timeout=25000)
                page.wait_for_timeout(2000)

                next_data = page.evaluate("""() => {
                    const el = document.getElementById('__NEXT_DATA__');
                    return el ? JSON.parse(el.textContent) : null;
                }""")

                items_raw = []
                if next_data:
                    props = next_data.get("props", {}).get("pageProps", {})
                    search_res = props.get("searchResult", {}) or props.get("searchResults", {})
                    items_raw = search_res.get("list", []) or search_res.get("List", [])

                if not items_raw:
                    cards = page.query_selector_all('a[href*="/listing/"]')
                    print(f"  [i] DOM Fallback: Found {len(cards)} raw listing anchors.")
                    for card in cards:
                        href = card.get_attribute("href") or ""
                        lid = extract_listing_id(href)
                        title = card.inner_text().strip()
                        if lid and lid not in seen_ids:
                            items_raw.append({"listingId": lid, "title": title, "href": href})

                print(f"  [+] Found {len(items_raw)} candidate items for {brand}.")

                brand_saved = 0
                for item in items_raw:
                    lid = str(item.get("listingId") or item.get("ListingId") or "")
                    if not lid or lid in seen_ids:
                        continue

                    brand_dir = os.path.join(VAULT_PATH, brand)
                    if os.path.exists(os.path.join(brand_dir, f"TM_{lid}.md")):
                        print(f"  [=] Note already exists for TM_{lid}. Skipping.")
                        seen_ids.add(lid)
                        continue

                    title = item.get("title") or item.get("Title") or f"{brand} Audio Component"
                    price_val = item.get("buyNowPrice") or item.get("startPrice") or item.get("Price")
                    if isinstance(price_val, dict):
                        price_val = price_val.get("amount")

                    price_display = item.get("priceDisplay") or (f"\${price_val:.2f}" if price_val else "See Listing")
                    description = clean_text(item.get("body") or item.get("description") or "")
                    listing_url = f"https://www.trademe.co.nz/a/marketplace/electronics-photography/home-audio/listing/{lid}"

                    if not description or len(description) < 20 or price_val is None:
                        try:
                            detail_page = context.new_page()
                            detail_page.goto(listing_url, wait_until="domcontentloaded", timeout=15000)
                            detail_page.wait_for_timeout(1000)

                            full_desc = detail_page.evaluate("""() => {
                                const descEl = document.querySelector('tg-listing-description') || document.querySelector('.tm-markdown');
                                return descEl ? descEl.innerText : '';
                            }""")
                            if full_desc:
                                description = clean_text(full_desc)

                            if price_val is None:
                                price_text = detail_page.evaluate("""() => {
                                    const priceEl = document.querySelector('.tm-buy-now-box__price') || document.querySelector('.tm-auction-box__price');
                                    return priceEl ? priceEl.innerText : '';
                                }""")
                                num_match = re.search(r'\$?([\d,]+(?:\.\d{2})?)', price_text)
                                if num_match:
                                    price_val = float(num_match.group(1).replace(',', ''))
                                    price_display = f"\${price_val:.2f}"

                            detail_page.close()
                        except Exception:
                            pass

                    if not is_valid_component(title, description, price_val, brand):
                        print(f"  [-] Filtered out non-matching/low-value item: {title[:40]}...")
                        continue

                    listing_data = {
                        "listing_id": lid,
                        "brand": brand,
                        "title": title,
                        "price_display": price_display,
                        "price_nzd": price_val,
                        "description": description or f"Trade Me listing for {brand} (ID: {lid})",
                        "listing_url": listing_url,
                        "images": []
                    }

                    # ponytail: scrape image URLs
                    try:
                        # from NEXT_DATA JSON
                        photos = item.get("photos") or item.get("Photos") or item.get("photoUrls") or []
                        if isinstance(photos, list) and photos:
                            listing_data["images"] = [p if isinstance(p, str) else p.get("url") or p.get("src") or p.get("large") or p.get("fullSize") or "" for p in photos[:3]]
                            listing_data["images"] = [u for u in listing_data["images"] if u and "tmcdn" in u]
                        # fallback: DOM images
                        if not listing_data["images"]:
                            imgs = page.query_selector_all('img[src*="tmcdn"]')
                            listing_data["images"] = list(dict.fromkeys([img.get_attribute("src") for img in imgs[:3] if img.get_attribute("src")]))
                    except Exception:
                        pass

                    seen_ids.add(lid)
                    all_listings.append(listing_data)
                    save_to_obsidian(listing_data)
                    brand_saved += 1
                    print(f"  [+] Saved Obsidian Note: TM_{lid}.md")

                print(f"  [✓] {brand_saved} new notes added to Obsidian.")

                # ponytail: backfill images for ALL cache entries from page DOM
                try:
                    # TradeMe uses custom elements — grab all listing IDs + img URLs broadly
                    img_data = page.evaluate("""() => {
                        const results = [];
                        const allLinks = document.querySelectorAll('a[href*="/listing/"], [href*="/listing/"]');
                        allLinks.forEach(el => {
                            const href = (el.getAttribute("href") || el.href || "");
                            const match = href.match(/\/listing\/(\d+)/);
                            if (!match) return;
                            const lid = match[1];
                            const container = el.closest('tg-search-card, [class*="card"], [class*="Card"], [class*="tile"]') || el;
                            const imgs = container.querySelectorAll('img[src*="tmcdn"]');
                            imgs.forEach(img => {
                                const src = img.getAttribute("src") || img.src || "";
                                if (src) results.push({lid: lid, src: src});
                            });
                        });
                        if (results.length === 0) {
                            document.querySelectorAll('img[src*="tmcdn"]').forEach(img => {
                                const src = img.getAttribute("src") || img.src || "";
                                if (!src) return;
                                let el = img.parentElement;
                                for (let i = 0; i < 6 && el; i++) {
                                    const href = (el.getAttribute("href") || el.href || "");
                                    const match = href.match(/\/listing\/(\d+)/);
                                    if (match) { results.push({lid: match[1], src: src}); break; }
                                    el = el.parentElement;
                                }
                            });
                        }
                        return results;
                    }""");
                    # build map: lid -> [full-size URLs]
                    lid_imgs = {}
                    for entry in img_data:
                        lid = entry["lid"]
                        full = entry["src"].replace("/64x64m/", "/full/").replace("/128x128m/", "/full/").replace("/256x256m/", "/full/").replace("/352x264p/", "/full/")
                        if lid and full and "tmcdn" in full:
                            lid_imgs.setdefault(lid, []).append(full)
                    # update matching cache entries
                    updated = 0
                    for lid, urls in lid_imgs.items():
                        for entry in all_listings:
                            if str(entry.get("listing_id", "")) == lid and not entry.get("images"):
                                entry["images"] = list(dict.fromkeys(urls))[:3]
                                updated += 1
                                break
                    if updated:
                        print(f"  [i] Backfilled images for {updated} existing listings.")
                except Exception:
                    pass
            except Exception as e:
                print(f"  [!] Error scraping {brand}: {e}")

        browser.close()

        # ponytail: visit detail pages to grab images for listings that still lack them
        print("\n📸 Backfilling images from detail pages...")
        browser2 = launch_browser(p)
        context2 = browser2.new_context(
            user_agent="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
            viewport={"width": 1280, "height": 800}
        )
        page2 = context2.new_page()
        filled = 0
        for entry in all_listings:
            if entry.get("images") and len(entry["images"]) > 0:
                continue
            lid = entry.get("listing_id", "")
            if not lid:
                continue
            try:
                url = f"https://www.trademe.co.nz/a/marketplace/electronics-photography/home-audio/listing/{lid}"
                page2.goto(url, wait_until="domcontentloaded", timeout=10000)
                page2.wait_for_timeout(800)
                imgs = page2.evaluate("""() => {
                    const urls = [];
                    document.querySelectorAll('img[src*="tmcdn"]').forEach(img => {
                        const src = img.getAttribute('src') || img.src || '';
                        if (src) urls.push(src);
                    });
                    return urls.slice(0, 3);
                }""")
                if imgs:
                    full_imgs = [u.replace("/64x64m/", "/full/").replace("/128x128m/", "/full/").replace("/256x256m/", "/full/").replace("/352x264p/", "/full/") for u in imgs]
                    entry["images"] = full_imgs
                    filled += 1
                    if filled % 5 == 0:
                        print(f"  [i] Filled images for {filled} listings so far...")
            except Exception:
                pass
        if filled:
            print(f"  [✓] Backfilled images for {filled} listings from detail pages.")
        browser2.close()

    os.makedirs(os.path.dirname(CACHE_PATH), exist_ok=True)
    with open(CACHE_PATH, "w", encoding="utf-8") as f:
        json.dump(all_listings, f, indent=2)

    print(f"\n🎉 Scraping complete! {len(all_listings)} total listings triaged and synced to Obsidian.")

if __name__ == "__main__":
    run_playwright_scraper()
