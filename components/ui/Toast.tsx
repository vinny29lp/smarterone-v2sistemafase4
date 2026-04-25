"use client";
import { createContext, useContext, useState, useCallback } from "react";
import { CheckCircle, X } from "lucide-react";

interface Toast { id: number; msg: string; type?: "success"|"error"|"info"; }
interface ToastCtx { show: (msg:string, type?:"success"|"error"|"info")=>void; }
const Ctx = createContext<ToastCtx>({ show: ()=>{} });
export const useToast = () => useContext(Ctx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const show = useCallback((msg:string, type:"success"|"error"|"info"="success")=>{
    const id = Date.now();
    setToasts(p=>[...p,{id,msg,type}]);
    setTimeout(()=>setToasts(p=>p.filter(t=>t.id!==id)),3000);
  },[]);
  const colors = { success:"bg-slate-800 text-white", error:"bg-red-600 text-white", info:"bg-blue-600 text-white" };
  return (
    <Ctx.Provider value={{show}}>
      {children}
      <div className="fixed bottom-6 right-6 z-[999] flex flex-col gap-2">
        {toasts.map(t=>(
          <div key={t.id} className={`flex items-center gap-2 px-4 py-3 rounded-xl shadow-xl text-sm font-semibold animate-pulse ${colors[t.type||"success"]}`}>
            <CheckCircle size={16}/>{t.msg}
            <button onClick={()=>setToasts(p=>p.filter(x=>x.id!==t.id))} className="ml-2 opacity-70 hover:opacity-100"><X size={14}/></button>
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}
