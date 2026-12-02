import { useState } from "react";
import { Titulo, Painel, CartaoEvento, Escolha } from "./componentes-app";
import { diaLocal, inicioMes, moeda } from "./dados-app";
import { useSessaoDemo } from "./sessao-contexto";

const br = iso => iso.split("-").reverse().join("/");
const deslocar=(d,n)=>new Date(d.getFullYear(),d.getMonth()+n,1);
const somar=(lista,tipo)=>lista.filter(i=>i.tipo===tipo&&!i.quantidade).reduce((s,i)=>s+(i.centavos||0),0);
const cores={Visitas:"#f2c94c",Cuidados:"#a6cf72",Serviços:"#80cdf8"};
function Mes({data,mudar}){
  return <div className="app-mes-fiel"><button aria-label="Mês anterior" onClick={()=>mudar(deslocar(data,-1))}>‹</button><strong>{data.toLocaleDateString("pt-BR",{month:"long"})}, {data.getFullYear()}</strong><button aria-label="Mês seguinte" onClick={()=>mudar(deslocar(data,1))}>›</button></div>;
}

// Segue TelaAgendaIntegrada, o destino ativo em SplashScreen.kt.
export function AgendaApp({dataAlvo,navegar}){
  const {eventos}=useSessaoDemo();
  const [data,setData]=useState(()=>dataAlvo?new Date(dataAlvo+"T12:00:00"):new Date());
  const [todos,setTodos]=useState(false);
  const iso=diaLocal(data),mes=inicioMes(data),ultimo=new Date(data.getFullYear(),data.getMonth()+1,0).getDate();
  const lista=eventos.filter(e=>e.data.startsWith(iso.slice(0,7)));
  const exibidos=lista.filter(e=>todos||e.data===iso).sort((a,b)=>(a.data+a.hora).localeCompare(b.data+b.hora));
  function mudar(d){setData(d);setTodos(false);}
  return <div className="app-pagina app-agenda-fiel"><Titulo acao="+ Novo compromisso" aoClicar={()=>navegar("novo-compromisso")}>Agenda</Titulo>
    <small className="app-legenda-titulo">Cores dos compromissos</small><div className="app-legenda">{Object.keys(cores).map(t=><span key={t} style={{"--cor-tipo":cores[t]}}>{t}</span>)}</div>
    <Mes data={data} mudar={mudar}/><div className="app-calendario">{["D","S","T","Q","Q","S","S"].map((d,i)=><strong key={"s"+i}>{d}</strong>)}{Array.from({length:mes.getDay()},(_,i)=><span key={"v"+i}/>)}
      {Array.from({length:ultimo},(_,i)=>{const n=i+1,id=diaLocal(new Date(data.getFullYear(),data.getMonth(),n)),tipos=[...new Set(lista.filter(e=>e.data===id).map(e=>e.tipo))];return <button key={n} aria-label={"Dia "+n+(tipos.length?", com compromisso":"")} aria-pressed={data.getDate()===n} onClick={()=>mudar(new Date(data.getFullYear(),data.getMonth(),n))}><span>{n}</span><i aria-hidden="true">{tipos.map(t=><b key={t} style={{background:cores[t]}}/>)}</i></button>;})}
    </div><div className="app-linha app-agenda-lista-titulo"><h3>Compromissos de {todos?data.toLocaleDateString("pt-BR",{month:"long"}):data.toLocaleDateString("pt-BR",{day:"numeric",month:"long"})}</h3><button onClick={()=>setTodos(!todos)}>{todos?"Ver dia":"Ver mês"}</button></div>
    {exibidos.map(e=><CartaoEvento key={e.id} evento={e} abrir={()=>navegar("evento",e.id)}/>)}{!exibidos.length&&<p>{todos?"Nenhum compromisso neste mês.":"Nenhum compromisso neste dia."}</p>}
  </div>;
}

export function EventoApp({id,voltar,abrirFicha,navegar}){
  const {eventos,setEventos,animais}=useSessaoDemo();
  const [excluir,setExcluir]=useState(false),e=eventos.find(i=>i.id===id),pet=animais.find(a=>a.id===e?.pet);
  if(!e)return <div className="app-pagina"><Titulo voltar={voltar}>Compromisso</Titulo><p>Este compromisso não está disponível.</p></div>;
  return <div className="app-pagina"><Titulo voltar={voltar}>Detalhes do compromisso</Titulo><div className="app-cartao"><h3>{e.nome}</h3><dl className="app-dados">{[["Tipo",e.tipo],["Data",br(e.data)],["Horário",e.hora],["Bichinho",pet?.nome||"Não vinculado"],["Local",e.local||"Não informado"]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>{pet&&<button className="app-secundario" onClick={()=>abrirFicha(pet.id)}>Ver ficha de {pet.nome}</button>}{e.nota&&<><h3>Observações</h3><p>{e.nota}</p></>}
    <button className="app-primario app-marrom" onClick={()=>navegar("reagendar",e.id)}>Reagendar</button><button className="app-excluir" onClick={()=>setExcluir(true)}>Excluir compromisso</button>
    {excluir&&<Painel titulo="Excluir compromisso?" fechar={()=>setExcluir(false)}><p>“{e.nome}” será removido da Agenda desta demonstração.</p><button className="app-excluir" onClick={()=>{setEventos(l=>l.filter(i=>i.id!==id));voltar();}}>Excluir</button><button className="app-secundario" onClick={()=>setExcluir(false)}>Cancelar</button></Painel>}
  </div>;
}

export function FinancasApp({navegar,voltar,historico=false,oculto,alternarVisibilidade}){
  const {movimentos}=useSessaoDemo();
  const [hoje]=useState(()=>new Date());
  const [mes,setMes]=useState(()=>inicioMes(new Date())),[filtro,setFiltro]=useState("Tudo"),[detalhe,setDetalhe]=useState(null);
  const data=historico?mes:inicioMes(hoje);
  const itens=movimentos.filter(i=>i.data.startsWith(diaLocal(data).slice(0,7))).sort((a,b)=>b.data.localeCompare(a.data));
  const entradas=somar(itens,"Doações"),saidas=somar(itens,"Despesas"),saldo=entradas-saidas;
  const filtrados=itens.filter(i=>filtro==="Tudo"||i.tipo===filtro),exibir=historico?filtrados:filtrados.slice(0,5),valor=n=>oculto?"••••":moeda(n);
  const anos=[...new Set([hoje.getFullYear(),...movimentos.map(i=>Number(i.data.slice(0,4)))])].sort((a,b)=>b-a);
  function mudar(d){setMes(d);setFiltro("Tudo");}
  return <div className="app-pagina app-financas-fiel"><Titulo voltar={historico?voltar:undefined} acao={historico?undefined:"+ Registrar"} aoClicar={()=>navegar("adicionar","financas")}>{historico?"Histórico financeiro":"Finanças"}</Titulo>
    {historico&&<><label className="app-campo">Mês<select value={mes.getMonth()} onChange={e=>mudar(new Date(mes.getFullYear(),Number(e.target.value),1))}>{Array.from({length:12},(_,i)=><option key={i} value={i}>{new Date(2026,i,1).toLocaleDateString("pt-BR",{month:"long"})}</option>)}</select></label><label className="app-campo">Ano<select value={mes.getFullYear()} onChange={e=>mudar(new Date(Number(e.target.value),mes.getMonth(),1))}>{anos.map(a=><option key={a}>{a}</option>)}</select></label></>}
    <div className="app-cartao app-saldo"><div className="app-linha"><h3>Saldo de {data.toLocaleDateString("pt-BR",{month:"long"})}</h3><button aria-label={oculto?"Mostrar valores":"Ocultar valores"} onClick={alternarVisibilidade}><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>{oculto&&<path d="m3 3 18 18"/>}</svg></button></div>
      <strong className={!oculto&&saldo!==0?(saldo>0?"positivo":"negativo"):""}>{!oculto&&saldo>0?"+ ":""}{valor(saldo)}</strong><small>{!oculto&&saldo<0?"As saídas superaram as entradas neste mês.":"Entradas menos saídas do mês"}</small>
      <div className="app-resumo-linhas">{[["Entradas","Doações em dinheiro",entradas,"positivo"],["Saídas","Despesas",saidas,"negativo"]].map(([nome,legenda,n,classe])=><div key={nome}><span><b>{nome}</b><small>{legenda}</small></span><strong className={oculto?"":classe}>{valor(n)}</strong></div>)}</div>{!historico&&<button className="app-ver-historico" onClick={()=>navegar("historico-financeiro")}>Ver histórico ›</button>}
    </div><div className="app-linha"><h3>Movimentações</h3>{!historico&&<button onClick={()=>navegar("historico-financeiro")}>Ver todas</button>}</div>{!historico&&<small>Até 5 lançamentos mais recentes do mês</small>}<div className="app-chips">{["Tudo","Doações","Despesas"].map(t=><button key={t} aria-pressed={t===filtro} onClick={()=>setFiltro(t)}>{t}</button>)}</div>
    <div className="app-movimentos-grupo">{exibir.map((i,n)=><button className="app-item app-mov" key={i.id||i.data+i.nome+n} onClick={()=>setDetalhe(i)}><span className={i.tipo==="Doações"?"app-entrada":"app-saida"}>{i.tipo==="Doações"?"↓":"↑"}</span><span><strong>{i.nome}</strong><small>{br(i.data)} · {i.detalhe}</small></span><b className={oculto?"":i.tipo==="Doações"?"positivo":"negativo"}>{oculto?"••••":i.quantidade||((i.tipo==="Doações"?"+ ":"− ")+valor(i.centavos))}</b></button>)}{!exibir.length&&<p>Nenhuma movimentação neste período.</p>}</div>
    <button className="app-secundario" onClick={()=>navegar("relatorios")}>Ver relatórios</button>{detalhe&&<Painel titulo={detalhe.nome} fechar={()=>setDetalhe(null)}><p>{br(detalhe.data)} · {detalhe.detalhe}</p><strong>{oculto?"••••":detalhe.quantidade||valor(detalhe.centavos)}</strong><p>Registro local de demonstração.</p></Painel>}
  </div>;
}

export function RelatoriosApp({voltar,oculto}){
  const {movimentos}=useSessaoDemo();
  const [mes,setMes]=useState(()=>inicioMes(new Date())),[modo,setModo]=useState("Mensal"),[faixa,setFaixa]=useState("1–7"),[aviso,setAviso]=useState("");
  const faixas=["1–7","8–14","15–21","22–fim"],periodo=movimentos.filter(i=>i.data.startsWith(diaLocal(mes).slice(0,7)));
  const escolhidos=periodo.filter(i=>modo==="Mensal"||Math.min(3,Math.floor((Number(i.dia)-1)/7))===faixas.indexOf(faixa));
  const grupos=faixas.map((_,n)=>periodo.filter(i=>Math.min(3,Math.floor((Number(i.dia)-1)/7))===n)),maximo=Math.max(1,...grupos.flatMap(g=>[somar(g,"Doações"),somar(g,"Despesas")])),v=n=>oculto?"••••":moeda(n);
  return <div className="app-pagina"><Titulo voltar={voltar}>Relatórios</Titulo><Mes data={mes} mudar={setMes}/><div className="app-chips">{["Semanal","Mensal"].map(t=><button key={t} aria-pressed={modo===t} onClick={()=>setModo(t)}>{t}</button>)}</div>{modo==="Semanal"&&<><Escolha nome="Dias do mês" valor={faixa} alterar={setFaixa} opcoes={faixas}/><small>Faixas fixas de dias; não correspondem a semanas de calendário.</small></>}
    <div className="app-cartao app-relatorio-resumo"><p>Entradas: {v(somar(escolhidos,"Doações"))}</p><p>Saídas: {v(somar(escolhidos,"Despesas"))}</p><strong>Resultado: {v(somar(escolhidos,"Doações")-somar(escolhidos,"Despesas"))}</strong></div><h3>Evolução financeira</h3>
    <div className="app-cartao">{grupos.map((g,n)=><div className="app-faixa" key={n}><strong>Dias {faixas[n]}</strong>{["Doações","Despesas"].map(t=><div className="app-barra-relatorio" key={t}><small>{t==="Doações"?"Entradas":"Despesas"}: {v(somar(g,t))}</small><div><span style={{width:oculto?"0%":100*somar(g,t)/maximo+"%",background:t==="Doações"?"#45854a":"#b5673d"}}/></div></div>)}</div>)}</div>
    <div className="app-cartao"><h3>Recebimentos sem valor em reais</h3>{escolhidos.some(i=>i.quantidade)?escolhidos.filter(i=>i.quantidade).map((i,n)=><p key={n}>{i.nome}: {oculto?"••••":i.quantidade}</p>):<p>Nenhum neste período.</p>}</div><button className="app-primario" onClick={()=>setAviso("A exportação é demonstrativa nesta prévia. Nenhum arquivo foi enviado.")}>Gerar relatório CSV</button>{aviso&&<p role="status">{aviso}</p>}<small>Registros fictícios desta visita.</small>
  </div>;
}
