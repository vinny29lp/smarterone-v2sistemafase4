"use client";
import { usePathname } from "next/navigation";
import { Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

const titles: Record<string,string> = {
  "/dashboard":"Dashboard — Franqueadora",
  "/dashboard-franqueado":"Dashboard — Minha Unidade",
  "/franqueados":"Franqueados",
  "/gamificacao":"Gamificação",
  "/engajamento":"Engajamento da Rede",
  "/empresas":"Empresas",
  "/estudantes":"Estudantes / Currículos",
  "/vagas":"Vagas",
  "/processos-seletivos":"Processos Seletivos",
  "/contratos":"Contratos de Estágio",
  "/assinaturas":"Assinaturas Digitais",
  "/financeiro":"Financeiro",
  "/crm":"CRM",
  "/funcionarios":"Funcionários",
  "/painel-empresa":"Painel da Empresa",
  "/instituicoes":"Instituições de Ensino",
  "/configuracoes":"Configurações do Sistema",
  "/painel-estudante":"Painel do Estudante",
};

export function Topbar() {
  const path = usePathname();
  const { show } = useToast();
  const entry = Object.entries(titles).find(([k])=>path===k||path.startsWith(k+"/"));
  return (
    <header className="sticky top-0 bg-white border-b border-slate-100 h-14 flex items-center justify-between px-7 z-30 shadow-sm">
      <h1 className="text-[17px] font-bold text-slate-800">{entry?.[1]||"Smarter One"}</h1>
      <div className="flex items-center gap-3">
        <Button variant="yellow" size="sm" onClick={()=>show("Cobrança Pix enviada com sucesso! ⚡")}><Zap size={14}/>Cobrar Pix</Button>
        <button className="relative w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors" onClick={()=>show("3 notificações não lidas","info")}>
          <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0"/></svg>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"/>
        </button>
      </div>
    </header>
  );
}
