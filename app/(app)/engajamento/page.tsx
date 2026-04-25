"use client";
import { useState } from "react";
import { engajamentoRede, franqueados } from "@/lib/mock-data";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { AlertTriangle, Phone, TrendingDown, Users } from "lucide-react";

const priorBadge: Record<string,string> = { alta:"red",media:"yellow",baixa:"gray" };

const semLogin = franqueados.filter(f=>f.ultimoLogin.includes("dias")||f.ultimoLogin.includes("9"));
const semVagas = franqueados.filter(f=>f.vagas<5);
const semCRM = franqueados.filter(f=>f.crmUso<40);
const pendentesFin = franqueados.filter(f=>f.mensalidadeStatus!=="pago");

export default function EngajamentoPage() {
  const [contato, setContato] = useState(false);
  const [targetNome, setTargetNome] = useState("");
  const { show } = useToast();
  const openContato = (nome:string) => { setTargetNome(nome); setContato(true); };
  return (
    <div>
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          {label:"Sem Login (+7d)",value:semLogin.length,icon:<Users size={18}/>,color:"red"},
          {label:"Sem Novas Vagas",value:semVagas.length,icon:<AlertTriangle size={18}/>,color:"yellow"},
          {label:"CRM Abaixo 40%",value:semCRM.length,icon:<TrendingDown size={18}/>,color:"orange"},
          {label:"Financeiro Pendente",value:pendentesFin.length,icon:<Phone size={18}/>,color:"red"},
        ].map(k=>(
          <Card key={k.label} className="p-5">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${k.color==="red"?"bg-red-100 text-red-600":"bg-amber-100 text-amber-600"}`}>{k.icon}</div>
            <p className="text-xs text-slate-500">{k.label}</p>
            <p className="text-3xl font-black mt-1">{k.value}</p>
          </Card>
        ))}
      </div>

      <h2 className="text-sm font-bold text-slate-700 mb-3">🎯 Prioridades de Hoje</h2>
      <div className="space-y-3 mb-6">
        {engajamentoRede.map((e,i)=>(
          <Card key={i} className="p-4">
            <div className="flex items-start gap-4">
              <div className={`w-2 h-full self-stretch rounded-full flex-shrink-0 mt-1 ${e.prioridade==="alta"?"bg-red-500":"bg-amber-400"}`}/>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <p className="text-sm font-bold text-slate-800">{e.nome}</p>
                  <Badge variant={priorBadge[e.prioridade] as any}>{e.prioridade.toUpperCase()}</Badge>
                </div>
                <p className="text-xs text-red-600 font-medium mb-1">⚠️ {e.problema}</p>
                <p className="text-xs text-slate-500">Último contato: {e.ultimoContato}</p>
                <div className="mt-2 p-2 bg-blue-50 rounded-lg">
                  <p className="text-xs font-semibold text-blue-700">💡 Próxima ação: {e.proximaAcao}</p>
                </div>
              </div>
              <Button size="sm" onClick={()=>openContato(e.nome)}>Registrar Contato</Button>
            </div>
          </Card>
        ))}
      </div>

      <h2 className="text-sm font-bold text-slate-700 mb-3">📊 Situação Geral da Rede</h2>
      <Card>
        <table className="w-full">
          <thead><tr className="border-b border-slate-100">{["Franqueado","Último Login","Vagas","CRM","Financeiro","Status Geral"].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>)}</tr></thead>
          <tbody>
            {franqueados.map(f=>(
              <tr key={f.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                <td className="px-5 py-3 text-sm font-semibold">{f.nome}</td>
                <td className="px-5 py-3 text-xs text-slate-400">{f.ultimoLogin}</td>
                <td className="px-5 py-3 text-sm">{f.vagas}</td>
                <td className="px-5 py-3"><div className="flex items-center gap-2"><div className="h-1.5 w-16 bg-slate-100 rounded-full"><div className="h-1.5 rounded-full bg-[#2d5be3]" style={{width:f.crmUso+"%"}}/></div><span className="text-xs">{f.crmUso}%</span></div></td>
                <td className="px-5 py-3"><Badge variant={f.mensalidadeStatus==="pago"?"green":f.mensalidadeStatus==="pendente"?"yellow":"red"}>{f.mensalidadeStatus}</Badge></td>
                <td className="px-5 py-3"><Badge variant={f.status==="ativo"?"green":f.status==="atencao"?"yellow":"red"}>{f.status==="ativo"?"OK":f.status==="atencao"?"Atenção":"Inativo"}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Modal open={contato} onClose={()=>setContato(false)} title={"Registrar Contato — "+targetNome}>
        <div className="space-y-4">
          <Input label="Data do Contato" type="date"/>
          <Input label="Canal" placeholder="Ligação, WhatsApp, E-mail, Visita…"/>
          <Input label="Resumo do contato" placeholder="O que foi conversado?"/>
          <Input label="Próxima ação" placeholder="O que deve ser feito?"/>
          <div className="flex gap-3 justify-end mt-2">
            <Button variant="secondary" onClick={()=>setContato(false)}>Cancelar</Button>
            <Button onClick={()=>{setContato(false);show("Contato registrado com sucesso!");}}>Salvar</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
