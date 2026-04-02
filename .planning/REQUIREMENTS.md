# Requisitos Detalhados (Requirements)

## Visão Geral
Este documento define as funcionalidades obrigatórias e os critérios de aceitação para o software de diagnóstico e simulação rural. Os requisitos foram refinados após a pesquisa técnica inicial.

## Requisitos de Negócio (Business)

### 1. Motor de Simulação Financeira
*   **RB1.1:** Calcular DRE (Demonstrativo do Resultado do Exercício) projetado mensalmente por até 10 anos.
*   **RB1.2:** Projetar Fluxo de Caixa mensal considerando sazonalidade e investimentos.
*   **RB1.3:** Calcular indicadores de viabilidade: VPL (Valor Presente Líquido), TIR (Taxa Interna de Retorno) e Payback descontado.
*   **RB1.4:** Suporte a múltiplas culturas e atividades (Pecuária, Soja, Milho) no mesmo cenário.

### 2. Otimizador de Cenários (IA)
*   **RB2.1:** Sugerir mix ideal de atividades baseado em restrições de capital e área.
*   **RB2.2:** Análise de Sensibilidade (Estresse) para flutuações de preços de commodities.
*   **RB2.3:** Geração de relatórios explicativos (insights) via IA.

### 3. Integração de Dados
*   **RB3.1:** Coleta automática de preços CEPEA/B3 para Boi, Soja e Milho.
*   **RB3.2:** Input manual de preços regionais (Basis Adjustment).

### 4. Extração de Documentos (IA)
*   **RB4.1:** Extração automática de dados de Matrículas e CAR via OCR/IA.

## Requisitos Funcionais (System)

### 1. Interface Web
*   **RF1.1:** Dashboard de visualização de cenários comparativos.
*   **RF1.2:** Formulário de cadastro de propriedades e benfeitorias.
*   **RF1.3:** Editor de parâmetros de simulação (capacidade de pasto, custos de reforma, produtividade).

### 2. Backend (API)
*   **RF2.1:** API Rest para processamento de cálculos financeiros complexos (Engine Python).
*   **RF2.2:** Integração com Supabase Auth para controle de acesso (Consultores/Proprietários).

## Requisitos Não Metrológicos

### 1. Performance
*   **RN1.1:** Simulações de 10 anos devem ser processadas em menos de 5 segundos.

### 2. Segurança
*   **RN2.1:** Dados de fazendas devem ser isolados por usuário/organização.

## Critérios de Aceitação (UAT)
- [ ] O sistema calcula corretamente a TIR comparando com modelos em Excel validados.
- [ ] A IA sugere um mix de atividades que respeita o limite de capital inserido.
- [ ] O relatório exportado em PDF contém todos os indicadores financeiros acordados.

---
*Gerado em: 02/04/2026*
