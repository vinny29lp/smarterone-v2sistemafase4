"use client";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import { vagas, discProfiles, discPerguntas } from "@/lib/mock-data";
import { Download, Edit2, CheckCircle } from "lucide-react";

const discColors: Record<string,string> = {D:"bg-red-100 text-red-700",I:"bg-amber-100 text-amber-700",S:"bg-emerald-100 text-emerald-700",C:"bg-blue-100 text-blue-700"};

export default function PainelEstudantePage() {
  const [discModal, setDiscModal] = useState(false);
  const [discEtapa, setDiscEtapa] = useState<"intro"|"perguntas"|"resultado">("intro");
  const [discRespostas, setDiscRespostas] = useState<Record<number,string>>({});
  const [discResultado, setDiscResultado] = useState("D");
  const [curriculoModal, setCurriculoModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const { show } = useToast();

  const calcDisc = () => {
    const c: Record<string,number> = {D:0,I:0,S:0,C:0};
    Object.values(discRespostas).forEach(d=>{ c[d]=(c[d]||0)+1; });
    const r = Object.entries(c).sort((a,b)=>b[1]-a[1])[0][0];
    setDiscResultado(r);
    setDiscEtapa("resultado");
  };

  const profile = discProfiles[discResultado as keyof typeof discProfiles];
  const candidaturas = [
    {empresa:"TechCorp Brasil",cargo:"Dev Jr",status:"em_estagio",data:"Jan/2025"},
    {empresa:"Grupo Santander",cargo:"Analista",status:"entrevista",data:"Mar/2025"},
    {empresa:"MediCare Saúde",cargo:"Aux. Adm.",status:"triagem",data:"Fev/2025"},
  ];
  const statusLabel: Record<string,string> = {em_estagio:"Em Estágio ✓",entrevista:"Entrevista",triagem:"Em Triagem"};
  const statusBadge: Record<string,string> = {em_estagio:"green",entrevista:"blue",triagem:"yellow"};

  return (
    <div>
      {/* Header */}
      <div className="rounded-2xl p-6 mb-6 text-white flex items-center gap-5" style={{background:"linear-gradient(135deg,#1a3d8f,#2d5be3)"}}>
        <div className="w-16 h-16 rounded-full bg-[#f5c400] flex items-center justify-center text-2xl font-black text-[#0f2a5e]">AL</div>
        <div className="flex-1">
          <h2 className="text-2xl font-black">Ana Lima</h2>
          <p className="text-sm opacity-70">Administração • USP • 4º Período • São Paulo, SP</p>
          <div className="mt-2 flex gap-2 flex-wrap">
            <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold ${discColors["D"]}`}>DISC: D — Dominância</span>
            <span className="bg-[#f5c400] text-[#0f2a5e] rounded-full px-3 py-1 text-xs font-bold">Em Estágio Ativo ✓</span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="yellow" onClick={()=>setCurriculoModal(true)}><Download size={14}/>Meu Currículo</Button>
          <Button variant="secondary" onClick={()=>setEditModal(true)}><Edit2 size={14}/>Editar Dados</Button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4 mb-6">
        {[["Vagas Recomendadas","8"],["Candidaturas","3"],["Estágio Atual","TechCorp"],["Matching","94%"]].map(([l,v])=>(
          <Card key={l} className="p-5"><p className="text-xs text-slate-500 mb-1">{l}</p><p className="text-2xl font-black">{v}</p></Card>
        ))}
      </div>

      {/* DISC Banner */}
      <div className="mb-5 p-4 bg-violet-50 border border-violet-200 rounded-xl flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-violet-800">🧠 Teste DISC — Perfil: Dominância (D)</p>
          <p className="text-xs text-violet-600 mt-0.5">Refaça o teste a qualquer momento para atualizar seu perfil</p>
        </div>
        <Button variant="yellow" onClick={()=>{ setDiscEtapa("intro"); setDiscRespostas({}); setDiscModal(true); }}>Refazer Teste DISC</Button>
      </div>

      <div className="grid grid-cols-2 gap-5 mb-5">
        {/* Vagas */}
        <div>
          <h2 className="text-sm font-bold text-slate-700 mb-3">💼 Vagas Recomendadas</h2>
          <div className="space-y-3">
            {vagas.filter(v=>v.status==="aberta").slice(0,3).map(v=>(
              <Card key={v.id} className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-bold">{v.titulo}</p>
                    <p className="text-xs text-slate-400">{v.empresa} • {v.cidade} • {v.modalidade}</p>
                    <p className="text-xs text-slate-500 mt-1">R$ {v.bolsa.toLocaleString("pt-BR")}</p>
                  </div>
                  <span className="text-sm font-black text-emerald-600">{Math.floor(70+Math.random()*25)}%</span>
                </div>
                <div className="flex gap-2 mt-3">
                  <Button size="sm" onClick={()=>show("Candidatura enviada! Boa sorte! 🍀")}>Candidatar-se</Button>
                  <Button size="sm" variant="secondary" onClick={()=>show("Detalhes da vaga!")}>Ver</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Candidaturas + Docs */}
        <div className="space-y-4">
          <div>
            <h2 className="text-sm font-bold text-slate-700 mb-3">📋 Minhas Candidaturas</h2>
            {candidaturas.map((c,i)=>(
              <Card key={i} className={`p-4 mb-2 border-l-4 ${c.status==="em_estagio"?"border-emerald-400":c.status==="entrevista"?"border-blue-400":"border-amber-400"}`}>
                <div className="flex justify-between">
                  <div><p className="text-sm font-bold">{c.empresa}</p><p className="text-xs text-slate-400">{c.cargo} • {c.data}</p></div>
                  <Badge variant={statusBadge[c.status] as any}>{statusLabel[c.status]}</Badge>
                </div>
              </Card>
            ))}
          </div>
          <div>
            <h2 className="text-sm font-bold text-slate-700 mb-3">📄 Documentos para Assinar</h2>
            <Card className="p-3">
              {[["Recibo de Bolsa","pendente"],["Avaliação Semestral","pendente"],["Termo de Compromisso","assinado"]].map(([doc,st])=>(
                <div key={doc} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                  <p className="text-sm">{doc}</p>
                  <div className="flex items-center gap-2">
                    <Badge variant={st==="assinado"?"green":"yellow"}>{st==="assinado"?"Assinado":"Pendente"}</Badge>
                    {st==="pendente"&&<Button size="sm" onClick={()=>show("Documento assinado digitalmente! ✓")}>Assinar</Button>}
                    {st==="assinado"&&<Button size="sm" variant="secondary" onClick={()=>show("Download iniciado!")}><Download size={12}/></Button>}
                  </div>
                </div>
              ))}
            </Card>
          </div>
        </div>
      </div>

      {/* Modal Currículo */}
      <Modal open={curriculoModal} onClose={()=>setCurriculoModal(false)} title="Meu Currículo" size="xl">
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
          {/* Header currículo */}
          <div className="bg-[#0f2a5e] text-white p-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full bg-[#f5c400] flex items-center justify-center text-2xl font-black text-[#0f2a5e] flex-shrink-0">AL</div>
              <div>
                <h2 className="text-xl font-black">Ana Lima</h2>
                <p className="text-sm opacity-80">Administração • USP • 4º Período</p>
                <p className="text-xs opacity-60 mt-0.5">ana@email.com • (11) 98888-1111 • São Paulo, SP</p>
                <div className="mt-2 flex gap-2">
                  <span className="bg-[#f5c400] text-[#0f2a5e] px-2.5 py-1 rounded-full text-xs font-bold">DISC: Dominância (D)</span>
                </div>
              </div>
            </div>
          </div>
          <div className="p-5 grid grid-cols-3 gap-4">
            <div className="col-span-2 space-y-4">
              <div>
                <h3 className="text-sm font-black text-[#0f2a5e] border-b-2 border-[#f5c400] pb-1 mb-2">FORMAÇÃO</h3>
                <p className="font-semibold text-sm">Administração de Empresas</p>
                <p className="text-xs text-slate-500">Universidade de São Paulo (USP) • 4º Semestre • Conclusão: Jul/2026</p>
              </div>
              <div>
                <h3 className="text-sm font-black text-[#0f2a5e] border-b-2 border-[#f5c400] pb-1 mb-2">EXPERIÊNCIA</h3>
                <div className="space-y-2">
                  {[{c:"Estagiária Administrativa",e:"TechCorp Brasil",p:"Jan 2025 – atual",d:"Apoio nas rotinas administrativas, controle de planilhas, atendimento ao cliente e suporte ao time financeiro."},
                    {c:"Auxiliar de Escritório",e:"Escritório Silva & Assoc.",p:"Jun 2023 – Dez 2023",d:"Organização de documentos, atendimento telefônico e suporte administrativo geral."}].map((exp,i)=>(
                    <div key={i} className="border-l-2 border-[#0f2a5e] pl-3">
                      <p className="font-bold text-xs">{exp.c} — {exp.e}</p>
                      <p className="text-[11px] text-slate-400">{exp.p}</p>
                      <p className="text-xs text-slate-600 mt-0.5">{exp.d}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-sm font-black text-[#0f2a5e] border-b-2 border-[#f5c400] pb-1 mb-2">HABILIDADES</h3>
                <div className="flex flex-wrap gap-1.5">
                  {["Excel Intermediário","Word","PowerPoint","Atendimento","Organização","Proatividade","Equipe","Comunicação"].map(h=>(
                    <span key={h} className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-xs font-medium">{h}</span>
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-black text-[#0f2a5e] border-b-2 border-[#f5c400] pb-1 mb-2">IDIOMAS</h3>
                <p className="text-xs">Português — Nativo</p>
                <p className="text-xs">Inglês — Básico</p>
              </div>
              <div>
                <h3 className="text-sm font-black text-[#0f2a5e] border-b-2 border-[#f5c400] pb-1 mb-2">PERFIL DISC</h3>
                <div className="text-center mb-2">
                  <div className="text-2xl">🦁</div>
                  <p className="font-bold text-sm text-red-600">Dominância (D)</p>
                </div>
                {Object.entries(discProfiles).map(([k,v])=>(
                  <div key={k} className="flex items-center gap-1.5 mb-1">
                    <span className="text-[10px] font-bold w-3" style={{color:v.cor}}>{k}</span>
                    <div className="flex-1 h-1.5 bg-slate-100 rounded-full">
                      <div className="h-1.5 rounded-full" style={{width:k==="D"?"85%":k==="C"?"35%":k==="S"?"25%":"40%",background:v.cor}}/>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-2 mt-4">
          <Button className="flex-1 justify-center" onClick={()=>show("Currículo exportado como PDF! ✓")}><Download size={14}/>Baixar PDF</Button>
          <Button variant="secondary" className="flex-1 justify-center" onClick={()=>setCurriculoModal(false)}>Fechar</Button>
        </div>
      </Modal>

      {/* Modal DISC */}
      <Modal open={discModal} onClose={()=>setDiscModal(false)} title="Teste DISC" size="lg">
        {discEtapa==="intro"&&(
          <div className="text-center">
            <div className="text-5xl mb-4">🧠</div>
            <h3 className="text-xl font-black mb-2">Descubra seu Perfil DISC</h3>
            <p className="text-sm text-slate-500 mb-5">10 perguntas baseadas na metodologia DISC — leva cerca de 5 minutos. Responda com sinceridade, escolhendo a opção que mais representa você no dia a dia de trabalho.</p>
            <div className="grid grid-cols-4 gap-3 mb-6">
              {Object.entries(discProfiles).map(([k,v])=>(
                <div key={k} className="p-3 rounded-xl text-center" style={{background:v.cor+"20"}}>
                  <div className="text-2xl mb-1">{v.emoji}</div>
                  <div className="text-xs font-bold" style={{color:v.cor}}>{k}</div>
                  <div className="text-[10px] text-slate-500">{v.nome}</div>
                </div>
              ))}
            </div>
            <Button className="w-full justify-center" onClick={()=>setDiscEtapa("perguntas")}>Iniciar Teste →</Button>
          </div>
        )}
        {discEtapa==="perguntas"&&(
          <div>
            <div className="mb-5">
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>{Object.keys(discRespostas).length} de {discPerguntas.length} respondidas</span>
                <span>{Math.round((Object.keys(discRespostas).length/discPerguntas.length)*100)}%</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full">
                <div className="h-2 rounded-full bg-[#0f2a5e] transition-all duration-300" style={{width:`${(Object.keys(discRespostas).length/discPerguntas.length)*100}%`}}/>
              </div>
            </div>
            <div className="space-y-5 max-h-[50vh] overflow-y-auto pr-1">
              {discPerguntas.map(p=>(
                <div key={p.id} className={`transition-opacity ${discRespostas[p.id]?"opacity-70":"opacity-100"}`}>
                  <p className="text-sm font-bold text-slate-800 mb-2">{p.id}. {p.enunciado}</p>
                  <div className="space-y-1.5">
                    {p.opcoes.map((o,i)=>(
                      <button key={i} onClick={()=>setDiscRespostas(prev=>({...prev,[p.id]:o.disc}))}
                        className={`w-full text-left px-3 py-2.5 rounded-xl border-2 text-sm transition-all ${discRespostas[p.id]===o.disc?"border-[#0f2a5e] bg-[#0f2a5e]/5 font-semibold text-[#0f2a5e]":"border-slate-200 hover:border-slate-300 text-slate-700"}`}>
                        {discRespostas[p.id]===o.disc&&<CheckCircle size={12} className="inline mr-1.5 text-[#0f2a5e]"/>}
                        {o.texto}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-full justify-center mt-4" disabled={Object.keys(discRespostas).length<discPerguntas.length} onClick={calcDisc}>
              {Object.keys(discRespostas).length<discPerguntas.length?`Responda mais ${discPerguntas.length-Object.keys(discRespostas).length} pergunta(s)`:"Ver Meu Resultado →"}
            </Button>
          </div>
        )}
        {discEtapa==="resultado"&&(
          <div>
            <div className="text-center mb-5 p-5 rounded-2xl" style={{background:profile.cor+"15",border:`2px solid ${profile.cor}40`}}>
              <div className="text-5xl mb-2">{profile.emoji}</div>
              <h3 className="text-2xl font-black" style={{color:profile.cor}}>{profile.nome}</h3>
              <p className="text-sm text-slate-600 mt-2">{profile.descricao}</p>
            </div>
            {/* Gráfico animado */}
            <div className="mb-5">
              <p className="text-xs font-bold text-slate-500 mb-3 uppercase tracking-wide">Seu Perfil Completo</p>
              <div className="space-y-3">
                {Object.entries(discProfiles).map(([k,v])=>{
                  const g = profile.grafico as Record<string,number>;
                  const pct = g[k]||0;
                  return (
                    <div key={k} className="flex items-center gap-3">
                      <span className="text-sm font-black w-20" style={{color:v.cor}}>{v.nome}</span>
                      <div className="flex-1 h-4 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-4 rounded-full flex items-center justify-end pr-2 text-[10px] font-bold text-white transition-all duration-700" style={{width:`${pct}%`,background:v.cor}}>{pct}%</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                <h4 className="text-xs font-bold text-emerald-700 mb-2 uppercase">💪 Pontos Fortes</h4>
                <ul className="space-y-1">{profile.pontosFort.map((p:string)=><li key={p} className="text-xs text-slate-700">✅ {p}</li>)}</ul>
              </div>
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <h4 className="text-xs font-bold text-amber-700 mb-2 uppercase">📈 A Desenvolver</h4>
                <ul className="space-y-1">{profile.pontosDesenv.map((p:string)=><li key={p} className="text-xs text-slate-700">⚡ {p}</li>)}</ul>
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4">
              <h4 className="text-xs font-bold text-blue-700 mb-2 uppercase">🎯 Carreiras e Áreas Compatíveis</h4>
              <div className="flex flex-wrap gap-2">{profile.areas.map((a:string)=><Badge key={a} variant="blue">{a}</Badge>)}</div>
            </div>
            <Button className="w-full justify-center" onClick={()=>{setDiscModal(false);show("Perfil DISC salvo! Seu matching com vagas foi atualizado. ✓");}}>
              Salvar Resultado ✓
            </Button>
          </div>
        )}
      </Modal>

      {/* Modal Editar Dados */}
      <Modal open={editModal} onClose={()=>setEditModal(false)} title="Editar Meus Dados" size="lg">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Nome Completo" defaultValue="Ana Lima"/>
          <Input label="CPF" defaultValue="123.456.789-00"/>
          <Input label="E-mail" defaultValue="ana@email.com"/>
          <Input label="Telefone" defaultValue="(11) 98888-1111"/>
          <Input label="Cidade" defaultValue="São Paulo"/>
          <Input label="Estado" defaultValue="SP"/>
          <Input label="Instituição" defaultValue="USP"/>
          <Input label="Curso" defaultValue="Administração"/>
          <Input label="Período" defaultValue="4º"/>
          <Input label="Disponibilidade" defaultValue="Manhã"/>
          <div className="col-span-2">
            <label className="text-xs font-bold text-slate-600 block mb-1">Currículo Resumido / Objetivo</label>
            <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-20 resize-none focus:outline-none focus:border-blue-500" defaultValue="Estudante de Administração com experiência em rotinas administrativas e atendimento. Proativa, organizada e comprometida com resultados."/>
          </div>
        </div>
        <div className="flex gap-3 mt-5 justify-end">
          <Button variant="secondary" onClick={()=>setEditModal(false)}>Cancelar</Button>
          <Button onClick={()=>{setEditModal(false);show("Dados atualizados com sucesso! ✓");}}>Salvar Alterações</Button>
        </div>
      </Modal>
    </div>
  );
}
