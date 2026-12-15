import os
import re
import json
import time
import urllib.parse
from curl_cffi import requests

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

CACHE_PATH = "/Users/thehouse/Documents/British Audio/trademe_audio_cache.json"
VAULT_PATH = "/Users/thehouse/Library/Mobile Documents/iCloud~md~obsidian/Documents/dd3955c769634b36/British Audio/Brands"

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8",
    "Accept-Language": "en-US,en;q=0.9",
    "Sec-Ch-Ua": '"Chromium";v="122", "Not(A:Brand";v="24", "Google Chrome";v="122"',
    "Sec-Ch-Ua-Mobile": "?0",
    "Sec-Ch-Ua-Platform": '"macOS"',
    "Sec-Fetch-Dest": "document",
    "Sec-Fetch-Mode": "navigate",
    "Sec-Fetch-Site": "none",
    "Sec-Fetch-User": "?1",
    "Upgrade-Insecure-Requests": "1"
}


def clean_text(text):
    """Strip HTML tags and collapse whitespace."""
    if not text:
        return ""
    clean = re.sub(r'<[^>]+>', ' ', text)
    return re.sub(r'\s+', ' ', clean).strip()


def parse_trademe_html(html, brand_name):
    """Extract listings from Next.js payload or HTML card structures."""
    listings = []
    seen = set()

    # 1. Parse __NEXT_DATA__ JSON payload if present
    next_match = re.search(r'<script id="__NEXT_DATA__" type="application/json">(.*?)</script>', html, re.DOTALL)
    if next_match:
        try:
            data = json.loads(next_match.group(1))
            props = data.get("props", {}).get("pageProps", {})
            search_res = props.get("searchResult", {}) or props.get("searchResults", {})
            items = search_res.get("list", []) or search_res.get("List", [])

            for item in items:
                lid = str(item.get("listingId") or item.get("ListingId") or "")
                title = item.get("title") or item.get("Title") or ""
                price_disp = item.get("priceDisplay") or item.get("PriceDisplay") or "N/A"
                price_val = item.get("buyNowPrice") or item.get("startPrice") or item.get("Price")
                if isinstance(price_val, dict):
                    price_val = price_val.get("amount")

                if lid and title and lid not in seen:
                    seen.add(lid)
                    listings.append({
                        "listing_id": lid,
                        "brand": brand_name,
                        "title": title,
                        "price_display": price_disp,
                        "price_nzd": price_val,
                        "description": clean_text(item.get("body") or item.get("description") or f"{brand_name} listing"),
                        "listing_url": f"https://www.trademe.co.nz/a/marketplace/electronics-photography/home-audio/listing/{lid}"
                    })
            if listings:
                return listings
        except Exception:
            pass

    # 2. Regex parsing fallback for direct listing anchor links
    matches = re.findall(r'href="(/a/marketplace/[^"]*?/listing/(\d+))"[^>]*>(.*?)</a>', html, re.DOTALL)
    for rel_url, lid, raw_title in matches:
        if lid in seen:
            continue
        seen.add(lid)
        title = clean_text(raw_title)
        if not title or len(title) < 3:
            title = f"{brand_name} Audio Listing {lid}"

        listings.append({
            "listing_id": lid,
            "brand": brand_name,
            "title": title,
            "price_display": "Check Site",
            "price_nzd": None,
            "description": f"TradeMe listing for {brand_name} (ID: {lid})",
            "listing_url": f"https://www.trademe.co.nz{rel_url}"
        })

    # 3. Listing ID fallback
    if not listings:
        card_lids = re.findall(r'/listing/(\d{7,11})', html)
        for lid in card_lids:
            if lid not in seen:
                seen.add(lid)
                listings.append({
                    "listing_id": lid,
                    "brand": brand_name,
                    "title": f"{brand_name} Audio Component",
                    "price_display": "Check Site",
                    "price_nzd": None,
                    "description": f"TradeMe listing for {brand_name}",
                    "listing_url": f"https://www.trademe.co.nz/a/marketplace/electronics-photography/home-audio/listing/{lid}"
                })

    return listings


def scrape_trademe():
    """Scrape TradeMe using curl_cffi with Chrome 120 TLS fingerprint impersonation."""
    all_results = []
    seen_ids = set()

    print("🚀 Initializing Cloudflare-Bypassing Trade Me Scraper (curl-cffi)...")

    for brand in BRANDS:
        encoded_brand = urllib.parse.quote(brand)
        url = f"https://www.trademe.co.nz/a/marketplace/electronics-photography/home-audio/search?search_string={encoded_brand}"

        print(f"🔎 Querying: {brand}...")
        try:
            # Impersonate Chrome 120 browser TLS signature
            response = requests.get(url, headers=HEADERS, impersonate="chrome120", timeout=20)
            
            if response.status_code != 200:
                print(f"  [!] HTTP {response.status_code} for {brand}")
                continue

            html = response.text

            if "Just a moment..." in html or "enable JavaScript" in html:
                print(f"  [!] Cloudflare challenge detected for {brand}")
                continue

            items = parse_trademe_html(html, brand)
            valid_items = []

            for item in items:
                lid = item["listing_id"]
                if lid in seen_ids:
                    continue

                combined = f"{item['title']} {item['description']}".lower()

                # Filter negative keyword accessories
                if any(neg in combined for neg in NEGATIVE_KEYWORDS):
                    continue

                # Filter low price items under \$100 NZD
                price = item["price_nzd"]
                if price and isinstance(price, (int, float)) and price < 100:
                    continue

                seen_ids.add(lid)
                valid_items.append(item)

            print(f"  [+] Extracted {len(valid_items)} high-value listings.")
            all_results.extend(valid_items)
            time.sleep(1.5)

        except Exception as e:
            print(f"  [!] Error scraping {brand}: {e}")

    return all_results


def save_to_obsidian(listings):
    """Save triaged entries to Obsidian Vault notes."""
    count = 0
    for item in listings:
        brand = item["brand"]
        brand_dir = os.path.join(VAULT_PATH, brand)
        os.makedirs(brand_dir, exist_ok=True)

        filepath = os.path.join(brand_dir, f"TM_{item['listing_id']}.md")

        md_content = f"""---
listing_id: "{item['listing_id']}"
brand: "{brand}"
title: "{item['title']}"
price_nzd: {item['price_nzd'] if item['price_nzd'] else "null"}
price_display: "{item['price_display']}"
url: "{item['listing_url']}"
date_scraped: "2026-09-18"
---
# {item['title']}

- **Brand:** {brand}
- **Price:** {item['price_display']}
- **Listing ID:** `{item['listing_id']}`
- **URL:** [View on TradeMe]({item['listing_url']})

## Description
{item['description']}
"""
        with open(filepath, "w", encoding="utf-8") as f:
            f.write(md_content)
        count += 1
    print(f"📝 Saved {count} Obsidian notes under: {VAULT_PATH}")


if __name__ == "__main__":
    listings = scrape_trademe()

    os.makedirs(os.path.dirname(CACHE_PATH), exist_ok=True)
    with open(CACHE_PATH, "w", encoding="utf-8") as f:
        json.dump(listings, f, indent=2)
    print(f"💾 Cached {len(listings)} total listings to: {CACHE_PATH}")

    save_to_obsidian(listings)
