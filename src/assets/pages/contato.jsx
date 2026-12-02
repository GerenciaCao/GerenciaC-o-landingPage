
import "./pages.css";
import "./contato-canais.css";
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

/* ==========================================
   INFORMAÇÕES DE CONTATO
========================================== */

// E-mail da equipe GerenciaCÃO.
const EMAIL_EQUIPE = "demoday.gerenciacao@gmail.com";

// WhatsApp no formato internacional:
// 55 + DDD + número, sem espaços ou símbolos.
const numeroWhatsApp = "5511957078459";

// Mensagem preenchida automaticamente.
const mensagemWhatsApp = encodeURIComponent(
  "Olá! Conheci o GerenciaCÃO e gostaria de conversar com a equipe."
);

// Link direto para iniciar a conversa.
const linkWhatsApp =
  `https://wa.me/${numeroWhatsApp}?text=${mensagemWhatsApp}`;

/*
 * Usa os arquivos personalizados da equipe quando disponíveis.
 * Se eles não tiverem sido copiados para public/images, mostra um ícone alternativo.
 */
function IconeContato({ caminho, classe, Icone }) {
  const [semImagem, setSemImagem] = useState(false);

  if (semImagem) return <Icone aria-hidden="true" />;
  return (
    <img
      src={caminho}
      alt=""
      className={classe}
      onError={() => setSemImagem(true)}
    />
  );
}

/* ==========================================
   PÁGINA CONTATO — GERENCIACÃO
========================================== */

export default function Contato() {

  /* ==========================================
     ENVIO DO FORMULÁRIO
  ========================================== */

  function enviarMensagem(evento) {

    // Impede o recarregamento da página.
    evento.preventDefault();

    // Captura os dados informados.
    const dados = new FormData(evento.currentTarget);

    const nome = dados.get("nome");
    const email = dados.get("email");
    const mensagem = dados.get("mensagem");

    // Assunto do e-mail.
    const assunto = encodeURIComponent(
      "Contato pelo site GerenciaCÃO"
    );

    // Corpo da mensagem.
    const corpo = encodeURIComponent(
      `Nome: ${nome}\nE-mail: ${email}\n\n${mensagem}`
    );

    // Abre o aplicativo de e-mail do visitante.
    window.location.href =
      `mailto:${EMAIL_EQUIPE}?subject=${assunto}&body=${corpo}`;
  }

  return (
    <main className="contato-pagina">

      {/* ==========================================
          COLUNA ESQUERDA
          APRESENTAÇÃO E CANAIS DE CONTATO
      ========================================== */}

      <section className="contato-informacoes">

        <span className="pagina-etiqueta">
          FALE COM A GENTE
        </span>

        <h1>
          Vamos conversar sobre o
          <br />
          <span>GerenciaCÃO?</span>
        </h1>

        <p>
          Tem alguma dúvida, sugestão ou interesse
          em conhecer melhor o nosso projeto?
          Entre em contato com a equipe!
        </p>

        {/* Gmail e WhatsApp lado a lado */}
        <div className="contato-canais">

          {/* Card do Gmail */}
          <a
            className="contato-canal"
            href={`mailto:${EMAIL_EQUIPE}`}
            aria-label="Enviar e-mail para a equipe"
          >

            <span className="contato-canal-icone gmail">
             
<IconeContato
  caminho="/images/icongmail.png"
  classe="contato-gmail-imagem"
  Icone={SiGmail}
/>

            </span>

            <strong>Gmail</strong>

            <span className="contato-canal-descricao">
              {EMAIL_EQUIPE}
            </span>

          </a>

          {/* Card do WhatsApp */}
          <a
            className="contato-canal"
            href={linkWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Conversar com a equipe pelo WhatsApp"
          >

            
<span className="contato-canal-icone whatsapp">
  <IconeContato
    caminho="/images/iconwhatsapp.jpg"
    classe="contato-whatsapp-imagem"
    Icone={FaWhatsapp}
  />
</span>


            <strong>WhatsApp</strong>

            <span className="contato-canal-descricao">
              Conversar diretamente
            </span>

          </a>

        </div>

      </section>

      {/* ==========================================
          COLUNA DIREITA
          FORMULÁRIO DE CONTATO
      ========================================== */}

      <section className="contato-formulario-container">

        <h2>Envie uma mensagem</h2>

        <form
          className="contato-formulario"
          onSubmit={enviarMensagem}
        >

          {/* Campo Nome */}
          <div className="formulario-campo">

            <label htmlFor="contato-nome">
              Nome
            </label>

            <input
              id="contato-nome"
              name="nome"
              type="text"
              placeholder="Seu nome"
              autoComplete="name"
              required
            />

          </div>

          {/* Campo E-mail */}
          <div className="formulario-campo">

            <label htmlFor="contato-email">
              E-mail
            </label>

            <input
              id="contato-email"
              name="email"
              type="email"
              placeholder="Seu melhor e-mail"
              autoComplete="email"
              required
            />

          </div>

          {/* Campo Mensagem */}
          <div className="formulario-campo">

            <label htmlFor="contato-mensagem">
              Mensagem
            </label>

            <textarea
              id="contato-mensagem"
              name="mensagem"
              placeholder="Escreva sua mensagem..."
              rows={5}
              required
            />

          </div>

          {/* Envio pelo e-mail */}
          <button
            type="submit"
            className="contato-enviar"
          >
            Enviar mensagem
          </button>

        </form>

        {/* ==========================================
            CONTATO ALTERNATIVO — WHATSAPP
        ========================================== */}

        <div className="contato-whatsapp-extra">

          <span className="contato-ou">
            ou
          </span>

          <a
            href={linkWhatsApp}
            className="contato-botao-whatsapp"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp aria-hidden="true" />

            Conversar pelo WhatsApp
          </a>

        </div>

      </section>

    </main>
  );
}
