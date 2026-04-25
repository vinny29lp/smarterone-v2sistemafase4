"use client";
import { franqueados, contratos, vagas, crmLeads } from "@/lib/mock-data";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { TrendingUp, TrendingDown, AlertTriangle, Bell, FileText, Zap } from "lucide-react";

const kpis = [
  { label:"Receita Prevista (mês)", value:"R$ 84.600", trend:"+12%", up:true, color:"blue", icon:"💰" },
  { label:"Vagas Abertas", value:"127", trend:"+23 esta semana", up:true, color:"green", icon:"📋" },
  { label:"Contratos Ativos", value:"348", trend:"+8 este mês", up:true, color:"yellow", icon:"📄" },
  { label:"Uso do CRM", value:"73%", trend:"-5% vs semana", up:false, color:"purple", icon:"📞" },
];

const alertas = [
  { tipo:"red", icon:"🚨", title:"3 contratos vencendo esta semana", desc:"Smarter Recife, Fortaleza, Manaus" },
  { tipo:"yellow", icon:"⚠️", title:"5 franqueados sem login há +7 dias", desc:"Entre em contato para reengajamento" },
  { tipo:"yellow", icon:"💰", title:"R$ 12.400 em cobranças pendentes", desc:"8 franqueados com mensalidade em aberto" },
  { tipo:"blue", icon:"📋", title:"14 documentos aguardando assinatura", desc:"Termos de Compromisso e Planos de Atividades" },
];

const alertBg: Record<string,string> = {
  red:"bg-red-50 border-red-200", yellow:"bg-amber-50 border-amber-200", blue:"bg-blue-50 border-blue-200"
};

const top3 = [...franqueados].sort((a,b)=>b.pontuacao-a.pontuacao).slice(0,3);

export default function DashboardPage() {
  const { show } = useToast();
  return (
    <div>
      {/* KPIs */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {kpis.map((k,i)=>(
          <Card key={i} className="p-5">
            <div className="text-2xl mb-3">{k.icon}</div>
            <p className="text-xs text-slate-500 font-medium mb-1">{k.label}</p>
            <p className="text-3xl font-black text-slate-800">{k.value}</p>
            <div className={`flex items-center gap-1 mt-2 text-xs font-semibold ${k.up?"text-emerald-600":"text-red-500"}`}>
              {k.up?<TrendingUp size={12}/>:<TrendingDown size={12}/>} {k.trend}
            </div>
          </Card>
        ))}
      </div>

      {/* Franqueados stats */}
      <div className="grid grid-cols-2 gap-5 mb-6">
        <Card className="p-5 flex items-center gap-6">
          <div className="text-center flex-1">
            <div className="text-4xl font-black text-emerald-500">42</div>
            <div className="text-xs text-slate-400 mt-1">Ativos</div>
          </div>
          <div className="w-px h-14 bg-slate-100"/>
          <div className="text-center flex-1">
            <div className="text-4xl font-black text-red-500">6</div>
            <div className="text-xs text-slate-400 mt-1">Inativos</div>
          </div>
          <div className="w-px h-14 bg-slate-100"/>
          <div className="text-center flex-1">
            <div className="text-4xl font-black text-[#0f2a5e]">48</div>
            <div className="text-xs text-slate-400 mt-1">Total na Rede</div>
          </div>
        </Card>
        <Card className="p-5">
          <p className="text-xs font-semibold text-slate-500 mb-3">Crescimento da Rede (últimos 6 meses)</p>
          <div className="flex items-end gap-2 h-16">
            {[40,55,48,70,65,80].map((h,i)=>(
              <div key={i} className="flex-1 rounded-t-sm" style={{height:`${h}%`,background:`rgba(15,42,94,${0.4+i*0.12})`}}/>
            ))}
          </div>
          <div className="flex justify-between mt-1.5">
            {["Nov","Dez","Jan","Fev","Mar","Abr"].map(m=><span key={m} className="text-[10px] text-slate-400">{m}</span>)}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-2 gap-5 mb-6">
        {/* Ranking */}
        <div>
          <h2 className="text-sm font-bold text-slate-700 mb-3">🏆 Top 3 Franqueados do Mês</h2>
          <Card>
            {top3.map((f,i)=>(
              <div key={f.id} className={`flex items-center gap-3 p-4 ${i<2?"border-b border-slate-50":""}`}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-black ${i===0?"bg-amber-100 text-amber-700":i===1?"bg-slate-100 text-slate-600":"bg-orange-100 text-orange-600"}`}>{i+1}</div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-800">{f.nome}</p>
                  <p className="text-xs text-slate-400">{f.cidade}, {f.uf}</p>
                  <div className="mt-1.5 h-1.5 bg-slate-100 rounded-full">
                    <div className="h-1.5 rounded-full bg-[#2d5be3]" style={{width:`${(f.pontuacao/10000)*100}%`}}/>
                  </div>
                </div>
                <div className="text-sm font-black text-[#0f2a5e]">{f.pontuacao.toLocaleString("pt-BR")}</div>
              </div>
            ))}
          </Card>
        </div>

        {/* Alertas */}
        <div>
          <h2 className="text-sm font-bold text-slate-700 mb-3">🔔 Alertas de Ação</h2>
          <div className="space-y-2">
            {alertas.map((a,i)=>(
              <div key={i} className={`flex items-start gap-3 p-3 rounded-xl border ${alertBg[a.tipo]}`}>
                <span className="text-lg">{a.icon}</span>
                <div className="flex-1">
                  <p className="text-xs font-bold text-slate-800">{a.title}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{a.desc}</p>
                </div>
              </div>
            ))}
            <Button variant="yellow" className="w-full justify-center mt-1" onClick={()=>show("Cobranças Pix enviadas em massa! ⚡")}>
              <Zap size={14}/> Enviar Cobrança Pix em Massa
            </Button>
          </div>
        </div>
      </div>

      {/* Atividade recente */}
      <h2 className="text-sm font-bold text-slate-700 mb-3">📊 Atividade Recente da Rede</h2>
      <Card>
        <table className="w-full">
          <thead><tr className="border-b border-slate-100">{["Franqueado","Ação","Quando","Status"].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>)}</tr></thead>
          <tbody>
            {[
              { f:"Smarter São Paulo", acao:"Novo contrato — Ana Lima / TechCorp", quando:"há 12min", status:"green", label:"✓ Concluído" },
              { f:"Smarter Campinas", acao:"Vaga publicada — Analista de TI", quando:"há 34min", status:"blue", label:"Publicado" },
              { f:"Smarter BH", acao:"Follow-up CRM — Empresa XYZ", quando:"há 1h", status:"yellow", label:"Pendente" },
              { f:"Smarter Recife", acao:"Processo seletivo — 3 candidatos triados", quando:"há 2h", status:"green", label:"✓ Concluído" },
              { f:"Smarter Manaus", acao:"Mensalidade vencida — sem pagamento", quando:"há 3h", status:"red", label:"Vencido" },
            ].map((r,i)=>(
              <tr key={i} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                <td className="px-5 py-3 text-sm font-semibold">{r.f}</td>
                <td className="px-5 py-3 text-sm text-slate-600">{r.acao}</td>
                <td className="px-5 py-3 text-xs text-slate-400">{r.quando}</td>
                <td className="px-5 py-3"><Badge variant={r.status as any}>{r.label}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
