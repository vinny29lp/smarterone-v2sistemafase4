
"use client";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { estudantes, discProfiles, vagas } from "@/lib/mock-data";
import { Download, Calendar, FileText, ArrowLeft, ChevronDown } from "lucide-react";

const colunas = [
  {id:"inscritos",label:"Inscritos",cor:"slate"},
  {id:"triagem",label:"Triagem",cor:"blue"},
  {id:"entrevista",label:"Entrevista",cor:"yellow"},
  {id:"aprovado",label:"Aprovado",cor:"green"},
  {id:"reprovado",label:"Reprovado",cor:"red"},
];

const candidatos = [
  {id:"k1",nome:"Carlos Eduardo",curso:"Administração",inst:"FATEC",disc:"D",etapa:"inscritos",match:72,anotacao:"",entrevistaData:"",entrevistaHora:"",vagaId:"v1"},
  {id:"k2",nome:"Renata Silva",curso:"TI",inst:"UNICAMP",disc:"C",etapa:"inscritos",match:68,anotacao:"",entrevistaData:"",entrevistaHora:"",vagaId:"v1"},
  {id:"k3",nome:"Ana Lima",curso:"Administração",inst:"USP",disc:"D",etapa:"triagem",match:94,anotacao:"Ótimo currículo, comunicativa.",entrevistaData:"",entrevistaHora:"",vagaId:"v1"},
  {id:"k4",nome:"Lucas Freitas",curso:"TI",inst:"FATEC",disc:"S",etapa:"triagem",match:87,anotacao:"",entrevistaData:"",entrevistaHora:"",vagaId:"v2"},
  {id:"k5",nome:"Pedro Carvalho",curso:"Engenharia",inst:"UNICAMP",disc:"C",etapa:"entrevista",match:91,anotacao:"Muito técnico, perfil C forte.",entrevistaData:"2025-04-25",entrevistaHora:"14:00",vagaId:"v2"},
  {id:"k6",nome:"Juliana Rocha",curso:"Direito",inst:"PUC",disc:"I",etapa:"entrevista",match:68,anotacao:"",entrevistaData:"2025-04-26",entrevistaHora:"10:00",vagaId:"v3"},
  {id:"k7",nome:"Rafael Torres",curso:"Ciência Comp.",inst:"UNICAMP",disc:"C",etapa:"aprovado",match:98,anotacao:"Melhor candidato.",entrevistaData:"2025-04-23",entrevistaHora:"15:00",vagaId:"v1"},
  {id:"k8",nome:"Gustavo Melo",curso:"Administração",inst:"Mackenzie",disc:"D",etapa:"reprovado",match:45,anotacao:"Perfil não compatível.",entrevistaData:"",entrevistaHora:"",vagaId:"v3"},
];

const corBorda:Record<string,string> = {inscritos:"border-slate-300",triagem:"border-blue-400",entrevista:"border-amber-400",aprovado:"border-emerald-400",reprovado:"border-red-400"};
const discColors:Record<string,string> = {D:"bg-red-100 text-red-700",I:"bg-amber-100 text-amber-700",S:"bg-emerald-100 text-emerald-700",C:"bg-blue-100 text-blue-700"};

export default function ProcessosSeletivosPage() {
  const [vagaSelecionada, setVagaSelecionada] = useState<string|null>(null);
  const [items, setItems] = useState(candidatos);
  const [selecionado, setSelecionado] = useState<string|null>(null);
  const [agendarModal, setAgendarModal] = useState<string|null>(null);
  const [parecerModal, setParecerModal] = useState<string|null>(null);
  const [vagaModal, setVagaModal] = useState(false);
  const { show } = useToast();

  const vagaAtual = vagas.find(v=>v.id===vagaSelecionada);
  const cards_filtrados = vagaSelecionada ? items.filter(c=>c.vagaId===vagaSelecionada) : items;

  const move = (id:string, etapa:string) => {
    setItems(p=>p.map(c=>c.id===id?{...c,etapa}:c));
    show("Candidato movido para "+colunas.find(c=>c.id===etapa)?.label+"!");
  };
  const salvarAnotacao = (id:string, txt:string) => setItems(p=>p.map(c=>c.id===id?{...c,anotacao:txt}:c));
  const salvarEntrevista = (id:string, data:string, hora:string) => {
    setItems(p=>p.map(c=>c.id===id?{...c,entrevistaData:data,entrevistaHora:hora}:c));
    setAgendarModal(null);
    show("Entrevista agendada! Lembrete adicionado ao painel. 📅");
  };

  const cand = items.find(c=>c.id===selecionado);
  const parecerCand = items.find(c=>c.id===parecerModal);
  const parecerProfile = parecerCand ? discProfiles[parecerCand.disc as keyof typeof discProfiles] : null;

  if (selecionado && cand) {
    const profile = discProfiles[cand.disc as keyof typeof discProfiles];
    return (
      <div>
        <div className="flex items-center gap-3 mb-5">
          <Button variant="secondary" size="sm" onClick={()=>setSelecionado(null)}><ArrowLeft size={14}/> Voltar</Button>
          <h2 className="text-lg font-bold">{cand.nome}</h2>
          <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold ${discColors[cand.disc]}`}>DISC: {cand.disc}</span>
          <span className={`font-black text-sm ${cand.match>=90?"text-emerald-600":"text-blue-600"}`}>{cand.match}% match</span>
          <div className="ml-auto flex gap-2">
            <Button variant="secondary" size="sm" onClick={()=>show("Currículo exportado como PDF! ✓")}><Download size={13}/>Exportar CV</Button>
            <Button variant="secondary" size="sm" onClick={()=>setAgendarModal(cand.id)}><Calendar size={13}/>Agendar</Button>
            <Button size="sm" onClick={()=>setParecerModal(cand.id)}><FileText size={13}/>Parecer</Button>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 space-y-4">
            <Card className="p-5">
              <h3 className="text-sm font-bold mb-3">📋 Dados</h3>
              <div className="grid grid-cols-2 gap-2 text-sm">
                {[["Curso",cand.curso],["Instituição",cand.inst],["E-mail","candidato@email.com"],["Telefone","(11) 98888-0000"]].map(([l,v])=>(
                  <div key={l}><p className="text-xs text-slate-400">{l}</p><p className="font-semibold">{v}</p></div>
                ))}
              </div>
            </Card>
            <Card className="p-5">
              <h3 className="text-sm font-bold mb-2">✏️ Anotações</h3>
              <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-28 resize-none focus:outline-none focus:border-blue-500" placeholder="Anote observações…" defaultValue={cand.anotacao} onBlur={e=>salvarAnotacao(cand.id,e.target.value)}/>
              <Button size="sm" className="mt-2" onClick={()=>show("Anotação salva!")}>Salvar</Button>
            </Card>
            {cand.entrevistaData&&(
              <Card className="p-4 border-l-4 border-blue-400">
                <p className="text-sm font-bold">📅 Entrevista: {new Date(cand.entrevistaData).toLocaleDateString("pt-BR")} às {cand.entrevistaHora}</p>
              </Card>
            )}
          </div>
          <div className="space-y-4">
            <Card className="p-5">
              <h3 className="text-sm font-bold mb-3">🧠 DISC</h3>
              <div className="text-center mb-3">
                <div className="text-3xl">{profile?.emoji}</div>
                <p className="font-black" style={{color:profile?.cor}}>{profile?.nome}</p>
              </div>
              {Object.entries(discProfiles).map(([k,v])=>(
                <div key={k} className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs font-bold w-4" style={{color:v.cor}}>{k}</span>
                  <div className="flex-1 h-2 bg-slate-100 rounded-full">
                    <div className="h-2 rounded-full" style={{width:k===cand.disc?"85%":"25%",background:v.cor}}/>
                  </div>
                </div>
              ))}
            </Card>
            <Card className="p-5">
              <h3 className="text-sm font-bold mb-2">Mover no Kanban</h3>
              <div className="space-y-2">
                {colunas.filter(c=>c.id!==cand.etapa).map(c=>(
                  <Button key={c.id} variant="secondary" size="sm" className="w-full justify-center" onClick={()=>{move(cand.id,c.id);setSelecionado(null);}}>→ {c.label}</Button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Seletor de vaga */}
      <div className="mb-5 flex items-center gap-4">
        <div className="flex-1">
          <button onClick={()=>setVagaModal(true)} className="flex items-center gap-3 w-full max-w-lg px-4 py-3 border-2 border-slate-200 rounded-xl hover:border-blue-400 transition-colors bg-white">
            <div className="text-left flex-1">
              {vagaAtual
                ? <><p className="text-sm font-bold text-slate-800">{vagaAtual.titulo}</p><p className="text-xs text-slate-400">{vagaAtual.empresa} • {items.filter(c=>c.vagaId===vagaAtual.id).length} candidatos</p></>
                : <><p className="text-sm font-semibold text-slate-500">Selecionar Vaga</p><p className="text-xs text-slate-400">Escolha a vaga para trabalhar o processo</p></>
              }
            </div>
            <ChevronDown size={16} className="text-slate-400 flex-shrink-0"/>
          </button>
        </div>
        {vagaSelecionada&&<Button variant="secondary" size="sm" onClick={()=>setVagaSelecionada(null)}>Ver Todas</Button>}
        <Button variant="secondary" size="sm" onClick={()=>show("Exportando todos os currículos em PDF! ✓")}><Download size={14}/>Exportar CVs</Button>
      </div>

      {vagaAtual&&(
        <div className="mb-4 flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-xl">
          <span className="text-lg">📋</span>
          <div>
            <p className="text-sm font-bold text-blue-800">{vagaAtual.titulo} — {vagaAtual.empresa}</p>
            <p className="text-xs text-blue-600">{vagaAtual.cidade} • Bolsa R$ {vagaAtual.bolsa.toLocaleString("pt-BR")} • DISC ideal: {vagaAtual.discDesejado}</p>
          </div>
          <Badge variant="green" className="ml-auto">{vagaAtual.candidatos} inscritos</Badge>
        </div>
      )}

      <div className="flex gap-4 overflow-x-auto pb-4">
        {colunas.map(col=>{
          const cards = cards_filtrados.filter(c=>c.etapa===col.id);
          return (
            <div key={col.id} className="flex-shrink-0 w-52">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">{col.label}</span>
                <span className="bg-slate-100 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded-full">{cards.length}</span>
              </div>
              {cards.map(c=>(
                <Card key={c.id} className={`p-3 mb-2 border-l-4 ${corBorda[col.id]} cursor-pointer hover:shadow-md transition-shadow`} onClick={()=>setSelecionado(c.id)}>
                  <p className="text-xs font-bold text-slate-800">{c.nome}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{c.curso} • {c.inst}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className={`inline-flex px-1.5 py-0.5 rounded text-[10px] font-bold ${discColors[c.disc]}`}>DISC: {c.disc}</span>
                    <span className={`text-xs font-bold ${c.match>=90?"text-emerald-600":c.match>=70?"text-blue-600":"text-slate-400"}`}>{c.match}%</span>
                  </div>
                  {c.entrevistaData&&<p className="text-[10px] text-blue-600 font-semibold mt-1">📅 {new Date(c.entrevistaData).toLocaleDateString("pt-BR")}</p>}
                  <div className="flex gap-1 mt-2 flex-wrap" onClick={e=>e.stopPropagation()}>
                    <button className="text-[9px] text-blue-600 hover:underline" onClick={()=>setAgendarModal(c.id)}>📅 Agendar</button>
                    <button className="text-[9px] text-violet-600 hover:underline" onClick={(ev)=>{ev.stopPropagation();setParecerModal(c.id);}}>📄 Parecer</button>
                    <button className="text-[9px] text-emerald-600 hover:underline" onClick={()=>show("Candidato encaminhado para aprovação! ✓")}>→ Aprovar</button>
                  </div>
                </Card>
              ))}
            </div>
          );
        })}
      </div>

      {/* Modal selecionar vaga */}
      <Modal open={vagaModal} onClose={()=>setVagaModal(false)} title="Selecionar Vaga — Processo Seletivo">
        <div className="space-y-2">
          <button className="w-full text-left px-4 py-3 border-2 border-slate-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all" onClick={()=>{setVagaSelecionada(null);setVagaModal(false);}}>
            <p className="text-sm font-semibold text-slate-600">📋 Todos os processos</p>
            <p className="text-xs text-slate-400">Ver todos os candidatos de todas as vagas</p>
          </button>
          {vagas.filter(v=>v.status==="aberta").map(v=>(
            <button key={v.id} className={`w-full text-left px-4 py-3 border-2 rounded-xl transition-all ${vagaSelecionada===v.id?"border-[#0f2a5e] bg-[#0f2a5e]/5":"border-slate-200 hover:border-blue-400 hover:bg-blue-50"}`}
              onClick={()=>{setVagaSelecionada(v.id);setVagaModal(false);}}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-bold text-slate-800">{v.titulo}</p>
                  <p className="text-xs text-slate-500">{v.empresa} • {v.cidade} • Bolsa R$ {v.bolsa.toLocaleString("pt-BR")}</p>
                </div>
                <Badge variant="green">{items.filter(c=>c.vagaId===v.id).length} cand.</Badge>
              </div>
            </button>
          ))}
        </div>
      </Modal>

      {/* Modal Agendar */}
      <Modal open={agendarModal!==null} onClose={()=>setAgendarModal(null)} title="Agendar Entrevista">
        {agendarModal&&(()=>{
          const c = items.find(x=>x.id===agendarModal)!;
          let d="",h="";
          return (
            <div className="space-y-4">
              <p className="text-sm text-slate-600">Candidato: <strong>{c.nome}</strong></p>
              <Input label="Data" type="date" onChange={e=>{d=e.target.value}}/>
              <Input label="Horário" type="time" onChange={e=>{h=e.target.value}}/>
              <Input label="Local / Link" placeholder="Endereço ou link da reunião"/>
              <div className="flex gap-3 justify-end">
                <Button variant="secondary" onClick={()=>setAgendarModal(null)}>Cancelar</Button>
                <Button onClick={()=>salvarEntrevista(agendarModal,d,h)}>Salvar</Button>
              </div>
            </div>
          );
        })()}
      </Modal>

      {/* Modal Parecer */}
      <Modal open={parecerModal!==null} onClose={()=>setParecerModal(null)} title="Parecer Técnico" size="lg">
        {parecerCand&&parecerProfile&&(
          <div>
            <div className="bg-[#0f2a5e] text-white rounded-xl p-4 mb-4 flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#f5c400] flex items-center justify-center font-black text-[#0f2a5e]">{parecerCand.nome[0]}</div>
              <div className="flex-1">
                <p className="font-black text-lg">{parecerCand.nome}</p>
                <p className="text-sm opacity-70">{parecerCand.curso} • {parecerCand.inst}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-black text-[#f5c400]">{parecerCand.match}%</p>
                <p className="text-xs opacity-70">Compatibilidade</p>
              </div>
            </div>
            <div className="mb-4">
              <label className="text-xs font-bold text-slate-600 block mb-1">Análise Técnica do Entrevistador</label>
              <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-24 resize-none focus:outline-none focus:border-blue-500" defaultValue={parecerCand.anotacao} placeholder="Escreva sua análise sobre o candidato…" onBlur={e=>setItems(p=>p.map(c=>c.id===parecerCand.id?{...c,anotacao:e.target.value}:c))}/>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase mb-2">Perfil DISC</p>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-2xl">{parecerProfile.emoji}</span>
                  <p className="font-bold" style={{color:parecerProfile.cor}}>{parecerProfile.nome}</p>
                </div>
                {Object.entries(discProfiles).map(([k,v])=>(
                  <div key={k} className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold w-4" style={{color:v.cor}}>{k}</span>
                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full"><div className="h-1.5 rounded-full" style={{width:k===parecerCand.disc?"80%":"25%",background:v.cor}}/></div>
                  </div>
                ))}
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase mb-2">Pontos Fortes</p>
                <ul className="space-y-1 mb-3">{parecerProfile.pontosFort.slice(0,3).map((p:string)=><li key={p} className="text-xs">✅ {p}</li>)}</ul>
                <p className="text-xs font-bold text-slate-500 uppercase mb-2">A Desenvolver</p>
                <ul className="space-y-1">{parecerProfile.pontosDesenv.slice(0,2).map((p:string)=><li key={p} className="text-xs">⚡ {p}</li>)}</ul>
              </div>
            </div>
            <div className="flex gap-2">
              <Button className="flex-1 justify-center" onClick={()=>{
                // Generate HTML file download
                const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"/><style>body{font-family:Arial;font-size:12px;padding:20mm}h1{color:#0f2a5e;font-size:16px;text-align:center;border-bottom:2px solid #0f2a5e;padding-bottom:8px;margin-bottom:16px}.section{margin:12px 0}.label{font-size:9px;font-weight:700;text-transform:uppercase;color:#666}.value{font-size:12px;margin-bottom:4px}.disc-bar{height:8px;border-radius:4px;margin-bottom:3px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.assinaturas{display:grid;grid-template-columns:1fr 1fr;gap:24px;margin-top:40px}.linha{border-bottom:1px solid #333;height:36px;margin-bottom:4px}.center{text-align:center;font-size:10px}</style></head><body>
<h1>PARECER TECNICO DO CANDIDATO</h1>
<div class="grid">
<div><div class="label">Nome</div><div class="value"><b>${parecerCand!.nome}</b></div></div>
<div><div class="label">Curso</div><div class="value">${parecerCand!.curso} — ${parecerCand!.inst}</div></div>
<div><div class="label">Compatibilidade</div><div class="value" style="color:#059669;font-weight:900;font-size:20px">${parecerCand!.match}%</div></div>
<div><div class="label">Perfil DISC</div><div class="value">${parecerCand!.disc} — ${parecerProfile!.nome}</div></div>
</div>
<div class="section"><div class="label">Analise Tecnica do Entrevistador</div>
<div style="border:1px solid #ddd;border-radius:4px;padding:8px;min-height:60px;margin-top:4px">${parecerCand!.anotacao||"—"}</div></div>
<div class="section"><div class="label">Pontos Fortes</div>
${parecerProfile!.pontosFort.slice(0,3).map((p:string)=>"<div style=\"margin:2px 0\">✅ "+p+"</div>").join("")}
</div>
<div class="section"><div class="label">A Desenvolver</div>
${parecerProfile!.pontosDesenv.slice(0,2).map((p:string)=>"<div style=\"margin:2px 0\">⚡ "+p+"</div>").join("")}
</div>
<div class="assinaturas">
<div><div class="linha"></div><div class="center">${parecerCand!.nome}<br/>CANDIDATO</div></div>
<div><div class="linha"></div><div class="center">Smarter Estagios<br/>AGENTE DE INTEGRACAO</div></div>
</div>
</body></html>`;
                const blob = new Blob([html],{type:"text/html"});
                const url = URL.createObjectURL(blob);
                const a = document.createElement("a"); a.href=url; a.download="parecer-"+parecerCand!.nome.replace(/ /g,"-")+".html"; a.click();
                URL.revokeObjectURL(url);
                setParecerModal(null);
                show("Parecer exportado! Abra o arquivo e imprima como PDF. ✓");
              }}>⬇️ Baixar PDF</Button>
              <Button variant="secondary" className="flex-1 justify-center" onClick={()=>setParecerModal(null)}>Fechar</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
