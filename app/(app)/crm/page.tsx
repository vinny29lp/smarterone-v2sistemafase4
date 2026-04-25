"use client";
import { useState } from "react";
import { crmLeads } from "@/lib/mock-data";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { AlertTriangle, Plus, MessageCircle, Link2, ExternalLink, Calendar, DollarSign } from "lucide-react";

const etapas = [
  {id:"novo_lead",label:"Novo Lead",cor:"gray"},
  {id:"primeiro_contato",label:"1º Contato",cor:"blue"},
  {id:"apresentacao",label:"Apresentação",cor:"purple"},
  {id:"proposta",label:"Proposta",cor:"yellow"},
  {id:"negociacao",label:"Negociação",cor:"orange"},
  {id:"fechado",label:"Fechado",cor:"green"},
  {id:"perdido",label:"Perdido",cor:"red"},
];
const etapaLabel: Record<string,string> = {novo_lead:"Novo Lead",primeiro_contato:"1º Contato",apresentacao:"Apresentação",proposta:"Proposta",negociacao:"Negociação",fechado:"Fechado",perdido:"Perdido"};
const etapaBadge: Record<string,string> = {novo_lead:"gray",primeiro_contato:"blue",apresentacao:"purple",proposta:"yellow",negociacao:"orange",fechado:"green",perdido:"red"};
const priorBadge: Record<string,string> = {alta:"red",media:"yellow",baixa:"gray"};
const corBorda: Record<string,string> = {novo_lead:"border-slate-300",primeiro_contato:"border-blue-400",apresentacao:"border-violet-400",proposta:"border-amber-400",negociacao:"border-orange-400",fechado:"border-emerald-400",perdido:"border-red-400"};

export default function CRMPage() {
  const [leads, setLeads] = useState(crmLeads.map(l=>({...l,anotacao:"",valorNegociado:"",retornoData:""})));
  const [view, setView] = useState<"kanban"|"lista">("kanban");
  const [novoLead, setNovoLead] = useState(false);
  const [linkModal, setLinkModal] = useState(false);
  const [detalheModal, setDetalheModal] = useState<string|null>(null);
  const { show } = useToast();

  const semContato = leads.filter(l=>l.diasSemContato>=7&&l.etapa!=="fechado"&&l.etapa!=="perdido");
  const lead = leads.find(l=>l.id===detalheModal);

  const follow = (id:string) => {
    setLeads(p=>p.map(l=>l.id===id?{...l,diasSemContato:0,ultimoContato:"agora"}:l));
    show("Follow-up registrado! +50 pts de gamificação 🎯");
  };
  const mover = (id:string, etapa:string) => {
    setLeads(p=>p.map(l=>l.id===id?{...l,etapa}:l));
    show("Lead movido para "+etapaLabel[etapa]+"!");
  };
  const salvarDetalhe = (id:string, campo:string, val:string) => setLeads(p=>p.map(l=>l.id===id?{...l,[campo]:val}:l));

  const abrirWhatsApp = (tel:string) => {
    const num = tel.replace(/\D/g,"");
    show("Abrindo WhatsApp para "+tel+"… 📱");
    // Em produção: window.open(`https://wa.me/55${num}`,"_blank");
  };

  return (
    <div>
      {semContato.length>0&&(
        <div className="mb-5 space-y-2">
          {semContato.map(l=>(
            <div key={l.id} className="flex items-center gap-3 p-3 bg-red-50 border border-red-200 rounded-xl">
              <AlertTriangle size={15} className="text-red-500 shrink-0"/>
              <div className="flex-1">
                <p className="text-xs font-bold text-slate-800">{l.empresa} — sem contato há {l.diasSemContato} dias</p>
                <p className="text-[11px] text-slate-500">{l.proximaAcao}</p>
              </div>
              <Badge variant={priorBadge[l.prioridade] as any}>{l.prioridade}</Badge>
              <Button size="sm" variant="secondary" onClick={()=>follow(l.id)}>Registrar Contato</Button>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-4 gap-4 mb-5">
        {[["Em Prospecção",leads.filter(l=>l.etapa!=="fechado"&&l.etapa!=="perdido").length],["Fechados",leads.filter(l=>l.etapa==="fechado").length],["Follow-ups Hoje","12"],["Conversão","23%"]].map(([l,v])=>(
          <Card key={l} className="p-4"><p className="text-xs text-slate-500">{l}</p><p className="text-2xl font-black mt-1">{v}</p></Card>
        ))}
      </div>

      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-2">
          <Button variant={view==="kanban"?"primary":"secondary"} size="sm" onClick={()=>setView("kanban")}>🗂 Kanban</Button>
          <Button variant={view==="lista"?"primary":"secondary"} size="sm" onClick={()=>setView("lista")}>📋 Lista</Button>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={()=>setLinkModal(true)}><Link2 size={14}/>Link de Autocadastro</Button>
          <Button onClick={()=>setNovoLead(true)}><Plus size={14}/>Novo Lead</Button>
        </div>
      </div>

      {view==="kanban"?(
        <div className="flex gap-3 overflow-x-auto pb-3">
          {etapas.map(col=>{
            const cards = leads.filter(l=>l.etapa===col.id);
            return (
              <div key={col.id} className="flex-shrink-0 w-52">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">{col.label}</span>
                  <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-1.5 py-0.5 rounded-full">{cards.length}</span>
                </div>
                {cards.map(l=>(
                  <Card key={l.id} className={`p-3 mb-2 border-l-4 ${corBorda[l.etapa]} cursor-pointer hover:shadow-md transition-shadow`}>
                    <p className="text-xs font-bold text-slate-800">{l.empresa}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">{l.contato}</p>
                    {l.valorNegociado&&<p className="text-[10px] font-bold text-emerald-600 mt-1">R$ {l.valorNegociado}</p>}
                    <div className="flex items-center justify-between mt-2">
                      <Badge variant={priorBadge[l.prioridade] as any}>{l.prioridade}</Badge>
                      <span className="text-[10px] text-slate-400">{l.ultimoContato}</span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1 italic truncate">{l.proximaAcao}</p>
                    {l.retornoData&&<p className="text-[10px] text-blue-600 font-semibold mt-1">🔔 Retorno: {new Date(l.retornoData).toLocaleDateString("pt-BR")}</p>}
                    <div className="flex gap-1 mt-2 flex-wrap">
                      <button className="text-[9px] text-green-600 hover:underline font-semibold" onClick={()=>abrirWhatsApp(l.tel)}>📱 WhatsApp</button>
                      <button className="text-[9px] text-blue-600 hover:underline" onClick={()=>setDetalheModal(l.id)}>📝 Notas</button>
                      <button className="text-[9px] text-slate-500 hover:underline" onClick={()=>follow(l.id)}>✓ Follow-up</button>
                    </div>
                    {col.id!=="fechado"&&col.id!=="perdido"&&(
                      <div className="flex gap-1 mt-1 flex-wrap">
                        {etapas.filter(e=>e.id!==col.id&&e.id!=="perdido").slice(0,2).map(e=>(
                          <button key={e.id} className="text-[9px] text-slate-400 hover:text-slate-700 hover:underline" onClick={()=>mover(l.id,e.id)}>→{e.label}</button>
                        ))}
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            );
          })}
        </div>
      ):(
        <Card>
          <table className="w-full">
            <thead><tr className="border-b border-slate-100">{["Empresa","Contato","Etapa","Valor","Retorno","Prioridade","Ações"].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-4 py-3">{h}</th>)}</tr></thead>
            <tbody>
              {leads.map(l=>(
                <tr key={l.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                  <td className="px-4 py-3 text-sm font-semibold">{l.empresa}</td>
                  <td className="px-4 py-3 text-sm text-slate-600">{l.contato}</td>
                  <td className="px-4 py-3"><Badge variant={etapaBadge[l.etapa] as any}>{etapaLabel[l.etapa]}</Badge></td>
                  <td className="px-4 py-3 text-sm font-medium text-emerald-600">{l.valorNegociado?`R$ ${l.valorNegociado}`:"—"}</td>
                  <td className="px-4 py-3 text-xs text-slate-400">{l.retornoData?new Date(l.retornoData).toLocaleDateString("pt-BR"):"—"}</td>
                  <td className="px-4 py-3"><Badge variant={priorBadge[l.prioridade] as any}>{l.prioridade}</Badge></td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1.5">
                      <Button size="sm" variant="secondary" onClick={()=>follow(l.id)}>Follow-up</Button>
                      <button className="p-1.5 rounded-lg hover:bg-green-50 text-slate-400 hover:text-green-600 transition-colors" title="WhatsApp" onClick={()=>abrirWhatsApp(l.tel)}><MessageCircle size={13}/></button>
                      <button className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors" title="Notas" onClick={()=>setDetalheModal(l.id)}>📝</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {/* Modal Detalhe Lead */}
      <Modal open={detalheModal!==null} onClose={()=>setDetalheModal(null)} title={`Notas — ${lead?.empresa}`} size="lg">
        {lead&&(
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3 text-sm bg-slate-50 rounded-xl p-3">
              <div><p className="text-xs text-slate-400">Contato</p><p className="font-semibold">{lead.contato}</p></div>
              <div><p className="text-xs text-slate-400">E-mail</p><p className="font-semibold">{lead.email}</p></div>
              <div><p className="text-xs text-slate-400">Telefone</p><p className="font-semibold">{lead.tel}</p></div>
              <div><p className="text-xs text-slate-400">Etapa</p><Badge variant={etapaBadge[lead.etapa] as any}>{etapaLabel[lead.etapa]}</Badge></div>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">O que foi conversado?</label>
              <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-24 resize-none focus:outline-none focus:border-blue-500" placeholder="Registre o histórico da conversa…" defaultValue={lead.anotacao} onBlur={e=>salvarDetalhe(lead.id,"anotacao",e.target.value)}/>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Data de Retorno</label>
                <input type="date" className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-500" defaultValue={lead.retornoData} onChange={e=>salvarDetalhe(lead.id,"retornoData",e.target.value)}/>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Valor Negociado (R$)</label>
                <input className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-500" placeholder="480" defaultValue={lead.valorNegociado} onChange={e=>salvarDetalhe(lead.id,"valorNegociado",e.target.value)}/>
              </div>
            </div>
            <div className="flex gap-2">
              <Button className="flex-1 justify-center" onClick={()=>abrirWhatsApp(lead.tel)}><MessageCircle size={14}/>Abrir WhatsApp</Button>
              <Button variant="secondary" className="flex-1 justify-center" onClick={()=>{follow(lead.id);setDetalheModal(null);}}>✓ Registrar Follow-up</Button>
            </div>
            <div className="flex gap-2">
              {etapas.filter(e=>e.id!==lead.etapa).map(e=>(
                <Button key={e.id} variant="secondary" size="sm" onClick={()=>{mover(lead.id,e.id);setDetalheModal(null);}}>→ {e.label}</Button>
              ))}
            </div>
          </div>
        )}
      </Modal>

      {/* Modal Link Autocadastro */}
      <Modal open={linkModal} onClose={()=>setLinkModal(false)} title="Link de Autocadastro de Lead">
        <p className="text-sm text-slate-500 mb-3">Envie para empresas interessadas. Ao preencher, entram automaticamente no seu CRM.</p>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-mono text-slate-700 break-all mb-4">
          https://smarter.com.br/cadastro-empresa?crm=f1&utm=link_crm
        </div>
        <div className="flex gap-2">
          <Button className="flex-1 justify-center" onClick={()=>show("Link copiado! ✓")}><Link2 size={14}/>Copiar</Button>
          <Button variant="secondary" className="flex-1 justify-center" onClick={()=>show("Compartilhado!")}>📱 WhatsApp</Button>
        </div>
      </Modal>

      {/* Modal Novo Lead */}
      <Modal open={novoLead} onClose={()=>setNovoLead(false)} title="Novo Lead — CRM" size="lg">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Empresa *" placeholder="Nome da empresa"/>
          <Input label="Contato *" placeholder="Nome do responsável"/>
          <Input label="E-mail" placeholder="rh@empresa.com"/>
          <Input label="Telefone / WhatsApp *" placeholder="(11) 99999-9999"/>
          <div>
            <label className="text-xs font-bold text-slate-600 block mb-1">Etapa Inicial</label>
            <select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500 bg-white">
              {etapas.slice(0,4).map(e=><option key={e.id} value={e.id}>{e.label}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 block mb-1">Prioridade</label>
            <select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500 bg-white">
              {["alta","media","baixa"].map(p=><option key={p}>{p}</option>)}
            </select>
          </div>
          <Input label="Valor Estimado (R$)" placeholder="480"/>
          <Input label="Data de Retorno" type="date"/>
          <div className="col-span-2"><Input label="Próxima Ação" placeholder="O que precisa ser feito com este lead?"/></div>
          <div className="col-span-2">
            <label className="text-xs font-bold text-slate-600 block mb-1">Observações</label>
            <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-20 resize-none focus:outline-none focus:border-blue-500" placeholder="Contexto da prospecção…"/>
          </div>
        </div>
        <div className="flex gap-3 mt-5 justify-end">
          <Button variant="secondary" onClick={()=>setNovoLead(false)}>Cancelar</Button>
          <Button onClick={()=>{setNovoLead(false);show("Lead adicionado ao CRM! +25 pts 🎯");}}>Salvar Lead</Button>
        </div>
      </Modal>
    </div>
  );
}
