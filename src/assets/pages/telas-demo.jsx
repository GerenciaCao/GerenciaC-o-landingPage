import { useState } from "react";

// Traduz as telas Compose do projeto GerenciaCaogusta em prévias para o navegador.
// Apenas filtros e navegação alteram estado; nenhum cadastro é persistido.
const imagens = "/images/demo";



export function CabecalhoApp({ navegar, inicio, perfil }) {
  const [menu, setMenu] = useState(false);
  function abrir(tela) { setMenu(false); navegar(tela); }
  return <header className="gc-android__cabecalho">
    <button type="button" className="gc-android__avatar" aria-label={"Abrir perfil de "+perfil.nome.split(" ")[0]} onClick={()=>abrir("perfil")}><img src={`${imagens}/persona.png`} alt=""/></button>
    {inicio ? <div className="gc-android__saudacao"><strong>Olá, {perfil.nome.split(" ")[0]}!</strong><small>{perfil.funcao} · {perfil.abrigo}</small></div> : <div className="gc-android__espaco"/>}
    <button type="button" className="gc-android__menu-botao" aria-label="Abrir menu do aplicativo" aria-expanded={menu} onClick={()=>setMenu(m=>!m)}>⋮</button>
    {menu&&<div className="gc-android__menu"><button type="button" onClick={()=>abrir("perfil")}>Meu perfil</button><button type="button" onClick={()=>abrir("sair")}>Sair da conta</button></div>}
  </header>;
}

function Topo({ titulo, voltar }) {
  return <div className="gc-demo__topo-interno"><button className="gc-demo__voltar" aria-label="Voltar" type="button" onClick={voltar}>‹</button><div><strong>{titulo}</strong></div></div>;
}



const opcoes = [
  ["Cadastrar bichinho","Registre um animal no abrigo","nova-ficha","iconanimais.png"],
  ["Criar postagem","Prepare a divulgação de um bichinho","postagem","inicio_pata.svg"],
  ["Registrar doação","Anote o que o abrigo recebeu","doacao","inicio_carteira.svg"],
  ["Registrar despesa","Registre os gastos do abrigo","despesa","inicio_recibo.svg"],
  ["Agendar cuidado","Vacinas, visitas e serviços","novo-compromisso","iconcalendario.png"],
];


export function TelaComplementar({ tela, origem, voltar, navegar, sair, animais, abrirFicha }) {
  const titulos={adicionar:"Ações rápidas",compromisso:"Detalhes do compromisso",abrigo:"Meu abrigo",equipe:"Equipe do abrigo",arquivadas:"Fichas arquivadas",redes:"Redes e conexões",divulgacao:"Divulgação",postagem:"Criar postagem",relatorios:"Relatórios",notificacoes:"Notificações",seguranca:"Segurança e privacidade",aparencia:"Aparência e acessibilidade",ajuda:"Sobre o GerenciaCÃO",oferta:"Oferta de parceiro",sair:"Sair da conta?"};

  const adocao=tela.startsWith("adocao-")?animais.find(a=>a.id===tela.slice(7)):null;
  return <div className="gc-demo__pagina" key={tela}><Topo titulo={titulos[tela]||(adocao?`Adoção de ${adocao.nome}`:"GerenciaCÃO")} voltar={voltar}/>
    {tela==="adicionar"&&<><h3>O que deseja adicionar?</h3><p>Escolha uma ação para organizar sua rotina.</p>{opcoes.filter(([, ,destino])=>origem==="financas"?["doacao","despesa"].includes(destino):origem==="animais"?["nova-ficha","postagem"].includes(destino):true).map(([nome,descricao,destino,icone])=><button type="button" className="gc-android__compromisso" key={destino} onClick={()=>navegar(destino)}><img src={`${imagens}/${icone}`} alt=""/><span><strong>{nome}</strong><small>{descricao}</small></span><b>›</b></button>)}</>}
    {tela==="arquivadas"&&<><h3>Nenhuma ficha arquivada</h3><p>As fichas de demonstração estão ativas na lista de animais.</p><button className="gc-android__primario" type="button" onClick={()=>navegar("animais")}>Ver animais</button></>}
    {tela==="divulgacao"&&<><h3>Ajude um bichinho a encontrar um lar</h3><p>Crie publicações com os dados da ficha e um modelo pronto.</p><h3>Como funciona</h3><p>1. Escolha o bichinho</p><p>2. Personalize o modelo</p><p>3. Revise e compartilhe</p><button className="gc-android__primario" type="button" onClick={()=>navegar("postagem")}>Criar postagem</button></>}
    {adocao&&<><h2>{adocao.nome}</h2><p>Pessoa de exemplo</p><h3>Etapas da adoção</h3>{["Pessoa interessada","Entrevista","Visita marcada","Acompanhamento"].map(e=><div className="gc-demo__linha-info" key={e}>{e}<span>{({lua:"Entrevista",bento:"Pessoa interessada",mel:"Visita marcada",tico:"Acompanhamento"})[adocao.id]===e?"Etapa atual":""}</span></div>)}<button className="gc-android__primario" type="button" onClick={()=>abrirFicha(adocao.id)}>Ver ficha de {adocao.nome}</button><button className="gc-android__secundario" type="button" onClick={()=>navegar("adocoes")}>Voltar às adoções</button></>}
    {tela==="ajuda"&&<><img className="gc-android__marca" src={`${imagens}/logolaranja.png`} alt="GerenciaCÃO"/><h2>Feito para quem acolhe</h2><p>Demonstração em React baseada nas telas e nos recursos do projeto GerenciaCaogusta, do Android Studio.</p><p>Navegação com dados ilustrativos, sem conexão a serviços externos.</p></>}
    {tela==="sair"&&<><p>Você voltará para a tela de login.</p><button type="button" className="gc-android__primario" onClick={sair}>Sair</button><button type="button" className="gc-android__secundario" onClick={voltar}>Cancelar</button></>}
  </div>;
}
