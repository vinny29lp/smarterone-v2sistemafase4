
"use client";
import { useState } from "react";
import { franqueados } from "@/lib/mock-data";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import Link from "next/link";
import { Plus, Mail, Power, PowerOff, Search, LifeBuoy } from "lucide-react";

const statusBadge = (s:string) => s==="ativo"?"green":s==="atencao"?"yellow":"red";

export default function FranqueadosPage() {
  const [busca, setBusca] = useState("");
  const [novoFranq, setNovoFranq] = useState(false);
  const [items, setItems] = useState(franqueados);
  const [auxModal, setAuxModal] = useState<string|null>(null);
  const { show } = useToast();

  const lista = items.filter(f =>
    f.nome.toLowerCase().includes(busca.toLowerCase()) ||
    f.cidade.toLowerCase().includes(busca.toLowerCase()) ||
    f.responsavel.toLowerCase().includes(busca.toLowerCase())
  );

  const toggleStatus = (id:string) => {
    setItems(p=>p.map(f=>f.id===id?{...f,status:f.status==="ativo"?"inativo":"ativo"}:f));
    const f = items.find(x=>x.id===id);
    show(f?.status==="ativo"?"Acesso do franqueado inativado.":"Franqueado reativado! ✓");
  };

  const auxFranq = items.find(f=>f.id===auxModal);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-slate-500">{items.length} unidades • {items.filter(f=>f.status==="ativo").length} ativas • {items.filter(f=>f.status==="inativo").length} inativas</p>
        <Button onClick={()=>setNovoFranq(true)}><Plus size={14}/>Novo Franqueado</Button>
      </div>

      <Card>
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <h2 className="font-bold text-slate-800">Lista de Franqueados</h2>
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
            <input className="pl-8 pr-4 py-2 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-500 w-64"
              placeholder="Buscar por nome, cidade…" value={busca} onChange={e=>setBusca(e.target.value)}/>
          </div>
        </div>
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100">
              {["Unidade","Cidade","Último Login","Contratos Ativos","Pontuação","Status","Ações"].map(h=>(
                <th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {lista.map(f=>(
              <tr key={f.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 transition-colors">
                <td className="px-5 py-3">
                  <p className="text-sm font-semibold text-slate-800">{f.nome}</p>
                  <p className="text-xs text-slate-400">{f.responsavel}</p>
                </td>
                <td className="px-5 py-3 text-sm text-slate-600">{f.cidade}, {f.uf}</td>
                <td className="px-5 py-3 text-xs text-slate-400">{f.ultimoLogin}</td>
                <td className="px-5 py-3 text-sm font-medium">{f.contratos}</td>
                <td className="px-5 py-3"><span className="font-black text-[#0f2a5e] text-sm">{f.pontuacao.toLocaleString("pt-BR")}</span></td>
                <td className="px-5 py-3">
                  <Badge variant={statusBadge(f.status) as any}>
                    {f.status==="ativo"?"Ativo":f.status==="atencao"?"Atenção":"Inativo"}
                  </Badge>
                </td>
                <td className="px-5 py-3">
                  <div className="flex gap-1.5">
                    <Link href={`/franqueados/${f.id}`}><Button variant="secondary" size="sm">Ver →</Button></Link>
                    <button onClick={()=>toggleStatus(f.id)} title={f.status==="ativo"?"Inativar":"Ativar"}
                      className={`p-1.5 rounded-lg transition-colors ${f.status==="ativo"?"hover:bg-red-50 text-red-400 hover:text-red-600":"hover:bg-emerald-50 text-emerald-400 hover:text-emerald-600"}`}>
                      {f.status==="ativo"?<PowerOff size={14}/>:<Power size={14}/>}
                    </button>
                    <button onClick={()=>show(`E-mail enviado para ${f.responsavel}! ✉️`)} title="E-mail"
                      className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors">
                      <Mail size={14}/>
                    </button>
                    <button onClick={()=>setAuxModal(f.id)} title="Auxílio Rápido"
                      className="p-1.5 rounded-lg hover:bg-violet-50 text-slate-400 hover:text-violet-600 transition-colors">
                      <LifeBuoy size={14}/>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Modal Auxílio Rápido */}
      <Modal open={auxModal!==null} onClose={()=>setAuxModal(null)} title={`Auxílio Rápido — ${auxFranq?.nome}`}>
        <p className="text-sm text-slate-500 mb-4">Escolha a ação de suporte para este franqueado:</p>
        <div className="space-y-2">
          {[
            ["✉️","Reenviar credenciais de acesso","Enviar e-mail com login e senha"],
            ["🔒","Resetar senha","Nova senha provisória enviada por e-mail"],
            ["📞","Agendar suporte técnico","Abrir ticket de atendimento"],
            ["📋","Exportar dados do franqueado","Gerar relatório completo em PDF"],
            ["🔄","Sincronizar dados","Forçar sincronização do sistema"],
          ].map(([icon,label,desc])=>(
            <button key={label} className="w-full text-left flex items-center gap-3 p-3 border border-slate-200 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all"
              onClick={()=>{setAuxModal(null);show(`${label} — ${desc}`);}}>
              <span className="text-xl">{icon}</span>
              <div><p className="text-sm font-semibold">{label}</p><p className="text-xs text-slate-400">{desc}</p></div>
            </button>
          ))}
        </div>
      </Modal>

      {/* Modal Novo Franqueado */}
      <Modal open={novoFranq} onClose={()=>setNovoFranq(false)} title="Cadastrar Novo Franqueado" size="xl">
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-700 font-medium">
          ✉️ Ao finalizar, o franqueado receberá automaticamente e-mail de boas-vindas com login e senha de acesso completo ao sistema.
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 text-xs font-bold text-slate-400 uppercase tracking-wider">Dados da Empresa</div>
          <Input label="Nome da Unidade" placeholder="Smarter São Paulo Norte"/>
          <Input label="CNPJ" placeholder="00.000.000/0001-00"/>
          <div className="col-span-2"><Input label="Endereço Completo" placeholder="Rua, número, bairro, CEP"/></div>
          <Input label="Cidade" placeholder="São Paulo"/>
          <Input label="Estado (UF)" placeholder="SP"/>
          <div className="col-span-2 text-xs font-bold text-slate-400 uppercase tracking-wider pt-2">Dados do Responsável</div>
          <Input label="Nome Completo" placeholder="Nome do franqueado"/>
          <Input label="CPF" placeholder="000.000.000-00"/>
          <Input label="E-mail (login de acesso)" placeholder="franqueado@email.com"/>
          <Input label="Telefone / WhatsApp" placeholder="(11) 99999-9999"/>
          <Input label="Data de Nascimento" type="date"/>
          <Input label="Data de Início do Contrato" type="date"/>
          <div className="col-span-2 p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-700">
            ✅ <strong>Plano Completo</strong> — Acesso a todos os módulos do sistema com contratos ilimitados.
          </div>
        </div>
        <div className="flex gap-3 mt-6 justify-end">
          <Button variant="secondary" onClick={()=>setNovoFranq(false)}>Cancelar</Button>
          <Button onClick={()=>{setNovoFranq(false);show("Franqueado cadastrado! E-mail de boas-vindas e credenciais enviados. ✉️");}}>
            Cadastrar e Enviar Boas-Vindas ✉️
          </Button>
        </div>
      </Modal>
    </div>
  );
}
