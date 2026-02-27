CRUD Academia (Bun + Hono + TSX + CSS)

Este é um projeto de exemplo de CRUD para uma academia, construído com Bun, Hono, TSX e CSS puro, com suporte a tema claro e escuro.

O projeto inclui rotas para:

Usuários (/users)

Treinadores (/trainers)

Assinaturas (/subscriptions)

Pagamentos (/payments)

E uma página frontend mínima para testar todas as operações CRUD diretamente no navegador.

📂 Estrutura do projeto
crud-jvm/
├─ src/
│  ├─ index.tsx             # Entry point do servidor Hono
│  ├─ pages/
│  │  ├─ index.page.tsx     # Página principal TSX
│  │  └─ components/
│  │     ├─ layout.page.tsx # Layout HTML com data-theme
│  │     └─ layout.style.css # CSS base e tema
│  └─ routes/
│     ├─ user.routes.ts
│     ├─ trainer.routes.ts
│     ├─ subscription.routes.ts
│     └─ payment.routes.ts
├─ dist/                     # Arquivos compilados (JS, CSS)
├─ package.json
└─ README.md
⚡ Tecnologias

Bun
 – runtime super rápido para JavaScript/TypeScript

Hono
 – microframework web inspirado em Express/Koa

TypeScript + TSX – frontend dentro do projeto backend

CSS puro com custom properties – suporte a tema claro/escuro

Hot Reload – com bun run --hot para desenvolvimento rápido

🚀 Instalação

Clone o repositório:

git clone <seu-repo>
cd crud-jvm

Instale as dependências:

bun install
🏃 Rodando o projeto

Para iniciar o servidor com hot reload observando todas as páginas e componentes:

bun run --hot src/index.tsx --watch src/pages

Depois, abra no navegador:

http://localhost:3000
💻 Testando o CRUD

A página principal permite criar, listar, atualizar e deletar:

Users

Trainers

Subscriptions

Payments

Basta preencher os formulários e usar os botões Update e Delete em cada item.

🎨 Tema claro e escuro

O layout suporta tema dinâmico usando data-theme no <html>:

Light: html data-theme="light"

Dark: html data-theme="dark"

Você pode alternar dinamicamente via JavaScript:

function toggleTheme() {
  const html = document.documentElement;
  const current = html.getAttribute("data-theme");
  html.setAttribute("data-theme", current === "dark" ? "light" : "dark");
}
🧪 Testes

Os testes de API estão localizados na pasta tests/ e usam Bun Test:

bun test

Testa todas as rotas CRUD (/users, /trainers, /subscriptions, /payments)

Criação, leitura, atualização e exclusão de registros

🔧 Dicas

Use overflow-x: hidden no body para evitar scroll horizontal inesperado.

Defina html, body { height: 100%; } para garantir que min-height: 100vh funcione corretamente.

Para novos componentes, coloque-os dentro de src/pages/components/.

📄 Licença

MIT License © 2026