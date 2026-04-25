
"use client";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { ArrowLeft, Plus, Download, Eye, Edit2 } from "lucide-react";

const instituicoes = [
  {id:"i1",nome:"Universidade de São Paulo (USP)",tipo:"Pública Federal",cidade:"São Paulo",uf:"SP",coordenador:"Prof. Dr. Carlos Silva",email:"estagios@usp.br",tel:"(11) 3091-1000",estagiarios:12,status:"ativa",cursos:["Administração","Direito","Engenharia","TI"]},
  {id:"i2",nome:"UNICAMP",tipo:"Pública Estadual",cidade:"Campinas",uf:"SP",coordenador:"Prof. Dr. Maria Oliveira",email:"estagios@unicamp.br",tel:"(19) 3521-0000",estagiarios:8,status:"ativa",cursos:["Ciência da Computação","Engenharia","Matemática"]},
  {id:"i3",nome:"PUC-SP",tipo:"Privada",cidade:"São Paulo",uf:"SP",coordenador:"Prof. Dr. Ana Ferreira",email:"estagios@pucsp.br",tel:"(11) 3124-0000",estagiarios:5,status:"ativa",cursos:["Direito","Marketing","Psicologia"]},
  {id:"i4",nome:"FATEC São Paulo",tipo:"Pública Estadual",cidade:"São Paulo",uf:"SP",coordenador:"Prof. Roberto Melo",email:"estagios@fatecsp.br",tel:"(11) 3392-0000",estagiarios:9,status:"ativa",cursos:["Sistemas de Informação","Logística","Gestão"]},
  {id:"i5",nome:"FGV São Paulo",tipo:"Privada",cidade:"São Paulo",uf:"SP",coordenador:"Prof. Dr. Paulo Costa",email:"estagios@fgvsp.br",tel:"(11) 3799-0000",estagiarios:3,status:"ativa",cursos:["Administração","Economia","Marketing"]},
];

const estagiariosIES = [
  {nome:"Ana Lima",curso:"Administração",empresa:"TechCorp",status:"ativo",nota:"9.2"},
  {nome:"Rafael Torres",curso:"Ciência da Computação",empresa:"TechCorp",status:"ativo",nota:"9.8"},
  {nome:"Juliana Rocha",curso:"Direito",empresa:"Logística Brasil",status:"em_processo",nota:"—"},
];

const docs = [
  {nome:"Convênio IES — USP",status:"assinado",data:"Jan/2024"},
  {nome:"Avaliação Semestral — Ana Lima",status:"pendente",data:"—"},
  {nome:"Avaliação Semestral — Rafael Torres",status:"pendente",data:"—"},
];

export default function InstituicoesPage() {
  const [detalhe, setDetalhe] = useState<string|null>(null);
  const [novaIES, setNovaIES] = useState(false);
  const [abaDetalhe, setAbaDetalhe] = useState("Dados");
  const [acompModal, setAcompModal] = useState(false);
  const { show } = useToast();

  const ies = instituicoes.find(i=>i.id===detalhe);

  if (detalhe && ies) {
    const abas = ["Dados","Estagiários","Documentos","Acompanhamento"];
    return (
      <div>
        <div className="flex items-center gap-3 mb-5">
          <Button variant="secondary" size="sm" onClick={()=>setDetalhe(null)}><ArrowLeft size={14}/> Voltar</Button>
          <h2 className="text-lg font-bold">{ies.nome}</h2>
          <Badge variant="green">Ativa</Badge>
          <Button variant="secondary" size="sm" className="ml-auto" onClick={()=>show("Edição de IES em breve!")}><Edit2 size={13}/>Editar</Button>
        </div>

        <div className="flex gap-1 mb-5 bg-slate-100 rounded-xl p-1 w-fit">
          {abas.map(a=>(
            <button key={a} onClick={()=>setAbaDetalhe(a)} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${abaDetalhe===a?"bg-white shadow text-[#0f2a5e]":"text-slate-500 hover:text-slate-700"}`}>{a}</button>
          ))}
        </div>

        {abaDetalhe==="Dados"&&(
          <div className="grid grid-cols-3 gap-5">
            <Card className="col-span-2 p-5">
              <h3 className="text-sm font-bold mb-3">🏫 Informações da IES</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[["Tipo",ies.tipo],["Coordenador",ies.coordenador],["E-mail",ies.email],["Telefone",ies.tel],["Cidade",`${ies.cidade}, ${ies.uf}`],["Estagiários Ativos",String(ies.estagiarios)]].map(([l,v])=>(
                  <div key={l} className="border-b border-slate-50 py-1.5"><p className="text-xs text-slate-400">{l}</p><p className="font-semibold">{v}</p></div>
                ))}
              </div>
              <h3 className="text-sm font-bold mt-4 mb-2">📚 Cursos com Convênio</h3>
              <div className="flex flex-wrap gap-2">{ies.cursos.map(c=><Badge key={c} variant="blue">{c}</Badge>)}</div>
            </Card>
            <Card className="p-4 space-y-2">
              <p className="text-xs font-bold text-slate-500 mb-2">Ações</p>
              <Button className="w-full justify-center" size="sm" onClick={()=>show("E-mail enviado à IES! ✉️")}>✉️ Enviar E-mail</Button>
              <Button variant="secondary" className="w-full justify-center" size="sm" onClick={()=>show("Relatório exportado!")}>📊 Exportar Relatório</Button>
              <Button variant="secondary" className="w-full justify-center" size="sm" onClick={()=>setAcompModal(true)}>📝 Acompanhamento</Button>
            </Card>
          </div>
        )}

        {abaDetalhe==="Estagiários"&&(
          <Card>
            <div className="p-4 border-b border-slate-100"><p className="text-sm font-bold">{ies.estagiarios} estagiários vinculados</p></div>
            <table className="w-full">
              <thead><tr className="border-b border-slate-100">{["Nome","Curso","Empresa","Status","Avaliação","Ações"].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>)}</tr></thead>
              <tbody>
                {estagiariosIES.map((e,i)=>(
                  <tr key={i} className="border-b border-slate-50 last:border-0">
                    <td className="px-5 py-3 text-sm font-semibold">{e.nome}</td>
                    <td className="px-5 py-3 text-sm">{e.curso}</td>
                    <td className="px-5 py-3 text-sm text-slate-600">{e.empresa}</td>
                    <td className="px-5 py-3"><Badge variant={e.status==="ativo"?"green":"blue"}>{e.status==="ativo"?"Em Estágio":"Em Processo"}</Badge></td>
                    <td className="px-5 py-3 text-sm font-bold text-emerald-600">{e.nota}</td>
                    <td className="px-5 py-3"><Button size="sm" variant="secondary" onClick={()=>show("Detalhes do estágio!")}>Ver</Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}

        {abaDetalhe==="Documentos"&&(
          <Card>
            {docs.map((d,i)=>(
              <div key={i} className={`flex items-center justify-between px-5 py-4 ${i<docs.length-1?"border-b border-slate-50":""}`}>
                <div><p className="text-sm font-medium">{d.nome}</p><p className="text-xs text-slate-400">{d.data}</p></div>
                <div className="flex items-center gap-2">
                  <Badge variant={d.status==="assinado"?"green":"yellow"}>{d.status==="assinado"?"Assinado ✓":"Pendente"}</Badge>
                  {d.status==="pendente"&&<Button size="sm" onClick={()=>show("Enviado para assinatura! ✓")}>Assinar</Button>}
                  {d.status==="assinado"&&<Button size="sm" variant="secondary" onClick={()=>show("Download iniciado!")}><Download size={12}/>Baixar</Button>}
                </div>
              </div>
            ))}
          </Card>
        )}

        {abaDetalhe==="Acompanhamento"&&(
          <div className="space-y-4">
            <Card className="p-5">
              <h3 className="text-sm font-bold mb-3">📊 Acompanhamento do Desenvolvimento</h3>
              <p className="text-xs text-slate-500 mb-4">Esta área é visível pela IES no painel delas. Empresa e Smarter podem registrar observações aqui.</p>
              {[
                {autor:"Smarter Estágios",data:"15/03/2025",texto:"Estagiários apresentando ótima adaptação. Empresas satisfeitas com o desempenho geral da turma."},
                {autor:"TechCorp Brasil",data:"01/04/2025",texto:"Ana Lima superou as expectativas no mês de março. Rafael Torres está demonstrando excelente capacidade técnica."},
              ].map((obs,i)=>(
                <div key={i} className="border border-slate-200 rounded-xl p-4 mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#0f2a5e]">{obs.autor}</span>
                    <span className="text-xs text-slate-400">{obs.data}</span>
                  </div>
                  <p className="text-sm text-slate-700">{obs.texto}</p>
                </div>
              ))}
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Nova Observação</label>
                <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-20 resize-none focus:outline-none focus:border-blue-500" placeholder="Registre uma observação sobre o desenvolvimento dos estagiários…"/>
                <Button size="sm" className="mt-2" onClick={()=>show("Observação registrada! Visível pela IES. ✓")}>Publicar Observação</Button>
              </div>
            </Card>
          </div>
        )}

        <Modal open={acompModal} onClose={()=>setAcompModal(false)} title="Registrar Acompanhamento">
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Observação</label>
              <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-24 resize-none focus:outline-none focus:border-blue-500" placeholder="Descreva o acompanhamento do período…"/>
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={()=>setAcompModal(false)}>Cancelar</Button>
              <Button onClick={()=>{setAcompModal(false);show("Acompanhamento registrado! IES será notificada. ✓");}}>Salvar e Notificar IES</Button>
            </div>
          </div>
        </Modal>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-slate-500">{instituicoes.length} instituições parceiras</p>
        <Button onClick={()=>setNovaIES(true)}><Plus size={14}/>Nova Instituição</Button>
      </div>
      <Card>
        <table className="w-full">
          <thead><tr className="border-b border-slate-100">{["Instituição","Tipo","Cidade","Coordenador","Estagiários","Status",""].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>)}</tr></thead>
          <tbody>
            {instituicoes.map(i=>(
              <tr key={i.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 cursor-pointer" onClick={()=>setDetalhe(i.id)}>
                <td className="px-5 py-3"><p className="text-sm font-semibold">{i.nome}</p><p className="text-xs text-slate-400">{i.email}</p></td>
                <td className="px-5 py-3 text-sm">{i.tipo}</td>
                <td className="px-5 py-3 text-sm">{i.cidade}, {i.uf}</td>
                <td className="px-5 py-3 text-sm">{i.coordenador}</td>
                <td className="px-5 py-3 text-sm font-medium text-center">{i.estagiarios}</td>
                <td className="px-5 py-3"><Badge variant="green">Ativa</Badge></td>
                <td className="px-5 py-3"><Button variant="secondary" size="sm" onClick={e=>{e.stopPropagation();setDetalhe(i.id);}}>Ver →</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Modal open={novaIES} onClose={()=>setNovaIES(false)} title="Nova Instituição de Ensino" size="xl">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><Input label="Nome da Instituição" placeholder="Universidade / Faculdade / FATEC…"/></div>
          <div><label className="text-xs font-bold text-slate-600 block mb-1">Tipo</label><select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500 bg-white">{["Pública Federal","Pública Estadual","Privada","FATEC","ETEC"].map(t=><option key={t}>{t}</option>)}</select></div>
          <Input label="Cidade" placeholder="São Paulo"/>
          <Input label="Nome do Coordenador de Estágios" placeholder="Prof. Dr. Nome"/>
          <Input label="Cargo" placeholder="Coordenador de Estágios"/>
          <Input label="E-mail Institucional" placeholder="estagios@ies.br"/>
          <Input label="Telefone" placeholder="(11) 99999-9999"/>
          <div className="col-span-2"><Input label="Cursos com Convênio" placeholder="Administração, TI, Engenharia… (separados por vírgula)"/></div>
        </div>
        <div className="flex gap-3 mt-5 justify-end">
          <Button variant="secondary" onClick={()=>setNovaIES(false)}>Cancelar</Button>
          <Button onClick={()=>{setNovaIES(false);show("Instituição cadastrada! ✓");}}>Salvar</Button>
        </div>
      </Modal>
    </div>
  );
}
