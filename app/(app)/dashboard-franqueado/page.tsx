"use client";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { TrendingUp, TrendingDown, Calendar, Bell, Plus, Clock, CheckCircle, AlertCircle } from "lucide-react";

const alertasInteligentes = [
  { icon:"⚠️", msg:'Você tem 3 empresas sem follow-up há 7 dias.', tipo:"yellow" },
  { icon:"📉", msg:'Sua unidade caiu 2 posições no ranking semanal.', tipo:"red" },
  { icon:"📋", msg:'Você tem 4 contratos aguardando assinatura.', tipo:"yellow" },
  { icon:"🎯", msg:'Crie 2 novas vagas para bater sua meta semanal.', tipo:"blue" },
  { icon:"👥", msg:'Há 12 estudantes compatíveis com suas vagas abertas.', tipo:"green" },
];

const alertBg: Record<string,string> = {
  red:"bg-red-50 border-red-200", yellow:"bg-amber-50 border-amber-200",
  blue:"bg-blue-50 border-blue-200", green:"bg-emerald-50 border-emerald-200",
};

const agenda = [
  { id:1, tipo:"Reunião Comercial", descricao:"Apresentação para DataTech Solutions", data:"Hoje", hora:"14:00", cor:"blue", done:false },
  { id:2, tipo:"Processo Seletivo", descricao:"Entrevista — Ana Lima / TechCorp Brasil", data:"Hoje", hora:"15:30", cor:"purple", done:false },
  { id:3, tipo:"Follow-up CRM", descricao:"Retornar para Construções Omega", data:"Amanhã", hora:"09:00", cor:"yellow", done:false },
  { id:4, tipo:"Vencimento Contrato", descricao:"Contrato de Pedro Carvalho vence em 3 dias", data:"27/04", hora:"—", cor:"red", done:false },
  { id:5, tipo:"Reunião Interna", descricao:"Alinhamento com equipe — metas do mês", data:"28/04", hora:"10:00", cor:"green", done:true },
];

const corBorda: Record<string,string> = { blue:"border-blue-400", purple:"border-violet-400", yellow:"border-amber-400", red:"border-red-400", green:"border-emerald-400" };
const corBadge: Record<string,string> = { blue:"blue", purple:"purple", yellow:"yellow", red:"red", green:"green" };

export default function DashboardFranqueadoPage() {
  const [agendaItems, setAgendaItems] = useState(agenda);
  const [novoEvento, setNovoEvento] = useState(false);
  const { show } = useToast();

  const toggleDone = (id:number) => setAgendaItems(p=>p.map(a=>a.id===id?{...a,done:!a.done}:a));

  return (
    <div>
      {/* Alertas inteligentes */}
      <div className="mb-6">
        <h2 className="text-sm font-bold text-slate-700 mb-3">💬 Alertas da sua Unidade</h2>
        <div className="space-y-2">
          {alertasInteligentes.map((a,i)=>(
            <div key={i} className={`flex items-center gap-3 p-3 rounded-xl border ${alertBg[a.tipo]}`}>
              <span className="text-lg">{a.icon}</span>
              <p className="text-sm font-medium text-slate-700 flex-1">{a.msg}</p>
            </div>
          ))}
        </div>
      </div>

      {/* KPIs da unidade */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label:"Meus Contratos Ativos", value:"87", trend:"+8 este mês", up:true, icon:"📄" },
          { label:"Minhas Vagas Abertas", value:"32", trend:"+5 esta semana", up:true, icon:"📋" },
          { label:"Empresas Ativas", value:"24", trend:"estável", up:true, icon:"🏢" },
          { label:"Minha Pontuação", value:"9.850", trend:"Nível Elite", up:true, icon:"⭐" },
        ].map((k,i)=>(
          <Card key={i} className="p-5">
            <div className="text-2xl mb-3">{k.icon}</div>
            <p className="text-xs text-slate-500 font-medium mb-1">{k.label}</p>
            <p className="text-2xl font-black text-slate-800">{k.value}</p>
            <div className={`flex items-center gap-1 mt-2 text-xs font-semibold ${k.up?"text-emerald-600":"text-red-500"}`}>
              <TrendingUp size={12}/> {k.trend}
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-5 mb-6">
        {/* Missões */}
        <div>
          <h2 className="text-sm font-bold text-slate-700 mb-3">🎯 Minhas Metas da Semana</h2>
          <div className="space-y-3">
            {[
              {label:"Publicar 5 novas vagas", atual:3, total:5, pts:500},
              {label:"3 follow-ups no CRM", atual:1, total:3, pts:300},
              {label:"Gerar 2 contratos", atual:2, total:2, pts:800},
            ].map((m,i)=>(
              <Card key={i} className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-sm font-semibold">{m.label}</p>
                  <Badge variant={m.atual===m.total?"green":"yellow"}>{m.atual}/{m.total}{m.atual===m.total?" ✓":""}</Badge>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full">
                  <div className={`h-1.5 rounded-full transition-all ${m.atual===m.total?"bg-emerald-500":"bg-[#2d5be3]"}`} style={{width:`${(m.atual/m.total)*100}%`}}/>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">+{m.pts} pts ao completar</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Atividade recente */}
        <div>
          <h2 className="text-sm font-bold text-slate-700 mb-3">📊 Atividade Recente</h2>
          <Card>
            {[
              { acao:"Contrato gerado — Ana Lima / TechCorp", quando:"há 12min", ok:true },
              { acao:"Vaga publicada — Dev Frontend Jr", quando:"há 34min", ok:true },
              { acao:"Follow-up CRM — Startup Inovar", quando:"há 1h", ok:true },
              { acao:"Candidato movido — triagem Rafael", quando:"há 2h", ok:true },
              { acao:"Documento aguardando assinatura", quando:"há 3h", ok:false },
            ].map((r,i)=>(
              <div key={i} className={`flex items-center gap-3 px-4 py-3 ${i<4?"border-b border-slate-50":""}`}>
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${r.ok?"bg-emerald-400":"bg-amber-400"}`}/>
                <p className="text-sm text-slate-600 flex-1">{r.acao}</p>
                <span className="text-xs text-slate-400">{r.quando}</span>
              </div>
            ))}
          </Card>
        </div>
      </div>

      {/* Agenda */}
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-bold text-slate-700">📅 Minha Agenda e Lembretes</h2>
        <Button size="sm" onClick={()=>setNovoEvento(true)}><Plus size={14}/>Novo Evento</Button>
      </div>
      <Card>
        <div className="divide-y divide-slate-50">
          {agendaItems.map(a=>(
            <div key={a.id} className={`flex items-center gap-4 px-5 py-4 border-l-4 ${corBorda[a.cor]} ${a.done?"opacity-50":""}`}>
              <div className="text-center w-14 flex-shrink-0">
                <p className="text-xs font-bold text-slate-500">{a.data}</p>
                {a.hora!=="—"&&<p className="text-sm font-black text-[#0f2a5e]">{a.hora}</p>}
              </div>
              <div className="flex-1">
                <Badge variant={corBadge[a.cor] as any} className="mb-1">{a.tipo}</Badge>
                <p className={`text-sm font-medium ${a.done?"line-through text-slate-400":"text-slate-800"}`}>{a.descricao}</p>
              </div>
              <button onClick={()=>toggleDone(a.id)} className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${a.done?"bg-emerald-500 border-emerald-500":"border-slate-300 hover:border-emerald-400"}`}>
                {a.done&&<CheckCircle size={14} className="text-white"/>}
              </button>
            </div>
          ))}
        </div>
      </Card>

      <Modal open={novoEvento} onClose={()=>setNovoEvento(false)} title="Novo Evento / Lembrete">
        <div className="space-y-4">
          <Input label="Título do Evento" placeholder="Ex: Reunião com TechCorp"/>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Data" type="date"/>
            <Input label="Horário" type="time"/>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 block mb-2">Tipo</label>
            <div className="flex flex-wrap gap-2">
              {["Reunião Comercial","Processo Seletivo","Follow-up CRM","Vencimento","Outro"].map(t=>(
                <button key={t} className="px-3 py-1.5 border-2 border-slate-200 rounded-xl text-xs font-semibold hover:border-[#0f2a5e] transition-colors">{t}</button>
              ))}
            </div>
          </div>
          <Input label="Observações" placeholder="Detalhes do compromisso…"/>
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={()=>setNovoEvento(false)}>Cancelar</Button>
            <Button onClick={()=>{setNovoEvento(false);show("Evento adicionado à agenda! 📅");}}>Salvar</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
