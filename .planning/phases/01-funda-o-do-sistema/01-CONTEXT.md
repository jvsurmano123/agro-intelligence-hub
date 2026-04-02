# Contexto da Fase: Phase 1: Fundação do Sistema

## Visão Geral
Esta fase estabelece os alicerces técnicos do **Agro-Intelligence Hub**. Criaremos um repositório monorepo dividindo Frontend (Next.js) e Backend (FastAPI), conectando ambos via Supabase para banco de dados e autenticação.

## Decisões Críticas e Gray Areas Resolvidos

### 1. Estrutura do Repositório (Monorepo)
*   `/frontend`: Projeto Next.js 15 (App Router, Tailwind, Shadcn/UI).
*   `/backend`: Projeto Python (FastAPI, Poetry/Pip, Motor financeiro).
*   *Motivo:* Facilidade de desenvolvimento local e deploy orquestrado, garantindo a separação total da lógica recomendada pelo usuário.

### 2. Fluxo de Autenticação (Next.js <-> Supabase <-> FastAPI)
*   **Next.js:** Gerencia o login/cadastro via Supabase Auth (E-mail/Senha).
*   **FastAPI:** Recebe o `Authorization: Bearer <JWT>` em cada request, valida via chave pública do Supabase e identifica o usuário.
*   *Motivo:* Segurança centralizada no Supabase mas com o Backend controlando o acesso aos dados reais e cálculos.

### 3. Modelagem de Dados e Infraestrutura
*   **Gerenciamento de Schema:** Utilizaremos o **Supabase MCP** (identificado nas ferramentas do assistente) para gerenciamento de migrations e execução de SQL diretamente.
*   **Backend:** Utilizaremos **Poetry** para gerenciamento de dependências Python.
*   **Frontend:** Desenvolvido puramente em **TypeScript** (Next.js 15).
*   **Padrão de API:** Troca de estado via **JSON**.

### 4. Estrutura de Pastas e Componentes
*   **Monorepo:** `/frontend` e `/backend`.
*   **UI:** **Shadcn/UI** como biblioteca principal de componentes.
*   Foco em dashboarding para visualização de relatórios financeiros complexos (Recharts).

## Requisitos de Implementação

### Frontend (Next.js)
- Setup inicial com TypeScript, ESLint e Prettier.
- Configuração de variáveis de ambiente (`.env.local`).
- Implementação de middleware para rotas protegidas.

### Backend (FastAPI)
- Estrutura de pastas modular (`/app`, `/api`, `/core`, `/models`).
- Integração com Supabase Python Client (opcional) ou acesso direto via SQL (preferencial para performance).
- Middleware de validação de CORS para aceitar requests do frontend.

### Banco de Dados (Supabase)
- Aplicação das migrações SQL iniciais.
- Configuração de RLS (Row Level Security) para garantir multi-tenant (usuários só acessam suas fazendas).

---
*Documento gerado em: 01/04/2026*
