# Pesquisa de Stack Tecnológica (2025/2026)

## Visão Geral
O projeto exige um ecossistema híbrido que una a agilidade do desenvolvimento web moderno com a robustez estatística do Python para cálculos agro-financeiros.

## Recomendação de Stack

### 1. Frontend & Web (Interface)
- **Next.js 15 (App Router):** Padrão ouro para interfaces reativas e performáticas.
- **TailwindCSS + Shadcn/UI:** Para uma interface premium, limpa e profissional ("White and Green").
- **Recharts / Tremor:** Visualização de dashboards financeiros, sensibilidade e fluxo de caixa.

### 2. Backend & Dados
- **Supabase (PostgreSQL):** Banco de dados relacional robusto. Uso da extensão **PostGIS** para dados geoespaciais das fazendas.
- **FastAPI (Python 3.12+):** Para o motor de cálculo e integração com IA. Python é essencial para as bibliotecas agronômicas e financeiras.

### 3. Engine de Simulação e Finanças
- **numpy-financial:** Cálculos de VPL (NPV), TIR (IRR) e Payback.
- **pandas:** Manipulação de séries temporais de preços e geração de DRE/Fluxo de Caixa.
- **PuLP / Pyomo:** Motores de otimização linear para o "Mix de Atividades" (Otimização de Portfólio Rural).
- **PCSE (Python Crop Simulation Environment):** Sugerido para simulações avançadas de produtividade de safras.

### 4. APIs e Dados de Mercado (Brasil)
- **brapi.dev:** Dados da B3 (Boi Gordo, Milho, Soja).
- **CEPEA Scraper:** Coleta diária de preços de referência (Esalq) via web scraping (BeautifulSoup/Pandas) ou coletores especializados.

### 5. Inteligência Artificial
- **Gemini 1.5 Pro / GPT-4o:** Extração de dados de documentos (Matrículas, CAR, Notas) via OCR/Multimodal.
- **CrewAI / LangChain:** Orquestração de agentes para análises narrativas e suporte à decisão.

## O que NÃO usar e Por Quê
- **Firebase:** Menos flexível que Supabase para consultas SQL complexas e dados geográficos.
- **Cálculos Financeiros no Frontend:** Riscos de inconsistência e performance. A "verdade matemática" deve residir no backend Python.
- **MongoDB:** Inadequado para sistemas financeiros que exigem integridade referencial rígida.

## Níveis de Confiança
- **Stack Web (Next/Supa):** Alta (95%)
- **Engine Python (FastAPI/Pandas):** Alta (98%)
- **APIs de Commodities:** Média (70% - Depende de estabilidade de scrapers/terceiros)

---
*Pesquisa realizada em 02/04/2026*
