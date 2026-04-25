"use client";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { Download, Eye, Send, CheckCircle } from "lucide-react";

const estagiarios = [
  { nome:"Ana Lima", cargo:"Assistente Administrativa", curso:"Administração", inicio:"Jan/2025", avaliacao:9.2, status:"ativo" },
  { nome:"Rafael Torres", cargo:"Dev Frontend Jr", curso:"Ciência da Computação", inicio:"Mar/2025", avaliacao:9.8, status:"ativo" },
  { nome:"Mariana Nunes", cargo:"Assistente Financeiro", curso:"Finanças", inicio:"Fev/2025", avaliacao:8.7, status:"ativo" },
];

const documentos = [
  { nome:"Termo de Compromisso — Ana Lima", status:"assinado", data:"Jan/2025" },
  { nome:"Plano de Atividades — Rafael Torres", status:"pendente", data:"—" },
  { nome:"Avaliação Semestral — Mariana Nunes", status:"pendente", data:"—" },
  { nome:"Recibo de Bolsa — Abril/2025", status:"assinado", data:"05/04/2025" },
];

export default function PainelEmpresaPage() {
  const [novaVaga, setNovaVaga] = useState(false);
  const { show } = useToast();

  return (
    <div>
      {/* Header */}
      <div className="rounded-2xl p-6 mb-6 text-white flex items-center gap-5" style={{background:"linear-gradient(135deg,#1a3d8f,#2d5be3)"}}>
        <div className="w-16 h-16 rounded-xl bg-white/20 flex items-center justify-center text-3xl font-black">🏢</div>
        <div className="flex-1">
          <h2 className="text-2xl font-black">TechCorp Brasil</h2>
          <p className="text-sm opacity-70">São Paulo, SP • Tecnologia • CNPJ: 12.345.678/0001-90</p>
          <p className="text-xs opacity-50 mt-1">Responsável: Carlos Mendes • carlos@techcorp.com.br</p>
        </div>
        <Button variant="yellow" onClick={() => setNovaVaga(true)}>+ Solicitar Vaga</Button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        {[["Estagiários Ativos","3"],["Vagas Abertas","2"],["Documentos Pendentes","2"]].map(([l,v])=>(
          <Card key={l} className="p-5"><p className="text-xs text-slate-500">{l}</p><p className="text-2xl font-black mt-1">{v}</p></Card>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-5 mb-5">
        {/* Estagiários */}
        <div>
          <h2 className="text-sm font-bold text-slate-700 mb-3">👤 Meus Estagiários</h2>
          <div className="space-y-3">
            {estagiarios.map((e,i)=>(
              <Card key={i} className="p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-bold">{e.nome}</p>
                    <p className="text-xs text-slate-400">{e.cargo} • {e.curso}</p>
                    <p className="text-xs text-slate-400 mt-0.5">Desde {e.inicio}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-black text-emerald-600">{e.avaliacao}</span>
                    <p className="text-[10px] text-slate-400">avaliação</p>
                  </div>
                </div>
                <div className="flex gap-2 mt-3">
                  <Button size="sm" variant="secondary" onClick={()=>show("Currículo visualizado!")}><Eye size={12}/>Currículo</Button>
                  <Button size="sm" variant="secondary" onClick={()=>show("Abrindo avaliação!")}>⭐ Avaliar</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Documentos */}
        <div>
          <h2 className="text-sm font-bold text-slate-700 mb-3">📄 Documentos</h2>
          <Card>
            {documentos.map((d,i)=>(
              <div key={i} className={`flex items-center justify-between px-4 py-3 ${i<documentos.length-1?"border-b border-slate-50":""}`}>
                <div>
                  <p className="text-sm font-medium">{d.nome}</p>
                  <p className="text-xs text-slate-400">{d.data}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={d.status==="assinado"?"green":"yellow"}>{d.status==="assinado"?"Assinado ✓":"Pendente"}</Badge>
                  {d.status==="pendente"&&<Button size="sm" onClick={()=>show("Documento assinado! ✓")}><Send size={12}/>Assinar</Button>}
                  {d.status==="assinado"&&<Button size="sm" variant="secondary" onClick={()=>show("Download iniciado!")}><Download size={12}/></Button>}
                </div>
              </div>
            ))}
          </Card>

          <h2 className="text-sm font-bold text-slate-700 mt-4 mb-3">⚡ Ações Rápidas</h2>
          <div className="grid grid-cols-2 gap-2">
            {["Solicitar Vaga","Ver Documentos","Falar com Smarter","Avaliar Estagiário"].map(a=>(
              <Button key={a} variant="secondary" className="justify-center" onClick={()=>show(a+" — em breve!")}>{a}</Button>
            ))}
          </div>
        </div>
      </div>

      <Modal open={novaVaga} onClose={()=>setNovaVaga(false)} title="Solicitar Nova Vaga de Estágio">
        <div className="space-y-4">
          <Input label="Título da Vaga" placeholder="Ex: Assistente de Marketing"/>
          <Input label="Área / Departamento" placeholder="Marketing, TI, Financeiro…"/>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Bolsa Auxílio (R$)" placeholder="800"/>
            <Input label="Carga Horária" placeholder="30h/semana"/>
          </div>
          <Input label="Horário" placeholder="08h – 14h"/>
          <div>
            <label className="text-xs font-bold text-slate-600 block mb-1">Descrição da Vaga</label>
            <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-24 resize-none focus:outline-none focus:border-blue-500" placeholder="Descreva as atividades e o perfil desejado…"/>
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={()=>setNovaVaga(false)}>Cancelar</Button>
            <Button onClick={()=>{setNovaVaga(false);show("Solicitação de vaga enviada para a Smarter! ✓");}}>Enviar Solicitação</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
