import httpx
import asyncio
import re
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

BROWSER_USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
    "AppleWebKit/537.36 (KHTML, like Gecko) "
    "Chrome/120.0.0.0 Safari/537.36"
)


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
            async with httpx.AsyncClient(timeout=30.0, follow_redirects=True) as client:
                response = await client.get(url, headers={
                    "User-Agent": BROWSER_USER_AGENT
                })
                response.raise_for_status()

            soup = BeautifulSoup(response.text, "html.parser")
            price_text = _extract_indicator_price(soup)

            if price_text is None:
                logger.warning(f"Could not extract price from {url}")
                results["failed"] += 1
                continue

            price_value = _parse_brl_price(price_text)
            logger.info(f"Scraped {commodity_type}: R$ {price_value} from {url}")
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
    """Extract the main indicator price value from CEPEA page.

    The CEPEA indicator pages use tables with id "imagenet-indicador*" where:
    - Cell 0: date (DD/MM/YYYY)
    - Cell 1: price in BRL (Brazilian format, e.g. "358,90")
    - Cell 2-3: percentage variations
    - Cell 4: USD equivalent

    Tries multiple selectors in order of specificity:
    1. table#imagenet-indicador* td[1] — primary indicator table, second cell
    2. table#imagenet-indicador* — scan for R$ or Brazilian number pattern
    3. table.tabela-indicador td — class-based fallback
    4. div.indicador-valor — div-based fallback
    5. Generic regex scan of all text nodes for R$ or Brazilian number pattern
    """
    brl_pattern = re.compile(r"R\$\s*[\d.,]+")
    # Brazilian number: digits with optional dot thousands separator and comma decimal
    brazilian_number = re.compile(r"^[\d.]+,\d{2}$")

    # Strategy 1: table with id "imagenet-indicador*" — second cell is the price
    indicator_tables = soup.find_all("table", id=re.compile(r"imagenet-indicador"))
    for table in indicator_tables:
        cells = table.find_all("td")
        if len(cells) >= 2:
            # Cell at index 1 is the BRL price
            price_cell = cells[1].get_text(strip=True)
            if brazilian_number.match(price_cell):
                return price_cell

    # Strategy 2: scan imagenet tables for R$ pattern
    for table in indicator_tables:
        cells = table.find_all("td")
        for cell in cells:
            text = cell.get_text(strip=True)
            if brl_pattern.search(text):
                return text

    # Strategy 3: table with class "tabela-indicador"
    class_tables = soup.find_all("table", class_="tabela-indicador")
    for table in class_tables:
        cells = table.find_all("td")
        for cell in cells:
            text = cell.get_text(strip=True)
            if brl_pattern.search(text):
                return text

    # Strategy 4: div with class "indicador-valor"
    div_valor = soup.find("div", class_="indicador-valor")
    if div_valor:
        text = div_valor.get_text(strip=True)
        if brl_pattern.search(text):
            return text

    # Strategy 5: generic regex scan of all text nodes
    all_text = soup.get_text(separator="\n")
    for line in all_text.split("\n"):
        line = line.strip()
        match = brl_pattern.search(line)
        if match:
            price_str = match.group()
            if re.search(r"\d", price_str):
                return line

    return None


def _extract_date(soup: BeautifulSoup) -> str | None:
    """Extract the quote date from the CEPEA indicator page.

    Looks for date patterns like DD/MM/YYYY near the indicator table.
    Returns ISO format date string or None.
    """
    date_pattern = re.compile(r"(\d{2}/\d{2}/\d{4})")
    indicator_tables = soup.find_all("table", id=re.compile(r"imagenet-indicador"))
    for table in indicator_tables:
        text = table.get_text(separator=" ")
        match = date_pattern.search(text)
        if match:
            parts = match.group(1).split("/")
            return f"{parts[2]}-{parts[1]}-{parts[0]}"

    # Fallback: scan page text for date near price
    all_text = soup.get_text(separator="\n")
    for line in all_text.split("\n"):
        match = date_pattern.search(line.strip())
        if match:
            parts = match.group(1).split("/")
            return f"{parts[2]}-{parts[1]}-{parts[0]}"

    return None


def _parse_brl_price(text: str) -> float:
    """Parse Brazilian price format to float.

    Handles formats like:
    - "358,90" (bare Brazilian number from CEPEA tables)
    - "R$ 1.234,56" (with prefix)
    - "R$ 2.567,89 por saca" (with extra text)
    """
    # Try R$ prefix first
    match = re.search(r"R\$\s*([\d.,]+)", text)
    if match:
        price_str = match.group(1)
    else:
        # Extract Brazilian number pattern: digits.digits,digits
        match = re.search(r"([\d.]+,\d{2})", text)
        if match:
            price_str = match.group(1)
        else:
            # Last resort: strip non-numeric (except . and ,)
            price_str = re.sub(r"[^\d.,]", "", text)

    # Convert Brazilian format: remove thousands separator (.), swap decimal (,) -> (.)
    cleaned = price_str.replace(".", "").replace(",", ".")
    return float(cleaned)


async def clean_fake_test_data() -> int:
    """Remove fake test data from market_prices table.

    Deletes rows where price_brl = 1234.56 (the fake test value).
    Returns the count of deleted rows.
    """
    supabase = get_supabase()
    try:
        result = supabase.table("market_prices").delete().eq("price_brl", 1234.56).execute()
        deleted = len(result.data) if result.data else 0
        if deleted > 0:
            logger.info(f"Cleaned {deleted} fake test row(s) with price_brl=1234.56")
        return deleted
    except Exception as e:
        logger.error(f"Failed to clean fake test data: {e}")
        return 0


if __name__ == "__main__":
    # Configuração básica de log para teste manual
    logging.basicConfig(level=logging.INFO)
    print("Iniciando coleta CEPEA...")
    asyncio.run(scrape_cepea_prices())
    print("Limpando dados falsos de teste...")
    deleted = asyncio.run(clean_fake_test_data())
    if deleted:
        print(f"Removidas {deleted} linha(s) falsa(s).")
    print("Coleta finalizada.")
