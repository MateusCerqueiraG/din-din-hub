# Contribuindo com o DIN DIN hub 🎮

Que bom que você veio brincar junto! Aqui a régra é leve: a ideia é aprender e se divertir
construindo um app financeiro de verdade. Toda contribuição conta — código, ideia, bug,
documentação, revisão.

## 🧭 Antes de começar

1. Dê uma olhada nas [issues](https://github.com/MateusCerqueiraG/din-din-hub/issues),
   principalmente as marcadas **`good first issue`**.
2. Comente na issue que você quer pegar (pra não duplicar esforço).
3. Não achou uma issue pro que quer fazer? Abre uma descrevendo a ideia — a gente conversa.

## 🛠️ Setup

```bash
git clone https://github.com/<seu-usuario>/din-din-hub.git
cd din-din-hub
npm install
npm run dev     # UI no navegador
npm test        # testes
```

Pra mexer na **lógica financeira** ou na **interface**, você só precisa de Node — **não precisa
de Rust**. O Rust só entra se você for mexer na casca desktop (`src-tauri/`).

## 🏆 A regra de ouro

**Toda a matemática financeira vive em `src/lib/finance/`, em TypeScript puro** (sem React, sem
Tauri). Se você adicionar ou mudar um cálculo:

- Coloque-o em `src/lib/finance/`.
- **Escreva ou atualize o teste ao lado** (`*.test.ts`). Nada de fórmula sem teste — é o que
  mantém o app confiável.
- Rode `npm test` e garanta que está tudo verde.

## 🔀 Fluxo do PR

1. Crie uma branch: `git checkout -b feat/comparador-de-cdb`.
2. Faça a mudança (commits pequenos e descritivos).
3. `npm test` passando.
4. Abra o Pull Request descrevendo **o quê** e **por quê**. Print/gif se for visual ajuda muito.
5. A gente revisa, conversa e mergeia. 🚀

## 💡 Ideias de primeira contribuição

- Novo produto em `src/lib/finance/` (Tesouro Selic, LCI/LCA isento, poupança) + teste.
- Refino do CDB pra capitalização por **dias úteis (base 252)**.
- Comparador de dois investimentos lado a lado.
- Campo de **inflação (IPCA)** pra mostrar o rendimento *real*.
- Melhorias de acessibilidade e responsividade.

## 🎨 Estilo

- TypeScript em modo estrito (o projeto já está configurado).
- Nomes e textos de interface em **português**.
- Sem "number mágico" solto no cálculo — comente a fonte (tabela da Receita, etc.).

## 🤙 Código de conduta

Seja gente boa. Respeito, paciência e curiosidade acima de tudo. Ninguém aqui nasceu sabendo —
é um espaço pra aprender junto.
