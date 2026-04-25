"use client";
import { useEffect } from "react";
import { X } from "lucide-react";
interface ModalProps { open: boolean; onClose: ()=>void; title?: string; children: React.ReactNode; size?: "sm"|"md"|"lg"|"xl"; }
const sizes = { sm:"max-w-sm", md:"max-w-md", lg:"max-w-2xl", xl:"max-w-4xl" };
export function Modal({open,onClose,title,children,size="md"}:ModalProps){
  useEffect(()=>{
    const handler=(e:KeyboardEvent)=>{ if(e.key==="Escape") onClose(); };
    if(open) document.addEventListener("keydown",handler);
    return ()=>document.removeEventListener("keydown",handler);
  },[open,onClose]);
  if(!open) return null;
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={e=>{ if(e.target===e.currentTarget) onClose(); }}>
      <div className={`bg-white rounded-2xl shadow-2xl w-full ${sizes[size]} max-h-[90vh] overflow-y-auto`}>
        {title&&(
          <div className="flex items-center justify-between p-6 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-800">{title}</h2>
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-400"><X size={18}/></button>
          </div>
        )}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}
