# Roadmap de Execução (Roadmap)

## Visão Geral
Roadmap detalhado (12 fases) para a construção do Software de Diagnóstico Rural Inteligente. Focado em entregas incrementais e validação constante.

## Marco 1: Fundação e Dados Reais

### Phase 1: Fundação do Sistema [x]
*   **Objetivo:** Setup do ambiente, banco de dados e autenticação.
*   **Entregas:**
    - [x] Projeto Next.js 15 inicializado.
    - [x] Conector Supabase e schema SQL (Fazendas, Proprietários).
    - [x] Módulo de Autenticação (Login/Cadastro).
*   **Verificação:** Login funcional e tabelas de fazenda acessíveis.
*   **Plans:** 3 plans
*   Plans:
    - [x] 01-01-PLAN.md — Monorepo root + Next.js 15 frontend with Shadcn/UI and Supabase client
    - [x] 01-02-PLAN.md — FastAPI backend with Poetry, JWT validation, and protected endpoints
    - [x] 01-03-PLAN.md — Supabase Auth login/register flow with route protection and dashboard

### Phase 2: Módulo de Preços (Commodity API)
*   **Objetivo:** Automatizar a cotação de Boi, Soja e Milho.
*   **Entregas:**
    - Worker Python (FastAPI/Scraper) para dados CEPEA/B3.
    - Endpoint de consulta de preços históricos e atuais.
    - Interface de ajuste de base regional (Basis Adjustment).
*   **Verificação:** Dashboard básico mostrando cotações reais do dia.

## Marco 2: O Motor de Cálculo

### Phase 3: Calculadora Financeira (v1 - Base)
*   **Objetivo:** Implementar fórmulas de VPL e TIR para uma única atividade inicial.
*   **Entregas:**
    - Motor financeiro em Python (numpy-financial).
    - Geração de DRE e Fluxo de Caixa simplificado (10 anos).
*   **Verificação:** Comparação de resultados com planilhas de referência.

### Phase 4: Especialização Pecuária
*   **Objetivo:** Simulação de gado (Corte, Recria, Engorda).
*   **Entregas:**
    - Modelagem de carga animal (UA/ha) e lotação.
    - Planejamento de abate e compra de reposição.
    - Custos de reforma de pasto.
*   **Verificação:** Simulação de ciclo de pecuária com rentabilidade calculada.

### Phase 5: Especialização Agrícola (Milho/Soja)
*   **Objetivo:** Simulação de lavouras de grãos.
*   **Entregas:**
    - Calculadora de custo de produção por hectare.
    - Modelagem de produtividade (Yield) por safra/safrinha.
*   **Verificação:** Projeção de safra de soja/milho integrada ao fluxo de caixa.

### Phase 6: Integração Multi-Atividade (v2)
*   **Objetivo:** Unificar Pecuária e Agricultura no mesmo fluxo.
*   **Entregas:**
    - Fluxo de Caixa consolidado (MIX total).
    - Sinergias (ex: pastagem no milho safrinha).
*   **Verificação:** Um único relatório financeiro para uma fazenda mista.

## Marco 3: Inteligência e Automação

### Phase 7: Motor de Otimização (IA/MILP)
*   **Objetivo:** IA sugerindo a melhor alocação de atividades.
*   **Entregas:**
    - Algoritmo de otimização (PuLP) integrado ao backend.
    - Funcionalidade: "Dado R$ X, qual o melhor cenário de lucro?"
*   **Verificação:** Sugestões coerentes de mix baseadas em restrições.

### Phase 8: Extração Doc-to-Data (OCR/IA)
*   **Objetivo:** Automatizar o preenchimento de dados geográficos.
*   **Entregas:**
    - Módulo de upload para Matrículas e CAR.
    - Processamento via Gemini/GPT-4o para extrair áreas úteis e reservas.
*   **Verificação:** Dados extraídos preenchendo automaticamente o formulário.

### Phase 9: Insights Narrativos (IA)
*   **Objetivo:** Traduzir números em recomendações de texto.
*   **Entregas:**
    - Geração de texto analítico resumindo a viabilidade do cenário.
    - Chat interativo para "perguntar sobre o relatório".
*   **Verificação:** Relatórios que trazem conclusões estratégicas escritas.

## Marco 4: Entrega Premium

### Phase 10: Dashboard de Sensibilidade e Estresse
*   **Objetivo:** Visualização avançada de riscos.
*   **Entregas:**
    - Matriz de sensibilidade (Preço vs. Custo).
    - Gráficos de cenários Comparativos (Otimista vs. Pessimista).
*   **Verificação:** Impactos de variações de mercado visíveis visualmente.

### Phase 11: Exportação de Relatórios Alpha
*   **Objetivo:** Gerar documentos formatados para investidores.
*   **Entregas:**
    - Template de PDF profissional contendo todos os indicadores.
    - Resumo executivo e gráficos de alta qualidade.
*   **Verificação:** PDF exportado pronto para entrega ao cliente final.

### Phase 12: Polimento Final e Lançamento
*   **Objetivo:** Correções de bugs e UX premium.
*   **Entregas:**
    - Refatoração de UI/UX baseada em feedback de teste.
    - Testes de estresse de performance (RN1.1).
*   **Verificação:** Sistema rápido, estável e visualmente impecável.

---
*Roadmap gerado em: 02/04/2026*
