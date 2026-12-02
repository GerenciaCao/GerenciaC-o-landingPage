import Demonstracao from "./demonstracao";
import "./funcionalidades.css";

export default function Funcionalidades() {
  return (
    <main className="funcionalidades-pagina">
      <section className="funcionalidades-abertura">
        <h1>Conheça o GerenciaCão <span>por dentro.</span></h1>
        <p>Explore o aplicativo sem cadastro e descubra como organizar a rotina do abrigo.</p>
      </section>
      <Demonstracao />
      <section id="baixar-gerenciacao" className="funcionalidades-download" aria-labelledby="download-titulo">
        <h2 id="download-titulo">Baixe agora o <img className="funcionalidades-download__marca" src="/images/tipografia.png" alt="GerenciaCÃO" /></h2>
        <a className="funcionalidades-download__botao" href="/downloads/gerenciacao.apk" download="gerenciacao.apk">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" /></svg>
          Baixar APK para Android
        </a>
      </section>
    </main>
  );
}
