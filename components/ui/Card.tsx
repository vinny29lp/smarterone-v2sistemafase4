import clsx from "clsx";
interface CardProps extends React.HTMLAttributes<HTMLDivElement> { children: React.ReactNode; className?: string; }
export function Card({children,className,...props}:CardProps){
  return <div className={clsx("bg-white rounded-2xl border border-slate-100 shadow-sm",className)} {...props}>{children}</div>;
}
