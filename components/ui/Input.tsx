import clsx from "clsx";
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> { label?: string; }
export function Input({label,className,...props}:InputProps){
  return (
    <div className="flex flex-col gap-1">
      {label&&<label className="text-xs font-semibold text-slate-600">{label}</label>}
      <input className={clsx("px-3 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-500 transition-colors bg-white",className)} {...props}/>
    </div>
  );
}
