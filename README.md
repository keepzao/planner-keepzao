# Chama

<p align="center">
  <img src="./public/wefit-favicon.png" alt="Chama" width="72" height="72" />
</p>

<h3 align="center">Solicitação de contato com entregador, sem ruído operacional.</h3>

<p align="center">
  <a href="https://github.com/keepzao/planner-keepzao">
    <img alt="Repository" src="https://img.shields.io/badge/GitHub-keepzao%2Fplanner--keepzao-181717?style=flat-square&logo=github" />
  </a>
  <a href="https://keepzao.github.io/planner-keepzao/">
    <img alt="GitHub Pages" src="https://img.shields.io/badge/demo-GitHub%20Pages-222?style=flat-square&logo=githubpages&logoColor=fff" />
  </a>
  <img alt="React" src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=111" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-3178C6?style=flat-square&logo=typescript&logoColor=fff" />
  <img alt="Vite" src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=fff" />
  <img alt="Tests" src="https://img.shields.io/badge/tests-Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=fff" />
</p>

## Sobre o projeto

**Chama** é um protótipo de produto para a operação fictícia **WeFind**. Ele resolve um ponto simples e crítico: quando uma loja precisa falar com o entregador de um pedido, o pedido de contato precisa chegar rápido, ficar rastreável e não misturar responsabilidades entre perfis.

O app separa a experiência em três jornadas independentes:

| Perfil | Rota | Objetivo |
| --- | --- | --- |
| Solicitante | `/solicitante` | Criar e revisar uma solicitação de contato para o entregador. |
| Entregador | `/entregador` | Receber solicitações, visualizar detalhes e marcar o contato como atendido. |
| Administrador | `/admin` | Acompanhar métricas, status, filtros, histórico e configuração do canal. |

A página inicial (`/`) funciona como uma escolha de perfil, mantendo as jornadas separadas, mas todas alimentadas pela mesma fonte de dados em memória.

Demo publicada:

```txt
https://keepzao.github.io/planner-keepzao/
```

## O que foi construído

- Fluxo do solicitante com formulário validado, revisão antes do envio, sucesso e página de resumo.
- Caixa de entrada do entregador com solicitações novas, pendentes e atendidas.
- Drawer de detalhes com timeline, telefones separados e ações contextuais.
- Admin com visão geral, lista filtrável, resumo operacional e configurações de canal.
- Store compartilhada em Zustand, refletindo mudanças em tempo real durante a sessão.
- Tema claro/escuro com persistência, transição visual e cuidado com `prefers-reduced-motion`.
- Design system estendido com logo animado, métricas, status, timeline, gráficos leves e botão de cópia.
- Testes unitários para formatação e regras centrais da store.

## Stack

| Camada | Tecnologias |
| --- | --- |
| Interface | React 19, TypeScript, Vite |
| Rotas | TanStack Router file-based |
| Estado | Zustand |
| Formulários | React Hook Form, Zod |
| UI | Tailwind CSS v4, shadcn/ui, Base UI, lucide-react |
| Motion | Framer Motion, tokens próprios de duração/easing |
| Feedback | Sonner, estados visuais, `aria-live` |
| Qualidade | Vitest, Biome, TypeScript strict |

## Regras de negócio

1. O solicitante cria uma solicitação com código do pedido, nome, telefone e mensagem.
2. O código do pedido é apenas referência; não há validação contra base externa.
3. Ao enviar, a store cria o registro e gera uma notificação simulada para o entregador.
4. Toda solicitação vai para um entregador mockado já associado à operação.
5. Uma solicitação só vira **Atendida** quando o entregador marca manualmente.
6. Solicitações atendidas permanecem visíveis, mudando apenas de estado.
7. O Admin reflete imediatamente qualquer mudança feita nas outras jornadas.
8. Telefones do solicitante e do entregador são campos diferentes e aparecem rotulados separadamente.

## Rotas principais

| Rota | Tela |
| --- | --- |
| `/` | Escolha de perfil |
| `/solicitante` | Criação da solicitação |
| `/solicitante/resumo/$id` | Resumo de uma solicitação criada na sessão |
| `/entregador` | Caixa de entrada do entregador |
| `/admin` | Visão geral da operação |
| `/admin/solicitacoes` | Lista completa com busca, filtros e detalhes |
| `/admin/resumo` | Indicadores, distribuição por status e atividade |
| `/admin/configuracoes` | Canal de notificação e simulação de teste |

## Arquitetura

```txt
src/
├── routes/                         # Declaração das rotas file-based
├── store/requests/                 # Fonte de verdade em memória
├── presentation/
│   ├── flows/
│   │   ├── solicitante/            # Jornada da loja
│   │   ├── entregador/             # Jornada do entregador
│   │   ├── admin/                  # Jornada administrativa
│   │   └── home/                   # Escolha de perfil
│   └── shared/                     # Componentes e builders compartilhados
├── design-system/                  # Extensões de UI, marca, motion e tema
├── components/ui/                  # Componentes base shadcn/ui
└── lib/                            # Formatadores e utilitários
```

O dado operacional vive em `src/store/requests`. Como a store é um singleton de módulo, trocar de rota não perde o estado durante a sessão. Recarregar a página reinicia a demonstração para o seed inicial, por decisão de escopo.

## Como rodar

Pré-requisitos:

- Node.js compatível com o projeto.
- npm, usado como package manager principal.

Instale as dependências:

```bash
npm install
```

Rode o ambiente local:

```bash
npm run dev
```

Abra:

```txt
http://localhost:3000
```

## Scripts úteis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o Vite em modo desenvolvimento na porta 3000. |
| `npm test` | Executa os testes unitários com Vitest. |
| `npm run build` | Gera o build de produção. |
| `npm run preview` | Serve o build gerado localmente. |
| `npm run check` | Roda verificação do Biome. |
| `npm run lint` | Roda apenas lint do Biome. |
| `npm run format` | Executa formatação com Biome. |

## Deploy

O deploy roda automaticamente pelo GitHub Actions em todo push para `main`.

O workflow em `.github/workflows/deploy-pages.yaml`:

- instala dependências com `npm ci`;
- executa `npm test`;
- gera o build com `npm run build`;
- usa `VITE_BASE_URL` com o nome do repositório para suportar GitHub Pages;
- cria `404.html` como fallback de SPA para rotas internas;
- publica o conteúdo de `dist/` no GitHub Pages.

## Testes

Os testes cobrem os pontos mais importantes da regra de negócio local:

- criação de solicitação pendente;
- geração de notificação simulada;
- separação entre telefone do solicitante e telefone interno do entregador;
- marcação de atendimento com timestamps;
- idempotência de visualização;
- cálculo de métricas;
- máscara de telefone brasileiro.

Arquivos principais:

- `src/store/requests/store.test.ts`
- `src/lib/format.test.ts`

## Decisões de produto

- **Sem backend:** a demonstração é intencionalmente client-side.
- **Sem autenticação:** o acesso por perfil é direto pelas rotas.
- **Sem persistência:** recarregar a página reinicia os dados mockados.
- **Sem push real:** a notificação é simulada dentro do app do entregador.
- **Um entregador mockado:** o foco está no fluxo de contato, não em roteamento logístico.

Essas escolhas mantêm o protótipo enxuto, testável e focado no problema central do case.

## Acessibilidade e experiência

O app foi pensado para funcionar bem em desktop e mobile, com:

- navegação por teclado;
- labels visíveis;
- estados vazios claros;
- feedback por toast e regiões anunciáveis;
- contraste em light/dark mode;
- motion discreto com respeito a `prefers-reduced-motion`;
- tabelas que viram cards no mobile.

## Documentação complementar

O arquivo [`regras.md`](./regras.md) registra decisões, hipóteses, limitações, modelo de dados, QA manual e evolução do produto ao longo da implementação.

## Status

Projeto publicado como case técnico em:

```txt
https://github.com/keepzao/planner-keepzao
```

O foco deste repositório é demonstrar clareza de produto, organização de UI, modelagem simples de estado compartilhado e execução cuidadosa em React com TypeScript.
