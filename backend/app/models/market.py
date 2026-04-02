"""
Market Data Models — Supabase Table Descriptions

These models describe the database tables used for the market data module.
We use Supabase client directly (no ORM), so these are documentation-only.

Tables:
--------
1. market_regions
   - id: uuid (PK)
   - name: text (e.g., 'São Paulo (Capital)')
   - state_code: text (e.g., 'SP')
   - cepea_id: text (unique identifier for CEPEA scraping)
   - commodity: commodity_type enum ('BOI', 'SOJA', 'MILHO')
   - unit: text ('@' for arroba, 'sc60kg' for saca)
   - is_active: boolean
   - created_at: timestamptz

2. market_prices
   - id: uuid (PK)
   - region_id: uuid (FK -> market_regions)
   - price_brl: numeric(12,4)
   - date: date
   - scraped_at: timestamptz
   - UNIQUE(region_id, date)

3. project_market_configs
   - id: uuid (PK)
   - project_id: uuid
   - farm_id: uuid (FK -> farms)
   - region_id: uuid (FK -> market_regions)
   - commodity: commodity_type
   - basis_pct: numeric(8,4) — regional basis adjustment
   - annual_variations: jsonb — array of {year, variation_pct}
   - created_by: uuid (FK -> auth.users)
   - created_at: timestamptz
   - updated_at: timestamptz
   - UNIQUE(project_id, commodity)
"""
