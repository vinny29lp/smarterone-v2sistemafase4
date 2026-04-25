import clsx from "clsx";
interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> { label?: string; }
export function Select({label,className,children,...props}:SelectProps){
  return (
    <div className="flex flex-col gap-1">
      {label&&<label className="text-xs font-semibold text-slate-600">{label}</label>}
      <select className={clsx("px-3 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-500 bg-white",className)} {...props}>{children}</select>
    </div>
  );
}
