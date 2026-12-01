
import "./planos.css";

/* ==========================================
   PLANOS DO GERENCIACÃO
========================================== */

// Informações dos planos conforme o material da equipe.
const planos = [
  {
    id: "gratuito",
    nome: "Plano Gratuito",
    preco: "R$ 0,00",
    periodo: "/mês",
    descricao: "Para ONGs e cuidadores independentes.",
    recursos: [
      "Limite de até 8 membros*",
      "30 fichas ativas e 15 arquivadas",
      "Até 60 eventos mensais no calendário",
      "Anexo de apenas 1 ficha por evento",
      "Estilos de moldes pré-definidos",
    ],
    botao: "Experimentar aplicativo",
  },
  {
    id: "premium",
    nome: "Plano Premium",
    preco: "R$ 49,99",
    periodo: "/mês",
    descricao: "Mais capacidade e personalização para seu abrigo.",
    recursos: [
      "Limite de até 80 membros",
      "250 fichas ativas e 125 arquivadas",
      "Até 600 eventos mensais no calendário",
      "Anexo de até 3 fichas por evento",
      "Estilos de moldes customizáveis",
    ],
    botao: "Tenho interesse",
  },
];

/* ==========================================
   COMPONENTE DA PÁGINA
========================================== */

export default function Planos({
  onExperimentar,
  onContato,
}) {
  return (
    <main className="pagina-planos">

      {/* Título da página */}
      <section className="planos-hero">
        <span className="planos-subtitulo">
          GERENCIACÃO
        </span>

        <h1>Conheça nossos planos</h1>

        <p>
          Escolha a opção que melhor atende às
          necessidades do seu abrigo.
        </p>
      </section>

      {/* Cards com os planos disponíveis */}
      <section
        className="planos-area"
        aria-label="Comparação dos planos"
      >
        <div className="planos-grid">

          {planos.map((plano) => (
            <article
              key={plano.id}
              className={`plano-card plano-${plano.id}`}
            >

              {/* Informações principais */}
              <div className="plano-cabecalho">
                <h2>{plano.nome}</h2>

                <p className="plano-descricao">
                  {plano.descricao}
                </p>

                <div className="plano-preco">
                  <strong>{plano.preco}</strong>
                  <span>{plano.periodo}</span>
                </div>
              </div>

              {/* Benefícios do plano */}
              <ul className="plano-beneficios">
                {plano.recursos.map((recurso) => (
                  <li key={recurso}>
                    <span
                      className="plano-check"
                      aria-hidden="true"
                    >
                      ✓
                    </span>

                    <span>{recurso}</span>
                  </li>
                ))}
              </ul>

              {/* Botão do plano */}
              <button
                type="button"
                className="plano-botao"
                onClick={
                  plano.id === "gratuito"
                    ? onExperimentar
                    : onContato
                }
              >
                {plano.botao}
              </button>

            </article>
          ))}

        </div>

        {/* Observação informada pela equipe */}
        <p className="planos-observacao">
          * O limite de membros do plano gratuito
          pode ser alterado mediante requisição da ONG.
        </p>

      </section>

    </main>
  );
}
