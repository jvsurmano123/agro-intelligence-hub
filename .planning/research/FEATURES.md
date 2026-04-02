# Pesquisa de Funcionalidades e Requisitos (2026)

## Visão Geral
Pesquisa das funcionalidades críticas e diferenciais para softwares de gestão e diagnóstico rural (Buy/Sell, Viabilidade e Otimização).

## Categorização das Funcionalidades

### 1. Table Stakes (Obrigatórias)
*   **Avaliação de Terra e Due Diligence:** Integração geoespacial automática com bases governamentais (CAR, INCRA, SIGEF) para verificação de limites e conformidade ambiental.
*   **Decomposição de Valor por Uso:** Cálculo automático do valor da propriedade baseado no mix de áreas (pastagem, lavoura, reserva legal e infraestrutura).
*   **Indicadores Financeiros de Viabilidade:** VPL (Valor Presente Líquido), TIR (Taxa Interna de Retorno), Payback e ROI automáticos.
*   **Sincronização de Commodities:** Integração básica com CEPEA e B3 para preços de @ do boi, soja e milho.
*   **Relatórios Básicos:** Dashboard gerencial com DRE projetado e Fluxo de Caixa mensal/anual.

### 2. Diferenciais (2026 / IA-Powered)
*   **Motor de Otimização de Mix (IA):** Recomendador que sugere a melhor alocação de hectares/capital baseado em rentabilidade vs. risco (ex: 70% Pecuária, 30% Lavoura).
*   **Extração Doc-to-System (IA):** Uso de LLMs (Gemini/GPT-4o) para ler matrículas de imóveis, recibos de CAR e notas fiscais, preenchendo o diagnóstico automaticamente.
*   **Análise de Sensibilidade Dinâmica:** Matriz de estresse que simula impactos de variações de preços cruzadas (ex: alta de 10% no milho + queda de 5% no boi).
*   **Narrativa Analítica:** Geração de relatórios explicativos em texto ("insights") para suporte à decisão, traduzindo números em recomendações estratégicas.

### 3. Anti-features (Fora de Escopo Deliberado)
*   **ERP Operacional Diário:** Focar em estratégia e diagnóstico, não em controle de estoque de vacinas ou pontos de funcionários.
*   **Telemetria em Tempo Real:** Evitar gestão de frotas via GPS ou processamento de imagens de drone NDVI (NDVI != Viabilidade Financeira).
*   **Gestão de RH:** Focar em "folha de pagamento projetada", não em gestão de benefícios e férias.
*   **Marketplace de Commodities:** Evitar compra e venda direta de ativos (Trading).

## Complexidade e Dependências Técnicas
- **Alta:** Motor de Otimização (MILP integral x IA).
- **Média:** Extração OCR (depende da qualidade dos documentos legados).
- **Crítica:** Precisão dos modelos de produtividade por atividade.

---
*Pesquisa realizada em 02/04/2026*
