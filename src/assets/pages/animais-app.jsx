import { useState } from "react";
import { Titulo, Busca, Painel, Escolha } from "./componentes-app";
import { fotos, normalizar } from "./dados-app";
import { useSessaoDemo } from "./sessao-contexto";

const etapas={lua:"Entrevista",bento:"Pessoa interessada",mel:"Visita marcada",tico:"Acompanhamento"};
function Foto({pet}){return pet.imagem?<img className="app-avatar" src={pet.imagem} alt=""/>:<span className="app-inicial">{pet.nome[0]}</span>;}
function Situacao({situacao}){return <span className="app-situacao" data-situacao={situacao}>{situacao}</span>;}

export function AnimaisApp({animais,navegar}){
  const [busca,setBusca]=useState(""),[especie,setEspecie]=useState("Todos"),[situacao,setSituacao]=useState("Todas"),[filtros,setFiltros]=useState(false);
  const lista=animais.filter(p=>!p.arquivado&&normalizar(p.nome).includes(normalizar(busca))&&(especie==="Todos"||p.especie===especie)&&(situacao==="Todas"||p.status===situacao));
  return <div className="app-pagina app-animais-fiel"><Titulo acao="+ Adicionar" aoClicar={()=>navegar("adicionar","animais")}>Animais</Titulo><Busca texto="Buscar por ficha" valor={busca} alterar={setBusca} filtro={()=>setFiltros(true)}/>
    <div className="app-chips app-filtros-especie">{["Todos","Cães","Gatos"].map(s=><button key={s} aria-pressed={s===especie} onClick={()=>setEspecie(s)}>{s}</button>)}</div>
    <div className="app-linha app-fichas-titulo"><div><h3>Fichas do abrigo</h3><small>{lista.length} {lista.length===1?"ficha":"fichas"}</small></div><button className="app-arquivo" onClick={()=>navegar("arquivadas")}><span aria-hidden="true">▤</span> Fichas arquivadas</button></div>
    {lista.map(p=><button className="app-cartao app-item app-animal" key={p.id} onClick={()=>navegar("ficha",p.id)}><Foto pet={p}/><span><strong>{p.nome}</strong><small>{p.idade}</small></span><Situacao situacao={p.status}/></button>)}{!lista.length&&<p>Nenhum bichinho encontrado.</p>}
    <button className="app-secundario" onClick={()=>navegar("adocoes")}>Acompanhar adoções</button><button className="app-secundario" onClick={()=>navegar("divulgacao")}>Divulgação dos bichinhos</button>
    {filtros&&<Painel titulo="Situação do animal" fechar={()=>setFiltros(false)}><div className="app-opcoes-filtro">{["Todas","Disponível","Visita marcada","Em tratamento","Adotado"].map(s=><button key={s} aria-pressed={situacao===s} onClick={()=>{setSituacao(s);setFiltros(false);}}>{situacao===s?"✓ ":""}{s}</button>)}</div></Painel>}
  </div>;
}

export function FichaApp({pet,voltar,navegar}){
  const {setAnimais}=useSessaoDemo();
  const [arquivar,setArquivar]=useState(false),[situacao,setSituacao]=useState(false);
  if(!pet)return <div className="app-pagina"><Titulo voltar={voltar}>Ficha</Titulo><p>Ficha não disponível.</p></div>;
  function definir(atributos){setAnimais(lista=>lista.map(a=>a.id===pet.id?{...a,...atributos}:a));}
  return <div className="app-pagina app-ficha-fiel"><button className="app-voltar app-voltar-ficha" aria-label="Voltar" onClick={voltar}>‹</button>
    <div className="app-foto-ficha">{pet.imagem?<img src={pet.imagem} alt={pet.nome}/>:<span>Sem foto cadastrada</span>}{!pet.arquivado&&<button className="app-editar-foto" aria-label="Editar ficha" onClick={()=>navegar("editar-ficha",pet.id)}>✎</button>}</div>
    <div className="app-linha app-nome-ficha"><h2>{pet.nome} <span className="app-sexo" data-sexo={pet.sexo}>{pet.sexo==="Fêmea"?"♀":pet.sexo==="Macho"?"♂":""}</span></h2><Situacao situacao={pet.status}/>{!pet.arquivado&&<button aria-label="Editar situação do animal" onClick={()=>setSituacao(true)}>✎</button>}</div>
    <div className="app-cartao"><h3>Dados do animal</h3><dl className="app-dados">{[["Espécie",pet.especie==="Gatos"?"Gato":pet.especie==="Cães"?"Cão":pet.especie],["Raça",pet.raca||"SRD"],["Idade",pet.idade],["Sexo",pet.sexo],["Status reprodutivo",pet.castrado],["Cor",pet.cor],["Porte",pet.porte]].filter(([,v])=>v).map(([n,v])=><div key={n}><dt>{n}</dt><dd>{v}</dd></div>)}</dl></div>
    <h3>Sobre {pet.nome}</h3><p>{pet.sobre||"Sem descrição cadastrada."}</p>{pet.observacoes&&<><h3>Observações adicionais</h3><p>{pet.observacoes}</p></>}<h3>Histórico de saúde</h3><div className="app-historico">{pet.vacinas||pet.saude||pet.medicamentos?<><p>Vacinações: {pet.vacinas||"Não informadas"}</p><p>Condições: {pet.saude||"Não informadas"}</p><p>Medicamentos: {pet.medicamentos||"Não informados"}</p></>:<><strong>Nenhum registro cadastrado</strong><p>Vacinas, consultas e tratamentos aparecerão aqui quando forem registrados.</p></>}</div>
    {!pet.arquivado?<><button className="app-primario" onClick={()=>navegar("adocao-"+pet.id)}>Acompanhar adoção</button><button className="app-secundario" onClick={()=>navegar("postagem",pet.id)}>Criar arte para divulgação</button><button className="app-excluir" onClick={()=>setArquivar(true)}>Arquivar ficha</button></>:<><p>Esta ficha está arquivada. Restaure para voltar a editá-la.</p><button className="app-primario app-marrom" onClick={()=>definir({arquivado:false})}>Restaurar ficha</button></>}
    {situacao&&<Painel titulo="Situação do animal" fechar={()=>setSituacao(false)}><div className="app-opcoes-filtro">{["Disponível","Visita marcada","Em tratamento","Adotado"].map(s=><button key={s} onClick={()=>{definir({status:s});setSituacao(false);}}>{s}</button>)}</div></Painel>}
    {arquivar&&<Painel titulo={"Arquivar a ficha de "+pet.nome+"?"} fechar={()=>setArquivar(false)}><p>A ficha sairá da lista ativa. Você poderá restaurá-la durante esta demonstração.</p><button className="app-excluir" onClick={()=>{definir({arquivado:true});setArquivar(false);navegar("arquivadas");}}>Arquivar ficha</button><button className="app-secundario" onClick={()=>setArquivar(false)}>Cancelar</button></Painel>}
  </div>;
}

export function ArquivadasApp({voltar,navegar}){
  const {animais,setAnimais}=useSessaoDemo(),lista=animais.filter(a=>a.arquivado);
  return <div className="app-pagina"><Titulo voltar={voltar}>Fichas arquivadas</Titulo><p>No aplicativo, as fichas podem ser restauradas em até 30 dias. Nesta prévia, as alterações duram somente esta visita.</p>{!lista.length&&<p>Nenhuma ficha arquivada.</p>}{lista.map(p=><div className="app-cartao" key={p.id}><div className="app-item"><Foto pet={p}/><span><strong>{p.nome}</strong><small>{p.idade}</small></span></div><div className="app-dupla"><button onClick={()=>navegar("ficha",p.id)}>Ver ficha</button><button className="app-primario app-marrom" onClick={()=>setAnimais(l=>l.map(a=>a.id===p.id?{...a,arquivado:false}:a))}>Restaurar</button></div></div>)}</div>;
}

export function AdocoesApp({animais,voltar,navegar}){
  const [busca,setBusca]=useState(""),[etapa,setEtapa]=useState("Todas");
  const lista=animais.filter(p=>!p.arquivado&&normalizar(p.nome+" Pessoa de exemplo").includes(normalizar(busca))&&(etapa==="Todas"||(etapas[p.id]||"Pessoa interessada")===etapa));
  return <div className="app-pagina"><Titulo voltar={voltar}>Adoções</Titulo><Busca valor={busca} alterar={setBusca} texto="Buscar bichinho ou pessoa"/><Escolha nome="Etapa" valor={etapa} alterar={setEtapa} opcoes={["Todas",...new Set(Object.values(etapas))]}/><h3>Processos em andamento</h3>{lista.map(p=><button className="app-cartao app-item" key={p.id} onClick={()=>navegar("adocao-"+p.id)}><Foto pet={p}/><span><strong>{p.nome}</strong><small>Pessoa de exemplo · {etapas[p.id]||"Pessoa interessada"}</small></span>›</button>)}{!lista.length&&<p>Nenhum processo encontrado.</p>}</div>;
}

export function AbrigoApp({animais,voltar,navegar}){
  const {membros}=useSessaoDemo(),acolhidos=animais.filter(a=>!a.arquivado&&a.status!=="Adotado").length;
  return <div className="app-pagina"><Titulo voltar={voltar}>Meu abrigo</Titulo><img className="app-capa" src={fotos+"abrigopersona.jpg"} alt="Abrigo Esperança"/><h2>Abrigo Esperança</h2><p>Vila Esperança · São Paulo</p><p>Um espaço de acolhimento e cuidado para os bichinhos. Dados ilustrativos.</p><div className="app-estatisticas-abrigo">{[[acolhidos,"Animais"],[60,"Capacidade"],[Math.max(0,60-acolhidos),"Vagas"]].map(([n,t])=><div key={t}><strong>{n}</strong><small>{t}</small></div>)}</div><div className="app-cartao"><h3>Contato</h3><dl className="app-dados">{[["E-mail","abrigo@exemplo.com"],["Telefone","Não informado"],["Endereço","Vila Esperança · São Paulo"],["Rede social","Não informada"]].map(([n,v])=><div key={n}><dt>{n}</dt><dd>{v}</dd></div>)}</dl></div><h3>Equipe</h3><div className="app-equipe-mini">{membros.map(m=><button key={m.id} onClick={()=>navegar("equipe")}><span className="app-inicial">{m.nome[0]}</span><small>{m.nome.split(" ")[0]}</small></button>)}</div><button className="app-secundario" onClick={()=>navegar("equipe")}>Ver equipe do abrigo</button></div>;
}

export function EquipeApp({voltar,navegar}){
  const {membros}=useSessaoDemo();
  const [busca,setBusca]=useState(""),[membro,setMembro]=useState(null),[permissoes,setPermissoes]=useState(false);
  const lista=membros.filter(m=>normalizar(m.nome+" "+m.funcao).includes(normalizar(busca)));
  return <div className="app-pagina"><Titulo voltar={voltar} acao="Convidar" aoClicar={()=>navegar("convite")}>Equipe do abrigo</Titulo><Busca valor={busca} alterar={setBusca} texto="Pesquisar membro"/>{lista.map(m=><button key={m.id} className="app-cartao app-item" onClick={()=>setMembro(m)}><span className="app-inicial">{m.nome[0]}</span><span><strong>{m.nome}</strong><small>{m.funcao}{m.convite?" · Convite demonstrativo":""}</small></span>›</button>)}{!lista.length&&<p>Nenhum integrante encontrado.</p>}{membro&&<Painel titulo={permissoes?"Permissões":"Perfil do integrante"} fechar={()=>{setMembro(null);setPermissoes(false);}}><h3>{membro.nome}</h3><p>{membro.funcao} · Abrigo Esperança</p>{permissoes?["Consultar fichas","Editar fichas","Gerenciar agenda","Registrar doações","Registrar despesas"].map(n=><label className="app-preferencia" key={n}>{n}<input type="checkbox" defaultChecked/></label>):<button className="app-secundario" onClick={()=>setPermissoes(true)}>Ver permissões</button>}</Painel>}</div>;
}
