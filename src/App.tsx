import { Simulador } from "./components/Simulador";

export default function App() {
  return (
    <div className="app">
      <div className="grid-bg" aria-hidden="true" />

      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">¥</span>
          <span className="brand-name">
            DIN DIN<span className="brand-hub"> hub</span>
          </span>
        </div>
        <div className="brand-tag">インテリジェンス金融 // open source</div>
      </header>

      <main className="wrap">
        <h1 className="titulo">
          Quanto o seu <span className="neon">din din</span> rende?
        </h1>
        <p className="sub">
          Simulador de CDB (% do CDI) com <strong>rendimento líquido</strong> — já descontando o
          IR regressivo. Tudo roda local, nada sai da sua máquina.
        </p>

        <Simulador />

        <p className="aviso">
          ⚠ Simulação educativa, não é recomendação de investimento. Rentabilidade passada não
          garante futura.
        </p>
      </main>

      <footer className="rodape">
        <span>
          DIN DIN hub · open source · <a href="https://github.com/MateusCerqueiraG/din-din-hub">GitHub</a>
        </span>
        <span className="rodape-jp">品質 // feito pra brincar junto</span>
      </footer>
    </div>
  );
}
