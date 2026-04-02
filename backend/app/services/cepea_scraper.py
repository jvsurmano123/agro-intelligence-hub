import httpx
from bs4 import BeautifulSoup
from datetime import date, datetime
from app.core.supabase_client import get_supabase
import logging

logger = logging.getLogger(__name__)

CEPEA_URLS = {
    "BOI": "https://www.cepea.esalq.usp.br/br/indicador/boi-gordo.aspx",
    "SOJA": "https://www.cepea.esalq.usp.br/br/indicador/soja.aspx",
    "MILHO": "https://www.cepea.esalq.usp.br/br/indicador/milho.aspx",
}


async def scrape_cepea_prices() -> dict:
    """
    Scrape CEPEA indicator pages for commodity prices.
    Returns dict with scrape results summary.
    Falls back gracefully on errors — logs warning and skips.
    """
    supabase = get_supabase()
    results = {"scraped": 0, "failed": 0, "skipped": 0}

    # Fetch active regions from DB
    regions_resp = supabase.table("market_regions").select("*").eq("is_active", True).execute()
    regions = regions_resp.data or []

    for commodity_type, url in CEPEA_URLS.items():
        try:
            async with httpx.AsyncClient(timeout=30.0) as client:
                response = await client.get(url, headers={
                    "User-Agent": "Mozilla/5.0 (compatible; AgroIntelBot/1.0)"
                })
                response.raise_for_status()

            soup = BeautifulSoup(response.text, "html.parser")
            price_text = _extract_indicator_price(soup)

            if price_text is None:
                logger.warning(f"Could not extract price from {url}")
                results["failed"] += 1
                continue

            price_value = _parse_brl_price(price_text)
            today = date.today().isoformat()

            # Save for each region of this commodity type
            commodity_regions = [r for r in regions if r["commodity"] == commodity_type]
            for region in commodity_regions:
                try:
                    supabase.table("market_prices").upsert({
                        "region_id": region["id"],
                        "price_brl": price_value,
                        "date": today,
                        "scraped_at": datetime.utcnow().isoformat()
                    }, on_conflict="region_id,date").execute()
                    results["scraped"] += 1
                except Exception as e:
                    logger.error(f"Failed to upsert price for {region['name']}: {e}")
                    results["failed"] += 1

        except Exception as e:
            logger.error(f"Scraper error for {commodity_type}: {e}")
            results["failed"] += 1

    return results


def _extract_indicator_price(soup: BeautifulSoup) -> str | None:
    """Extract the main indicator price value from CEPEA page."""
    # CEPEA typically has the indicator in a span with specific class
    indicator = soup.find("span", class_="value")
    if indicator:
        return indicator.get_text(strip=True)
    # Fallback: look for table-based layout
    tables = soup.find_all("table")
    for table in tables:
        rows = table.find_all("tr")
        for row in rows:
            cells = row.find_all("td")
            if len(cells) >= 2:
                # First cell with a number-like pattern
                text = cells[-1].get_text(strip=True)
                if any(c.isdigit() for c in text):
                    return text
    return None


def _parse_brl_price(text: str) -> float:
    """Parse Brazilian price format '1.234,56' to float 1234.56."""
    cleaned = text.replace("R$", "").replace(" ", "").strip()
    cleaned = cleaned.replace(".", "").replace(",", ".")
    return float(cleaned)
