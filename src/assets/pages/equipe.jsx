
import { useState } from "react";
import {
  FaGithub,
  FaLinkedinIn,
  FaUser,
} from "react-icons/fa";

import "./equipe-vitrine.css";

/* ==========================================
   INTEGRANTES DO GERENCIACÃO
========================================== */

// Preencha os links individuais do GitHub e LinkedIn.
// Mantenha os nomes dos arquivos iguais aos da pasta public/images.
const integrantes = [
  {
    nome: "Lucas Torino",
    funcao: "Product Owner e Dados",
    foto: "/images/Torino.png",
    github: "https://github.com/zerowavez",
    linkedin: "https://www.linkedin.com/in/lucas-torino-91844843a/",
  },
  {
    nome: "Giovanna",
    funcao: "Scrum Master e Marketing",
    foto: "/images/giovanna.jpg",
    github: "https://github.com/gigis-fer",
    linkedin: "https://www.linkedin.com/in/giovanna-fernandes-san?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  {
    nome: "Nikolas",
    funcao: "Documentação e Finanças",
    foto: "/images/nikolas.png",
    github: "https://github.com/Nikolas-d-P-Sousa",
    linkedin: "https://www.linkedin.com/in/nikolaspsousa/",
  },
  {
    nome: "Gustavo",
    funcao: "Desenvolvimento e Vendas",
    foto: "/images/gusta.png",
    github: "https://github.com/GustavoFelip",
    linkedin: "https://www.linkedin.com/in/gustavo-felipe10/",
  },
{
    nome: "Emilly",
    funcao: "Desenvolvimento e IA",
    foto: "/images/emilly.png",
    github: "https://github.com/emyy-coelho",
    linkedin: "https://www.linkedin.com/in/emilly-coelho-458857390/",
  },

  {
    nome: "Max",
    funcao: "Desenvolvimento e Marketing",
    foto: "/images/max.jpeg",
    github: "https://github.com/Thurtuguita",
    linkedin: "https://www.linkedin.com/in/maxarthur",
  },
  {
    nome: "Pedro",
    funcao: "Desenvolvimento e IA",
    foto: "/images/pedro.jpg",
    github: "https://github.com/PedroHenrique5888",
    linkedin: "https://www.linkedin.com/in/p3dru/",
  },
  {
    nome: "Thales",
    funcao: "Integrante do projeto",
    foto: "/images/thales.jpg",
    github: "https://github.com/ThalesCarvalho134",
    linkedin: "https://www.linkedin.com/in/thalesascarvalho/",
  },
];

/* ==========================================
   FOTO INDIVIDUAL
========================================== */

function FotoIntegrante({ integrante }) {
  const [erroImagem, setErroImagem] = useState(false);

  // Se não houver fotografia, exibe um avatar provisório.
  if (!integrante.foto || erroImagem) {
    return (
      <div className="equipe-vitrine-avatar equipe-vitrine-sem-foto">
        <FaUser aria-hidden="true" />
      </div>
    );
  }

  return (
    <img
      className="equipe-vitrine-avatar"
      src={integrante.foto}
      alt={`Foto de ${integrante.nome}`}
      loading="lazy"
      onError={() => setErroImagem(true)}
    />
  );
}

/* ==========================================
   LINKS PROFISSIONAIS
========================================== */

function LinkProfissional({ url, nome, Icone, pessoa }) {
  // Exibe um ícone desativado enquanto o link não for informado.
  if (!url) {
    return (
      <span
        className="equipe-vitrine-rede equipe-vitrine-rede-inativa"
        title={`${nome} de ${pessoa}: link em breve`}
        aria-label={`${nome} de ${pessoa}: link em breve`}
      >
        <Icone aria-hidden="true" />
      </span>
    );
  }

  return (
    <a
      href={url}
      className="equipe-vitrine-rede"
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Acessar ${nome} de ${pessoa}`}
      title={`${nome} de ${pessoa}`}
    >
      <Icone aria-hidden="true" />
    </a>
  );
}

/* ==========================================
   CARD DE CADA INTEGRANTE
========================================== */

function CardIntegrante({ integrante }) {
  return (
    <article className="equipe-vitrine-card">

      <FotoIntegrante integrante={integrante} />

      <div className="equipe-vitrine-dados">
        <h3>{integrante.nome}</h3>

        <p>{integrante.funcao}</p>

        {/* Links de apresentação profissional */}
        <div className="equipe-vitrine-redes">
          <LinkProfissional
            url={integrante.github}
            nome="GitHub"
            Icone={FaGithub}
            pessoa={integrante.nome}
          />

          <LinkProfissional
            url={integrante.linkedin}
            nome="LinkedIn"
            Icone={FaLinkedinIn}
            pessoa={integrante.nome}
          />
        </div>
      </div>

    </article>
  );
}

/* ==========================================
   PÁGINA EQUIPE
========================================== */

export default function Equipe() {
  const [fotoGrupoDisponivel, setFotoGrupoDisponivel] =
    useState(true);

  return (
    <main className="equipe-vitrine">

      {/* Apresentação inicial */}
      <section className="equipe-vitrine-abertura">

        <span className="equipe-vitrine-etiqueta">
          EQUIPE 3 • INSTITUTO PROA
        </span>

        <h1>Conheça nossa equipe</h1>

        <p>
          Conheça as pessoas que uniram tecnologia,
          criatividade e propósito para desenvolver
          o GerenciaCÃO.
        </p>

        {/* Fotografia oficial do grupo */}
        <div className="equipe-vitrine-foto-moldura">
          <div className="equipe-vitrine-foto-grupo">

            {fotoGrupoDisponivel ? (
              <img
                src="dist/images/equipe-grupo.jpg"
                alt="Equipe do projeto GerenciaCÃO reunida"
                onError={() => setFotoGrupoDisponivel(false)}
              />
            ) : (
              <div className="equipe-vitrine-foto-placeholder">
                <span>🐾</span>
                <p>Foto oficial da equipe</p>
              </div>
            )}

          </div>
        </div>

      </section>

      {/* Apresentação individual dos integrantes */}
      <section className="equipe-vitrine-integrantes">

        <div className="equipe-vitrine-titulo">
          <span className="equipe-vitrine-etiqueta">
            QUEM FAZ ACONTECER
          </span>

          <h2>As pessoas por trás do projeto</h2>

          <p>
            Conheça os integrantes e suas áreas
            de atuação no GerenciaCÃO.
          </p>
        </div>

        <div className="equipe-vitrine-grid">
          {integrantes.map((integrante) => (
            <CardIntegrante
              key={integrante.nome}
              integrante={integrante}
            />
          ))}
        </div>

      </section>

    </main>
  );
}