# Pesquisa de Arquitetura e Fluxo de Dados (2026)

## Visão Geral
Estrutura modular para um sistema agro-financeiro inteligente, garantindo independência entre o motor de cálculo, a IA e a interface web.

## Estrutura Recomendada

### 1. Componentes (Arquitetura)
*   **Web Portal (Next.js / TypeScript):** Dashboard interativo, visualização de cenários, formulários de "estresse de dados" e upload de documentos para extração via IA.
*   **Backend Orchestrator (FastAPI / Python):** Orquestra a comunicação entre o banco de dados (Supabase/Postgres), o motor de simulação e os serviços da API.
*   **Engine de Otimização (Python / PuLP):** Utiliza Programação Linear Inteira Mista (MILP) para resolver o problema de "Mix de Atividades", calculando a melhor alocação de hectares e capital para maximizar o VPL ou minimizar o risco.
*   **Pricing Integration Worker:** Worker assíncrono que coleta dados CEPEA (Esalq) e B3 (via `brapi`), mantendo um cache atualizado para as simulações.
*   **IA Layer (Gemini Pro/Vision + CrewAI):**
    *   **Extração:** Leitura de CAR (Cadastro Ambiental Rural) e Matrículas para automação da entrada de capacidade física da fazenda.
    *   **Análise Narrativa:** Tradução automática de simulações numéricas em relatórios executivos em linguagem natural.

### 2. Fluxo de Dados (Data Flow)
1.  **Ingestão:** Usuário faz upload de documentos (PDF/Notas) -> IA extrai dados estruturados.
2.  **Sincronização:** O sistema busca os preços mais recentes das commodities (Boi, Soja, Milho) no cache local.
3.  **Processamento:** O motor de otimização processa os cenários baseados em capital, área e restrições de risco (YIELD vs RISK).
4.  **Enriquecimento:** Os resultados financeiros são convertidos em narrativas analíticas pela IA ("O cenário X é mais viável devido à projeção de alta do milho...").
5.  **Saída:** Dashboard visual + Exportação de Relatório PDF completo (DRE, VPL, TIR, Sensibilidade).

### 3. Ordem de Construção (Build Order)
1.  **Fundação:** Banco de dados (Fazendas/Atividades) e CRUD básico no Next.js/Supabase.
2.  **Pricing API:** Automatização da coleta de preços diários CEPEA/B3.
3.  **Financial Calculator (v1):** Implementação base das fórmulas de VPL, TIR e Fluxo de Caixa.
4.  **Simulation Engine (v2):** Lógica de otimização multi-atividade (LP Solver).
5.  **IA & UX Avançado:** Extração via OCR e geração de análises automáticas.
6.  **Reporting:** Dashboards finais e exportação estruturada.

---
*Pesquisa realizada em 02/04/2026*
