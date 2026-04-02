# Pesquisa de Armadilhas e Riscos (2025/2026)

## Visão Geral
Identificando os erros comuns no desenvolvimento de simuladores agro-financeiros no mercado brasileiro.

## Principais Riscos Identificados

### 1. Risco de Base (Basis Risk)
- **O que é:** Usar preços do CEPEA/B3 sem ajustar para a praça local e logística (frete).
- **Como detectar:** Simulações com margens irrealistas para regiões distantes dos polos de preço.
- **Prevenção:** Implementar campos de ajuste de base regional nas configurações de simulação.

### 2. Inconsistência Ambiental (CAR/INCRA)
- **O que é:** ~70% dos cadastros rurais possuem erros ou sobreposições que bloqueiam crédito e venda.
- **Como detectar:** Divergência entre área total da matrícula e área útil no CAR.
- **Prevenção:** Validação sistemática com bases SICAR/IBAMA e cruzamento com imagens de satélite.

### 3. Falta de Sinergia (Livestock + Crop)
- **O que é:** Ignorar a integração lavoura-pecuária (ILP/ILPF), tratando gado e grão como mundos isolados.
- **Como detectar:** O simulador não considera a melhora do pasto após a safra de milho ou soja.
- **Prevenção:** Criar estados de "Saúde do Solo" que transmitem dados de fertilidade entre os ciclos de simulação.

### 4. Alucinação de IA em Gráficos e Áreas
- **O que é:** IA extraindo metragens ou confrontantes incorretos de PDFs de baixa qualidade.
- **Como detectar:** Áreas extraídas que não fecham a conta com o CAR.
- **Prevenção:** Protocolo de verificação cruzada (Matrícula vs. CAR vs. SIGEF) com intervenção humana.

### 5. Dolarização vs. Inflação Nominal
- **O que é:** Commodities (Soja/Milho) atreladas ao USD, mas custos operacionais (diesel/mão de obra) no BRL.
- **Como detectar:** Cenários de rentabilidade que não consideram flutuação cambial (FX).
- **Prevenção:** Fluxos de caixa em dupla moeda (USD/BRL) e cenários de estresse cambial.

### 6. Desconsideração de Depreciação (CAPEX)
- **O que é:** Ignorar o custo de manutenção e reposição de frotas e benfeitorias.
- **Como detectar:** TIR/VPL inflado devido à falta de provisão para renovação de ativos.
- **Prevenção:** Tabelas de depreciação automática integradas ao inventário da simulação.

---
*Pesquisa realizada em 02/04/2026*
