"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";

const perfis = [
  { id:"franqueadora", label:"Franqueadora", icon:"🏢", desc:"Gestão da rede completa", email:"admin@smarter.com.br" },
  { id:"franqueado", label:"Franqueado", icon:"🤝", desc:"Gestão da sua unidade", email:"unidade@smarter.com.br" },
  { id:"empresa", label:"Empresa", icon:"🏭", desc:"Painel de estagiários", email:"empresa@techcorp.com.br" },
  { id:"estudante", label:"Estudante", icon:"🎓", desc:"Meu currículo e vagas", email:"ana@email.com" },
];

export default function LoginPage() {
  const [selected, setSelected] = useState("franqueadora");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const perfil = perfis.find(p=>p.id===selected)!;

  const handleLogin = () => {
    setLoading(true);
    setTimeout(()=>{
      if(selected==="empresa") router.push("/painel-empresa");
      else if(selected==="estudante") router.push("/painel-estudante");
      else router.push("/dashboard");
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0f2a5e] via-[#1a3d8f] to-[#2d5be3] p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-10 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#f5c400] text-[#0f2a5e] text-3xl font-black mb-4">S</div>
          <h1 className="text-2xl font-black text-[#0f2a5e] tracking-tight">Smarter <span className="text-[#f5c400]" style={{WebkitTextStroke:"1px #f5c400"}}>One</span></h1>
          <p className="text-slate-400 text-sm mt-1">Plataforma de Gestão de Estágios V2</p>
        </div>
        <div className="mb-5">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">E-mail</label>
          <input className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition-colors" value={perfil.email} readOnly/>
        </div>
        <div className="mb-6">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Senha</label>
          <input type="password" defaultValue="••••••••" className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-blue-500 transition-colors"/>
        </div>
        <div className="mb-6">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 block">Acessar como</label>
          <div className="grid grid-cols-2 gap-2.5">
            {perfis.map(p=>(
              <button key={p.id} onClick={()=>setSelected(p.id)}
                className={`border-2 rounded-xl p-3 text-left transition-all cursor-pointer ${selected===p.id?"border-[#0f2a5e] bg-[#0f2a5e]/5":"border-slate-200 hover:border-slate-300"}`}>
                <div className="text-2xl mb-1">{p.icon}</div>
                <div className={`text-xs font-bold ${selected===p.id?"text-[#0f2a5e]":"text-slate-700"}`}>{p.label}</div>
                <div className="text-[10px] text-slate-400 mt-0.5">{p.desc}</div>
              </button>
            ))}
          </div>
        </div>
        <Button variant="primary" className="w-full justify-center py-3 text-base" onClick={handleLogin} disabled={loading}>
          {loading?"Entrando…":"Entrar →"}
        </Button>
        <p className="text-center text-[11px] text-slate-400 mt-4">V2.0 Protótipo Navegável • Smarter Estágios</p>
      </div>
    </div>
  );
}
