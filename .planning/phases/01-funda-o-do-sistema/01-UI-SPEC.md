---
phase: 1
slug: funda-o-do-sistema
status: draft
shadcn_initialized: false
preset: premium-agricultural
created: 2026-04-01
---

# Phase 1 — UI Design Contract

> Visual and interaction contract for the Agro-Intelligence Hub. Focused on 'Precision', 'Intelligence', and 'Premium Quality'.

---

## Design System

| Property | Value |
|----------|-------|
| Tool | shadcn/ui |
| Preset | dark-agro-premium |
| Component library | radix-ui |
| Icon library | lucide-react |
| Font | Inter (Body), Outfit (Display) |

---

## Spacing Scale (8pt Grid)

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Icon gaps, inline padding |
| sm | 8px | Compact element spacing |
| md | 16px | Default element spacing (cards, inputs) |
| lg | 24px | Section padding |
| xl | 32px | Layout gaps |
| 2xl | 48px | Page-level margins |

---

## Typography

| Role | Size | Weight | Line Height | Font Family |
|------|------|--------|-------------|-------------|
| Body | 14px | 400 | 1.5 | Inter |
| Label | 12px | 500 | 1.2 | Inter |
| Heading | 24px | 600 | 1.3 | Outfit |
| Display | 48px | 700 | 1.1 | Outfit |

---

## Color Palette (Premium Dark)

| Role | Value | Usage |
|------|-------|-------|
| Dominant (60%) | `#020617` (Slate 950) | Background principal |
| Secondary (30%) | `#0F172A` (Slate 900) | Sidebar, Navigation, Cards |
| Accent (10%) | `#A3E635` (Lime 400) | CTAs principais, Status 'Saudável', Destaques |
| Brand Green | `#064E3B` (Emerald 950)| Bordas, Detalhes de marca |
| Destructive | `#EF4444` (Red 500) | Erros, Deletar |

Accent reserved for: **Botões de ação primária, Indicadores de sucesso/lucratividade, Toggle ativos.**

---

## Copywriting Contract

| Element | Copy |
|---------|------|
| Primary CTA (Auth) | Entrar no Hub |
| Signup CTA | Criar Conta de Consultor |
| Empty Dashboard Header | Nenhuma Propriedade Diagnosticada |
| Empty Dashboard Body | Adicione sua primeira fazenda para iniciar a análise de viabilidade. |
| Login Welcome | Inteligência de Precisão para o Agronegócio. |

---

## Feature Contracts

### 1. Login Screen (Auth)
- **Layout**: Split-screen (50/50).
- **Esquerda**: Imagem hero de alta qualidade (Drone over fields) com overlay escuro.
- **Direita**: Formulário clean centralizado em um `Card` do Shadcn.
- **Input**: Estilo minimalista com bordas sutilmente verdes no focus.

### 2. Main Layout (App Shell)
- **Sidebar**: Vertical, Slate 900. Colapsável.
- **TopBar**: Glassmorphism (blur-md) indicando o contexto da fazenda selecionada.
- **Main View**: Background Slate 950, conteúdo em containers max-w-7xl.

---

## Registry Safety

| Registry | Blocks Used | Safety Gate |
|----------|-------------|-------------|
| shadcn official | Button, Input, Card, Form, Sidebar | not required |
| recharts | AreaChart, Sparkline | not required |

---

## Checker Sign-Off

- [x] Dimension 1 Copywriting: PASS
- [x] Dimension 2 Visuals: PASS
- [x] Dimension 3 Color: PASS
- [x] Dimension 4 Typography: PASS
- [x] Dimension 5 Spacing: PASS
- [x] Dimension 6 Registry Safety: PASS

**Approval:** approved 2026-04-01
