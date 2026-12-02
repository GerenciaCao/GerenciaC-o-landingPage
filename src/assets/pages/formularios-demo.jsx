import { useState } from "react";
import { useSessaoDemo } from "./sessao-contexto";
import { diaLocal, titulosFormularios } from "./dados-app";
import { Painel, Titulo } from "./componentes-app";

const campo = (id, nome, tipo = "text", opcoes) => ({ id, nome, tipo, opcoes });
const bichinho = animais => campo("animal", "Bichinho relacionado · opcional", "select", ["Não vinculado", ...animais.map(a => a.nome)]);
const data = () => campo("data", "Data *", "date");
const hora = () => campo("hora", "Horário *", "time");

function camposDaTela(tela, tipo, animais) {
  switch (tela) {
    case "nova-ficha": case "editar-ficha": return [
      campo("nome", "Nome *"),
      campo("especie", "Espécie · opcional", "select", ["Não informada", "Cão", "Gato", "Outro"]),
      campo("sexo", "Sexo · opcional", "select", ["Não informado", "Macho", "Fêmea"]),
      campo("situacao", "Situação do animal", "select", ["Disponível", "Em tratamento", "Visita marcada", "Adotado"]),
      campo("raca", "Raça"), campo("idade", "Idade"),
      campo("porte", "Porte", "select", ["Não informado", "Pequeno", "Médio", "Grande"]),
      campo("castracao", "Castração", "select", ["Não informada", "Castrado", "Não castrado"]),
      campo("cor", "Cor da pelagem"), campo("vacinas", "Vacinações", "textarea"),
      campo("saude", "Condições de saúde", "textarea"), campo("medicamentos", "Medicamentos em uso"),
      campo("sobre", "Descrição e comportamento", "textarea"), campo("observacoes", "Observações adicionais", "textarea"),
    ];
    case "doacao": return [
      ...(tipo === "Dinheiro" ? [campo("valor", "Valor *", "number")] : [campo("produto", "Título do produto *"), campo("quantidade", "Quantidade e unidade *")]),
      data(), hora(), bichinho(animais), campo("descricao", "Descrição · opcional"), campo("observacoes", "Observações · opcional", "textarea"),
    ];
    case "despesa": return [campo("descricao", "Descrição *"), campo("valor", "Valor *", "number"), data(), campo("categoria", "Categoria", "select", ["Outros", "Alimentação", "Saúde", "Higiene", "Transporte"]), campo("observacoes", "Observações · opcional", "textarea")];
    case "novo-compromisso": case "reagendar": return [campo("nome", "Nome do compromisso *"), data(), hora(), bichinho(animais), campo("tipo", "Tipo", "select", ["Cuidados", "Visitas", "Serviços"]), campo("local", "Local · opcional"), campo("observacoes", "Observações · opcional", "textarea")];
    case "dados": return [campo("nome", "Nome *"), campo("email", "E-mail *", "email"), campo("telefone", "Telefone com DDD", "tel")];
    case "convite": return [campo("nome", "Nome *"), campo("email", "E-mail *", "email"), campo("funcao", "Função", "select", ["Cuidador", "Voluntário", "Administrador"])];
    default: return [];
  }
}

// Os registros existem somente na memória da demonstração, sem conta ou servidor.
export function FormularioDemo({ tela, alvo, voltar, animais, inicial = {}, aoSalvar }) {
  const {salvarFormulario}=useSessaoDemo();
  const [tipo, setTipo] = useState("Dinheiro");
  const [valores, setValores] = useState(() => ({ data: diaLocal(new Date()), ...inicial }));
  const [concluido, setConcluido] = useState(false);
  const [descartar, setDescartar] = useState(false);
  const [fotosAbertas,setFotosAbertas]=useState(false);
  const [alterado, setAlterado] = useState(false);
  const campos = camposDaTela(tela, tipo, animais);
  const ficha = tela === "nova-ficha" || tela === "editar-ficha";
  function alterar(id, valor) { setAlterado(true); setValores(v => ({ ...v, [id]: valor })); setConcluido(false); }
  function cancelar() { if (alterado && !concluido) setDescartar(true); else voltar(); }
  return <div className="app-pagina">
    <Titulo voltar={cancelar}>{titulosFormularios[tela]}</Titulo>
    <p className="app-aviso-demo">Demonstração com dados fictícios. Alterações apenas nesta visita.</p>
    {ficha && <button type="button" className="app-foto-exemplo" onClick={()=>setFotosAbertas(true)}>{valores.imagem?<img className="app-foto-formulario" src={valores.imagem} alt="Imagem escolhida"/>:<><img src="/images/demo/inicio_pata.svg" alt=""/><span>Adicionar imagem</span></>}</button>}
    {tela === "doacao" && <div className="app-abas">{["Dinheiro", "Produtos"].map(t => <button key={t} type="button" aria-pressed={tipo === t} onClick={() => { setTipo(t); setConcluido(false); }}>{t}</button>)}</div>}
    <form onSubmit={e => { e.preventDefault(); const rota=salvarFormulario(tela,alvo,valores,tipo); setConcluido(true); aoSalvar(rota); }} autoComplete="off">
      {campos.map(c => {
        const valor = valores[c.id] ?? c.opcoes?.[0] ?? "";
        return <label className="app-campo" key={c.id}>{c.nome}
          {c.tipo === "select" ? <select value={valor} onChange={e => alterar(c.id, e.target.value)}>{c.opcoes.map(o => <option key={o}>{o}</option>)}</select> :
            c.tipo === "textarea" ? <textarea rows={3} maxLength={1000} value={valor} onChange={e => alterar(c.id, e.target.value)}/> :
              <input type={c.tipo} required={c.nome.endsWith("*")} min={c.tipo === "number" ? "0.01" : undefined} step={c.tipo === "number" ? "0.01" : undefined} maxLength={c.tipo === "tel" ? 16 : 120} value={valor} onChange={e => alterar(c.id, e.target.value)}/>}
        </label>;
      })}
      <button className="app-primario" type="submit">{({"nova-ficha":"Salvar ficha","editar-ficha":"Salvar alterações",doacao:"Salvar doação",despesa:"Salvar despesa","novo-compromisso":"Salvar compromisso",reagendar:"Salvar alterações",convite:"Convidar membro"})[tela]||"Salvar"}</button>
    </form>
    <button className="app-secundario" type="button" onClick={cancelar}>Cancelar</button>
    {descartar && <Painel titulo="Descartar rascunho?" fechar={() => setDescartar(false)}><p>Os campos preenchidos nesta prévia serão descartados.</p><button className="app-primario" onClick={voltar}>Descartar e voltar</button><button className="app-secundario" onClick={() => setDescartar(false)}>Continuar editando</button></Painel>}
    {fotosAbertas&&<Painel titulo="Adicionar imagem" fechar={()=>setFotosAbertas(false)}><p>Escolha uma imagem de exemplo para esta demonstração.</p><div className="app-dupla">{[["gato1.png","Gato"],["dog1.png","Cão"]].map(([arquivo,nome])=><button key={arquivo} className="app-foto-opcao" onClick={()=>{alterar("imagem","/images/demo/"+arquivo);setFotosAbertas(false);}}><img src={"/images/demo/"+arquivo} alt=""/>{nome}</button>)}</div></Painel>}
  </div>;
}

export function PreferenciasDemo({ tela, voltar, preferencias, alterar }) {
  const [aviso, setAviso] = useState("");
  const titulos = { notificacoes: "Notificações", seguranca: "Segurança e privacidade", aparencia: "Aparência e acessibilidade" };
  const itens = tela === "notificacoes" ? ["Pausar todas as notificações", "Modo descanso", "Mensagens", "Notificações por e-mail", "Notificações por SMS"] : ["Salvar informações da conta", "Conta privada"];
  return <div className="app-pagina"><Titulo voltar={voltar}>{titulos[tela]}</Titulo>
    <p className="app-aviso-demo">Preferências de demonstração, válidas apenas nesta visita.</p>
    {tela === "aparencia" ? <>
      <label className="app-campo">Tema<select value={preferencias.tema || "Claro"} onChange={e => alterar("tema", e.target.value)}>{["Claro", "Escuro"].map(t => <option key={t}>{t}</option>)}</select></label>
      <label className="app-campo">Tamanho do texto<select value={preferencias.texto || "Padrão"} onChange={e => alterar("texto", e.target.value)}>{["Padrão", "Ampliado"].map(t => <option key={t}>{t}</option>)}</select></label>
      <label className="app-campo">Brilho da prévia<input type="range" min="60" max="100" value={preferencias.brilho || 100} onChange={e => alterar("brilho", Number(e.target.value))}/></label>
    </> : itens.map(n => <label className="app-preferencia" key={n}>{n}<input type="checkbox" checked={!!preferencias[n]} onChange={e => alterar(n, e.target.checked)}/></label>)}
    {tela === "seguranca" && <><button className="app-secundario" onClick={() => setAviso("A alteração de senha está disponível na conta real do aplicativo.")}>Alterar senha</button>{aviso && <p role="status">{aviso}</p>}</>}
  </div>;
}
