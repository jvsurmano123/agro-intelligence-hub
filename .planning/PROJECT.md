# Software de Diagnósticos de Propriedades Rurais (Agro-Intelligence Hub)

## O que é este projeto?

Um ecossistema de inteligência para o agronegócio focado em diagnosticar a viabilidade operacional e financeira de propriedades rurais. O sistema permite analisar tanto decisões de compra (Due Diligence) quanto a otimização da produtividade atual, simulando diversos cenários de investimento e operação.

### Valor Central

Transformar dados brutos de campo e cotações de mercado em decisões estratégicas automáticas, calculando a melhor alocação de capital entre múltiplas atividades (pecuária, agricultura, confinamento) para maximizar o retorno e minimizar riscos.

## Contexto

O setor agropecuário carece de ferramentas que integrem rapidamente dados produtivos locais com realidades financeiras globais (commodities). Este software automatiza o trabalho de consultoria, permitindo simulações complexas "mês a mês" ao longo de anos, considerando inflação, reajustes de preços e sazonalidade.

## Requisitos

### Hipóteses Ativas

- [ ] **Interface de Dados (Front-end):** Formulários estruturados para input de dados de campo (área, benfeitorias, estoque, histórico).
- [ ] **Motor de Viabilidade (Core Engine):** Cálculo de capacidade produtiva, carga animal ideal, abate planejado e reforma de pastagens.
- [ ] **Módulo de Compra (Due Diligence):** Análise de caixa e produtividade baseada no cenário passado vs. potencial futuro.
- [ ] **Otimizador Multi-Atividade (IA):** Algoritmo que sugere o melhor mix (ex: 70% Pecuária, 30% Soja) baseado em capital, área e risco.
- [ ] **Integração de Mercados (API):** Busca automática de preços de commodities (B3, CEPEA) e custos de insumos na internet.
- [ ] **Simulador de Fluxo de Caixa:** Projeção mensal multi-anual com custos fixos/variáveis, folha de pagamento e investimentos (CAPEX).
- [ ] **Relatórios Avançados:** Dashboard gerencial, DRE, VPL, TIR e Análise de Sensibilidade.
- [ ] **Módulo de Extração (OCR/IA):** Leitura de documentos (notas, CAR, matrículas) para preenchimento automático.

### Fora de Escopo

- [ ] **Gestão Diária (ERP):** O foco é diagnóstico e projeção, não controle de estoque diário ou ponto de funcionários.
- [ ] **Offline de Campo:** Inicialmente os dados serão inseridos via web (front-end).

## Principais Decisões

| Decisão | Racional | Resultado |
|----------|-----------|-----------|
| **Foco em Simulador de Viabilidade** | Diferenciação de ERPs comuns que focam no passado. O sistema foca no futuro (decisão). | — Pendente |
| **Integração de APIs de Preço** | Reduz o erro de preenchimento manual e garante realismo nos cálculos. | Validated in Phase 2: CEPEA scraper, MarketService, MarketBar widget |
| **Multi-Atividade Simultânea** | Reflete a realidade das fazendas brasileiras que combinam boi e grão. | — Pendente |

## Evolução

Este documento será atualizado a cada transição de fase e conclusão de marco.

**Após cada marco:**
1. Os requisitos foram validados? -> Mover para Validated.
2. Surgiram novos requisitos? -> Adicionar em Active.
3. Decisões a registrar? -> Adicionar em Key Decisions.

---
*Atualizado em: 02 de Abril de 2026 — Phase 2 gap closure complete, all UAT issues resolved*
