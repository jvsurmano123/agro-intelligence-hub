# Phase 02: Módulo de Preços (Commodity API) - Discussion Log

**Date:** 2026-04-02
**Phase:** 02 - Market Data Basis (Commodity API)
**Participants:** Antigravity (AI Architect), User (Visionary)

## Discussion History

### Q1: Data Integration Strategy (Scraping vs API)
- **Question:** How should we obtain market data? (Scraping, APIs, or Manual CSV?)
- **Decision:** **Scraping** directly from CEPEA/B3.
- **Rationale:** More flexibility and control over specific regional indicators without external API costs or dependency on 3rd party availability.

### Q2: Refresh Frequency vs On-Demand
- **Question:** Should we fetch on-demand or use a daily Cron job?
- **Decision:** **Daily Cron Job** with a database cache.
- **Rationale:** Better performance and reliability.
- **Fallback:** In case of scraping failure, the system must use the **last available price** from the cache to avoid breaking simulations.

### Q3: Regional Adjustments (Basis) type
- **Question:** Use absolute value (R$) or percentage (%) for Basis?
- **Decision:** **Percentage (%)**.
- **Rationale:** Standardizes the differential across different price levels (market standard for commodity basis relative to references like ESALQ).

### Q4: Historical Data & Projections
- **Question:** How to handle the "10-year projection"?
- **Decision:** Use the **Current Anchor Price** (from regional reference) and apply a **User-Configured Annual Variation (%)**.
- **Rationale:** Allows consultants to model "Optimistic" vs "Pessimistic" scenarios for price trends over the long term.

### Q5: UI/UX & Localization
- **Question:** Where should these settings reside?
- **Decision:** **Inside each Project/Version**, not globally.
- **Rationale:** Different farms or even different scenarios for the same farm may require different market assumptions (e.g., selling in a specific region).

### Q6: Regional Granularity
- **Question:** National indicator only or regional filtering?
- **Decision:** **Regionalized Scraping**.
- **Rationale:** The user must be able to select the closest regional center (e.g., Jaíba/MG or Interior SP) because "National Mean" doesn't reflect the farm's reality.

### Q7: Permissions & Security
- **Question:** Who can edit market sensitive data?
- **Decision:** **Consultants only**.
- **Rationale:** Prevents unauthorized or common users from altering financial assumptions of a property diagnostic.

### Q8: Measurement Units
- **Question:** Normalize units or use market standards?
- **Decision:** **Market Standards (@, Saca 60kg)**.
- **Rationale:** Aligns with how the producer and the market communicate (transparency).

### Q9: Data Inheritance
- **Question:** New versions/projects should start empty?
- **Decision:** **Auto-Inherit from previous version**.
- **Rationale:** Saves consultant time when iterating on different scenarios (v1, v2, v3) of the same property.

---
*GSD Audit Log generated: 2026-04-02*
