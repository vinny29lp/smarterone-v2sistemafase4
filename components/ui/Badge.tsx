import clsx from "clsx";
type Variant = "green"|"red"|"yellow"|"blue"|"gray"|"purple"|"orange";
interface BadgeProps { variant?: Variant; children: React.ReactNode; className?: string; }
const vm: Record<Variant,string> = {
  green:"bg-emerald-100 text-emerald-800",red:"bg-red-100 text-red-800",
  yellow:"bg-amber-100 text-amber-800",blue:"bg-blue-100 text-blue-800",
  gray:"bg-slate-100 text-slate-600",purple:"bg-violet-100 text-violet-800",
  orange:"bg-orange-100 text-orange-800",
};
export function Badge({variant="gray",children,className}:BadgeProps){
  return <span className={clsx("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold",vm[variant],className)}>{children}</span>;
}
