"use client";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { Settings, Plus, Send, Download, Eye, CheckCircle, Clock, FileText, Key } from "lucide-react";

const docs = [
  { id:"d1", nome:"TCE — Ana Lima / TechCorp Brasil", tipo:"Termo de Compromisso", criado:"15/01/2025", partes:[{nome:"Ana Lima",tipo:"Estudante",status:"assinado"},{nome:"TechCorp Brasil",tipo:"Empresa",status:"assinado"},{nome:"USP",tipo:"Instituição",status:"assinado"},{nome:"Smarter SP",tipo:"Franqueado",status:"assinado"}], status:"concluido" },
  { id:"d2", nome:"TCE — Rafael Torres / TechCorp", tipo:"Termo de Compromisso", criado:"01/05/2025", partes:[{nome:"Rafael Torres",tipo:"Estudante",status:"pendente"},{nome:"TechCorp Brasil",tipo:"Empresa",status:"assinado"},{nome:"UNICAMP",tipo:"Instituição",status:"pendente"},{nome:"Smarter SP",tipo:"Franqueado",status:"assinado"}], status:"em_andamento" },
  { id:"d3", nome:"Plano de Atividades — Mariana Nunes", tipo:"Plano de Atividades", criado:"01/02/2025", partes:[{nome:"Mariana Nunes",tipo:"Estudante",status:"assinado"},{nome:"Grupo Santander",tipo:"Empresa",status:"pendente"}], status:"em_andamento" },
  { id:"d4", nome:"Rescisão — Pedro Carvalho", tipo:"Termo de Rescisão", criado:"01/04/2025", partes:[{nome:"Pedro Carvalho",tipo:"Estudante",status:"pendente"},{nome:"MediCare Saúde",tipo:"Empresa",status:"pendente"}], status:"aguardando" },
];

const statusBadge: Record<string,string> = { concluido:"green",em_andamento:"blue",aguardando:"yellow" };
const statusLabel: Record<string,string> = { concluido:"Concluído ✓",em_andamento:"Em Andamento",aguardando:"Aguardando" };
const parteBadge: Record<string,string> = { assinado:"green",pendente:"yellow" };

export default function AssinaturasPage() {
  const [items, setItems] = useState(docs);
  const [novoDoc, setNovoDoc] = useState(false);
  const [configModal, setConfigModal] = useState(false);
  const [detalhe, setDetalhe] = useState<string|null>(null);
  const [apiKey, setApiKey] = useState("");
  const [apiSalva, setApiSalva] = useState(false);
  const [form, setForm] = useState({ nome:"", tipo:"Termo de Compromisso de Estágio", emails:"" });
  const { show } = useToast();

  const doc = items.find(d=>d.id===detalhe);

  const salvarConfig = () => { setApiSalva(true); setConfigModal(false); show("Chave Authentique salva com sucesso! Integração ativa. ✓"); };

  const criarDoc = () => {
    setNovoDoc(false);
    const novo = { id:"d"+(items.length+1), nome:form.nome||"Novo Documento", tipo:form.tipo, criado:new Date().toLocaleDateString("pt-BR"), partes:form.emails.split(",").map((e,i)=>({nome:e.trim(),tipo:["Estudante","Empresa","Instituição","Franqueado"][i]||"Parte",status:"pendente"})), status:"aguardando" as const };
    setItems(p=>[novo,...p]);
    show("Documento criado e enviado para assinatura via Authentique! ✉️");
  };

  if (detalhe && doc) {
    return (
      <div>
        <div className="flex items-center gap-3 mb-6">
          <Button variant="secondary" size="sm" onClick={()=>setDetalhe(null)}>← Voltar</Button>
          <h2 className="text-lg font-bold">{doc.nome}</h2>
          <Badge variant={statusBadge[doc.status] as any}>{statusLabel[doc.status]}</Badge>
        </div>
        <div className="grid grid-cols-2 gap-5 mb-5">
          <Card className="p-5">
            <h3 className="text-sm font-bold mb-4">📋 Partes Envolvidas</h3>
            <div className="space-y-3">
              {doc.partes.map((p,i)=>(
                <div key={i} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                  <div>
                    <p className="text-sm font-semibold">{p.nome}</p>
                    <p className="text-xs text-slate-400">{p.tipo}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {p.status==="assinado"?<CheckCircle size={14} className="text-emerald-500"/>:<Clock size={14} className="text-amber-500"/>}
                    <Badge variant={parteBadge[p.status] as any}>{p.status==="assinado"?"Assinado":"Pendente"}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <h3 className="text-sm font-bold mb-4">⏱ Timeline</h3>
            <div className="space-y-3">
              {[
                {label:"Documento criado",done:true,data:doc.criado},
                {label:"Enviado para assinatura",done:true,data:doc.criado},
                {label:"Assinatura da empresa",done:doc.partes.some(p=>p.tipo==="Empresa"&&p.status==="assinado"),data:"—"},
                {label:"Assinatura do estudante",done:doc.partes.some(p=>p.tipo==="Estudante"&&p.status==="assinado"),data:"—"},
                {label:"Documento concluído",done:doc.status==="concluido",data:doc.status==="concluido"?doc.criado:"—"},
              ].map((t,i)=>(
                <div key={i} className="flex items-center gap-3">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${t.done?"bg-emerald-100 text-emerald-600":"bg-slate-100 text-slate-400"}`}>
                    {t.done?<CheckCircle size={12}/>:<Clock size={12}/>}
                  </div>
                  <p className={`text-sm flex-1 ${t.done?"text-slate-800 font-medium":"text-slate-400"}`}>{t.label}</p>
                  <span className="text-xs text-slate-400">{t.data}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-5">
              <Button size="sm" variant="secondary" className="flex-1 justify-center" onClick={()=>show("Visualizando documento…")}><Eye size={12}/>Ver</Button>
              {doc.status==="concluido"&&<Button size="sm" className="flex-1 justify-center" onClick={()=>show("Download do documento assinado iniciado! ✓")}><Download size={12}/>Baixar</Button>}
              {doc.status!=="concluido"&&<Button size="sm" variant="secondary" className="flex-1 justify-center" onClick={()=>show("Lembrete enviado para pendentes! ✉️")}><Send size={12}/>Reenviar</Button>}
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Banner de configuração */}
      {!apiSalva&&(
        <div className="mb-5 flex items-center gap-3 p-4 bg-amber-50 border border-amber-200 rounded-xl">
          <Key size={18} className="text-amber-600 shrink-0"/>
          <div className="flex-1">
            <p className="text-sm font-bold text-amber-800">Configure a integração com o Authentique</p>
            <p className="text-xs text-amber-600 mt-0.5">Insira sua chave de API para ativar o envio e recebimento de assinaturas digitais.</p>
          </div>
          <Button variant="yellow" size="sm" onClick={()=>setConfigModal(true)}><Settings size={14}/>Configurar API</Button>
        </div>
      )}
      {apiSalva&&(
        <div className="mb-5 flex items-center gap-3 p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
          <CheckCircle size={16} className="text-emerald-600"/>
          <p className="text-sm font-semibold text-emerald-700">Authentique conectado e ativo ✓</p>
          <Button variant="secondary" size="sm" className="ml-auto" onClick={()=>setConfigModal(true)}><Settings size={13}/>Alterar Chave</Button>
        </div>
      )}

      <div className="grid grid-cols-3 gap-4 mb-5">
        {[["Total de Documentos",String(items.length)],["Concluídos",String(items.filter(d=>d.status==="concluido").length)],["Pendentes",String(items.filter(d=>d.status!=="concluido").length)]].map(([l,v])=>(
          <Card key={l} className="p-4"><p className="text-xs text-slate-500">{l}</p><p className="text-2xl font-black mt-1">{v}</p></Card>
        ))}
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold text-slate-700">Documentos para Assinatura</h2>
        <Button onClick={()=>setNovoDoc(true)}><Plus size={14}/>Novo Documento</Button>
      </div>

      <Card>
        <table className="w-full">
          <thead><tr className="border-b border-slate-100">{["Documento","Tipo","Criado","Partes","Status",""].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>)}</tr></thead>
          <tbody>
            {items.map(d=>(
              <tr key={d.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 cursor-pointer" onClick={()=>setDetalhe(d.id)}>
                <td className="px-5 py-3 text-sm font-semibold">{d.nome}</td>
                <td className="px-5 py-3 text-sm text-slate-600">{d.tipo}</td>
                <td className="px-5 py-3 text-xs text-slate-400">{d.criado}</td>
                <td className="px-5 py-3">
                  <div className="flex -space-x-1">
                    {d.partes.map((p,i)=>(
                      <div key={i} title={`${p.nome} (${p.status})`} className={`w-6 h-6 rounded-full border-2 border-white flex items-center justify-center text-[9px] font-bold ${p.status==="assinado"?"bg-emerald-100 text-emerald-700":"bg-amber-100 text-amber-700"}`}>
                        {p.nome[0]}
                      </div>
                    ))}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5">{d.partes.filter(p=>p.status==="assinado").length}/{d.partes.length} assinado(s)</p>
                </td>
                <td className="px-5 py-3"><Badge variant={statusBadge[d.status] as any}>{statusLabel[d.status]}</Badge></td>
                <td className="px-5 py-3">
                  <div className="flex gap-1.5" onClick={e=>e.stopPropagation()}>
                    <Button size="sm" variant="secondary" onClick={()=>setDetalhe(d.id)}><Eye size={12}/>Ver</Button>
                    {d.status==="concluido"&&<Button size="sm" variant="secondary" onClick={()=>show("Download iniciado!")}><Download size={12}/></Button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Config Authentique */}
      <Modal open={configModal} onClose={()=>setConfigModal(false)} title="Configurar Authentique">
        <div className="space-y-4">
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-700">
            <p className="font-bold mb-1">Como obter sua chave de API:</p>
            <p>1. Acesse app.authentique.com.br → Configurações → API</p>
            <p>2. Gere uma nova chave de API</p>
            <p>3. Cole abaixo e salve</p>
          </div>
          <Input label="Chave de API do Authentique" placeholder="auth_live_xxxxxxxxxxxxxxxxxxxx" value={apiKey} onChange={e=>setApiKey(e.target.value)}/>
          <Input label="Webhook URL (opcional)" placeholder="https://api.smarter.com.br/webhooks/authentique"/>
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={()=>setConfigModal(false)}>Cancelar</Button>
            <Button onClick={salvarConfig}>Salvar e Ativar Integração</Button>
          </div>
        </div>
      </Modal>

      {/* Novo Documento */}
      <Modal open={novoDoc} onClose={()=>setNovoDoc(false)} title="Criar Novo Documento para Assinatura" size="lg">
        <div className="space-y-4">
          <Input label="Nome do Documento" placeholder="Ex: TCE — João Silva / TechCorp" value={form.nome} onChange={e=>setForm(p=>({...p,nome:e.target.value}))}/>
          <div>
            <label className="text-xs font-bold text-slate-600 block mb-1">Tipo de Documento</label>
            <select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500 bg-white" value={form.tipo} onChange={e=>setForm(p=>({...p,tipo:e.target.value}))}>
              {["Termo de Compromisso de Estágio","Plano de Atividades","Termo Aditivo","Termo de Rescisão","Avaliação Semestral","Recibo de Bolsa","Parecer Técnico","Declaração de Estágio","Recesso Remunerado"].map(t=><option key={t}>{t}</option>)}
            </select>
          </div>
          <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center cursor-pointer hover:border-blue-400 transition-colors" onClick={()=>show("Selecione o arquivo PDF…")}>
            <FileText size={24} className="mx-auto text-slate-300 mb-2"/>
            <p className="text-sm font-semibold text-slate-500">Clique para anexar o documento</p>
            <p className="text-xs text-slate-400 mt-1">PDF até 10MB</p>
          </div>
          <div>
            <Input label="E-mails dos Signatários (separados por vírgula)" placeholder="estudante@email.com, empresa@empresa.com, escola@ies.edu.br" value={form.emails} onChange={e=>setForm(p=>({...p,emails:e.target.value}))}/>
            <p className="text-xs text-slate-400 mt-1">Cada e-mail receberá um link individual para assinar.</p>
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={()=>setNovoDoc(false)}>Cancelar</Button>
            <Button onClick={criarDoc}><Send size={14}/>Criar e Enviar para Assinatura</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
