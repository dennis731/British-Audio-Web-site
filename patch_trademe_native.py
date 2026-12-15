
import re

# ==========================================
# TRADE ME AUDIO SCRAPER CLEANER ENGINE
# ==========================================

HOME_AUDIO_CATEGORY = "0002-0386-"

EXCLUDED_KEYWORDS = [
    "ammo", "ammunition", "fmj", "grain", "grn", "rounds", "308", "9x19mm", "45acp",
    "book", "isbn", "trilogy", "novel", "hat", "cap", "ball-cap", "coyote", "vestax"
]

def sanitize_trademe_listing(raw_block):
    """
    Strips raw scraper clutter and isolates clean title, price, location, and category.
    """
    # Extract Location & Close Date prefix
    loc_match = re.match(r'^([A-Za-z\s]+)\s+Closes:', raw_block)
    location = loc_match.group(1).strip() if loc_match else "New Zealand"

    # Clean leading date/location info
    clean = re.sub(r'^[A-Za-z\s]+Closes:\s*[A-Za-z]+,\s*\d+\s*[A-Za-z]+\s*', '', raw_block)
    
    # Extract Price
    price_match = re.search(r'(?:Buy Now\s*)?\$(\d+(?:\.\d{2})?)', clean)
    price = f"${price_match.group(1)}" if price_match else "N/A"
    
    # Extract Subcategory/Type if at end (e.g. Integrated Amplifier, Component)
    category_match = re.search(r'(Integrated Amplifier|Component|Receiver|Speakers|Subwoofer|Amplifier)$', clean, re.IGNORECASE)
    category = category_match.group(1).title() if category_match else "Home Audio"

    # Clean title
    clean_title = re.sub(
        r'(?:Buy Now|No reserve|Free shipping|\$\d+(?:\.\d{2})?|Component|Integrated Amplifier|View Listing|Expected delivery.*).*', 
        '', 
        clean, 
        flags=re.IGNORECASE
    ).strip()

    # Brand/Model image search query generator
    image_query = re.sub(r'(No reserve|Free shipping|Mint condition|Brand new)', '', clean_title, flags=re.IGNORECASE).strip()

    return {
        "title": clean_title,
        "price": price,
        "location": location,
        "category": category,
        "image_query": image_query
    }

def is_valid_audio_item(title, description=""):
    """Rejects non-audio keyword collisions."""
    combined = f"{title} {description}".lower()
    for word in EXCLUDED_KEYWORDS:
        if re.search(r'\b' + re.escape(word) + r'\b', combined):
            return False
    return True

def format_obsidian_entry(raw_block, full_description=""):
    """
    Outputs the requested clean Markdown structure without external links.
    """
    item = sanitize_trademe_listing(raw_block)
    
    if not is_valid_audio_item(item["title"], full_description):
        return None  # Rejects ammo, books, caps
        
    desc_text = full_description.strip() if full_description else "Scraped item description or full body details are placed here directly inside the note body instead of using an external link."
    
    return f"""### {item['title']}
**Price:** {item['price']} | **Category:** {item['category']} | **Location:** {item['location']}

**Description:**
> {desc_text}

---
"""
