
/* ==========================================
   SOBRE — GERENCIACÃO
   Apresentação do projeto, persona,
   desafio e solução.
========================================== */

export default function Sobre({ onVerFuncionalidades }) {
  return (
    <main className="sobre-gc">

      {/* Estilos exclusivos da página Sobre */}
      <style>{`
        .sobre-gc {
          --laranja: #ef8e19;
          --marrom: #753c1d;
          --creme: #fff8ef;
          --texto: #191919;

          width: 100%;
          background: #ffffff;
          color: var(--texto);
          overflow-x: clip;
        }

        .sobre-gc * {
          box-sizing: border-box;
        }

        .sobre-gc-container {
          width: min(100%, 1120px);
          margin: 0 auto;
          padding: 0 24px;
        }

        .sobre-gc-secao {
          padding: 90px 0;
        }

        .sobre-gc-creme {
          background: var(--creme);
        }

        .sobre-gc-etiqueta {
          display: block;
          margin-bottom: 16px;
          color: var(--laranja);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }

        .sobre-gc h1,
        .sobre-gc h2 {
          color: var(--texto);
          font-weight: 800;
          line-height: 1.18;
          letter-spacing: -0.7px;
        }

        .sobre-gc h1 {
          margin: 0 0 22px;
          font-size: clamp(34px, 5vw, 54px);
        }

        .sobre-gc h2 {
          margin: 0 0 22px;
          font-size: clamp(29px, 4vw, 42px);
        }

        .sobre-gc-destaque {
          color: var(--laranja);
        }

        .sobre-gc p {
          color: #676767;
          font-size: 16px;
          line-height: 1.8;
        }

        /* Introdução */
        .sobre-gc-intro {
          text-align: center;
          padding: 100px 0 90px;
        }

        .sobre-gc-intro p {
          max-width: 670px;
          margin: 0 auto;
        }

        /* Seções com texto e imagem */
        .sobre-gc-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
          align-items: center;
          gap: 65px;
        }

        .sobre-gc-texto {
          min-width: 0;
        }

        .sobre-gc-texto p {
          max-width: 490px;
          margin: 0;
        }

        .sobre-gc-imagem {
          min-width: 0;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .sobre-gc-imagem img {
          display: block;
          max-width: 100%;
          max-height: 430px;
          width: auto;
          height: auto;
          object-fit: contain;
        }

        /* Desafio */
        .sobre-gc-desafio {
          background: #ffffff;
        }

        /* Solução */
        .sobre-gc-solucao {
          text-align: center;
        }

        .sobre-gc-solucao p {
          max-width: 680px;
          margin: 0 auto;
        }

        /* Captura original da navbar */
        .sobre-gc-navbar {
          max-width: 660px;
          margin: 38px auto 0;
          padding: 20px;
          border: 1px solid #f0dfca;
          border-radius: 18px;
          background: #ffffff;
          box-shadow: 0 12px 32px rgba(75, 48, 23, 0.06);
        }

        .sobre-gc-navbar img {
          display: block;
          width: 100%;
          height: auto;
          object-fit: contain;
        }

        .sobre-gc-legenda {
          margin-top: 14px !important;
          font-size: 13px !important;
          color: #846d59 !important;
        }

        /* Encerramento */
        .sobre-gc-final {
          text-align: center;
          padding: 90px 0 100px;
        }

        .sobre-gc-final h2 {
          max-width: 670px;
          margin: 0 auto 28px;
        }

        .sobre-gc-botao {
          display: inline-flex;
          align-items: center;
          justify-content: center;

          min-height: 48px;
          padding: 14px 25px;

          background: #191919;
          color: #ffffff;

          border: 0;
          border-radius: 10px;

          font-family: inherit;
          font-size: 14px;
          font-weight: 700;

          cursor: pointer;
          transition:
            transform 0.2s ease,
            background-color 0.2s ease;
        }

        .sobre-gc-botao:hover {
          background: var(--marrom);
          transform: translateY(-2px);
        }

        .sobre-gc-botao:focus-visible {
          outline: 3px solid var(--laranja);
          outline-offset: 4px;
        }

        /* ==========================================
           RESPONSIVIDADE — CELULARES
        ========================================== */

        @media (max-width: 768px) {
          .sobre-gc-container {
            padding: 0 20px;
          }

          .sobre-gc-secao {
            padding: 65px 0;
          }

          .sobre-gc-intro {
            padding: 65px 0;
          }

          .sobre-gc-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 35px;
            text-align: center;
          }

          .sobre-gc-texto p {
            margin: 0 auto;
          }

          .sobre-gc-imagem img {
            max-height: 320px;
          }

          .sobre-gc-desafio .sobre-gc-imagem {
            order: 2;
          }

          .sobre-gc-desafio .sobre-gc-texto {
            order: 1;
          }

          .sobre-gc p {
            font-size: 15px;
            line-height: 1.7;
          }

          .sobre-gc-navbar {
            margin-top: 28px;
            padding: 10px;
            border-radius: 12px;
          }

          .sobre-gc-legenda {
            font-size: 12px !important;
          }

          .sobre-gc-final {
            padding: 65px 0 75px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .sobre-gc-botao {
            transition: none;
          }
        }
      `}</style>

      {/* ==========================================
          1. O QUE É O GERENCIACÃO
      ========================================== */}

      <section className="sobre-gc-intro">
        <div className="sobre-gc-container">

          <span className="sobre-gc-etiqueta">
            SOBRE O PROJETO
          </span>

          <h1>
            O que é o{" "}
            <span className="sobre-gc-destaque">
              GerenciaCÃO?
            </span>
          </h1>

          <p>
            O GerenciaCÃO é um aplicativo pensado
            para ajudar abrigos e cuidadores
            independentes a organizar a rotina
            dos animais em um só lugar.
          </p>

        </div>
      </section>

      {/* ==========================================
          2. PARA QUEM CRIAMOS — HELENA
      ========================================== */}

      <section className="sobre-gc-secao sobre-gc-creme">
        <div className="sobre-gc-container sobre-gc-grid">

          <div className="sobre-gc-texto">

            <span className="sobre-gc-etiqueta">
              PARA QUEM CRIAMOS
            </span>

            <h2>
              Essa é a{" "}
              <span className="sobre-gc-destaque">
                Helena.
              </span>
            </h2>

            <p>
              Helena representa quem cuida de
              animais diariamente e precisa
              conciliar alimentação, saúde,
              compromissos e doações.
              <br /><br />
              Além de cuidar dos bichinhos,
              ela também precisa encontrar
              tempo para organizar tudo isso.
            </p>

          </div>

          <div className="sobre-gc-imagem">
            <img
              src="/images/helena.png"
              alt="Ilustração de Helena, persona do GerenciaCÃO"
              loading="lazy"
            />
          </div>

        </div>
      </section>

      {/* ==========================================
          3. O DESAFIO
      ========================================== */}

      <section className="sobre-gc-secao sobre-gc-desafio">
        <div className="sobre-gc-container sobre-gc-grid">

          <div className="sobre-gc-imagem">
            <img
              src="/images/helena1.png"
              alt="Ilustração da rotina de organização de Helena"
              loading="lazy"
            />
          </div>

          <div className="sobre-gc-texto">

            <span className="sobre-gc-etiqueta">
              O DESAFIO
            </span>

            <h2>
              Cuidar já exige muito.
              <span className="sobre-gc-destaque">
                {" "}Organizar também.
              </span>
            </h2>

            <p>
              Informações dos animais,
              compromissos, gastos e doações
              muitas vezes ficam espalhados
              entre cadernos, mensagens,
              fotos e calendários.
              <br /><br />
              Foi pensando nessa rotina que
              começamos a desenvolver o GerenciaCÃO.
            </p>

          </div>

        </div>
      </section>

      {/* ==========================================
          4. NOSSA SOLUÇÃO
      ========================================== */}

      <section className="sobre-gc-secao sobre-gc-creme sobre-gc-solucao">
        <div className="sobre-gc-container">

          <span className="sobre-gc-etiqueta">
            NOSSA SOLUÇÃO
          </span>

          <h2>
            Tudo o que importa,{" "}
            <span className="sobre-gc-destaque">
              em um só lugar.
            </span>
          </h2>

          <p>
            O aplicativo reúne as áreas de
            Animais, Finanças, Agenda e Loja
            em uma navegação simples,
            pensada para o dia a dia do abrigo.
          </p>

          {/* Captura real da navbar do aplicativo.
              Os cinco ícones estão na própria imagem. */}
          <div className="sobre-gc-navbar">

            <img
              src="dist/images/navbar.png"
              alt="Barra de navegação do GerenciaCÃO com Início, Loja, Animais, Finanças e Agenda"
              loading="lazy"
            />

          </div>

         
{/* Legenda da navegação original */}
<p className="sobre-gc-legenda">
  Navegação original do GerenciaCÃO.
</p>
<br></br>
{/* Acesso direto à demonstração do aplicativo */}
<div className="sobre-gc-acao">
  <button
    type="button"
    className="sobre-gc-botao"
    onClick={onVerFuncionalidades}
  >
    Conhecer funcionalidades
  </button>
</div>


        </div>
      </section>


      {/* O rodapé fica no App.jsx.
          Não adicionar outro rodapé nesta página. */}

    </main>
  );
}
