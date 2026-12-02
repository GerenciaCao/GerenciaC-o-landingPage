import { useEffect, useLayoutEffect, useRef, useState } from "react";
import "./demonstracao.css";
import { CabecalhoApp, TelaComplementar } from "./telas-demo";
import "./telas-demo.css";

import { Acesso, InicioApp } from "./acesso-inicio";
import { AgendaApp, EventoApp, FinancasApp, RelatoriosApp } from "./agenda-financas";
import { AbrigoApp, AdocoesApp, AnimaisApp, EquipeApp, FichaApp, ArquivadasApp } from "./animais-app";
import { LojaApp, RedesApp } from "./loja-redes";
import { PerfilApp, PostagemApp } from "./perfil-postagem";
import "./interface-app.css";
import { FormularioDemo, PreferenciasDemo } from "./formularios-demo";
import { SessaoDemoProvider } from "./sessao-demo";
import { useSessaoDemo } from "./sessao-contexto";
import "./app-fiel.css";
import { titulosFormularios } from "./dados-app";
import { explicacaoDaTela } from "./explicacoes-demo";

/*
 * GERENCIACÃO — DEMONSTRAÇÃO NAVEGÁVEL
 *
 * Esta é uma reprodução demonstrativa feita em React, baseada na identidade
 * visual, nos layouts Compose e nos recursos do projeto Android Studio. Não executa o APK Android,
 * não acessa servidor e não registra/edita dados reais.
 *
 * Todas as interações de navegação acontecem DENTRO do aparelho.
 */

const imagens = "/images/demo";
// Dados fictícios para permitir explorar as telas sem conectar um banco.
const bichinhos = [
  { id: "lua", nome: "Lua", idade: "2 anos", especie: "Gatos", sexo: "Fêmea", castrado: "Castrada", imagem: `${imagens}/gato1.png`, status: "Disponível", sobre: "Lua é uma gatinha carinhosa, curiosa e tranquila. Gosta de companhia e de brincar." },
  { id: "bento", nome: "Bento", idade: "5 anos", especie: "Cães", sexo: "Macho", castrado: "Castrado", imagem: `${imagens}/dog1.png`, status: "Disponível", sobre: "Bento é um cão companheiro e sociável. Gosta de passear e receber carinho." },
  { id: "mel", nome: "Mel", idade: "1 ano", especie: "Cães", sexo: "Fêmea", castrado: "Não informado", imagem: null, status: "Visita marcada", sobre: "Mel é brincalhona e gosta de companhia." },
  { id: "tico", nome: "Tico", idade: "3 anos", especie: "Cães", sexo: "Macho", castrado: "Não informado", imagem: null, status: "Adotado", sobre: "Tico é um animal fictício usado para demonstrar o acompanhamento da adoção." },
];

function NavegacaoInterna({ tela, navegar }) {
  const itens = [
    { tela: "inicio", rotulo: "Início", imagem: "iconhome.png" },
    { tela: "parcerias", rotulo: "Loja", imagem: "inicio_loja.svg" },
    { tela: "animais", rotulo: "Animais", imagem: "iconanimais.png" },
    { tela: "financas", rotulo: "Finanças", imagem: "inicio_carteira.svg" },
    { tela: "agenda", rotulo: "Agenda", imagem: "iconcalendario.png" },

  ];
  return (
    <nav className="gc-demo__nav-app" aria-label="Navegação dentro do aplicativo">
      {itens.map((item) => (
        <button key={item.tela} type="button" onClick={() => navegar(item.tela)} className={tela === item.tela || (tela === "ficha" && item.tela === "animais") ? "ativo" : ""} aria-current={tela === item.tela ? "page" : undefined}>
          {item.imagem ? <img src={`${imagens}/${item.imagem}`} alt="" /> : <span aria-hidden="true">{item.icone}</span>}
          <small>{item.rotulo}</small>
        </button>
      ))}
    </nav>
  );
}

const abas = ["inicio","parcerias","animais","financas","agenda"];
const azul = ["perfil","abrigo","equipe","redes","dados","notificacoes","seguranca","aparencia","ajuda"];

function Relogio(){
  const [hora,setHora]=useState(()=>new Date());
  useEffect(()=>{
    const timer=setInterval(()=>setHora(new Date()),30000);
    return ()=>clearInterval(timer);
  },[]);
  return hora.toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"});
}

export default function Demonstracao(){return <SessaoDemoProvider animaisIniciais={bichinhos}><DemonstracaoInterna/></SessaoDemoProvider>;}
function DemonstracaoInterna(){
  const {animais,eventos,perfil,reiniciar}=useSessaoDemo();
  const [oculto,setOculto]=useState(false);
  const [historico,setHistorico]=useState([]);
  const [conexoes,setConexoes]=useState([]);
  const [preferencias,setPreferencias]=useState({});
  const alterarPreferencia=(chave,valor)=>setPreferencias(p=>({...p,[chave]:valor}));
  const moldura=useRef(null);
  const iniciada=historico.length>0;
  const atual=historico.at(-1)?.tela || "login";
  useLayoutEffect(()=>{
    const el=moldura.current;
    function ajustar(){el.style.setProperty("--escala-app",el.clientWidth/392);}
    ajustar();
    const observador=new ResizeObserver(ajustar);
    observador.observe(el);
    return ()=>observador.disconnect();
  },[]);
  function navegar(tela,alvo){
    setHistorico(h=>{
      if(h.at(-1)?.tela===tela && h.at(-1)?.alvo===alvo) return h;
      const anterior=h.findLastIndex(r=>r.tela===tela && r.alvo===alvo);
      return anterior<0?[...h,{tela,alvo}]:h.slice(0,anterior+1);
    });
  }
  function voltar(){setHistorico(h=>h.length>1?h.slice(0,-1):[{tela:"inicio"}]);}
  function abrirAba(tela){setHistorico([{tela}]);}
  function sair(){setHistorico([]);setConexoes([]);setPreferencias({});setOculto(false);reiniciar();}
  const abrirFicha=id=>navegar("ficha",id);
  const alternar=id=>setConexoes(lista=>lista.includes(id)?lista.filter(x=>x!==id):[...lista,id]);
  const abaAtual=historico.filter(h=>abas.includes(h.tela)).at(-1)?.tela || "inicio";
  const explicacao=explicacaoDaTela(atual, abaAtual);
  function renderizar({tela,alvo}){
    if(titulosFormularios[tela]) {
      const pet=animais.find(p=>p.id===alvo);
      const evento=eventos.find(e=>e.id===alvo);
      const inicial=tela==="editar-ficha" && pet ? {imagem:pet.imagem,nome:pet.nome,idade:pet.idade,especie:pet.especie==="Gatos"?"Gato":"Cão",sexo:pet.sexo,situacao:pet.status,sobre:pet.sobre,raca:pet.raca||"SRD",porte:pet.porte||"Não informado",cor:pet.cor||"",vacinas:pet.vacinas||"",saude:pet.saude||"",medicamentos:pet.medicamentos||"",observacoes:pet.observacoes||"",castracao:pet.castrado?.startsWith("Castrad")?"Castrado":"Não informada"} : tela==="reagendar" && evento ? {nome:evento.nome,data:evento.data,hora:evento.hora,tipo:evento.tipo,local:evento.local||"",observacoes:evento.nota||"",animal:animais.find(a=>a.id===evento.pet)?.nome||"Não vinculado"} : tela==="dados" ? {nome:"Helena Silva",email:"helena@exemplo.com",telefone:"11999999999"} : {};
      return <FormularioDemo tela={tela} alvo={alvo} animais={animais.filter(a=>!a.arquivado)} inicial={inicial} voltar={voltar} aoSalvar={rota=>navegar(rota.tela,rota.alvo)}/>;
    }
    if(["notificacoes","seguranca","aparencia"].includes(tela)) return <PreferenciasDemo tela={tela} voltar={voltar} preferencias={preferencias} alterar={alterarPreferencia}/>;
    switch(tela){
      case "inicio": return <InicioApp navegar={navegar} animais={animais}/>;
      case "animais": return <AnimaisApp animais={animais} navegar={navegar}/>;
      case "ficha": return <FichaApp pet={animais.find(p=>p.id===alvo)} voltar={voltar} navegar={navegar}/>;
      case "adocoes": return <AdocoesApp animais={animais} voltar={voltar} navegar={navegar}/>;
      case "parcerias": return <LojaApp/>;
      case "financas": return <FinancasApp navegar={navegar} oculto={oculto} alternarVisibilidade={()=>setOculto(v=>!v)}/>;
      case "historico-financeiro": return <FinancasApp historico voltar={voltar} navegar={navegar} oculto={oculto} alternarVisibilidade={()=>setOculto(v=>!v)}/>;
      case "relatorios": return <RelatoriosApp voltar={voltar} oculto={oculto}/>;
      case "arquivadas": return <ArquivadasApp voltar={voltar} navegar={navegar}/>;
      case "agenda": return <AgendaApp dataAlvo={alvo} navegar={navegar}/>;
      case "evento": return <EventoApp id={alvo} navegar={navegar} voltar={voltar} abrirFicha={abrirFicha}/>;
      case "abrigo": return <AbrigoApp animais={animais} voltar={voltar} navegar={navegar}/>;
      case "equipe": return <EquipeApp voltar={voltar} navegar={navegar}/>;
      case "redes": return <RedesApp voltar={voltar} conexoes={conexoes} alternar={alternar}/>;
      case "perfil": return <PerfilApp navegar={navegar} voltar={voltar}/>;
      case "postagem": return <PostagemApp animais={animais.filter(a=>!a.arquivado)} alvo={alvo} voltar={voltar}/>;
      default: return <TelaComplementar tela={tela} origem={alvo} voltar={voltar} navegar={navegar} sair={sair} animais={animais} abrirFicha={abrirFicha}/>;
    }
  }
  return <section className={"gc-demo"+(iniciada?" gc-demo--iniciada":"")} aria-label="Demonstração navegável do GerenciaCÃO">
    {!iniciada&&<button className="gc-demo__iniciar" type="button" onClick={()=>{abrirAba("inicio");requestAnimationFrame(()=>moldura.current?.querySelector(".gc-demo__nav-app button")?.focus({preventScroll:true}));}}>Demonstração</button>}
    <div className="gc-demo__inner">{iniciada&&<div className="gc-demo__explicacao" key={atual} aria-live="polite">
      <span className="gc-demo__etiqueta">{explicacao.secao}</span><h2>{explicacao.titulo}</h2><p>{explicacao.descricao}</p>
      <ul className="gc-demo__topicos">{explicacao.topicos.map(topico=><li key={topico}>{topico}</li>)}</ul>
      <div className="gc-demo__explorar"><strong>Experimente nesta tela</strong><p>{explicacao.explorar}</p></div></div>}
      <div className="gc-demo__coluna-celular"><div className="gc-demo__area-download"><div className="gc-demo__aparelho" aria-label="Prévia interativa do aplicativo GerenciaCÃO">
        <div ref={moldura} className="gc-demo__screen" data-tema={preferencias.tema||"Claro"} data-texto={preferencias.texto||"Padrão"} style={{filter:preferencias.brilho && preferencias.brilho!==100?`brightness(${preferencias.brilho/100})`:undefined}} data-cor={azul.includes(atual)?"azul":iniciada?"laranja":"creme"}>
          <div className="gc-demo__statusbar" aria-hidden="true"><span><Relogio/> ⚙</span><span>▴ ◔ ▰</span></div>
          {iniciada&&<CabecalhoApp key={atual} navegar={navegar} inicio={atual==="inicio"} perfil={perfil}/>}
          {!iniciada&&<div className="gc-demo__rolagem"><Acesso entrar={()=>abrirAba("inicio")}/></div>}
          {historico.map((rota,i)=><div className="gc-demo__rolagem" key={i+"-"+rota.tela+"-"+(rota.alvo||"")} hidden={i!==historico.length-1}>{renderizar(rota)}</div>)}
          {iniciada&&<NavegacaoInterna tela={abaAtual} navegar={abrirAba}/>}<div className="gc-demo__barra-gesto" aria-hidden="true"/>
        </div></div>
        <a className="gc-demo__chamada-download" href="#baixar-gerenciacao">
          <strong>Gostou do app?</strong>
          <span>Baixe para Android abaixo</span>
          <svg width="52" height="68" viewBox="0 0 52 68" fill="currentColor" aria-hidden="true"><path d="M17 3h18v32h14L26 65 3 35h14z" /></svg>
        </a>
        </div>
      </div></div></section>;
}
