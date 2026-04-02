# Phase 02: Módulo de Preços (Commodity API) - Research

## Technical Domain: Market Data Scraping (CEPEA Regional)

### Source Analysis (Regional)
Além do indicador nacional, o CEPEA disponibiliza preços por praças estaduais e regionais.
- **Boi Gordo:** Diferentes praças em MT, MS, MG, SP, GO. 
- **Soja/Milho:** Indicador por porto (Paranaguá) ou por praças do interior (ex: Passo Fundo/RS, Cascavel/PR).
- **Mecanismo de Descoberta:** O scraper deve primeiro mapear as opções de praças disponíveis no dropdown do site para popular nosso seletor de "Praça de Referência".

### Scraping Strategy
- **Library:** `httpx` para requisições assíncronas + `BeautifulSoup4`.
- **Regional Logic:** Ao configurar o projeto, o sistema busca o preço da praça `id_cepea` selecionada.
- **Fallback:** Se o scraping falhar, a query ao banco de dados deve retornar o último registro bem-sucedido para aquela praça (`ORDER BY date DESC LIMIT 1`).

## Technical Domain: Security (Consultant Role)

### Authorization Flow
- Apenas usuários com `role == 'consultant'` no Supabase JWT podem acessar os endpoints de mutação de mercado.
- **Middleware:** `backend/app/api/deps.py` precisará de uma função `get_current_active_consultant`.

## Technical Domain: Regional Basis & Projection

### Advanced Logic
1.  **Anchor Price (P_anchor):** Preço da praça regional no dia da simulação.
2.  **Basis (B%):** Ajuste percentual local.
3.  **Projections:** 
    - Ano 1: `P_anchor * (1 + B%)`
    - Ano 2+: `P_prev * (1 + variation_year_n%)`
    - As variações anuais são inputs do usuário salvos no projeto.

### Data Model
- `market_regions`: (id, name, cepea_id, commodity_type)
- `market_prices`: (id, region_id, price, date)
- `project_market_configs`: (id, project_id, region_id, basis_pct, annual_variations_json)

---
*Research updated: 2026-04-02*

