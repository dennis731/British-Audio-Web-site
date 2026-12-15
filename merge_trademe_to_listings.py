#!/usr/bin/env python3
"""Merge fresh trademe_audio_cache.json scrape into src/data/listings.json
(site schema: id/title/brand/price/category/condition_flags/url/images/
updated_at/status[/sold_at/price_history]).

Safety: aborts without writing if the fresh scrape looks dead (<30 valid
home-audio items) so a blocked scrape can never mark the whole site sold.
"""
import json
import os
import re
import sys
from datetime import datetime

REPO = "/Users/thehouse/Documents/British Audio Platform Web"
LISTINGS = os.path.join(REPO, "src", "data", "listings.json")
CACHE = "/Users/thehouse/Documents/British Audio/trademe_audio_cache.json"

import importlib.util  # load engine by path: a stale repo scraper.py would shadow it
_spec = importlib.util.spec_from_file_location(
    "ba_scraper_engine", "/Users/thehouse/Documents/British Audio/scraper.py")
_engine = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(_engine)
sanitize_trademe_listing = _engine.sanitize_trademe_listing
is_valid_audio_item = _engine.is_valid_audio_item

HOME_AUDIO_RE = re.compile(r"trademe\.co\.nz/a/marketplace/[^\"']*home-audio")
PRICE_RE = re.compile(r"\$?\s?([\d,]+(?:\.\d{1,2})?)")
MIN_FRESH = 30

# cable / accessory noise that brand searches on TradeMe return
CABLE_NEGATIVES = [
    "quad shield", "star quad", "coaxial", "coax cable", "microphone cable",
    "mic cable", "xlr", "banana plug", "speaker lead", "speaker cable",
    "power cord", "power lead", "adapter cable", "din to", "rca female",
    "rca plug", "rca to", "remote control", "accessor", "stand only",
    "cable roll", "signal cable",
]
COMPETITORS = [
    "jvc", "sony", "pioneer", "denon", "marantz", "yamaha", "technics",
    "onkyo", "rotel", "sansui", "luxman", "thorens", "audio-technica",
]


def junk_title(title, brand):
    t = title.lower()
    if any(n in t for n in CABLE_NEGATIVES):
        return True
    # competitor appears BEFORE the target brand => it's the other brand's product
    bpos = t.find(brand.lower().split()[0])
    for comp in COMPETITORS:
        cpos = t.find(comp)
        if cpos != -1 and (bpos == -1 or cpos < bpos):
            return True
    return False


def fmt_price(entry):
    nzd = entry.get("price_nzd")
    if isinstance(nzd, (int, float)) and nzd > 0:
        return f"${nzd:,.2f}"
    disp = (entry.get("price_display") or "").replace("\\", "").strip()
    m = PRICE_RE.search(disp)
    if m and "See Listing" not in disp:
        return "$" + m.group(1)
    return "N/A"


def main():
    now = datetime.now().isoformat(timespec="seconds")
    cache_age_h = (datetime.now().timestamp() - os.path.getmtime(CACHE)) / 3600
    if cache_age_h > 2:
        print(f"[!] ABORT: cache is {cache_age_h:.1f}h old — scrape did not refresh it.")
        return 2

    existing = json.load(open(LISTINGS))
    cache = json.load(open(CACHE))
    if not isinstance(cache, list):
        print("[!] ABORT: cache is not a list.")
        return 2

    # ---- build fresh map -------------------------------------------------
    fresh = {}
    for e in cache:
        lid = str(e.get("listing_id") or "").strip()
        url = e.get("listing_url") or ""
        if not lid or not HOME_AUDIO_RE.search(url):
            continue
        raw_title = " ".join((e.get("title") or "").split())
        cleaned = sanitize_trademe_listing(raw_title)
        title = cleaned["title"] or raw_title
        desc = e.get("description") or ""
        if not is_valid_audio_item(title, desc):
            continue
        if junk_title(title, e.get("brand") or ""):
            continue
        # brand must plausibly relate to the listing
        if (e.get("brand") or "").lower() not in (title + " " + desc).lower():
            continue
        fresh[lid] = {
            "id": lid,
            "title": title,
            "brand": e.get("brand", "Unknown"),
            "price": fmt_price(e),
            "category": cleaned["category"],
            "condition_flags": [],
            "url": url,
            "images": e.get("images") or [],
            "updated_at": now,
            "status": "active",
            "price_history": [],
        }

    if len(fresh) < MIN_FRESH:
        print(f"[!] ABORT: only {len(fresh)} valid home-audio items in fresh "
              f"scrape (<{MIN_FRESH}) — likely blocked. listings.json untouched.")
        return 2

    # ---- merge -----------------------------------------------------------
    by_id = {}
    junk_removed = 0
    added = updated = marked_sold = 0
    for e in existing:
        eid = str(e.get("id") or "")
        if not HOME_AUDIO_RE.search(e.get("url") or ""):
            junk_removed += 1          # property / motors noise from old runs
            continue
        if eid in fresh:
            n = fresh[eid]
            if n["price"] != e.get("price") and e.get("price"):
                hist = e.get("price_history") or []
                hist.append({"date": now, "price": e["price"]})
                n["price_history"] = hist
                updated += 1
            n["images"] = n.get("images") or e.get("images") or []  # prefer fresh images
            n["category"] = e.get("category") or n["category"]
            if e.get("sold_at"):
                n["sold_at"] = e["sold_at"]
            by_id[eid] = n
        else:
            if e.get("status") == "active":
                e["status"] = "sold_or_removed"
                e["sold_at"] = now
                e["updated_at"] = now
                marked_sold += 1
            by_id[eid] = e
    for eid, n in fresh.items():
        if eid not in by_id:
            by_id[eid] = n
            added += 1

    out = list(by_id.values())
    tmp = LISTINGS + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(out, f, indent=2)
    os.replace(tmp, LISTINGS)

    print(f"[OK] listings.json: +{added} new, {updated} price-updated, "
          f"{marked_sold} marked sold_or_removed, {junk_removed} junk removed. "
          f"Total {len(out)} entries.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
