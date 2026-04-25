"use client";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useToast } from "@/components/ui/Toast";

export default function CadastroEmpresaPage() {
  const { show } = useToast();
  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-xl bg-[#f5c400] flex items-center justify-center font-black text-[#0f2a5e] text-lg">S</div>
            <div className="font-extrabold text-[#0f2a5e] text-xl">Smarter <span className="text-[#f5c400]">One</span></div>
          </div>
          <h1 className="text-2xl font-black text-slate-800">Quero Contratar Estagiários</h1>
          <p className="text-sm text-slate-500 mt-1">Preencha o formulário e nossa equipe entrará em contato em até 24 horas</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2"><Input label="Razão Social da Empresa" placeholder="Nome da sua empresa"/></div>
            <Input label="CNPJ" placeholder="00.000.000/0001-00"/>
            <Input label="Ramo / Setor" placeholder="Tecnologia, Saúde…"/>
            <div className="col-span-2"><Input label="Nome do Responsável" placeholder="Quem é o responsável por estágios?"/></div>
            <Input label="E-mail" placeholder="rh@empresa.com"/>
            <Input label="Telefone / WhatsApp" placeholder="(11) 99999-9999"/>
            <Input label="Cidade" placeholder="São Paulo"/>
            <Input label="Estado" placeholder="SP"/>
            <div className="col-span-2">
              <label className="text-xs font-bold text-slate-600 block mb-1">Quantos estagiários você precisa?</label>
              <div className="flex gap-2 flex-wrap">
                {["1","2–3","4–5","6–10","10+"].map(n=><button key={n} className="px-4 py-2 border-2 border-slate-200 rounded-xl text-sm font-semibold hover:border-[#0f2a5e] transition-colors">{n}</button>)}
              </div>
            </div>
            <div className="col-span-2">
              <label className="text-xs font-bold text-slate-600 block mb-1">Áreas de Interesse</label>
              <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-20 resize-none focus:outline-none focus:border-blue-500" placeholder="Quais áreas você quer contratar estagiários?"/>
            </div>
          </div>
          <Button className="w-full justify-center mt-6 py-3 text-base" onClick={()=>show("Solicitação enviada! Entraremos em contato em breve 🎉")}>
            Solicitar Contato →
          </Button>
          <p className="text-center text-xs text-slate-400 mt-4">Ao enviar, você concorda em ser contactado pela Smarter Estágios.</p>
        </div>
      </div>
    </div>
  );
}
