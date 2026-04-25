"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, Star, Building2, GraduationCap, Briefcase, KanbanSquare, FileText, DollarSign, Phone, UserCog, Activity, Home, User, LogOut, PenTool, UserCheck, Settings, Shield } from "lucide-react";
import clsx from "clsx";

const navItems = [
  { section:"Principal", items:[
    { href:"/dashboard", label:"Dashboard", icon:LayoutDashboard },
    { href:"/dashboard-franqueado", label:"Painel Franqueado", icon:UserCheck },
    { href:"/franqueados", label:"Franqueados", icon:Users, badge:2 },
    { href:"/gamificacao", label:"Gamificação", icon:Star },
    { href:"/engajamento", label:"Engajamento da Rede", icon:Activity },
  ]},
  { section:"Operacional", items:[
    { href:"/empresas", label:"Empresas", icon:Building2 },
    { href:"/estudantes", label:"Estudantes / Currículos", icon:GraduationCap },
    { href:"/vagas", label:"Vagas", icon:Briefcase },
    { href:"/processos-seletivos", label:"Processos Seletivos", icon:KanbanSquare },
    { href:"/contratos", label:"Contratos", icon:FileText },
    { href:"/instituicoes", label:"Instituições", icon:Building2 },
    { href:"/assinaturas", label:"Assinaturas", icon:PenTool },
  ]},
  { section:"Financeiro & CRM", items:[
    { href:"/financeiro", label:"Financeiro", icon:DollarSign, badge:3 },
    { href:"/crm", label:"CRM", icon:Phone },
    { href:"/funcionarios", label:"Funcionários", icon:UserCog },
    { href:"/configuracoes", label:"Configurações", icon:Settings },
  ]},
  { section:"Painéis", items:[
    { href:"/painel-empresa", label:"Painel Empresa", icon:Home },
    { href:"/painel-estudante", label:"Painel Estudante", icon:User },
  ]},
];

export function Sidebar() {
  const path = usePathname();
  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-[#0f2a5e] flex flex-col z-40">
      <div className="p-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#f5c400] flex items-center justify-center font-black text-[#0f2a5e] text-lg">S</div>
          <div className="text-white font-extrabold text-base tracking-tight">Smarter <span className="text-[#f5c400]">One</span></div>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto p-3 sidebar-scroll">
        {navItems.map(section=>(
          <div key={section.section} className="mb-5">
            <div className="text-[10px] font-bold text-white/40 uppercase tracking-widest px-3 mb-1.5">{section.section}</div>
            {section.items.map(item=>{
              const active = path===item.href||(item.href!=="/dashboard"&&item.href!=="/dashboard-franqueado"&&path.startsWith(item.href));
              return (
                <Link key={item.href} href={item.href} className={clsx("flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium mb-0.5 transition-all",active?"bg-[#f5c400] text-[#0f2a5e] font-bold":"text-white/70 hover:bg-white/10 hover:text-white")}>
                  <item.icon size={16} className="shrink-0"/>
                  <span className="flex-1">{item.label}</span>
                  {item.badge&&<span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{item.badge}</span>}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#f5c400] flex items-center justify-center text-xs font-black text-[#0f2a5e]">SM</div>
          <div>
            <div className="text-white text-xs font-semibold">Smarter Master</div>
            <div className="text-white/40 text-[10px]">Franqueadora</div>
          </div>
          <Link href="/" className="ml-auto text-white/40 hover:text-white"><LogOut size={14}/></Link>
        </div>
      </div>
    </aside>
  );
}
