"use client";
import { useState } from "react";
import { funcionarios } from "@/lib/mock-data";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";

const todosModulos = ["CRM","Administrativo","Financeiro","RH","Estágios","Vagas","Documentos","Relatórios"];

export default function FuncionariosPage() {
  const [items, setItems] = useState(funcionarios);
  const [novoFn, setNovoFn] = useState(false);
  const [editPerms, setEditPerms] = useState<string|null>(null);
  const { show } = useToast();
  const fn = items.find(f=>f.id===editPerms);
  const togglePerm = (fnId:string, mod:string) => {
    setItems(p=>p.map(f=>f.id===fnId?{...f,permissoes:f.permissoes.includes(mod)?f.permissoes.filter(p=>p!==mod):[...f.permissoes,mod]}:f));
  };
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-slate-500">{items.length} funcionários cadastrados</p>
        <Button onClick={()=>setNovoFn(true)}>+ Novo Funcionário</Button>
      </div>
      <Card>
        <div className="p-5 border-b border-slate-100"><h2 className="font-bold">Equipe da Unidade</h2></div>
        <table className="w-full">
          <thead><tr className="border-b border-slate-100">{["Nome","Cargo","E-mail","Salário","Admissão","Módulos","Status",""].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-4 py-3">{h}</th>)}</tr></thead>
          <tbody>
            {items.map(f=>(
              <tr key={f.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                <td className="px-4 py-3 text-sm font-semibold">{f.nome}</td>
                <td className="px-4 py-3 text-sm text-slate-600">{f.cargo}</td>
                <td className="px-4 py-3 text-xs text-slate-400">{f.email}</td>
                <td className="px-4 py-3 text-sm">R$ {f.salario.toLocaleString("pt-BR")}</td>
                <td className="px-4 py-3 text-xs text-slate-400">{new Date(f.admissao).toLocaleDateString("pt-BR")}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1 max-w-48">
                    {f.permissoes.slice(0,3).map(p=><Badge key={p} variant="blue">{p}</Badge>)}
                    {f.permissoes.length>3&&<Badge variant="gray">+{f.permissoes.length-3}</Badge>}
                  </div>
                </td>
                <td className="px-4 py-3"><Badge variant={f.status==="ativo"?"green":"red"}>{f.status==="ativo"?"Ativo":"Inativo"}</Badge></td>
                <td className="px-4 py-3">
                  <Button size="sm" variant="secondary" onClick={()=>setEditPerms(f.id)}>Permissões</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Modal open={editPerms!==null} onClose={()=>setEditPerms(null)} title={`Permissões — ${fn?.nome||""}`}>
        <p className="text-sm text-slate-500 mb-4">Ative ou desative módulos para este usuário:</p>
        <div className="grid grid-cols-2 gap-3">
          {todosModulos.map(mod=>{
            const ativo = fn?.permissoes.includes(mod)||false;
            return (
              <button key={mod} onClick={()=>fn&&togglePerm(fn.id,mod)}
                className={`flex items-center gap-2 p-3 rounded-xl border-2 transition-all text-left ${ativo?"border-[#0f2a5e] bg-[#0f2a5e]/5":"border-slate-200 hover:border-slate-300"}`}>
                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${ativo?"border-[#0f2a5e] bg-[#0f2a5e]":"border-slate-300"}`}>
                  {ativo&&<div className="w-2 h-2 rounded-full bg-white"/>}
                </div>
                <span className={`text-sm font-semibold ${ativo?"text-[#0f2a5e]":"text-slate-600"}`}>{mod}</span>
              </button>
            );
          })}
        </div>
        <div className="flex justify-end gap-2 mt-5">
          <Button variant="secondary" onClick={()=>setEditPerms(null)}>Cancelar</Button>
          <Button onClick={()=>{setEditPerms(null);show("Permissões salvas com sucesso!");}}>Salvar Permissões</Button>
        </div>
      </Modal>
      <Modal open={novoFn} onClose={()=>setNovoFn(false)} title="Novo Funcionário" size="lg">
        <div className="grid grid-cols-2 gap-4">
          <Input label="Nome Completo" placeholder="Nome do funcionário"/>
          <Input label="E-mail" placeholder="email@unidade.com"/>
          <Input label="Telefone" placeholder="(11) 99999-9999"/>
          <Input label="Cargo" placeholder="Consultor, Gerente…"/>
          <Input label="Salário (R$)" placeholder="3000"/>
          <Input label="Comissão (%)" placeholder="2"/>
          <Input label="Data de Admissão" type="date"/>
          <Input label="Unidade" placeholder="Smarter São Paulo"/>
        </div>
        <div className="flex gap-3 mt-5 justify-end">
          <Button variant="secondary" onClick={()=>setNovoFn(false)}>Cancelar</Button>
          <Button onClick={()=>{setNovoFn(false);show("Funcionário cadastrado! E-mail de acesso enviado.");}}>Cadastrar</Button>
        </div>
      </Modal>
    </div>
  );
}
