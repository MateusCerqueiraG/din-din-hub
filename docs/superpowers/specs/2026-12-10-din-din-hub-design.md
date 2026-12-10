# DIN DIN hub — Design (Marco 1)

> Data: 2026-12-10 · Autor: Mateus Cerqueira (@MateusCerqueiraG)

## Intenção e porquê

**DIN DIN hub** é um app **de PC open source** de inteligência financeira, focado no
mercado **brasileiro**. O usuário informa um valor, escolhe um tipo de investimento
(CDB, Tesouro, LCI/LCA, poupança…), e vê quanto rende ao longo do tempo — com aporte
mensal, juros compostos, comparação entre opções e, principalmente, **rendimento
líquido** (descontando IR, IOF e comparando com a inflação).

**Por quê:** é um projeto-passatempo de **longo prazo** (pode nunca "acabar"), feito
pra o autor, amigos e qualquer pessoa **brincar junto** e contribuir via Merge/Pull
Requests no GitHub, no modelo open source clássico — o autor atua como *maintainer*
revisando os MRs. Sendo ele QA, a cultura de testes e revisão é parte da graça.

**Sucesso =** um reppositório **vivo e acolhedor**: fácil de clonar, fácil de contribuir,
com algo rodando desde o dia 1 e issues de entrada ("good first issues") pra galera pegar.

## Metas

- App **desktop** real (roda como programa de PC, não só aba de navegador).
- **Barreira de contribuição baixíssima**: a imensa maioria das contribuições é
  **TypeScript/React puro**.
- **Lógica financeira correta** (IR regressivo, IOF, CDI/Selic, isenções) e **testada**.
- **Local-first**: sem conta, sem servidor, dados ficam na máquina do usuário.
- Visual **cyberpunk dark**, consistente e moderno.

## Não-metas (por ora)

- Não é produto comercial nem precisa "ser lançado".
- Não puxa cotações/índices em tempo real na v1 (indicadores entram numa fase futura).
- Nada de login, nuvem ou sincronização.
- Não é conselho de investimento — é **simulação educativa**.

## Anti-metas (o que seria fracasso mesmo "funcionando")

- Stack que **afasta contribuidor casual** (ex.: exigir escrever Rust pra mexer na regra
  financeira).
- Fórmulas financeiras **erradas** — mata a credibilidade do projeto.
- Repo "entregue e morto", sem rampa pra contribuição.

## Restrições

- Autor em Rust = iniciante; contribuidores idem. → **Rust fica mínimo.**
- Ambiente de desenvolvimento do autor: Linux, Node 22, sem toolchain Rust instalada
  ainda (instala quando for rodar desktop).

## Abordagens consideradas

1. **Tauri + "regra do TS"** *(escolhida)* — App desktop com Tauri v2 (casca Rust fininha,
   gerada), **toda a lógica em TypeScript/React**. Binário leve, visual moderno, e 95% das
   contribuições são TS puro. Trade-off: contribuidor precisa instalar a toolchain Rust
   **só** pra rodar/buildar o modo desktop (não pra mexer na lógica, que roda no `npm run dev`
   web).
2. **Electron** — Zero Rust, barreira menor ainda, pool gigante de contribuidores. Descartada
   por binário pesado e vibe menos "lean/cyberpunk"; Tauri dá o mesmo app TS com um peso
   muito menor.
3. **PWA / web puro** — Barreira mínima, mas o autor quer **app de PC de verdade**. Descartada
   por contrariar a meta central.

## Decisões de "como" (deste marco)

- **Stack:** Tauri v2 + React 18 + TypeScript + Vite.
- **Regra de ouro:** **toda lógica financeira vive em `src/lib/finance/` (TS puro, sem
  dependência de Tauri/React)** — importável e testável isolada. É o coração do projeto e
  o lugar mais acolhedor pra contribuir.
- **Testes:** Vitest, cobrindo juros compostos, IR regressivo, IOF, e cada produto. CI roda
  `npm test` (sem precisar de Rust).
- **Persistência:** v1 não persiste nada (ou só `localStorage`). SQLite/arquivo fica como
  *good first issue* futuro.
- **Rust:** só a casca default do Tauri; nenhuma regra de negócio nele.
- **Licença:** MIT.

## Escopo do Marco 1

1. **Repo acolhedor:** README (visão + roadmap + como rodar), LICENSE (MIT),
   CONTRIBUTING.md, `.gitignore`, CI (GitHub Actions rodando os testes), templates de
   issue/PR, e uns *good first issues* abertos.
2. **Primeira calculadora funcionando:** Simulador de **juros compostos com aporte mensal**
   e **CDB (% do CDI) com IR líquido** — entrada (valor, aporte, prazo, taxa), saída
   (montante bruto, IR, montante líquido, total investido, rendimento), tudo com a lógica
   fiscal correta e testada.
3. Visual **cyberpunk dark** já aplicado na tela do simulador.

## O que fica pro contribuidor / próximas fases

- Outros produtos (Tesouro Direto, LCI/LCA, poupança, comparador lado a lado).
- Gráfico de evolução do patrimônio.
- Persistência local (SQLite via plugin Tauri).
- Inflação (IPCA) e rendimento real.
- Metas financeiras, carteira, indicadores econômicos (fases 3–5 do roadmap).
