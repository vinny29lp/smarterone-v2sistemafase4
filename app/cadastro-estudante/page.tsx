"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";
import Link from "next/link";

export default function CadastroEstudantePage() {
  const [step, setStep] = useState(1);
  const { show } = useToast();
  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-xl bg-[#f5c400] flex items-center justify-center font-black text-[#0f2a5e] text-lg">S</div>
            <div className="font-extrabold text-[#0f2a5e] text-xl">Smarter <span className="text-[#f5c400]">One</span></div>
          </div>
          <h1 className="text-2xl font-black text-slate-800">Cadastro de Estudante</h1>
          <p className="text-sm text-slate-500 mt-1">Preencha seus dados para entrar no banco de currículos</p>
        </div>
        <div className="flex items-center gap-2 mb-8">
          {[1,2,3].map(s=><div key={s} className={`flex-1 h-1.5 rounded-full transition-all ${step>=s?"bg-[#0f2a5e]":"bg-slate-200"}`}/>)}
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
          {step===1&&(
            <div>
              <h2 className="font-bold text-slate-800 mb-5">1. Dados Pessoais</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2"><Input label="Nome Completo" placeholder="Seu nome completo"/></div>
                <Input label="CPF" placeholder="000.000.000-00"/>
                <Input label="Data de Nascimento" type="date"/>
                <Input label="E-mail" placeholder="seu@email.com"/>
                <Input label="Telefone" placeholder="(11) 99999-9999"/>
                <Input label="Cidade" placeholder="São Paulo"/>
                <Input label="Estado" placeholder="SP"/>
              </div>
              <Button className="w-full justify-center mt-6" onClick={()=>setStep(2)}>Próximo →</Button>
            </div>
          )}
          {step===2&&(
            <div>
              <h2 className="font-bold text-slate-800 mb-5">2. Dados Acadêmicos</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2"><Input label="Instituição de Ensino" placeholder="USP, UNICAMP, FATEC…"/></div>
                <Input label="Curso" placeholder="Administração, TI…"/>
                <Input label="Período / Semestre" placeholder="4º"/>
                <Input label="Previsão de Conclusão" type="date"/>
                <Input label="Disponibilidade" placeholder="Manhã, Tarde, Noite"/>
                <div className="col-span-2">
                  <label className="text-xs font-bold text-slate-600 block mb-1">Currículo Resumido</label>
                  <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-24 resize-none focus:outline-none focus:border-blue-500" placeholder="Suas experiências, habilidades e objetivos…"/>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <Button variant="secondary" onClick={()=>setStep(1)}>← Voltar</Button>
                <Button className="flex-1 justify-center" onClick={()=>setStep(3)}>Próximo →</Button>
              </div>
            </div>
          )}
          {step===3&&(
            <div>
              <h2 className="font-bold text-slate-800 mb-2">3. Confirmação</h2>
              <p className="text-sm text-slate-500 mb-5">Revise seus dados e finalize o cadastro.</p>
              <div className="bg-slate-50 rounded-xl p-4 space-y-2 mb-6">
                <div className="flex justify-between text-sm"><span className="text-slate-500">Nome</span><span className="font-semibold">Ana Lima</span></div>
                <div className="flex justify-between text-sm"><span className="text-slate-500">Curso</span><span className="font-semibold">Administração • USP</span></div>
                <div className="flex justify-between text-sm"><span className="text-slate-500">Período</span><span className="font-semibold">4º Semestre</span></div>
                <div className="flex justify-between text-sm"><span className="text-slate-500">E-mail</span><span className="font-semibold">ana@email.com</span></div>
              </div>
              <div className="flex gap-3">
                <Button variant="secondary" onClick={()=>setStep(2)}>← Voltar</Button>
                <Button className="flex-1 justify-center" onClick={()=>{show("Cadastro realizado! Você já está no banco de currículos 🎉");}}>
                  Finalizar Cadastro ✓
                </Button>
              </div>
            </div>
          )}
        </div>
        <p className="text-center text-xs text-slate-400 mt-4">Smarter Estágios • Seus dados estão protegidos</p>
      </div>
    </div>
  );
}
