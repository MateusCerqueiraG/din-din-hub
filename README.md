<div align="center">

# 💸 DIN DIN hub

**Central de inteligência financeira — open source, local-first, cyberpunk.**

Simule investimentos brasileiros e descubra quanto o seu *din din* realmente rende,
já descontando imposto. Sem conta, sem nuvem, sem servidor: roda no seu PC.

[![tests](https://github.com/MateusCerqueiraG/din-din-hub/actions/workflows/ci.yml/badge.svg)](https://github.com/MateusCerqueiraG/din-din-hub/actions/workflows/ci.yml)
![license](https://img.shields.io/badge/license-MIT-39ff14)
![status](https://img.shields.io/badge/status-brincando%20junto-16e0e8)

</div>

---

## 🎯 O que é

Um app de desktop pra **simular, comparar e planejar** investimentos e finanças pessoais,
com foco no mercado **brasileiro**. Você joga um valor, escolhe o investimento (CDB, Tesouro,
LCI/LCA, poupança…) e vê quanto acumula em 1, 2, 5 ou 10 anos — com aporte mensal, juros
compostos e, principalmente, **rendimento líquido** (IR, IOF, inflação).

> **Isto não é um produto, é um playground.** Um projeto-passatempo de longo prazo, feito pra
> eu, amigos e qualquer pessoa **brincar junto** e contribuir no modelo open source clássico.
> Pode nunca "acabar" — e tudo bem. 🐳

## ✨ Já funciona (v0.1)

- Simulador de **CDB (% do CDI)** com aporte mensal e juros compostos.
- **Rendimento líquido** com **IR regressivo** (22,5% → 15%) e **IOF** regressivo.
- Gráfico de evolução do montante × total investido.
- Interface **cyberpunk dark**.

## 🗺️ Roadmap (pra pegar e brincar)

1. ✅ Calculadoras e simuladores de investimentos — *começou aqui*
2. ⬜ Comparador de investimentos lado a lado + cenários
3. ⬜ Metas e planejamento financeiro
4. ⬜ Carteira pessoal e patrimônio (persistência local / SQLite)
5. ⬜ Integração com indicadores econômicos (CDI, Selic, IPCA)
6. ⬜ Plugins, API e contribuições da comunidade

Veja as [**issues**](https://github.com/MateusCerqueiraG/din-din-hub/issues) — em especial as
marcadas [`good first issue`](https://github.com/MateusCerqueiraG/din-din-hub/labels/good%20first%20issue).

## 🧱 Stack

| Camada | Tecnologia |
| --- | --- |
| Interface | **React 18 + TypeScript + Vite** |
| App desktop | **Tauri v2** (casca fininha em Rust) |
| Lógica financeira | **TypeScript puro** (`src/lib/finance/`) |
| Testes | **Vitest** |

### 🏆 Regra de ouro

> **Toda a lógica financeira vive em `src/lib/finance/`, em TypeScript puro** — sem React,
> sem Tauri, sem Rust. É o coração do projeto e o lugar mais fácil de contribuir. Você **não
> precisa saber Rust** pra mexer no que importa; o Rust é só a casca que transforma a página
> num app de PC.

## ⬇️ Baixar o app (sem instalar nada)

Só quer **usar**? Vá em [**Releases**](https://github.com/MateusCerqueiraG/din-din-hub/releases)
e baixe o instalador do seu sistema:

- 🪟 **Windows** — `.msi` ou `.exe`
- 🐧 **Linux** — `.AppImage` (é só dar permissão e abrir) ou `.deb`
- 🍎 **macOS** — em breve

Não precisa de Node nem Rust: é só baixar e abrir. As seções abaixo são pra quem quer
**mexer no código**.

## 🚀 Rodando (desenvolvimento)

Precisa de [Node 18+](https://nodejs.org).

```bash
git clone https://github.com/MateusCerqueiraG/din-din-hub.git
cd din-din-hub
npm install

npm run dev      # abre no navegador (http://localhost:1420) — ótimo pra mexer na UI/lógica
npm test         # roda os testes da lógica financeira
```

### Rodar como app de PC (Tauri)

Instale a [toolchain do Rust + pré-requisitos do Tauri](https://tauri.app/start/prerequisites/)
e então:

```bash
npm run tauri dev     # abre a janela do app
npm run tauri build   # gera o executável
```

## 📁 Estrutura

```
src/
  lib/finance/     ← ❤️ a matemática (TS puro + testes). comece por aqui.
  components/      ← componentes React da interface
  App.tsx          ← tela principal
src-tauri/         ← casca do app desktop (Rust, mexa pouco)
docs/              ← design e decisões do projeto
```

## 🤝 Contribuir

Toda ajuda é bem-vinda — código, ideia, bug, revisão. Leia o
[**CONTRIBUTING.md**](CONTRIBUTING.md). A ideia é simples: abre um PR, a gente conversa, e
mergeia. Brincar junto. 🎮

## ⚠️ Aviso

Simulação **educativa**. Não é recomendação de investimento, e rentabilidade passada não
garante futura.

## 📄 Licença

[MIT](LICENSE) © Mateus Cerqueira e contribuidores.
