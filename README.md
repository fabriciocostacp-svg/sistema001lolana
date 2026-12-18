# Lolana Laundry Hub — Dashboard Edition

Sistema de gestão para lavanderia: do recebimento da roupa na balança até a retirada, passando por lavagem, secagem e passadoria, com cupom impresso, aviso no WhatsApp e painel de faturamento.

<p align="center">
  <img src="public/lolana.png" alt="Lolana Lavanderia" width="200" />
</p>

> Esta é a versão mais completa do sistema. A versão inicial está em [lolana-laundry-hub](https://github.com/fabriciocostacp-svg/lolana-laundry-hub).


> **Sobre a demo online:** o banco de dados está no plano gratuito do Supabase, que pausa o projeto quando ele fica alguns dias sem uso. Se o login mostrar erro de conexão, a demo está pausada: veja as telas abaixo ou, para uma demonstração ao vivo, [fale comigo pelo LinkedIn](https://www.linkedin.com/in/fabricio-costa-b71b293a9).

---

## O problema

A lavanderia controlava pedidos em caderno: peso anotado à mão, sem saber quais peças estavam prontas, quem já tinha pago e quanto havia a receber. O sistema troca o caderno por um fluxo único no balcão, usado por mais de um funcionário, cada um com suas permissões.

## Telas

> Capturas feitas com **dados fictícios**.

| Dashboard | Pedidos |
|---|---|
| ![Dashboard com totais, faturamento e pedidos por etapa](docs/telas/dashboard.png) | ![Lista de pedidos com etapa, pagamento e ações](docs/telas/pedidos.png) |
| **Novo pedido com leitura da balança** | **Cupom do pedido** |
| ![Tela de novo pedido com campo de peso da balança](docs/telas/novo-pedido-balanca.png) | ![Cupom do pedido pronto para imprimir ou enviar no WhatsApp](docs/telas/cupom.png) |

## Funcionalidades

**Pedidos**
- Lançamento por peso, com leitura da balança em formato brasileiro (`3,25`, `1.234,56`, `3200` g)
- Acompanhamento por etapa: lavando, passando, secando e pronto
- Controle de pagamento e retirada (pago e retirado, retirado para pagar depois)
- Cupom do pedido para impressão, com CPF/CNPJ opcional
- Ao marcar como pronto, abre o WhatsApp do cliente com o aviso e o valor do pedido

**Gestão**
- Dashboard com total de clientes e pedidos, pedidos por etapa, faturamento recebido e valores a receber
- Cadastro de clientes (com preenchimento de endereço pelo CEP), serviços e preços
- Funcionários com permissões individuais: dar desconto, cobrar taxa, permitir pagamento posterior, acesso de administrador
- Exportação de backup em CSV

## Segurança

Como o sistema guarda dados pessoais de clientes, a segurança foi tratada no back-end, não só na interface:

- Login próprio dos funcionários feito em **Supabase Edge Functions**, com senhas em **bcrypt** e token de sessão
- **Limite de tentativas de login** por IP
- Operações sensíveis passam por uma API protegida (`secure-api`), que valida a sessão antes de acessar o banco
- CPF/CNPJ mascarado no cupom impresso e textos do cupom sanitizados com DOMPurify contra XSS
- Validação dos dados com Zod

## Tecnologias

| Camada | Tecnologias |
|---|---|
| Front-end | React, TypeScript, Vite, Tailwind CSS, shadcn/ui |
| Dados e estado | TanStack Query, Zustand, React Router |
| Back-end | Supabase (PostgreSQL, Edge Functions em Deno), bcrypt |
| Qualidade | ESLint, Vitest (testes de unidade) |

## Arquitetura

```
React (SPA)
  ├── TanStack Query ──► hooks por domínio (usePedidos, useClientes, useServicos, useFuncionarios)
  │                          │
  │                          ▼
  └────────────────► Supabase Edge Functions
                       ├── auth-login / auth-validate / auth-logout / auth-reset-password
                       ├── admin-funcionarios
                       └── secure-api ──► PostgreSQL (migrations versionadas em supabase/migrations)
```

## Como rodar localmente

Requisitos: Node.js 18 ou superior e um projeto no Supabase.

```bash
git clone https://github.com/fabriciocostacp-svg/sistema001lolana.git
cd sistema001lolana
npm install
cp .env.example .env   # preencha VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY
npm run dev
```

Para o banco: aplique as migrations de `supabase/migrations` e publique as funções de `supabase/functions` com a CLI do Supabase (`supabase db push` e `supabase functions deploy`).

Outros comandos: `npm run build`, `npm run lint`, `npm test`.

## Testes

As regras com mais chance de erro têm testes automatizados (Vitest):

- **Leitura da balança** (`src/lib/peso-balanca.test.ts`): quilos x gramas, vírgula e ponto, arredondamento e leituras inválidas
- **Mascaramento de dados pessoais** (`src/lib/pii-utils.test.ts`): CPF, CNPJ e telefone nunca aparecem completos

```bash
npm test
```

## Autor

**Fabricio Costa** — desenvolvedor web, [FL Conecta Digital](https://flconectadigital.com.br)
[LinkedIn](https://www.linkedin.com/in/fabricio-costa-b71b293a9) · [GitHub](https://github.com/fabriciocostacp-svg)
