import os
import re
import json
import requests
import subprocess

def get_keys():
    """Fetch API keys from Apple Notes ('Hermes API Keys') or environment."""
    try:
        cmd = "osascript -e 'tell application \"Notes\" to get plaintext of note \"Hermes API Keys\"'"
        note_text = subprocess.check_output(cmd, shell=True).decode("utf-8")
        brave_m = re.search(r"BRAVE_API_KEY=(\S+)", note_text)
        fire_m = re.search(r"FIRECRAWL_API_KEY=(\S+)", note_text)
        return brave_m.group(1).strip(), fire_m.group(1).strip()
    except Exception:
        return os.environ.get("BRAVE_API_KEY", ""), os.environ.get("FIRECRAWL_API_KEY", "")

BRANDS = [
    "Rega", "Linn", "Naim", "Chord", "KEF", "PMC", "Sugden", "Meridian",
    "Cambridge Audio", "Bowers & Wilkins", "Arcam", "Cyrus", "Spendor",
    "Harbeth", "ProAc", "ATC", "Roksan", "Creek", "Audiolab", "Musical Fidelity", "Quad"
]

EXCLUDED_COMPETITORS = [
    "audio-technica", "audio technica", "thorens", "sony", "pioneer", "denon",
    "marantz", "yamaha", "technics", "onkyo", "rotel", "sansui", "luxman", "pro-ject", "project"
]

ACCESSORY_BLOCKLIST = [
    "belt", "belts", "needle", "stylus", "manual", "dust cover", 
    "remote", "cable", "lead", "power supply", "stand"
]

VAULT_PATH = "/Users/thehouse/Library/Mobile Documents/iCloud~md~obsidian/Documents/dd3955c769634b36/British Audio/Brands"

def extract_listing_id(url):
    match = re.search(r'/listing/(\d+)', url) or re.search(r'-(\d+)(?:\?|$)', url)
    if match:
        return match.group(1)
    numbers = re.findall(r'\d{7,11}', url)
    return numbers[-1] if numbers else None

def main():
    print("🚀 Scraping British Hi-Fi Components via Firecrawl Engine...")
    brave_key, firecrawl_key = get_keys()

    if not brave_key or not firecrawl_key:
        print("[!] Missing API keys in Apple Notes ('Hermes API Keys') or Environment. Exiting.")
        return

    headers_brave = {"X-Subscription-Token": brave_key, "Accept": "application/json"}
    headers_fire = {"Authorization": f"Bearer {firecrawl_key}", "Content-Type": "application/json"}

    for brand in BRANDS:
        print(f"\n▸ Processing {brand}:")
        brand_dir = os.path.join(VAULT_PATH, brand)
        os.makedirs(brand_dir, exist_ok=True)

        # Restrict search specifically to TradeMe Home Audio category pages
        query = f"site:trademe.co.nz/a/marketplace/electronics-photography/home-audio/ {brand} -belt -needle -stylus -manual -remote"
        try:
            res = requests.get(
                "https://api.search.brave.com/res/v1/web/search",
                headers=headers_brave,
                params={"q": query, "count": 20},
                timeout=15
            ).json()
            results = res.get("web", {}).get("results", [])
        except Exception as e:
            print(f"  [!] Brave Search error: {e}")
            continue

        trademe_urls = []
        for r in results:
            u = r.get("url", "")
            if "/listing/" in u and not any(x in u for x in ["/search", "/c/", "login", "/category", "/browse"]):
                trademe_urls.append(r)

        if not trademe_urls:
            print("  [-] No direct listings found via search.")
            continue

        print(f"  [+] Found {len(trademe_urls)} candidate listing URLs!")

        for r in trademe_urls:
            url = r.get("url", "")
            b_title = r.get("title", "")
            b_title_lower = b_title.lower()

            listing_id = extract_listing_id(url)
            filename = f"TM_{listing_id}.md" if listing_id else f"{brand}_{abs(hash(url))}.md"
            filepath = os.path.join(brand_dir, filename)

            # Skip existing notes in Obsidian
            if os.path.exists(filepath):
                print(f"  [=] Skipping existing note: {filename}")
                continue

            # Title accessory check
            if any(acc in b_title_lower for acc in ACCESSORY_BLOCKLIST):
                print(f"  [-] Skipped accessory title match: {b_title}")
                continue

            # Competitor brand check
            if any(comp in b_title_lower for comp in EXCLUDED_COMPETITORS) and brand.lower() not in b_title_lower:
                print(f"  [-] Skipped competitor item: {b_title}")
                continue

            print(f"  [*] Extracting via Firecrawl for {listing_id or url}...")

            payload = {
                "url": url,
                "formats": ["extract"],
                "onlyMainContent": True,
                "extract": {
                    "prompt": (
                        f"Extract details for the British Hi-Fi audio listing for brand '{brand}'. "
                        "Determine if this is a primary audio component (amplifier, speakers, turntable, CD player, DAC, tuner) "
                        "or an accessory (cable, remote, belt, manual, stand, parts). "
                        "Extract the price in NZD."
                    ),
                    "schema": {
                        "type": "object",
                        "properties": {
                            "brand": {"type": "string"},
                            "model": {"type": "string"},
                            "price": {"type": "number"},
                            "condition": {"type": "string"},
                            "description": {"type": "string"},
                            "is_accessory": {"type": "boolean"}
                        },
                        "required": ["brand", "model", "price"]
                    }
                }
            }

            try:
                f_res = requests.post(
                    "https://api.firecrawl.dev/v1/scrape",
                    headers=headers_fire,
                    json=payload,
                    timeout=30
                ).json()

                if not f_res.get("success", True) and "error" in f_res:
                    print(f"  [!] Firecrawl error: {f_res.get('error')}")
                    continue

                data = f_res.get("data", {}).get("extract", {})
            except Exception as e:
                print(f"  [!] Firecrawl network error: {e}")
                continue

            if data.get("is_accessory") is True:
                print(f"  [-] AI flagged listing as accessory/parts: {b_title}")
                continue

            price = data.get("price")
            if price is not None and isinstance(price, (int, float)) and price < 100:
                print(f"  [-] Discarded low-value item (${price} NZD)")
                continue

            extracted_model = str(data.get("model", "")).strip()
            extracted_brand = str(data.get("brand", "")).strip()
            extracted_desc = str(data.get("description", "")).strip()

            full_text = f"{url} {b_title} {extracted_brand} {extracted_model} {extracted_desc}".lower()

            if brand.lower() not in full_text:
                print(f"  [-] Unmatched listing skipped for {brand}")
                continue

            display_price = f"{price:.2f}" if isinstance(price, (int, float)) else "N/A"
            condition = data.get("condition") or "Pre-owned"
            model_name = extracted_model if extracted_model and extracted_model.upper() != "N/A" else b_title
            clean_desc = extracted_desc.replace('"', "'") if extracted_desc else "No description extracted."

            content = f"""---
listing_id: "{listing_id or 'unknown'}"
brand: "{brand}"
model: "{model_name}"
price_nzd: {price if isinstance(price, (int, float)) else "null"}
condition: "{condition}"
url: "{url}"
date_scraped: "2026-09-18"
---
# {brand} - {model_name}
- **Brand:** {brand}
- **Price:** ${display_price} NZD
- **Condition:** {condition}
- **URL:** [View on TradeMe]({url})

## Description
{clean_desc}
"""
            with open(filepath, "w", encoding="utf-8") as f:
                f.write(content)

            print(f"  [+] Saved valid Hi-Fi note: {filepath}")

    print("\n✅ Scraping complete!")

if __name__ == "__main__":
    main()
