
"use client";
import { useState } from "react";
import { vagas, discProfiles, estudantes } from "@/lib/mock-data";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { ArrowLeft, Link2, Code, Plus, Edit2, Trash2, Users, ExternalLink, ChevronRight } from "lucide-react";

const statusBadge:Record<string,string> = {aberta:"green",pausada:"yellow",encerrada:"gray"};
const discColors:Record<string,string> = {D:"bg-red-100 text-red-700",I:"bg-amber-100 text-amber-700",S:"bg-emerald-100 text-emerald-700",C:"bg-blue-100 text-blue-700"};

const discSugestao = (area:string, titulo:string): string => {
  const t = (area+titulo).toLowerCase();
  if(t.includes("ti")||t.includes("tech")||t.includes("sistema")||t.includes("dev")) return "C";
  if(t.includes("vendas")||t.includes("comercial")||t.includes("marketing")) return "I";
  if(t.includes("financ")||t.includes("contab")||t.includes("analista")) return "C";
  if(t.includes("logist")||t.includes("saude")||t.includes("assist")) return "S";
  if(t.includes("gestao")||t.includes("lider")||t.includes("diretor")) return "D";
  return "S";
};

export default function VagasPage() {
  const [items, setItems] = useState(vagas.map(v=>({...v})));
  const [novaVaga, setNovaVaga] = useState(false);
  const [editVaga, setEditVaga] = useState<string|null>(null);
  const [detalheVaga, setDetalheVaga] = useState<string|null>(null);
  const [candidatosVaga, setCandidatosVaga] = useState<string|null>(null);
  const [linkModal, setLinkModal] = useState<string|null>(null);
  const [apiModal, setApiModal] = useState(false);
  const [excluirModal, setExcluirModal] = useState<string|null>(null);
  const [form, setForm] = useState({titulo:"",empresa:"",area:"",cidade:"",uf:"",cep:"",endereco:"",modalidade:"Presencial",bolsa:"",auxTransporte:"",cargaHoraria:"30",horario:"",descricao:"",requisitos:"",beneficios:"",disc:""});
  const { show } = useToast();

  const set = (k:string,v:string) => setForm(p=>({...p,[k]:v}));
  const discSug = form.titulo||form.area ? discSugestao(form.area, form.titulo) : "";

  const toggleStatus = (id:string) => {
    setItems(p=>p.map(v=>v.id===id?{...v,status:v.status==="aberta"?"encerrada":"aberta"}:v));
    const v = items.find(x=>x.id===id);
    show(v?.status==="aberta"?"Vaga encerrada.":"Vaga reaberta! ✓");
  };

  const excluir = (id:string) => {
    setItems(p=>p.filter(v=>v.id!==id));
    setExcluirModal(null);
    show("Vaga excluída.");
  };

  const vaga = items.find(v=>v.id===detalheVaga);
  const vagaEdit = items.find(v=>v.id===editVaga);
  const vagaCand = items.find(v=>v.id===candidatosVaga);
  const candidatosDisponiveis = estudantes.slice(0,4);

  // ── Detalhe da vaga ──
  if (detalheVaga && vaga) {
    const profile = discProfiles[vaga.discDesejado as keyof typeof discProfiles];
    return (
      <div>
        <div className="flex items-center gap-3 mb-6">
          <Button variant="secondary" size="sm" onClick={()=>setDetalheVaga(null)}><ArrowLeft size={14}/> Voltar</Button>
          <h2 className="text-lg font-bold flex-1">{vaga.titulo}</h2>
          <Badge variant={statusBadge[vaga.status] as any}>{vaga.status.charAt(0).toUpperCase()+vaga.status.slice(1)}</Badge>
          <Button variant="secondary" size="sm" onClick={()=>{setDetalheVaga(null);setEditVaga(vaga.id);}}><Edit2 size={13}/>Editar</Button>
          <Button variant="secondary" size="sm" onClick={()=>{setDetalheVaga(null);setCandidatosVaga(vaga.id);}}><Users size={13}/>Candidatos ({vaga.candidatos})</Button>
          <Button size="sm" onClick={()=>setLinkModal(vaga.id)}><Link2 size={13}/>Compartilhar</Button>
        </div>
        <div className="grid grid-cols-3 gap-5">
          <div className="col-span-2 space-y-4">
            <Card className="p-5">
              <h3 className="text-sm font-bold text-slate-700 mb-3">📋 Informações da Vaga</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {[["Empresa",vaga.empresa],["Área",vaga.area],["Cidade",vaga.cidade],["Modalidade",vaga.modalidade],["Bolsa Auxílio",`R$ ${vaga.bolsa.toLocaleString("pt-BR")}`],["Carga Horária",`${vaga.cargaHoraria||30}h/semana`],["Horário",vaga.horario],["Candidatos Inscritos",String(vaga.candidatos)]].map(([l,v2])=>(
                  <div key={l} className="border-b border-slate-50 py-1.5">
                    <p className="text-xs text-slate-400">{l}</p>
                    <p className="font-semibold">{v2}</p>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="p-5">
              <h3 className="text-sm font-bold mb-2">📝 Descrição</h3>
              <p className="text-sm text-slate-600">{vaga.descricao||"Descrição da vaga não informada."}</p>
              <h3 className="text-sm font-bold mt-4 mb-2">✅ Requisitos</h3>
              <p className="text-sm text-slate-600">{vaga.requisitos||"A combinar."}</p>
            </Card>
          </div>
          <div className="space-y-4">
            <Card className="p-5">
              <h3 className="text-sm font-bold mb-3">🧠 Perfil DISC Ideal</h3>
              <div className="text-center">
                <div className="text-3xl mb-1">{profile?.emoji}</div>
                <p className="font-black" style={{color:profile?.cor}}>{vaga.discDesejado} — {profile?.nome}</p>
                <p className="text-xs text-slate-500 mt-1">{profile?.descricao?.slice(0,80)}…</p>
              </div>
            </Card>
            <Card className="p-4 space-y-2">
              <p className="text-xs font-bold text-slate-500 mb-2">Ações</p>
              <Button className="w-full justify-center" size="sm" onClick={()=>toggleStatus(vaga.id)}>
                {vaga.status==="aberta"?"⏸ Encerrar Vaga":"▶ Reabrir Vaga"}
              </Button>
              <Button variant="secondary" className="w-full justify-center" size="sm" onClick={()=>{setDetalheVaga(null);setCandidatosVaga(vaga.id);}}>
                <Users size={13}/>Ver Candidatos
              </Button>
              <Button variant="secondary" className="w-full justify-center" size="sm" onClick={()=>setLinkModal(vaga.id)}>
                <Link2 size={13}/>Link de Divulgação
              </Button>
              <Button variant="danger" className="w-full justify-center" size="sm" onClick={()=>{setDetalheVaga(null);setExcluirModal(vaga.id);}}>
                <Trash2 size={13}/>Excluir Vaga
              </Button>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // ── Candidatos da vaga ──
  if (candidatosVaga && vagaCand) {
    return (
      <div>
        <div className="flex items-center gap-3 mb-6">
          <Button variant="secondary" size="sm" onClick={()=>setCandidatosVaga(null)}><ArrowLeft size={14}/> Voltar</Button>
          <h2 className="text-lg font-bold">Candidatos — {vagaCand.titulo}</h2>
          <Badge variant={statusBadge[vagaCand.status] as any}>{vagaCand.status}</Badge>
        </div>
        <Card>
          <div className="p-4 border-b border-slate-100 flex items-center justify-between">
            <p className="text-sm font-bold">{vagaCand.candidatos} candidatos inscritos</p>
            <Button size="sm" onClick={()=>show("Exportando currículos em PDF! ✓")}>📄 Exportar Currículos</Button>
          </div>
          <table className="w-full">
            <thead><tr className="border-b border-slate-100">{["Candidato","Curso","DISC","Matching","Status","Ações"].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>)}</tr></thead>
            <tbody>
              {candidatosDisponiveis.map(e=>(
                <tr key={e.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                  <td className="px-5 py-3"><p className="text-sm font-semibold">{e.nome}</p><p className="text-xs text-slate-400">{e.email}</p></td>
                  <td className="px-5 py-3 text-sm">{e.curso}</td>
                  <td className="px-5 py-3"><span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-bold ${discColors[e.disc]}`}>{e.disc}</span></td>
                  <td className="px-5 py-3 text-sm font-bold text-emerald-600">{e.matching}%</td>
                  <td className="px-5 py-3"><Badge variant="yellow">Inscrito</Badge></td>
                  <td className="px-5 py-3">
                    <div className="flex gap-1.5">
                      <Button size="sm" variant="secondary" onClick={()=>show("Currículo visualizado!")}>Ver CV</Button>
                      <Button size="sm" onClick={()=>{window.location.href="/processos-seletivos";show(`${e.nome} encaminhado para Processo Seletivo! ✓`);}}>
                        <ChevronRight size={12}/>Encaminhar PS
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    );
  }

  // ── Lista de vagas ──
  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-slate-500">{items.filter(v=>v.status==="aberta").length} abertas • {items.filter(v=>v.status==="pausada").length} pausadas • {items.filter(v=>v.status==="encerrada").length} encerradas</p>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={()=>setApiModal(true)}><Code size={14}/>API Docs</Button>
          <Button onClick={()=>setNovaVaga(true)}><Plus size={14}/>Nova Vaga</Button>
        </div>
      </div>

      <Card>
        <div className="p-5 border-b border-slate-100"><h2 className="font-bold">Vagas Publicadas</h2></div>
        <table className="w-full">
          <thead><tr className="border-b border-slate-100">{["Vaga","Empresa","Área","Cidade","Bolsa","Perfil DISC","Candidatos","Status","Ações"].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-4 py-3">{h}</th>)}</tr></thead>
          <tbody>
            {items.map(v=>(
              <tr key={v.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                <td className="px-4 py-3 text-sm font-semibold cursor-pointer text-blue-700 hover:underline" onClick={()=>setDetalheVaga(v.id)}>{v.titulo}</td>
                <td className="px-4 py-3 text-sm text-slate-600">{v.empresa}</td>
                <td className="px-4 py-3 text-sm">{v.area}</td>
                <td className="px-4 py-3 text-sm">{v.cidade}</td>
                <td className="px-4 py-3 text-sm font-medium">R$ {v.bolsa.toLocaleString("pt-BR")}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold ${discColors[v.discDesejado]}`}>
                    {v.discDesejado} — {discProfiles[v.discDesejado as keyof typeof discProfiles]?.nome}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm font-medium">{v.candidatos}</td>
                <td className="px-4 py-3"><Badge variant={statusBadge[v.status] as any}>{v.status.charAt(0).toUpperCase()+v.status.slice(1)}</Badge></td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    <Button variant="secondary" size="sm" onClick={()=>setDetalheVaga(v.id)}>Ver</Button>
                    <button className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors" title="Editar" onClick={()=>setEditVaga(v.id)}><Edit2 size={13}/></button>
                    <button className="p-1.5 rounded-lg hover:bg-violet-50 text-slate-400 hover:text-violet-600 transition-colors" title="Candidatos" onClick={()=>setCandidatosVaga(v.id)}><Users size={13}/></button>
                    <button className="p-1.5 rounded-lg hover:bg-amber-50 text-slate-400 hover:text-amber-600 transition-colors" title="Link" onClick={()=>setLinkModal(v.id)}><Link2 size={13}/></button>
                    <button className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors" title="Excluir" onClick={()=>setExcluirModal(v.id)}><Trash2 size={13}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Link Divulgação */}
      <Modal open={linkModal!==null} onClose={()=>setLinkModal(null)} title="Link de Divulgação da Vaga">
        <p className="text-sm text-slate-500 mb-3">Compartilhe com estudantes para divulgar a vaga:</p>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-mono text-slate-700 break-all mb-4">{`https://smarter.com.br/vaga/${linkModal}?ref=f1`}</div>
        <div className="flex gap-2">
          <Button className="flex-1 justify-center" onClick={()=>show("Link copiado! ✓")}><Link2 size={14}/>Copiar</Button>
          <Button variant="secondary" className="flex-1 justify-center" onClick={()=>show("Compartilhado!")}><ExternalLink size={14}/>WhatsApp</Button>
        </div>
      </Modal>

      {/* Confirmar Exclusão */}
      <Modal open={excluirModal!==null} onClose={()=>setExcluirModal(null)} title="Excluir Vaga">
        <p className="text-sm text-slate-600 mb-4">Tem certeza que deseja excluir esta vaga? Esta ação não pode ser desfeita.</p>
        <div className="flex gap-3 justify-end">
          <Button variant="secondary" onClick={()=>setExcluirModal(null)}>Cancelar</Button>
          <Button variant="danger" onClick={()=>excluirModal&&excluir(excluirModal)}>Excluir Vaga</Button>
        </div>
      </Modal>

      {/* Modal Editar Vaga */}
      <Modal open={editVaga!==null} onClose={()=>setEditVaga(null)} title="Editar Vaga" size="xl">
        {vagaEdit&&(
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input label="Título" defaultValue={vagaEdit.titulo}/>
              <Input label="Empresa" defaultValue={vagaEdit.empresa}/>
              <Input label="Área" defaultValue={vagaEdit.area}/>
              <Input label="Cidade" defaultValue={vagaEdit.cidade}/>
              <Input label="Bolsa (R$)" defaultValue={String(vagaEdit.bolsa)}/>
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Status</label>
                <select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500 bg-white">
                  <option value="aberta">Aberta</option>
                  <option value="pausada">Pausada</option>
                  <option value="encerrada">Encerrada</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Modalidade</label>
                <select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500 bg-white">
                  {["Presencial","Híbrido","Remoto"].map(m=><option key={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-600 block mb-1">Perfil DISC</label>
                <select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500 bg-white">
                  {Object.entries(discProfiles).map(([k,v])=><option key={k} value={k}>{k} — {v.nome}</option>)}
                </select>
              </div>
              <div className="col-span-2">
                <label className="text-xs font-bold text-slate-600 block mb-1">Descrição</label>
                <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-20 resize-none focus:outline-none focus:border-blue-500" defaultValue={vagaEdit.descricao||""}/>
              </div>
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={()=>setEditVaga(null)}>Cancelar</Button>
              <Button onClick={()=>{setEditVaga(null);show("Vaga atualizada! ✓");}}>Salvar Alterações</Button>
            </div>
          </div>
        )}
      </Modal>

      {/* API Docs */}
      <Modal open={apiModal} onClose={()=>setApiModal(false)} title="API — Integração com o Site" size="lg">
        <p className="text-sm text-slate-500 mb-4">Endpoint para exibir vagas no site da Smarter Estágios.</p>
        <div className="space-y-4">
          <div>
            <p className="text-xs font-bold text-slate-600 mb-1">GET — Lista de Vagas</p>
            <div className="bg-slate-900 text-emerald-400 rounded-xl p-4 text-xs font-mono">GET https://api.smarter.com.br/v1/vagas<br/>Authorization: Bearer {"{{SMARTER_API_KEY}}"}</div>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-600 mb-1">Resposta de exemplo</p>
            <div className="bg-slate-900 text-blue-300 rounded-xl p-4 text-xs font-mono">{`{"vagas":[{"id":"v1","titulo":"Dev Frontend Jr","empresa":"TechCorp","bolsa":1500,"disc":"C","status":"aberta","candidatura_url":"https://smarter.com.br/vaga/v1"}]}`}</div>
          </div>
        </div>
        <Button className="w-full justify-center mt-4" onClick={()=>show("Documentação copiada!")}>Copiar Documentação</Button>
      </Modal>

      {/* Nova Vaga */}
      <Modal open={novaVaga} onClose={()=>setNovaVaga(false)} title="Publicar Nova Vaga" size="xl">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><Input label="Título da Vaga *" value={form.titulo} onChange={e=>set("titulo",e.target.value)}/></div>
          <Input label="Empresa *" value={form.empresa} onChange={e=>set("empresa",e.target.value)}/>
          <Input label="Área *" value={form.area} onChange={e=>set("area",e.target.value)}/>
          {discSug&&(
            <div className="col-span-2 p-3 bg-violet-50 border border-violet-200 rounded-xl text-xs text-violet-700 font-medium">
              🤖 Perfil DISC sugerido: <strong>{discSug} — {discProfiles[discSug as keyof typeof discProfiles]?.nome}</strong>
            </div>
          )}
          <Input label="CEP" value={form.cep} onChange={e=>set("cep",e.target.value)}/>
          <Input label="Cidade" value={form.cidade} onChange={e=>set("cidade",e.target.value)}/>
          <div className="col-span-2"><Input label="Endereço" value={form.endereco} onChange={e=>set("endereco",e.target.value)}/></div>
          <Input label="Bolsa (R$) *" value={form.bolsa} onChange={e=>set("bolsa",e.target.value)}/>
          <Input label="Aux. Transporte (R$)" value={form.auxTransporte} onChange={e=>set("auxTransporte",e.target.value)}/>
          <Input label="Carga Horária (h/sem)" value={form.cargaHoraria} onChange={e=>set("cargaHoraria",e.target.value)}/>
          <Input label="Horário" value={form.horario} onChange={e=>set("horario",e.target.value)} placeholder="08h–14h"/>
          <div className="col-span-2">
            <label className="text-xs font-bold text-slate-600 block mb-1">Descrição *</label>
            <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-20 resize-none focus:outline-none focus:border-blue-500" value={form.descricao} onChange={e=>set("descricao",e.target.value)}/>
          </div>
          <div className="col-span-2">
            <label className="text-xs font-bold text-slate-600 block mb-1">Requisitos</label>
            <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-16 resize-none focus:outline-none focus:border-blue-500" value={form.requisitos} onChange={e=>set("requisitos",e.target.value)}/>
          </div>
          <Input label="Benefícios" className="col-span-2" value={form.beneficios} onChange={e=>set("beneficios",e.target.value)} placeholder="Vale-refeição, seguro de vida…"/>
        </div>
        <div className="flex gap-3 mt-5 justify-end">
          <Button variant="secondary" onClick={()=>setNovaVaga(false)}>Cancelar</Button>
          <Button onClick={()=>{setNovaVaga(false);show("Vaga publicada! +200 pts 🎯");}}>Publicar Vaga</Button>
        </div>
      </Modal>
    </div>
  );
}
