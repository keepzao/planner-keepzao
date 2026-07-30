# Chama — Regras, decisões e raciocínio

> Documento vivo. Criado no início da implementação e atualizado ao longo do trabalho.
> Produto: **Chama** — solicitação de contato com o entregador, da empresa fictícia **WeFind**.

---

## 1. Contexto e escopo

O **Chama** permite que um **operador de loja (solicitante)** peça contato com o
entregador de um pedido. O **entregador** recebe a solicitação como uma
notificação dentro do próprio app e sinaliza quando realizou o contato. O
**administrador** acompanha todas as solicitações, notificações e status.

Três experiências **separadas**, cada uma com sua própria rota — sem misturar
informação operacional dos três perfis numa mesma tela ou dashboard com abas:

- `/solicitante` — criar solicitação (simplicidade e rapidez)
- `/entregador` — receber e atender (prioridade e agilidade)
- `/admin` — acompanhar tudo (denso, mas escaneável)
- `/` — página neutra de escolha de perfil (identidade do Chama)

**Fora de escopo (explicitamente não implementado):** banco de dados,
persistência entre sessões, autenticação, mapa, rastreamento, avaliação,
integração externa, notificação real (push/SMS/WhatsApp reais).

---

## 2. Regras de negócio

1. A solicitação nasce no perfil **Solicitante** com: código do pedido, nome,
   telefone e mensagem para o entregador.
2. O **código do pedido** é apenas referência — não é validado contra nenhuma base.
3. Ao enviar, o sistema cria um registro real na store compartilhada e **gera
   imediatamente uma notificação simulada** para o entregador.
4. Toda solicitação já nasce direcionada ao **entregador mockado** associado à
   operação demonstrada (não há etapa de seleção de entregador).
5. Uma solicitação é considerada **atendida** somente quando o entregador aciona
   manualmente **"Marcar como atendida"**. Nesse momento grava-se `attendedAt`.
6. O item **permanece na lista** após atendido (não some) — muda apenas de estado.
7. A visão do **Admin** reflete qualquer mudança **imediatamente** (mesma fonte de
   verdade em memória).
8. Busca, filtros e métricas do Admin operam sobre os **registros reais** da store.

### Estados

| Valor interno | Rótulo na interface |
| ------------- | ------------------- |
| `pending`     | Pendente            |
| `attended`    | Atendida            |

---

## 3. Modelo de dados

```ts
enum RequestStatus {
  Pending  = 'pending',
  Attended = 'attended',
}

enum NotificationChannel {
  InAppPush = 'in-app-push', // push simulada dentro do app do entregador
}

interface ContactRequest {
  id: string
  orderCode: string
  requesterName: string
  requesterPhone: string        // telefone de quem PEDE o contato (loja)
  requesterMessage: string
  courierId: string
  courierName: string
  courierInternalPhone: string  // telefone INTERNO do entregador (operação)
  notificationChannel: NotificationChannel
  status: RequestStatus
  createdAt: string             // ISO
  attendedAt: string | null     // ISO ou null enquanto pendente
}
```

> **Regra crítica de dados:** `requesterPhone` (telefone do solicitante) e
> `courierInternalPhone` (telefone interno do entregador) são **campos distintos**
> e nunca são reutilizados um pelo outro. Na UI eles aparecem rotulados de forma
> inequívoca ("Telefone do solicitante" vs. "Telefone interno do entregador").

---

## 4. Serviço compartilhado (fonte de verdade)

As três experiências consomem a **mesma store em memória** durante a sessão.

- **Escolha:** Zustand. É a opção nomeada pelo briefing, tem footprint mínimo e
  oferece assinatura por seletor — o que torna trivial e performática a
  atualização imediata de métricas e a re-renderização granular.
- A store é um **singleton de módulo**: sobrevive à troca de rotas e é única para
  todos os perfis, sem provider extra na árvore.
- Comportamento garantido: Solicitante cria → aparece em Entregador e Admin →
  Entregador marca como atendida → Admin recebe o novo status na hora.

Nenhuma persistência: recarregar a página reinicia a store para o seed inicial
(uma solicitação pendente de exemplo, para a demonstração começar com conteúdo).

---

## 5. Arquitetura

Stack existente (base obrigatória, mantida):

- **Vite + React 19 + TypeScript**
- **TanStack Router** (file-based routing em `src/routes/`)
- **Tailwind CSS v4** + **shadcn/ui** (estilo `radix-nova`, base `taupe`) + **Base UI**
- **react-hook-form + zod** (formulários), **lucide-react** (ícones), **sonner** (toasts)
- **Biome** (lint/format), **npm** (package manager — `package-lock.json`)

Adições controladas (justificadas):

- **zustand** — store compartilhada (item 4).
- **framer-motion** — motion de layout/entrada-saída/reorder que CSS puro não faz
  bem. Interações simples (hover/press/focus) continuam em CSS/Tailwind.

Organização (segue as convenções do repositório):

```
src/
├── routes/                        # TanStack file-based (só declara path + página)
│   ├── index.tsx                  # /            → HomePage (seleção de perfil)
│   ├── solicitante/index.tsx      # /solicitante → SolicitantePage
│   ├── entregador/index.tsx       # /entregador  → EntregadorPage
│   └── admin/index.tsx            # /admin       → AdminPage
├── presentation/flows/<area>/pages/<Page>/  # páginas + componentes locais
├── store/useRequestsStore/        # store zustand + tipos + seed
├── design-system/                 # extensões nativas ao DS (tokens de motion, brand)
└── components/ui/                  # shadcn/ui existente (reutilizado)
```

Convenções seguidas: componentes em pasta própria (`index.tsx` + `types.ts` +
`styles.ts`), estilos com `tailwind-variants`/`cva`, `export` no fim do arquivo,
sem `any`, early-return, sem `useEffect` para estado derivado/fetch/eventos,
alias `#/*`. **Não** se toca em `src/scripts` nem `src/routes/xprints`.

---

## 6. Decisões de UX

- **Home**: primeira impressão forte, identidade do Chama (chama = fogo + "chamar"),
  três opções visualmente distintas, hover sofisticado, transição fluida.
- **Solicitante**: fluxo de um passo. Formulário curto, validação clara, estado de
  sucesso marcante que confirma "o entregador foi notificado" e permite recomeçar.
- **Entregador**: lista priorizada, uma ação principal por item ("Marcar como
  atendida"), transição de estado visível, empty state bem desenhado.
- **Admin**: densidade maior, mas elegante e escaneável. Métricas no topo, busca
  por código, filtro por status e por período, lista completa. No mobile a tabela
  vira cartões legíveis (nunca scroll horizontal de tabela).
- **Conteúdo**: textos reais em português, sem Lorem Ipsum, sem jargão técnico
  exposto ("Pendente"/"Atendida", "Solicitação enviada", etc.).

---

## 7. Canal de notificação

- **Decisão:** push **simulada dentro do app do entregador** (in-app). Reduz custo,
  evita expor o telefone pessoal do entregador e mantém a experiência centralizada.
- A notificação é gerada no ato da criação da solicitação e aparece no perfil do
  entregador (indicador + toast) — tudo simulado, sem serviço externo.
- O Admin exibe o canal em cada registro e tem uma seção de **configurações do
  canal** (visualização/ajuste do canal padrão das novas solicitações).
- **Hipótese documentada:** num produto real seria necessário validar adesão do
  entregador ao app, permissão de notificações e um **canal alternativo em caso de
  falha** (ex.: SMS/ligação com número mascarado). Aqui isso fica registrado como
  evolução futura, não implementado.

---

## 8. Acessibilidade

- HTML semântico, landmarks, headings hierárquicos.
- Labels visíveis em todos os campos; mensagens de erro específicas.
- Foco de teclado visível e navegação completa por teclado.
- Contraste adequado; áreas de toque confortáveis no mobile.
- Feedback para leitores de tela (`aria-live` em toasts/estado de sucesso e em
  mudanças de lista/métricas).
- Datas e telefones no formato brasileiro.
- `prefers-reduced-motion`: remove deslocamentos/escalas, preserva feedbacks
  essenciais (opacidade/cor).

---

## 9. Hipóteses

- H1 — Existe **um** entregador associado à operação demonstrada; toda solicitação
  vai para ele (briefing pede entregador mockado, sem seleção).
- H2 — O telefone interno do entregador é um número **da operação** (não pessoal),
  usado internamente; por isso pode aparecer para o Admin.
- H3 — "Atendida" = contato realizado, sinalizado manualmente pelo entregador.
- H4 — Seed inicial com 1 solicitação pendente é aceitável para a demonstração
  (evita começar numa tela vazia). Os empty states continuam acessíveis limpando/filtrando.
- H5 — Período/data do Admin filtra pela **data da solicitação** (`createdAt`).

---

## 10. Alterações de direção

- **Repositório-base inacessível → build sobre o template real (resolvido).**
  A tentativa inicial de clonar `WeLearn-Academy/planner-keepzao` retornou 404 e a
  clonagem autenticada falhou (403 / token sem acesso). Cheguei a preparar um plano
  de build do zero. O usuário então **clonou o repositório manualmente** na pasta, e
  a partir daí passei a construir **sobre o Design System real existente** (shadcn/ui
  `radix-nova`/`taupe` + Base UI + TanStack), como o briefing pede. Nenhuma troca de
  stack foi feita.

---

## 11. Limitações

- Sem persistência: recarregar reinicia a store (por design).
- Notificação é simulada; não há push/SMS/WhatsApp real.
- Um único entregador mockado; sem multi-entregador nem roteamento por pedido.
- Sem autenticação: qualquer perfil é acessível diretamente pela rota.
- Sem testes automatizados de integração ponta-a-ponta (QA manual documentado).

---

## 12. Pendências para alinhamento (Produto / Operações / Engenharia)

- **Produto:** política de reabertura/cancelamento de solicitação? SLA de resposta
  do entregador? O solicitante deve ver o status depois de enviar?
- **Operações:** origem real do telefone interno do entregador e regras de exposição
  desse dado para o Admin (LGPD).
- **Engenharia:** canal de notificação real + fallback em caso de falha; modelo de
  associação pedido → entregador; persistência e autenticação por perfil.

---

## 13. Extensões feitas no Design System

Todas as extensões usam os tokens existentes (cor, raio, tipografia) e parecem
nativas do sistema. Nenhum componente `src/components/ui/*` foi alterado.

**Tokens novos (em `src/styles.css`, light + dark):**

- `--success` / `--success-foreground` e `--warning` / `--warning-foreground`,
  registrados em `@theme inline` como `--color-success` / `--color-warning`. Dão
  semântica de status além do âmbar do `--primary`. É a única mudança em `styles.css`.

**Tokens de motion (`src/design-system/motion.ts`):**

- `Duration` (instant 120ms · fast 180ms · base 240ms · slow 360ms).
- `Ease` (`standard`, `entrance` easeOutExpo, `exit`) e `Spring` (`soft`, `snappy`).
- Variantes reutilizáveis: `fadeInUp`, `staggerContainer`, `listItem`, `pressable`.
- Prioridade a `transform`/`opacity`. `prefers-reduced-motion` tratado via
  `useReducedMotion` (framer-motion) e variantes `motion-safe:` do Tailwind.

**Componentes novos (`src/design-system/`):**

- `brand/ChamaLogo` — marca (chama em SVG) + wordmark, sobre `--primary`.
- `components/StatusPill` — pílula de status com ponto colorido (ping no pendente)
  e rótulo em cor neutra de alto contraste, sobre o `Badge`.
- `components/AnimatedNumber` — contador com spring (`useSpring`), sem `useEffect`;
  cai para número estático em reduced-motion.
- `components/Stat` — card de métrica (clicável = filtro) para o Admin.
- `components/AppShell` — casca comum das três experiências (voltar, marca, perfil,
  slot de ações) com transição de entrada de página.

## 14. Sistema de motion (resumo)

Motion sempre funcional, rápido e discreto. Onde aparece:

- entrada de página (AppShell) e do formulário/sucesso (AnimatePresence);
- seleção de perfil (stagger + hover com lift, glow e seta);
- hover/pressed/focus (CSS/Tailwind + `active:translate-y-px` do DS);
- validação de formulário (erro entra/sai com fade+slide, `AnimatePresence`);
- loading de envio (spinner + `aria-busy`) e transição para sucesso (check com spring);
- nova solicitação no entregador (destaque "Nova" temporário, ligado a notificação não lida);
- mudança para atendido (swap de ação → selo, `layout` reordena a lista);
- métricas (número animado), filtros (crossfade), toasts (sonner), estados vazios.

## 15. QA executado (manual)

Validado no browser, ponta a ponta:

1. Criar solicitação (código, nome, telefone mascarado BR, mensagem) — OK.
2. Estado de sucesso "Solicitação enviada" + "entregador foi notificado" — OK.
3. Solicitação aparece no Entregador (destaque "Nova") — OK.
4. "Marcar como atendida" → vira "Atendida às HH:MM", item preservado — OK.
5. Admin reflete o novo status (Pendentes 1→0, Atendidas 1→2) via navegação
   client-side (store compartilhada persiste entre rotas) — OK.
6. Busca por código (1 resultado) e filtro por status/período — OK.
7. Telefones distintos: solicitante (`requesterPhone`) ≠ interno do entregador
   (`courierInternalPhone`) em todas as telas — OK.
8. Estado sem resultados "Não encontramos solicitações com esses filtros" — OK.
9. Mobile (375px): tabela vira cards, sem scroll horizontal — OK.
10. Semântica/foco: labels, `output`/`aria-live`, `focus-visible`, `tel:` — OK.
11. `prefers-reduced-motion` respeitado (motion-safe / useReducedMotion).
12. `npm run build` OK, `biome check` limpo, sem erros no console.

> Observação: recarregar a página (F5) reinicia a store para o seed — por design
> (sem persistência). O compartilhamento entre perfis vale na navegação por links.

---

# Rodada 2 — logo animado, temas e profundidade

Evolução sobre a base existente (nada refeito do zero, regras de negócio intactas).

## 16. Logo animado `ChamaLogo`

- **Construção:** SVG + CSS puro (`src/design-system/brand/ChamaLogo/`), sem GIF,
  vídeo, canvas ou lib de animação. Três camadas de chama (teardrops aninhados:
  `outer`, `mid`, `core`) com animações independentes (`chamaOuter/Mid/Core`) em
  durações diferentes → deformação orgânica e "vida" constante. Glow via
  `radial-gradient` desfocado; 1–2 faíscas ocasionais (`chamaSpark`, janela curta
  de opacidade). Núcleo quente via `color-mix` com branco.
- **Referência (CodePen) adaptada, não copiada:** aproveitei a *ideia* de múltiplas
  camadas em movimento com intensidades diferentes; as formas, o timing, a paleta
  (âmbar do `--primary`) e a composição são originais e alinhados ao Chama.
- **Props:** `size`, `state`, `intensity`, `animated`, `ignite`, `ariaLabel`,
  `className`. **Estados:** `idle` (respiração), `hover` (mais intenso), `pressed`
  (compressão elástica), `loading` (mais ativo), `success` (expansão + brilho),
  `notification` (pulso curto). `ignite` = entrada "sendo acesa" (hero).
- **Temas:** cores derivam de `--primary`/`--glow`, então funciona em light e dark
  (no dark a marca vira luz/energia). Boa aparência **sem** animação (silhueta).
- **Onde é usado:** hero da home (grande, `ignite`, `intensity=high`), header
  (`size=20`, `intensity=low`, discreto), loading do envio (review → `state=loading`),
  sucesso do solicitante (`state=success`), header do entregador quando há novas
  (`state=notification`), rodapé de atendimento no detalhe (`success`), teste de
  notificação nas configurações (`notification`).
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` zera as animações,
  esconde faíscas e mantém a silhueta; feedback de estado só por opacidade/cor.

## 17. Light & Dark Mode

- **Tokens semânticos** (em `styles.css`, light + dark): além dos do shadcn, foram
  adicionados `--surface`, `--surface-2`, `--elevated`, `--border-interactive`,
  `--glow`, `--glow-strong` e sombras `--shadow-sm/-card/-pop`, todos registrados
  em `@theme inline` como `--color-*`. Status (`--success`/`--warning`) já existiam
  da rodada 1.
- **Dark aquecido:** neutros com matiz quente (~hue 66), nunca preto puro; superfícies
  em camadas (background < surface < card < elevated). Light preserva a linguagem
  quente e clara original.
- **`ThemeProvider`** (next-themes, já instalado) com `attribute="class"`,
  `defaultTheme="system"`, `storageKey="theme"`. **Anti-flash:** script inline no
  `index.html` aplica a classe antes da primeira pintura.
- **`ThemeToggle`** acessível (label, teclado, sol/lua animados). Usa a **View
  Transitions API** para um reveal espacial circular a partir do botão, com
  **fallback** simples (troca direta) quando não há suporte ou em reduced-motion.

## 18. Páginas internas criadas

- **Solicitante:** fluxo em etapas — Preenchimento → **Revisão** (código, nome,
  telefone, mensagem, canal; "voltar e editar" / "confirmar e enviar") → Sucesso
  (com copiar código e "ver resumo"). Rota interna **`/solicitante/resumo/$id`**
  (resumo com timeline, lê a store por id; empty state se não existir).
- **Entregador:** caixa de entrada seccionada (**Novas / Pendentes / Atendidas**),
  item clicável (hover + foco) → **drawer de detalhe** (Sheet) com timeline, copiar
  telefone, ligar e marcar como atendida.
- **Admin:** sub-navegação por rotas (tabs deep-linkáveis) — **`/admin`** (Visão
  geral), **`/admin/solicitacoes`** (tabela + filtros + drawer), **`/admin/resumo`**
  (Resumo da operação) e **`/admin/configuracoes`** (canal + teste). Detalhe do
  admin em drawer com os dois telefones **explicitamente separados** e cópia de
  código/telefones.

## 19. Timeline

- Componente reutilizável `design-system/components/Timeline` + builder
  `presentation/shared/requestTimeline.ts`. Eventos: criada, notificação enviada,
  vista pelo entregador (`viewedAt`), atendida (`attendedAt`). Eventos sem
  timestamp aparecem como "Aguardando" (nunca como concluído).
- **Dado novo na store:** `viewedAt` + ação `markViewed` (registrado ao abrir o
  detalhe no entregador). É apenas um carimbo de tempo para a timeline — **não**
  altera regra de negócio.

## 20. Gráficos e métricas

- Extensões leves e temáveis, **sem lib pesada**: `Donut` (SVG, distribuição por
  status + % de atendimento) e `BarList` (barras animadas, distribuição por canal).
  Ambos com labels, valores, legenda, `role="img"` + `aria-label` (alternativa
  textual), animação curta e versões light/dark. `Stat`/`AnimatedNumber` (rodada 1)
  reusados. Resumo usa **apenas dados reais** da store.

## 21. Extensões do Design System (rodada 2)

Novos componentes (todos por composição sobre o DS existente, sem sistema paralelo):
`ChamaLogo`, `ThemeToggle`, `ThemeProvider`, `Timeline`, `Donut`, `BarList`,
`CopyButton`, `RequestDetailSheet` (sobre `Sheet`), `AdminShell` (tabs sobre `Link`),
`RequestMiniRow`, `RequestsSkeleton` (sobre `Skeleton`). Hook `useClipboard`.
Reutilizados: Button, Input, Textarea, Select, Field, Table, Badge, Empty, Popover,
Sheet, Switch, Skeleton, Sonner (Toaster), Tooltip-ready, Spinner, Card.

## 22. Motion (rodada 2)

- Tokens ampliados: `instant 100 · fast 160 · base 240 · slow 360 · expressive 480`;
  easings `standard / enter / exit / emphasized` + springs (`soft/snappy/gentle`).
- Aplicado em: entrada de páginas, troca de tema (View Transitions), form → revisão
  → sucesso, abrir/fechar detalhe, entrada de item, mudança de status (layout),
  métricas (contador), filtros (crossfade), reorganização de lista, tabs (underline),
  timeline, toasts, feedback de cópia, loading, empty states e estados do logo.
  Principalmente `transform`/`opacity`. CSS para interações simples.

## 23. Interações adicionais

Copy-to-clipboard com feedback + toast; toasts contextuais; confirmação antes de
enviar (etapa de revisão); skeletons; empty e no-results específicos; destaque de
registros recentes; contadores animados; indicador "ao vivo" na visão geral; feedback
ao salvar/alternar canal; prévia de notificação; deep links (rotas de detalhe/sub-abas);
"voltar" preservando contexto (drawers não desmontam a listagem/filtros).

## 24. QA da rodada 2 (verificado no browser)

Logo animado na home (camadas animando) e no header; estados do logo (loading no
envio, success no sucesso, notification no teste/entregador); **dark mode** com
superfícies quentes + persistência em localStorage + sem flash; etapa de revisão →
sucesso → resumo (deep link); detalhe do entregador (timeline + marcar atendida +
ligar); detalhe do admin (dois telefones separados + timeline + 3 cópias); cards de
métrica como filtro; busca/ordenação/limpar/skeleton; linha da tabela clicável;
Resumo da operação (donut, barras, atividade, pendências — dados reais);
Configurações (canal ativo, prévia, teste com toast de simulação). Console limpo,
`tsc` limpo (exceto erro pré-existente do template em `src/scripts`), `biome check`
limpo no código autoral, **build de produção OK**.
