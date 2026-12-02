import { useState } from "react";
import { Escolha, Painel, Titulo } from "./componentes-app";
import { useSessaoDemo } from "./sessao-contexto";
import { FiUser, FiUsers, FiShield, FiBell, FiSun, FiHelpCircle, FiHome, FiLogOut } from "react-icons/fi";
import { fotos } from "./dados-app";

const grupos=[
  ["MINHA CONTA",[["Dados pessoais","Nome, foto e contato","dados"],["Segurança e acesso","Senha e privacidade","seguranca"]]],
  ["PREFERÊNCIAS",[["Notificações","Lembretes e avisos","notificacoes"],["Aparência e acessibilidade","Tema, texto e leitura","aparencia"]]],
  ["PRECISA DE AJUDA?",[["Ajuda e sobre o aplicativo","","ajuda"]]]
];

const iconesPerfil={dados:FiUser,seguranca:FiShield,notificacoes:FiBell,aparencia:FiSun,ajuda:FiHelpCircle};
export function PerfilApp({voltar,navegar}){
  const {perfil,setPerfil}=useSessaoDemo();
  const [editar,setEditar]=useState(false),[valores,setValores]=useState(perfil);
  function abrir(t){if(t==="dados"){setValores(perfil);setEditar(true);}else navegar(t);}
  return <div className="app-pagina app-perfil-fiel"><Titulo voltar={voltar}>Meu perfil</Titulo><div className="app-cartao app-identidade"><img src={fotos+"persona.png"} alt={perfil.nome}/><div><h3>{perfil.nome}</h3><small>{perfil.funcao}</small><p>{perfil.abrigo}</p><button onClick={()=>abrir("dados")}>Editar perfil</button></div></div>
    <div className="app-dupla app-atalhos-perfil">{[["Meu abrigo","Dados e contatos","abrigo",FiHome],["Equipe do abrigo","Membros e funções","equipe",FiUsers]].map(([n,d,t,Icone])=><button key={t} onClick={()=>abrir(t)}><Icone size={28} aria-hidden="true"/><strong>{n}</strong><small>{d}</small></button>)}</div>
    {grupos.map(([titulo,itens])=><section className="app-grupo" key={titulo}><h3>{titulo}</h3><div className="app-cartao">{itens.map(([n,d,t])=>{const Icone=iconesPerfil[t];return <button key={t} onClick={()=>abrir(t)}><i className="app-icone-perfil"><Icone size={24} aria-hidden="true"/></i><span><b>{n}</b>{d&&<small>{d}</small>}</span><b aria-hidden="true">›</b></button>;})}</div></section>)}
    <button className="app-secundario app-sair-perfil" onClick={()=>navegar("sair")}><FiLogOut size={24} aria-hidden="true"/>Sair da conta</button><p className="app-assinatura">GerenciaCão · Feito para quem acolhe</p>
    {editar&&<Painel titulo="Editar perfil" fechar={()=>setEditar(false)}><form onSubmit={e=>{e.preventDefault();setPerfil({...perfil,...valores});setEditar(false);}} autoComplete="off">{[["nome","Nome","text"],["email","E-mail","email"],["telefone","Telefone com DDD","tel"]].map(([id,n,t])=><label className="app-campo" key={id}>{n}<input type={t} required pattern={id==="telefone"?"[0-9]{10,11}":undefined} value={valores[id]} onChange={e=>setValores(v=>({...v,[id]:e.target.value}))}/></label>)}<p>Nesta demonstração, as alterações ficam apenas na sessão.</p><button className="app-primario app-marrom" type="submit">Salvar alterações</button><button className="app-secundario" type="button" onClick={()=>setEditar(false)}>Cancelar</button></form></Painel>}
  </div>;
}

const modelos=["Procura um lar","Foi adotado!","Conheça o bichinho"];
const tituloModelo=(nome,modelo)=>modelo===modelos[0]?nome+" procura um lar":modelo===modelos[1]?nome+" foi adotado!":"Conheça "+nome;
export function PostagemApp({ animais, alvo, voltar }){
  const [nome,setNome]=useState(animais.find(a=>a.id===alvo)?.nome||animais[0]?.nome||""),[modelo,setModelo]=useState(modelos[0]);
  const pet=animais.find(a=>a.nome===nome);
  if(!pet) return <div className="app-pagina"><Titulo voltar={voltar}>Criar postagem</Titulo><p>Nenhum bichinho disponível para criar uma postagem.</p></div>;
  return <div className="app-pagina"><Titulo voltar={voltar}>Criar postagem</Titulo>
    <Escolha nome="Bichinho" valor={nome} alterar={setNome} opcoes={animais.map(a=>a.nome)}/>
    <div className="app-chips">{modelos.map(m=><button key={m} aria-pressed={modelo===m} onClick={()=>setModelo(m)}>{m}</button>)}</div>
    <ArtePostagem key={pet.id+modelo} pet={pet} modelo={modelo}/></div>;
}
function ArtePostagem({pet,modelo}){
  const [editar,setEditar]=useState(false);
  const [titulo,setTitulo]=useState(tituloModelo(pet.nome,modelo));
  const [texto,setTexto]=useState(pet.idade+" · SRD\n"+pet.sobre);
  return <><h3>Prévia da publicação</h3><div className="app-postagem" style={{backgroundImage:`url(${fotos}${modelo===modelos[2]?"modelo_arte_adocao_3.png":"modelo_arte_adocao.png"})`}}>{pet.imagem?<img className="app-postagem-animal" src={pet.imagem} alt={pet.nome}/>:<img src={fotos+"inicio_pata.svg"} alt=""/>}<strong>{titulo}</strong><p>{texto}</p><small>Abrigo Esperança</small></div>
    <button onClick={()=>setEditar(!editar)}>{editar?"Ocultar edição":"Editar texto"}</button>
    {editar&&<><label className="app-campo">Título da publicação<input maxLength={120} value={titulo} onChange={e=>setTitulo(e.target.value)}/></label>
      <label className="app-campo">Texto da publicação<textarea rows="4" maxLength="420" value={texto} onChange={e=>setTexto(e.target.value)}/></label></>}
    <p>O compartilhamento da publicação está disponível no aplicativo.</p></>;
}
