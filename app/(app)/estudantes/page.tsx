
"use client";
import { useState } from "react";
import { estudantes as estudantesMock, discProfiles } from "@/lib/mock-data";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { ArrowLeft, Download, Filter, Search, Link2, Plus, X } from "lucide-react";

const discColors: Record<string,string> = {D:"bg-red-100 text-red-700",I:"bg-amber-100 text-amber-700",S:"bg-emerald-100 text-emerald-700",C:"bg-blue-100 text-blue-700"};
const statusBadge: Record<string,string> = {em_estagio:"green",em_processo:"blue",disponivel:"yellow",aprovado:"purple"};
const statusLabel: Record<string,string> = {em_estagio:"Em Estagio",em_processo:"Em Processo",disponivel:"Disponivel",aprovado:"Aprovado"};

const novoEstudanteVazio = {
  nome:"",cpf:"",rg:"",email:"",tel:"",celular:"",dataNascimento:"",
  cidade:"",uf:"",bairro:"",endereco:"",cep:"",
  curso:"",instituicao:"",periodo:"",
  disc:"",observacoes:""
};

export default function EstudantesPage() {
  const [lista, setLista] = useState(estudantesMock.map(e=>({...e})));
  const [busca, setBusca] = useState("");
  const [filtros, setFiltros] = useState({disc:"",status:"",curso:""});
  const [curriculo, setCurriculo] = useState<string|null>(null);
  const [showFiltros, setShowFiltros] = useState(false);
  const [linkModal, setLinkModal] = useState(false);
  const [novoModal, setNovoModal] = useState(false);
  const [form, setForm] = useState(novoEstudanteVazio);
  const { show } = useToast();

  const linkCadastro = "https://smarter.com.br/cadastro-estudante?ref=f1";
  const estudante = lista.find(e=>e.id===curriculo);
  const profile = estudante ? discProfiles[estudante.disc as keyof typeof discProfiles] : null;

  const listaFiltrada = lista.filter(e=>{
    const q = busca.toLowerCase();
    const mb = !busca||e.nome.toLowerCase().includes(q)||e.curso.toLowerCase().includes(q)||(e.cidade||"").toLowerCase().includes(q)||e.instituicao.toLowerCase().includes(q);
    const md = !filtros.disc||e.disc===filtros.disc;
    const ms = !filtros.status||e.status===filtros.status;
    const mc = !filtros.curso||e.curso.toLowerCase().includes(filtros.curso.toLowerCase());
    return mb&&md&&ms&&mc;
  });

  const salvarNovoEstudante = () => {
    const novo = {
      id:"s"+(lista.length+1), nome:form.nome||"Novo Estudante", cpf:form.cpf, rg:form.rg,
      email:form.email, tel:form.tel||form.celular, celular:form.celular, dataNascimento:form.dataNascimento,
      cidade:form.cidade, uf:form.uf, bairro:form.bairro, endereco:form.endereco, cep:form.cep,
      curso:form.curso, instituicao:form.instituicao, periodo:form.periodo,
      disc:form.disc||"S", discDescricao:"—", status:"disponivel", matching:70,
      candidaturas:0, franqueadoId:"f1",
    };
    setLista(p=>[...p, novo as any]);
    setNovoModal(false);
    setForm(novoEstudanteVazio);
    show("Estudante cadastrado! E-mail de acesso enviado. ✓");
  };

  const exportarPDF = () => {
    if (!estudante) return;
    const p = profile!;
    const g = discProfiles;
    const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"/>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Arial,sans-serif;font-size:11.5px;color:#1a1a1a;background:#f1f5f9}
.page{width:210mm;min-height:297mm;background:white;margin:0 auto;padding:18mm 20mm;box-shadow:0 4px 24px rgba(0,0,0,.12)}
.header{display:flex;align-items:center;justify-content:space-between;border-bottom:2px solid #0f2a5e;padding-bottom:10px;margin-bottom:14px}
.logo{background:#0f2a5e;color:#f5c400;font-weight:900;font-size:16px;padding:6px 12px;border-radius:6px}
.title{font-size:15px;font-weight:900;text-transform:uppercase;color:#0f2a5e;text-align:right}
.avatar{width:64px;height:64px;border-radius:50%;background:#f5c400;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:900;color:#0f2a5e;float:right;margin-left:12px}
.section-title{font-size:10px;font-weight:900;color:white;text-transform:uppercase;background:#0f2a5e;padding:3px 8px;border-radius:3px;margin:10px 0 6px;letter-spacing:.5px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:0;border:1px solid #ccc;border-radius:3px;overflow:hidden}
.field{padding:3px 7px;border-bottom:1px solid #e5e7eb}
.field.full{grid-column:1/-1}
.field label{font-weight:700;color:#374151;font-size:9px;text-transform:uppercase;display:block;margin-bottom:1px}
.field span{color:#1f2937;font-size:11px}
.tag{display:inline-block;padding:2px 8px;border-radius:10px;font-size:10px;font-weight:700;margin:2px}
.disc-bar{height:8px;border-radius:4px;margin-bottom:4px}
.footer{margin-top:16px;border-top:1px solid #e5e7eb;padding-top:6px;font-size:9px;color:#9ca3af;display:flex;justify-content:space-between}
</style></head><body><div class="page">
<div class="header">
<div><div class="logo">S</div><div style="font-size:9px;color:#666;margin-top:3px">Smarter Estagios</div></div>
<div style="text-align:right"><div class="title">CURRICULO DO ESTAGIARIO</div><div style="font-size:9px;color:#888">Gerado em ${new Date().toLocaleDateString("pt-BR")}</div></div>
</div>
<div style="display:flex;align-items:flex-start;gap:12px;margin-bottom:12px">
<div style="width:56px;height:56px;border-radius:50%;background:#f5c400;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:900;color:#0f2a5e;flex-shrink:0">${estudante.nome.split(" ").map((n:string)=>n[0]).slice(0,2).join("")}</div>
<div>
<div style="font-size:17px;font-weight:900;color:#0f2a5e">${estudante.nome}</div>
<div style="font-size:11px;color:#555">${estudante.curso} &bull; ${estudante.instituicao} &bull; ${estudante.periodo}&#186; Per&iacute;odo</div>
<div style="font-size:11px;color:#777">${estudante.cidade}/${estudante.uf} &bull; ${estudante.email} &bull; ${estudante.tel}</div>
<span style="background:${p.cor}22;color:${p.cor};padding:2px 8px;border-radius:10px;font-size:10px;font-weight:700">DISC: ${estudante.disc} &mdash; ${p.nome}</span>
</div>
</div>
<div class="section-title">Formacao Academica</div>
<div class="grid">
<div class="field full"><label>Instituicao</label><span>${estudante.instituicao}</span></div>
<div class="field"><label>Curso</label><span>${estudante.curso}</span></div>
<div class="field"><label>Periodo</label><span>${estudante.periodo}&#186;</span></div>
</div>
<div class="section-title">Dados Pessoais</div>
<div class="grid">
<div class="field"><label>CPF</label><span>${estudante.cpf||"—"}</span></div>
<div class="field"><label>Data de Nascimento</label><span>${(estudante as any).dataNascimento||"—"}</span></div>
<div class="field"><label>Telefone</label><span>${estudante.tel}</span></div>
<div class="field"><label>E-mail</label><span>${estudante.email}</span></div>
<div class="field full"><label>Endereco</label><span>${(estudante as any).endereco||"—"}, ${(estudante as any).bairro||""} &mdash; ${estudante.cidade}/${estudante.uf}</span></div>
</div>
<div class="section-title">Habilidades e Competencias</div>
<div style="padding:6px 8px;background:#f8fafc;border-radius:3px;border:1px solid #e5e7eb">
<span class="tag" style="background:#e0e7ff;color:#3730a3">Pacote Office</span>
<span class="tag" style="background:#e0e7ff;color:#3730a3">Comunicacao</span>
<span class="tag" style="background:#e0e7ff;color:#3730a3">Organizacao</span>
<span class="tag" style="background:#e0e7ff;color:#3730a3">Trabalho em Equipe</span>
<span class="tag" style="background:#e0e7ff;color:#3730a3">Proatividade</span>
</div>
<div class="section-title">Perfil DISC &mdash; ${p.nome} (${estudante.disc})</div>
<div style="padding:8px;background:#f8fafc;border:1px solid #e5e7eb;border-radius:3px">
${Object.entries(g).map(([k,v])=>"<div style=\"display:flex;align-items:center;gap:8px;margin-bottom:5px\"><span style=\"font-weight:900;font-size:10px;color:"+(v as any).cor+";width:14px\">"+k+"</span><div style=\"flex:1;background:#e5e7eb;border-radius:4px;height:8px\"><div style=\"background:"+(v as any).cor+";height:8px;border-radius:4px;width:"+(k===estudante.disc?"85%":k==="C"?"40%":"25%")+"\"></div></div><span style=\"font-size:9px;color:#666;width:28px\">"+(k===estudante.disc?"85%":k==="C"?"40%":"25%")+"</span></div>").join("")}
<p style="font-size:10px;color:#555;margin-top:6px">${p.descricao}</p>
<p style="font-size:10px;font-weight:700;margin-top:4px">Pontos Fortes: ${p.pontosFort.slice(0,3).join(", ")}</p>
</div>
<div class="footer"><span>Curriculo gerado pelo sistema Smarter One V2</span><span>Matching atual: ${estudante.matching}%</span></div>
</div></body></html>`;
    const blob = new Blob([html], {type:"text/html"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href=url; a.download="curriculo-"+estudante.nome.replace(/\s/g,"-")+".html";
    a.click(); URL.revokeObjectURL(url);
    show("Curriculo exportado! Abra o arquivo e imprima como PDF. ✓");
  };

  if (curriculo && estudante && profile) {
    return (
      <div>
        <div className="flex items-center gap-3 mb-6">
          <Button variant="secondary" size="sm" onClick={()=>setCurriculo(null)}><ArrowLeft size={14}/> Voltar</Button>
          <h2 className="text-lg font-bold">Curriculo — {estudante.nome}</h2>
          <Badge variant={statusBadge[estudante.status] as any}>{statusLabel[estudante.status]}</Badge>
          <Button variant="secondary" size="sm" className="ml-auto" onClick={exportarPDF}><Download size={14}/>Exportar PDF</Button>
        </div>

        <Card className="p-6 mb-5">
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 rounded-full bg-[#f5c400] flex items-center justify-center text-2xl font-black text-[#0f2a5e] flex-shrink-0">
              {estudante.nome.split(" ").map((n:string)=>n[0]).slice(0,2).join("")}
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-black text-slate-800">{estudante.nome}</h2>
              <p className="text-slate-500 text-sm mt-0.5">{estudante.curso} • {estudante.instituicao} • {estudante.periodo}o Periodo</p>
              <p className="text-slate-400 text-sm">{estudante.cidade}/{estudante.uf} • {estudante.email} • {estudante.tel}</p>
              <div className="flex gap-2 mt-2 flex-wrap">
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${discColors[estudante.disc]}`}>DISC: {estudante.disc} — {estudante.discDescricao}</span>
                <Badge variant={statusBadge[estudante.status] as any}>{statusLabel[estudante.status]}</Badge>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-700">Matching: {estudante.matching}%</span>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid grid-cols-3 gap-5 mb-5">
          <Card className="p-5 col-span-2">
            <h3 className="text-sm font-bold text-slate-700 mb-3 pb-2 border-b border-slate-100">Formacao Academica</h3>
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="font-semibold">{estudante.instituicao}</p>
                <p className="text-sm text-slate-600">{estudante.curso}</p>
                <p className="text-xs text-slate-400">Cursando {estudante.periodo}o Periodo</p>
              </div>
              <Badge variant="blue">Em curso</Badge>
            </div>
            <h3 className="text-sm font-bold text-slate-700 mb-3 pb-2 border-b border-slate-100">Dados Pessoais</h3>
            <div className="grid grid-cols-2 gap-2 text-sm mb-4">
              {[["CPF",estudante.cpf||"—"],["Data de Nasc.",(estudante as any).dataNascimento||"—"],["Telefone",estudante.tel],["E-mail",estudante.email],["Cidade",estudante.cidade+"/"+estudante.uf]].map(([l,v])=>(
                <div key={l}><p className="text-xs text-slate-400">{l}</p><p className="font-semibold text-sm">{v}</p></div>
              ))}
            </div>
            <h3 className="text-sm font-bold text-slate-700 mb-2 pb-2 border-b border-slate-100">Habilidades</h3>
            <div className="flex flex-wrap gap-1.5 mb-4">
              {["Pacote Office","Comunicacao","Organizacao","Trabalho em Equipe","Proatividade","Atendimento","Excel"].map(h=>(
                <span key={h} className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium">{h}</span>
              ))}
            </div>
            <h3 className="text-sm font-bold text-slate-700 mb-2 pb-2 border-b border-slate-100">Informacoes Adicionais</h3>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-600 min-h-12 mb-4">
              Estudante com interesse em crescimento profissional e desenvolvimento continuo.
            </div>
            <h3 className="text-sm font-bold text-slate-700 mb-2 pb-2 border-b border-slate-100">Idiomas</h3>
            <div className="flex gap-3">
              {[["Portugues","Nativo"],["Ingles","Basico"]].map(([l,n])=>(
                <div key={l} className="flex items-center gap-2"><span className="text-sm font-semibold">{l}</span><Badge variant="gray">{n}</Badge></div>
              ))}
            </div>
          </Card>

          <div className="space-y-4">
            <Card className="p-5">
              <h3 className="text-sm font-bold mb-3">Perfil DISC</h3>
              <div className="text-center mb-3">
                <div className="text-4xl mb-1">{profile.emoji}</div>
                <p className="font-black text-lg" style={{color:profile.cor}}>{profile.nome}</p>
                <p className="text-xs text-slate-500 mt-1">{profile.descricao.slice(0,80)}...</p>
              </div>
              {Object.entries(discProfiles).map(([k,v])=>(
                <div key={k} className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs font-bold w-4" style={{color:v.cor}}>{k}</span>
                  <div className="flex-1 h-2 bg-slate-100 rounded-full">
                    <div className="h-2 rounded-full" style={{width:k===estudante.disc?"85%":k==="C"?"40%":"25%",background:v.cor}}/>
                  </div>
                </div>
              ))}
            </Card>
            <Card className="p-5">
              <h3 className="text-sm font-bold mb-2">Pontos Fortes</h3>
              <ul className="space-y-1 mb-3">{profile.pontosFort.map((p:string)=><li key={p} className="text-xs">✅ {p}</li>)}</ul>
              <h3 className="text-sm font-bold mb-2">Areas Compativeis</h3>
              <div className="flex flex-wrap gap-1">{profile.areas.map((a:string)=><Badge key={a} variant="blue">{a}</Badge>)}</div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-slate-500">{lista.length} estudantes • {listaFiltrada.length} exibidos</p>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={()=>setShowFiltros(p=>!p)}><Filter size={14}/>Filtros</Button>
          <Button variant="secondary" onClick={()=>setLinkModal(true)}><Link2 size={14}/>Link de Cadastro</Button>
          <Button onClick={()=>setNovoModal(true)}><Plus size={14}/>Novo Estudante</Button>
        </div>
      </div>

      {showFiltros&&(
        <Card className="p-4 mb-4">
          <div className="grid grid-cols-4 gap-3">
            <div>
              <label className="text-xs font-bold text-slate-500 block mb-1">Perfil DISC</label>
              <select className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-500 bg-white" value={filtros.disc} onChange={e=>setFiltros(p=>({...p,disc:e.target.value}))}>
                <option value="">Todos</option>
                {["D","I","S","C"].map(d=><option key={d} value={d}>DISC: {d}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 block mb-1">Status</label>
              <select className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-500 bg-white" value={filtros.status} onChange={e=>setFiltros(p=>({...p,status:e.target.value}))}>
                <option value="">Todos</option>
                <option value="disponivel">Disponivel</option>
                <option value="em_estagio">Em Estagio</option>
                <option value="em_processo">Em Processo</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-500 block mb-1">Curso</label>
              <input className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-500" placeholder="Administracao..." value={filtros.curso} onChange={e=>setFiltros(p=>({...p,curso:e.target.value}))}/>
            </div>
            <div className="flex items-end">
              <Button variant="secondary" className="w-full justify-center" onClick={()=>setFiltros({disc:"",status:"",curso:""})}>Limpar</Button>
            </div>
          </div>
        </Card>
      )}

      <div className="mb-4 relative">
        <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
        <input className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-500 bg-white" placeholder="Buscar por nome, curso, cidade, instituicao..." value={busca} onChange={e=>setBusca(e.target.value)}/>
      </div>

      <Card>
        <table className="w-full">
          <thead><tr className="border-b border-slate-100">{["Nome","Curso","Instituicao","Cidade","DISC","Matching","Status",""].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>)}</tr></thead>
          <tbody>
            {listaFiltrada.map(e=>(
              <tr key={e.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 cursor-pointer" onClick={()=>setCurriculo(e.id)}>
                <td className="px-5 py-3"><p className="text-sm font-semibold">{e.nome}</p><p className="text-xs text-slate-400">{e.email}</p></td>
                <td className="px-5 py-3 text-sm">{e.curso}</td>
                <td className="px-5 py-3 text-sm">{e.instituicao}</td>
                <td className="px-5 py-3 text-sm">{e.cidade}/{e.uf}</td>
                <td className="px-5 py-3"><span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-bold ${discColors[e.disc]}`}>{e.disc}</span></td>
                <td className="px-5 py-3 text-sm font-bold text-emerald-600">{e.matching}%</td>
                <td className="px-5 py-3"><Badge variant={statusBadge[e.status] as any}>{statusLabel[e.status]}</Badge></td>
                <td className="px-5 py-3"><Button variant="secondary" size="sm" onClick={ev=>{ev.stopPropagation();setCurriculo(e.id);}}>Curriculo →</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Link Modal */}
      <Modal open={linkModal} onClose={()=>setLinkModal(false)} title="Link de Cadastro de Estudantes">
        <p className="text-sm text-slate-500 mb-3">Envie para grupos. Ao se cadastrar, recebem e-mail com login para o portal do aluno.</p>
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm font-mono break-all mb-4">{linkCadastro}</div>
        <div className="grid grid-cols-2 gap-3 mb-4">
          {[["📝","Cadastro","Preenche dados basicos"],["✉️","Acesso","Recebe login por e-mail"],["🧠","DISC","Faz o teste no portal"],["📋","Sistema","Aparece aqui automaticamente"]].map(([i,l,d])=>(
            <div key={l} className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-center text-xs">
              <p className="text-xl mb-1">{i}</p><p className="font-bold text-blue-700">{l}</p><p className="text-slate-500">{d}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <Button className="flex-1 justify-center" onClick={()=>show("Link copiado! ✓")}><Link2 size={14}/>Copiar</Button>
          <Button variant="secondary" className="flex-1 justify-center" onClick={()=>show("Compartilhado!")}>📱 WhatsApp</Button>
        </div>
      </Modal>

      {/* Modal Novo Estudante */}
      <Modal open={novoModal} onClose={()=>setNovoModal(false)} title="Cadastrar Novo Estudante" size="xl">
        <div className="mb-3 p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-700">
          ✉️ Ao salvar, o estudante recebe automaticamente e-mail com login e senha para o portal do aluno.
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 text-xs font-bold text-slate-400 uppercase tracking-wider">Dados Pessoais</div>
          <Input label="Nome Completo *" value={form.nome} onChange={e=>setForm(p=>({...p,nome:e.target.value}))} placeholder="Nome completo"/>
          <Input label="CPF *" value={form.cpf} onChange={e=>setForm(p=>({...p,cpf:e.target.value}))} placeholder="000.000.000-00"/>
          <Input label="RG" value={form.rg} onChange={e=>setForm(p=>({...p,rg:e.target.value}))} placeholder="0000000"/>
          <Input label="Data de Nascimento" type="date" value={form.dataNascimento} onChange={e=>setForm(p=>({...p,dataNascimento:e.target.value}))}/>
          <Input label="E-mail *" value={form.email} onChange={e=>setForm(p=>({...p,email:e.target.value}))} placeholder="estudante@email.com"/>
          <Input label="Celular *" value={form.celular} onChange={e=>setForm(p=>({...p,celular:e.target.value}))} placeholder="(11) 99999-9999"/>
          <Input label="Endereco" value={form.endereco} onChange={e=>setForm(p=>({...p,endereco:e.target.value}))} placeholder="Rua, numero"/>
          <Input label="Bairro" value={form.bairro} onChange={e=>setForm(p=>({...p,bairro:e.target.value}))} placeholder="Bairro"/>
          <Input label="Cidade" value={form.cidade} onChange={e=>setForm(p=>({...p,cidade:e.target.value}))} placeholder="Sao Paulo"/>
          <div className="grid grid-cols-2 gap-2">
            <Input label="UF" value={form.uf} onChange={e=>setForm(p=>({...p,uf:e.target.value}))} placeholder="SP"/>
            <Input label="CEP" value={form.cep} onChange={e=>setForm(p=>({...p,cep:e.target.value}))} placeholder="00000-000"/>
          </div>
          <div className="col-span-2 text-xs font-bold text-slate-400 uppercase tracking-wider pt-1">Dados Academicos</div>
          <Input label="Instituicao de Ensino *" value={form.instituicao} onChange={e=>setForm(p=>({...p,instituicao:e.target.value}))} placeholder="USP, UNICAMP..."/>
          <Input label="Curso *" value={form.curso} onChange={e=>setForm(p=>({...p,curso:e.target.value}))} placeholder="Administracao"/>
          <div>
            <label className="text-xs font-bold text-slate-600 block mb-1">Periodo</label>
            <select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500 bg-white" value={form.periodo} onChange={e=>setForm(p=>({...p,periodo:e.target.value}))}>
              <option value="">Selecione</option>
              {["1","2","3","4","5","6","7","8"].map(p=><option key={p} value={p}>{p}o Periodo</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 block mb-1">Perfil DISC</label>
            <select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500 bg-white" value={form.disc} onChange={e=>setForm(p=>({...p,disc:e.target.value}))}>
              <option value="">A definir (apos teste)</option>
              {[["D","Dominancia"],["I","Influencia"],["S","Estabilidade"],["C","Conformidade"]].map(([k,v])=><option key={k} value={k}>{k} — {v}</option>)}
            </select>
          </div>
        </div>
        <div className="flex gap-3 mt-5 justify-end">
          <Button variant="secondary" onClick={()=>setNovoModal(false)}>Cancelar</Button>
          <Button onClick={salvarNovoEstudante}>Cadastrar e Enviar Acesso ✉️</Button>
        </div>
      </Modal>
    </div>
  );
}
