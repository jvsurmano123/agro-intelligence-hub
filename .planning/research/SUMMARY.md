# Resumo Executivo da Pesquisa (Summary)

## Visão Geral do Ecossistema
O software **Agro-Intelligence Hub** deve ser uma plataforma de suporte à decisão que integra dados reais do campo (CAR/Matrículas), cotações dinâmicas de mercado (CEPEA/B3) e modelos de simulação preditiva.

## Principais Descobertas

### Stack e Arquitetura
- **Core:** Next.js (App Router) + Supabase + FastAPI (Python).
- **Motor:** Biblioteca `numpy-financial` para finanças e `PuLP/Pyomo` para otimização de portfólio (Mix de Atividades).
- **Dados:** Conexão automática com APIs de commodities (B3) e scrapers de CEPEA.

### Diferenciais Competitivos
- **Otimização de Cenários (IA):** Não apenas calcula, mas sugere a melhor alocação de hectares/capital baseado em risco e retorno.
- **Extração Doc-to-Data (IA):** Redução drástica do tempo de entrada de dados ao "ler" documentos rurais automaticamente.
- **Análise de Sensibilidade:** Matriz de estresse dinâmica para volatilidade de preços cruzados (Boi vs. Milho).

### Riscos e Armadilhas (Pitfalls)
- **Atenção ao Risco de Base:** É necessário permitir ajustes de preços regionais além do CEPEA.
- **Sinergias ILP/ILPF:** O simulador deve considerar a interação entre gado e grão (pastagem pós-safra).
- **Dolarização:** Fluxos de caixa devem prever cenários de variação cambial (USD/BRL).

## Conclusão de Pesquisa
A pesquisa confirma a viabilidade técnica da visão integrando Python para cálculos robustos e IA para automação de dados e insights narrativos. O próximo passo é detalhar os **REQUIREMENTS.md** com base nessas funcionalidades recomendadas.

---
*Pesquisa e Síntese finalizadas em 02/04/2026*
