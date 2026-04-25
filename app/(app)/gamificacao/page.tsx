"use client";
import { useState } from "react";
import { franqueados } from "@/lib/mock-data";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { Settings } from "lucide-react";

const sorted = [...franqueados].sort((a,b)=>b.pontuacao-a.pontuacao);
const nivelBadge: Record<string,string> = {Elite:"yellow",Pro:"blue",Growth:"purple",Starter:"gray",Master:"orange"};

const defaultNiveis = [
  {nome:"Starter",min:0,max:2999,cor:"#94a3b8"},
  {nome:"Growth",min:3000,max:5999,cor:"#8b5cf6"},
  {nome:"Pro",min:6000,max:7999,cor:"#3b82f6"},
  {nome:"Elite",min:8000,max:9999,cor:"#f59e0b"},
  {nome:"Master",min:10000,max:99999,cor:"#0f2a5e"},
];

const defaultAcoes = [
  {acao:"Publicar nova vaga",pts:200,semana:true},
  {acao:"Gerar contrato de estágio",pts:400,semana:true},
  {acao:"Registrar follow-up no CRM",pts:50,semana:true},
  {acao:"Cadastrar nova empresa",pts:300,semana:false},
  {acao:"Fechar lead no CRM",pts:500,semana:true},
  {acao:"Cadastrar novo estudante",pts:100,semana:false},
  {acao:"Processo seletivo concluído",pts:350,semana:true},
  {acao:"Emitir documento assinado",pts:150,semana:false},
];

const missoes = [
  {label:"Publicar 5 novas vagas",pts:500,atual:3,total:5},
  {label:"Realizar 3 follow-ups no CRM",pts:300,atual:1,total:3},
  {label:"Gerar 2 contratos esta semana",pts:800,atual:2,total:2},
  {label:"Cadastrar 2 novas empresas",pts:400,atual:0,total:2},
];

export default function GamificacaoPage() {
  const [niveis, setNiveis] = useState(defaultNiveis);
  const [acoes, setAcoes] = useState(defaultAcoes);
  const [configModal, setConfigModal] = useState(false);
  const [acoesModal, setAcoesModal] = useState(false);
  const [editNivel, setEditNivel] = useState(niveis);
  const [editAcoes, setEditAcoes] = useState(acoes);
  const { show } = useToast();

  return (
    <div>
      <div className="flex justify-end gap-2 mb-5">
        <Button variant="secondary" size="sm" onClick={()=>{setEditNivel(niveis);setConfigModal(true);}}><Settings size={14}/>Configurar Níveis</Button>
        <Button variant="secondary" size="sm" onClick={()=>{setEditAcoes(acoes);setAcoesModal(true);}}><Settings size={14}/>Pontos por Ação</Button>
      </div>

      {/* Pódio */}
      <div className="grid grid-cols-3 gap-5 mb-6">
        {sorted.slice(0,3).map((f,i)=>(
          <Card key={f.id} className={`p-6 text-center ${i===0?"border-2 border-amber-300 shadow-amber-100 shadow-md":""}`}>
            <div className="text-4xl mb-3">{["🥇","🥈","🥉"][i]}</div>
            <p className="font-bold text-slate-800">{f.nome.replace("Smarter ","")}</p>
            <p className="text-3xl font-black text-[#0f2a5e] mt-2">{f.pontuacao.toLocaleString("pt-BR")}</p>
            <div className="mt-2"><Badge variant={nivelBadge[f.nivel] as any}>{f.nivel.toUpperCase()}</Badge></div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-5 mb-5">
        {/* Ranking */}
        <div>
          <h2 className="text-sm font-bold text-slate-700 mb-3">📊 Ranking Completo — Abril 2025</h2>
          <Card>
            <table className="w-full">
              <thead><tr className="border-b border-slate-100">{["#","Unidade","Pts","Nível","Var."].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-4 py-3">{h}</th>)}</tr></thead>
              <tbody>
                {sorted.map((f,i)=>(
                  <tr key={f.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                    <td className="px-4 py-3 font-black text-slate-500 w-8">{i+1}</td>
                    <td className="px-4 py-3 text-sm font-semibold">{f.nome.replace("Smarter ","")}</td>
                    <td className="px-4 py-3 font-black text-[#0f2a5e]">{f.pontuacao.toLocaleString("pt-BR")}</td>
                    <td className="px-4 py-3"><Badge variant={nivelBadge[f.nivel] as any}>{f.nivel}</Badge></td>
                    <td className="px-4 py-3 text-xs font-semibold">{i<3?<span className="text-emerald-600">▲ +{i+1}</span>:i>4?<span className="text-red-500">▼ -1</span>:<span className="text-slate-400">—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>

        <div className="space-y-4">
          {/* Missões */}
          <div>
            <h2 className="text-sm font-bold text-slate-700 mb-3">🎯 Missões desta Semana</h2>
            <div className="space-y-3">
              {missoes.map((m,i)=>(
                <Card key={i} className="p-4">
                  <div className="flex items-start justify-between">
                    <p className="text-sm font-semibold text-slate-800">{m.label}</p>
                    <Badge variant={m.atual===m.total?"green":"yellow"}>{m.atual}/{m.total}{m.atual===m.total?" ✓":""}</Badge>
                  </div>
                  <div className="mt-2.5 h-1.5 bg-slate-100 rounded-full">
                    <div className={`h-1.5 rounded-full transition-all ${m.atual===m.total?"bg-emerald-500":"bg-[#2d5be3]"}`} style={{width:`${(m.atual/m.total)*100}%`}}/>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">+{m.pts} pts ao completar</p>
                </Card>
              ))}
            </div>
          </div>

          {/* Níveis configurados */}
          <div>
            <h2 className="text-sm font-bold text-slate-700 mb-2">🏆 Estrutura de Níveis</h2>
            <Card className="p-3">
              {niveis.map(n=>(
                <div key={n.nome} className="flex items-center gap-3 py-2 border-b border-slate-50 last:border-0">
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{background:n.cor}}/>
                  <span className="text-sm font-bold flex-1" style={{color:n.cor}}>{n.nome}</span>
                  <span className="text-xs text-slate-400">{n.min.toLocaleString("pt-BR")} – {n.max.toLocaleString("pt-BR")} pts</span>
                </div>
              ))}
            </Card>
          </div>
        </div>
      </div>

      {/* Tabela de pontos por ação */}
      <h2 className="text-sm font-bold text-slate-700 mb-3">⚡ Pontos por Ação</h2>
      <Card>
        <table className="w-full">
          <thead><tr className="border-b border-slate-100">{["Ação","Pontos","Válida esta Semana"].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>)}</tr></thead>
          <tbody>
            {acoes.map((a,i)=>(
              <tr key={i} className="border-b border-slate-50 last:border-0">
                <td className="px-5 py-3 text-sm">{a.acao}</td>
                <td className="px-5 py-3 text-sm font-bold text-[#0f2a5e]">+{a.pts}</td>
                <td className="px-5 py-3"><Badge variant={a.semana?"green":"gray"}>{a.semana?"Sim — bônus ativo":"Não"}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Modal Configurar Níveis */}
      <Modal open={configModal} onClose={()=>setConfigModal(false)} title="Configurar Níveis de Pontuação" size="lg">
        <p className="text-sm text-slate-500 mb-4">Defina os pontos mínimos e máximos de cada nível.</p>
        <div className="space-y-3">
          {editNivel.map((n,i)=>(
            <div key={n.nome} className="grid grid-cols-3 gap-3 items-center">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{background:n.cor}}/>
                <span className="text-sm font-bold">{n.nome}</span>
              </div>
              <input type="number" className="border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-500" placeholder="Mín" value={n.min} onChange={e=>setEditNivel(p=>p.map((x,j)=>j===i?{...x,min:+e.target.value}:x))}/>
              <input type="number" className="border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-500" placeholder="Máx" value={n.max} onChange={e=>setEditNivel(p=>p.map((x,j)=>j===i?{...x,max:+e.target.value}:x))}/>
            </div>
          ))}
        </div>
        <div className="flex gap-3 mt-5 justify-end">
          <Button variant="secondary" onClick={()=>setConfigModal(false)}>Cancelar</Button>
          <Button onClick={()=>{setNiveis(editNivel);setConfigModal(false);show("Níveis atualizados com sucesso! ✓");}}>Salvar Configuração</Button>
        </div>
      </Modal>

      {/* Modal Pontos por Ação */}
      <Modal open={acoesModal} onClose={()=>setAcoesModal(false)} title="Configurar Pontos por Ação" size="lg">
        <p className="text-sm text-slate-500 mb-4">Ajuste quantos pontos cada ação vale. Ative o bônus semanal para destacar ações prioritárias.</p>
        <div className="space-y-2">
          {editAcoes.map((a,i)=>(
            <div key={i} className="flex items-center gap-3">
              <p className="text-sm flex-1">{a.acao}</p>
              <input type="number" className="border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-500 w-24" value={a.pts} onChange={e=>setEditAcoes(p=>p.map((x,j)=>j===i?{...x,pts:+e.target.value}:x))}/>
              <button onClick={()=>setEditAcoes(p=>p.map((x,j)=>j===i?{...x,semana:!x.semana}:x))}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 transition-all ${a.semana?"border-emerald-400 bg-emerald-50 text-emerald-700":"border-slate-200 text-slate-400"}`}>
                {a.semana?"✓ Bônus":"Bônus"}
              </button>
            </div>
          ))}
        </div>
        <div className="flex gap-3 mt-5 justify-end">
          <Button variant="secondary" onClick={()=>setAcoesModal(false)}>Cancelar</Button>
          <Button onClick={()=>{setAcoes(editAcoes);setAcoesModal(false);show("Pontos por ação atualizados! ✓");}}>Salvar</Button>
        </div>
      </Modal>
    </div>
  );
}
