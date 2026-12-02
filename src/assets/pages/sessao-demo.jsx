import { useState } from "react";
import { ContextoDemo } from "./sessao-contexto";
import { diaLocal, eventos as eventosIniciais, lancamentos as movimentosIniciais } from "./dados-app";

const perfilInicial = { nome:"Helena Silva", email:"helena@exemplo.com", telefone:"11999999999", funcao:"Administradora", abrigo:"Abrigo Esperança" };
const equipeInicial = [{id:"helena",nome:"Helena Silva",funcao:"Administradora"},{id:"ana",nome:"Ana",funcao:"Cuidadora"},{id:"paulo",nome:"Paulo",funcao:"Voluntário"}];

export function SessaoDemoProvider({ animaisIniciais, children }) {
  const [animais,setAnimais]=useState(animaisIniciais);
  const [eventos,setEventos]=useState(eventosIniciais);
  const [movimentos,setMovimentos]=useState(movimentosIniciais);
  const [perfil,setPerfil]=useState(perfilInicial);
  const [membros,setMembros]=useState(equipeInicial);
  function reiniciar(){setAnimais(animaisIniciais);setEventos(eventosIniciais);setMovimentos(movimentosIniciais);setPerfil(perfilInicial);setMembros(equipeInicial);}
  function salvarFormulario(tela,alvo,valores,tipo){
    const id=alvo||crypto.randomUUID();
    if(tela==="nova-ficha"||tela==="editar-ficha"){
      const pet={id,imagem:valores.imagem||null,nome:valores.nome.trim(),idade:valores.idade||"Não informada",especie:valores.especie==="Gato"?"Gatos":valores.especie==="Cão"?"Cães":"Não informada",sexo:valores.sexo||"Não informado",status:valores.situacao||"Disponível",raca:valores.raca||"Não informada",castrado:valores.castracao||"Não informada",sobre:valores.sobre||"",porte:valores.porte||"",cor:valores.cor||"",vacinas:valores.vacinas||"",saude:valores.saude||"",medicamentos:valores.medicamentos||"",observacoes:valores.observacoes||""};
      setAnimais(lista=>tela==="editar-ficha"?lista.map(a=>a.id===alvo?{...a,...pet}:a):[...lista,pet]);
      return {tela:"ficha",alvo:id};
    }
    if(tela==="novo-compromisso"||tela==="reagendar"){
      const registro={id,nome:valores.nome.trim(),data:valores.data,hora:valores.hora,tipo:valores.tipo||"Cuidados",pet:animais.find(a=>a.nome===valores.animal)?.id,local:valores.local||"",nota:valores.observacoes||""};
      setEventos(lista=>tela==="reagendar"?lista.map(e=>e.id===alvo?registro:e):[...lista,registro]);
      return {tela:"agenda",alvo:valores.data};
    }
    if(tela==="doacao"||tela==="despesa"){
      const data=valores.data||diaLocal(new Date());
      const produto=tela==="doacao"&&tipo==="Produtos";
      const registro={id,data,dia:data.slice(-2),nome:produto?valores.produto:(valores.descricao||"Doação"),tipo:tela==="despesa"?"Despesas":"Doações",centavos:produto?0:Math.round(Number(valores.valor)*100),quantidade:produto?valores.quantidade:undefined,detalhe:produto?"Produtos":tela==="despesa"?(valores.categoria||"Outros"):"Dinheiro"};
      setMovimentos(lista=>[registro,...lista]);return {tela:"financas"};
    }
    if(tela==="convite"){
      setMembros(lista=>[...lista,{id,nome:valores.nome.trim(),funcao:valores.funcao||"Cuidador",convite:true}]);return {tela:"equipe"};
    }
    return {tela:"perfil"};
  }
  return <ContextoDemo.Provider value={{animais,setAnimais,eventos,setEventos,movimentos,perfil,setPerfil,membros,reiniciar,salvarFormulario}}>{children}</ContextoDemo.Provider>;
}

