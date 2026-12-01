
import "./rodape.css";

import {
  FaInstagram,
  FaYoutube,
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";

/* ==========================================
   LINKS DE NAVEGAÇÃO
========================================== */

// Páginas principais da landing page.
const linksNavegacao = [
  { nome: "Início", pagina: "inicio" },
  { nome: "Funcionalidades", pagina: "funcionalidades" },
  { nome: "Planos", pagina: "planos" },
  { nome: "Sobre", pagina: "sobre" },
];

// Páginas relacionadas ao projeto.
const linksProjeto = [
  { nome: "Equipe", pagina: "equipe" },
  { nome: "Contato", pagina: "contato" },
];

/* ==========================================
   REDES SOCIAIS
========================================== */

// Endereços oficiais informados pela equipe.
// O YouTube ficará sem link até receber seu endereço.
const redesSociais = [
  {
    nome: "Instagram",
    Icone: FaInstagram,
    url: "https://www.instagram.com/gerencia_cao",
  },
  {
    nome: "YouTube",
    Icone: FaYoutube,
    url: "",
  },
  {
    nome: "GitHub",
    Icone: FaGithub,
    url: "https://github.com/GerenciaCao",
  },
  {
    nome: "LinkedIn",
    Icone: FaLinkedinIn,
    url: "https://www.linkedin.com/company/gerenciac%C3%A3o/about/?viewAsMember=true",
  },
];

/* ==========================================
   COMPONENTE RODAPÉ
========================================== */

export default function Rodape({ onNavigate }) {
  return (
    <footer className="rodape">
      <div className="rodape-container">

        <div className="rodape-conteudo">

          {/* Identidade visual do GerenciaCÃO */}
          <div className="rodape-marca">

            <button
              type="button"
              className="rodape-botao-marca"
              onClick={() => onNavigate("inicio")}
              aria-label="Voltar ao início"
            >
              <img
                src="/images/tipografia.png"
                alt="GerenciaCÃO"
                className="rodape-tipografia"
              />
            </button>

            <p>
              Mais organização para quem cuida
              de tantas vidas.
            </p>

          </div>

          {/* Navegação principal */}
          <nav
            className="rodape-coluna"
            aria-label="Navegação do rodapé"
          >
            <h3>Navegação</h3>

            {linksNavegacao.map((link) => (
              <button
                type="button"
                key={link.pagina}
                onClick={() => onNavigate(link.pagina)}
              >
                {link.nome}
              </button>
            ))}

          </nav>

          {/* Informações do projeto */}
          <nav
            className="rodape-coluna"
            aria-label="Informações do projeto"
          >
            <h3>Projeto</h3>

            {linksProjeto.map((link) => (
              <button
                type="button"
                key={link.pagina}
                onClick={() => onNavigate(link.pagina)}
              >
                {link.nome}
              </button>
            ))}

            <span>Instituto PROA</span>

          </nav>

          {/* Redes sociais */}
          <div className="rodape-coluna rodape-social">

            <h3>Conecte-se</h3>

            <div className="rodape-redes">

              {redesSociais.map(({ nome, Icone, url }) =>
                url ? (
                  <a
                    key={nome}
                    href={url}
                    className="rodape-rede"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Acessar ${nome}`}
                    title={nome}
                  >
                    <Icone aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    key={nome}
                    className="rodape-rede rodape-rede-sem-link"
                    aria-label={`${nome}: link em breve`}
                    title={`${nome}: link em breve`}
                  >
                    <Icone aria-hidden="true" />
                  </span>
                )
              )}

            </div>
          </div>

        </div>

        {/* Linha decorativa e direitos */}
        <div className="rodape-final">
          <p>
            © 2026 GerenciaCÃO. Projeto desenvolvido
            para o Instituto PROA.
          </p>
        </div>

      </div>
    </footer>
  );
}
