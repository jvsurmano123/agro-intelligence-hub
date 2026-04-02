# Phase 02: Módulo de Preços (Commodity API) - Context

**Gathered:** 2026-04-02
**Status:** Ready for planning
**Source:** User Discussion (/gsd:discuss-phase 2)

<domain>
## Phase Boundary

Esta fase implementa o motor de inteligência de mercado do Agro-Intelligence Hub. O objetivo é desacoplar o preenchimento manual de preços das projeções financeiras, trazendo cotações reais via scraping (filtrado por praças regionais como Jaíba/MG ou Interior SP) e permitindo ajustes regionais ("Basis") por porcentagem.

### Entrega Final
- Worker Python que realiza scraping de preços diário filtrado por região (Praças Estaduais/Regionais CEPEA).
- API para consulta de preços atuais, históricos e lógica de projeção futura (Preço Base + Variação).
- Interface de configuração de "Basis" (%) integrada em cada Projeto/Fazenda com trava de permissão.

</domain>

<decisions>
## Implementation Decisions

### Market Integration
- **[LOCKED]** Fonte de Dados: Web Scraping do CEPEA/B3.
- **[LOCKED]** Moeda: Exclusivamente **Reais (BRL)**.
- **[LOCKED]** Commodities: Boi Gordo (Arroba), Soja (Saca), Milho (Saca).
- **[LOCKED]** **Geolocalização:** O scraping deve suportar a seleção de praças regionais (ex: MG, SP, MT). O usuário escolhe a praça de referência mais próxima.
- **[LOCKED]** Frequência: Atualização via Cron diário (Fallback: manter o último preço válido em caso de erro).

### Logic & Calculation
- **[LOCKED]** Regionalização (Basis): Ajuste definido em **Porcentagem (%)** sobre o preço da praça de referência escolhida.
- **[LOCKED]** Projeção Multi-Anual: Preço Atual + **Crescimento Anual (%) configurável pelo usuário**.
- **[LOCKED]** Herança: Novos projetos devem herdar automaticamente o Basis e as Variações do projeto/versão anterior da mesma fazenda.

### UI/UX
- **[LOCKED]** Localização: Escolha de Praça e Basis dentro da configuração de cada Projeto.
- **[LOCKED]** Segurança: Ajustes de mercado são visíveis apenas para **Consultores** (permissão de edição travada para usuários comuns).

### Technical Stack
- **the agent's Discretion:** Backend `MarketService` para gerenciar a normalização de preços regionais.
- **the agent's Discretion:** Middleware de segurança para validar o role do usuário antes de permitir `POST /market/config`.

</decisions>

<canonical_refs>
## Canonical References

### Backend
- `backend/app/api/deps.py` — Auth dependencies (Role check).
- `backend/app/models/market.py` — Schema com `region_id` e `commodity_id`.

### Frontend
- `frontend/app/dashboard/projects/[id]/settings` — Local onde as travas de mercado residirão.

</canonical_refs>

<specifics>
## Specific Ideas
- Implementar um seletor de "Praça de Referência" no formulário de projeto que exibe os estados disponíveis no CEPEA.

</specifics>

<deferred>
## Deferred Ideas
- Conversão automática para USD (Dólar) baseado em API do BACEN.
- Gráficos de tendência históricos (Fase 10).

</deferred>

---

*Phase: 02-market-data-basis*
*Context gathered: via discussion — confirmed by user*
