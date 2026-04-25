"use client";
import { useState } from "react";
import { franqueados, contratos, crmLeads } from "@/lib/mock-data";
import { useParams, useRouter } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";
import { Modal } from "@/components/ui/Modal";
import { Input } from "@/components/ui/Input";
import { ArrowLeft, Power, PowerOff, Mail, MessageCircle, FileText, DollarSign, Phone, Zap } from "lucide-react";

const abas = ["Dados", "Contratos", "CRM", "Financeiro"];
const statusBadge: Record<string,string> = { ativo:"green",atencao:"yellow",inativo:"red" };
const etapaLabel: Record<string,string> = {novo_lead:"Novo Lead",primeiro_contato:"1º Contato",apresentacao:"Apresentação",proposta:"Proposta",negociacao:"Negociação",fechado:"Fechado",perdido:"Perdido"};
const etapaBadge: Record<string,string> = {novo_lead:"gray",primeiro_contato:"blue",apresentacao:"purple",proposta:"yellow",negociacao:"orange",fechado:"green",perdido:"red"};
const contStatusBadge: Record<string,string> = {ativo:"green",aguardando_assinatura:"blue",vencido:"red",pendente:"yellow"};
const contStatusLabel: Record<string,string> = {ativo:"Ativo",aguardando_assinatura:"Aguard. Assinatura",vencido:"Vencido",pendente:"Pendente"};

export default function FranqueadoDetalhePage() {
  const { id } = useParams();
  const router = useRouter();
  const { show } = useToast();
  const [aba, setAba] = useState("Dados");
  const [statusOverride, setStatusOverride] = useState("");
  const [auxModal, setAuxModal] = useState<string|null>(null);

  const f = franqueados.find(x => x.id === id);
  if (!f) return <div className="p-8 text-slate-500">Franqueado não encontrado.</div>;

  const curStatus = (statusOverride || f.status) as string;
  const franqContratos = contratos.slice(0, 4);
  const franqLeads = crmLeads.slice(0, 5);

  const contAtivos = franqContratos.filter(c=>c.status==="ativo").length;
  const contAguardando = franqContratos.filter(c=>c.status==="aguardando_assinatura").length;
  const contVencidos = franqContratos.filter(c=>c.status==="vencido").length;

  // Financeiro do franqueado — empresas que atende
  const empresasFinanceiro = [
    { empresa:"TechCorp Brasil", contratos:3, valorPorContrato:480, total:1440, status:"pago" },
    { empresa:"Grupo Santander", contratos:2, valorPorContrato:480, total:960, status:"pago" },
    { empresa:"Logística Brasil", contratos:1, valorPorContrato:480, total:480, status:"pendente" },
  ];
  const receitaTotal = empresasFinanceiro.reduce((a,b)=>a+b.total,0);
  const despesas = [
    { desc:"Aluguel do Escritório", valor:1800, status:"pago" },
    { desc:"Marketing Digital", valor:650, status:"pendente" },
    { desc:"Taxa Smarter (sistema)", valor:200+f.contratos*13, status:"pago" },
  ];
  const despesaTotal = despesas.reduce((a,b)=>a+b.valor,0);

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Button variant="secondary" size="sm" onClick={() => router.back()}><ArrowLeft size={14}/> Voltar</Button>
        <h2 className="text-xl font-black">{f.nome}</h2>
        <Badge variant={statusBadge[curStatus] as any}>{curStatus==="ativo"?"Ativo":curStatus==="atencao"?"Atenção":"Inativo"}</Badge>
        <div className="ml-auto flex gap-2">
          <Button variant="secondary" size="sm" onClick={()=>show(`E-mail enviado para ${f.responsavel}! ✉️`)}><Mail size={13}/>E-mail</Button>
          <Button variant="secondary" size="sm" onClick={()=>show("WhatsApp aberto!")}><MessageCircle size={13}/>WhatsApp</Button>
          <Button variant={curStatus==="ativo"?"danger":"primary"} size="sm"
            onClick={()=>{const novo=curStatus==="ativo"?"inativo":"ativo";setStatusOverride(novo);show(novo==="inativo"?"Acesso inativado.":"Acesso reativado! ✓");}}>
            {curStatus==="ativo"?<><PowerOff size={13}/>Inativar</>:<><Power size={13}/>Reativar</>}
          </Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-5 gap-3 mb-5">
        {[
          ["Contratos Ativos", String(contAtivos), "green"],
          ["Aguard. Assinatura", String(contAguardando), "blue"],
          ["Vencidos", String(contVencidos), "red"],
          ["Pontuação", f.pontuacao.toLocaleString("pt-BR"), "purple"],
          ["Último Login", f.ultimoLogin, "gray"],
        ].map(([l,v,c])=>(
          <Card key={l} className="p-4">
            <p className="text-xs text-slate-500 mb-1">{l}</p>
            <p className={`text-lg font-black ${c==="green"?"text-emerald-600":c==="blue"?"text-blue-600":c==="red"?"text-red-600":c==="purple"?"text-violet-600":"text-slate-700"}`}>{v}</p>
          </Card>
        ))}
      </div>

      {/* Abas */}
      <div className="flex gap-1 mb-5 bg-slate-100 rounded-xl p-1 w-fit">
        {abas.map(a=>(
          <button key={a} onClick={()=>setAba(a)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${aba===a?"bg-white shadow text-[#0f2a5e]":"text-slate-500 hover:text-slate-700"}`}>
            {a}
          </button>
        ))}
      </div>

      {/* ── ABA DADOS ── */}
      {aba==="Dados" && (
        <Card className="p-6">
          <h3 className="text-sm font-bold text-slate-700 mb-4">📋 Informações Completas</h3>
          <div className="grid grid-cols-2 gap-4 text-sm">
            {[
              ["Nome da Unidade", f.nome],
              ["Responsável", f.responsavel],
              ["CNPJ", (f as any).cnpj||"00.000.000/0001-00"],
              ["Cidade / UF", `${f.cidade}, ${f.uf}`],
              ["E-mail", (f as any).email||"franqueado@smarter.com"],
              ["Telefone", (f as any).tel||"(11) 99999-9999"],
              ["Plano", "Completo — Contratos Ilimitados"],
              ["Desde", (f as any).desde||"Jan/2023"],
              ["Mensalidade", `R$ ${f.mensalidade.toLocaleString("pt-BR")}/mês`],
              ["Status Mensal", f.mensalidadeStatus==="pago"?"Em Dia ✓":"Pendente"],
            ].map(([l,v])=>(
              <div key={l} className="flex flex-col gap-0.5 py-2 border-b border-slate-50">
                <span className="text-xs text-slate-400 font-medium">{l}</span>
                <span className="font-semibold text-slate-800">{v}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 pt-4 border-t border-slate-100">
            <p className="text-xs font-bold text-slate-500 mb-3">⚡ Ações Rápidas</p>
            <div className="flex flex-wrap gap-2">
              {[
                ["📧 Enviar Credenciais","Credenciais reenviadas!"],
                ["📊 Relatório de Desempenho","Relatório gerado!"],
                ["🔔 Enviar Alerta","Alerta enviado ao franqueado!"],
                ["📋 Ver Contratos","Abra a aba Contratos"],
              ].map(([l,msg])=>(
                <Button key={l} variant="secondary" size="sm" onClick={()=>show(msg as string)}>{l}</Button>
              ))}
            </div>
          </div>
        </Card>
      )}

      {/* ── ABA CONTRATOS ── */}
      {aba==="Contratos" && (
        <div>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <Card className="p-4 border-l-4 border-emerald-400"><p className="text-xs text-slate-500">Ativos</p><p className="text-2xl font-black text-emerald-600">{contAtivos}</p></Card>
            <Card className="p-4 border-l-4 border-blue-400"><p className="text-xs text-slate-500">Aguard. Assinatura</p><p className="text-2xl font-black text-blue-600">{contAguardando}</p></Card>
            <Card className="p-4 border-l-4 border-red-400"><p className="text-xs text-slate-500">Vencidos / Inativo</p><p className="text-2xl font-black text-red-600">{contVencidos}</p></Card>
          </div>
          <Card>
            <div className="p-4 border-b border-slate-100 flex justify-between items-center">
              <p className="text-sm font-bold">Contratos de Estágio</p>
              <Button size="sm" onClick={()=>show("Novo estágio iniciado!")}>+ Novo Estágio</Button>
            </div>
            <table className="w-full">
              <thead><tr className="border-b border-slate-100">{["Estudante","Empresa","Bolsa","Início","Status","Ações"].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>)}</tr></thead>
              <tbody>
                {franqContratos.map(c=>(
                  <tr key={c.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                    <td className="px-5 py-3 text-sm font-semibold">{c.estudante}</td>
                    <td className="px-5 py-3 text-sm text-slate-600">{c.empresa}</td>
                    <td className="px-5 py-3 text-sm font-medium">R$ {c.bolsa.toLocaleString("pt-BR")}</td>
                    <td className="px-5 py-3 text-xs text-slate-400">{c.inicio}</td>
                    <td className="px-5 py-3"><Badge variant={(contStatusBadge[c.status]||"gray") as any}>{contStatusLabel[c.status]||c.status}</Badge></td>
                    <td className="px-5 py-3">
                      <div className="flex gap-1.5">
                        <Button size="sm" variant="secondary" onClick={()=>show("Detalhes do contrato!")}>Ver</Button>
                        <Button size="sm" variant="secondary" onClick={()=>setAuxModal(c.estudante)}>Aux. Rápido</Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      )}

      {/* ── ABA CRM ── */}
      {aba==="CRM" && (
        <Card>
          <div className="p-4 border-b border-slate-100"><p className="text-sm font-bold">Pipeline CRM — {f.nome.replace("Smarter ","")}</p></div>
          <table className="w-full">
            <thead><tr className="border-b border-slate-100">{["Empresa","Contato","Etapa","Prioridade","Último Contato"].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>)}</tr></thead>
            <tbody>
              {franqLeads.map(l=>(
                <tr key={l.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                  <td className="px-5 py-3 text-sm font-semibold">{l.empresa}</td>
                  <td className="px-5 py-3 text-sm text-slate-600">{l.contato}</td>
                  <td className="px-5 py-3"><Badge variant={(etapaBadge[l.etapa]||"gray") as any}>{etapaLabel[l.etapa]||l.etapa}</Badge></td>
                  <td className="px-5 py-3"><Badge variant={l.prioridade==="alta"?"red":l.prioridade==="media"?"yellow":"gray"}>{l.prioridade}</Badge></td>
                  <td className="px-5 py-3 text-xs text-slate-400">{l.ultimoContato}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {/* ── ABA FINANCEIRO ── */}
      {aba==="Financeiro" && (
        <div>
          <div className="grid grid-cols-3 gap-4 mb-5">
            <Card className="p-5 border-l-4 border-emerald-400">
              <p className="text-xs text-slate-500">Receita Total (mês)</p>
              <p className="text-2xl font-black text-emerald-600">R$ {receitaTotal.toLocaleString("pt-BR")}</p>
              <p className="text-xs text-slate-400 mt-1">{empresasFinanceiro.length} empresas atendidas</p>
            </Card>
            <Card className="p-5 border-l-4 border-red-400">
              <p className="text-xs text-slate-500">Despesas (mês)</p>
              <p className="text-2xl font-black text-red-600">R$ {despesaTotal.toLocaleString("pt-BR")}</p>
            </Card>
            <Card className="p-5 border-l-4 border-blue-400">
              <p className="text-xs text-slate-500">Saldo do Mês</p>
              <p className={`text-2xl font-black ${receitaTotal-despesaTotal>=0?"text-blue-600":"text-red-600"}`}>R$ {(receitaTotal-despesaTotal).toLocaleString("pt-BR")}</p>
            </Card>
          </div>

          <h3 className="text-sm font-bold text-slate-700 mb-3">🏢 Receita por Empresa</h3>
          <Card className="mb-5">
            <table className="w-full">
              <thead><tr className="border-b border-slate-100">{["Empresa","Contratos Ativos","Valor/Contrato","Total","Status"].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>)}</tr></thead>
              <tbody>
                {empresasFinanceiro.map((e,i)=>(
                  <tr key={i} className="border-b border-slate-50 last:border-0">
                    <td className="px-5 py-3 text-sm font-semibold">{e.empresa}</td>
                    <td className="px-5 py-3 text-sm text-center">{e.contratos}</td>
                    <td className="px-5 py-3 text-sm">R$ {e.valorPorContrato}</td>
                    <td className="px-5 py-3 text-sm font-bold text-emerald-600">R$ {e.total.toLocaleString("pt-BR")}</td>
                    <td className="px-5 py-3"><Badge variant={e.status==="pago"?"green":"yellow"}>{e.status==="pago"?"Pago ✓":"Pendente"}</Badge></td>
                  </tr>
                ))}
                <tr className="bg-slate-50">
                  <td className="px-5 py-3 text-sm font-bold" colSpan={3}>Total Receita</td>
                  <td className="px-5 py-3 text-sm font-black text-emerald-600">R$ {receitaTotal.toLocaleString("pt-BR")}</td>
                  <td/>
                </tr>
              </tbody>
            </table>
          </Card>

          <h3 className="text-sm font-bold text-slate-700 mb-3">📤 Despesas</h3>
          <Card>
            <table className="w-full">
              <thead><tr className="border-b border-slate-100">{["Descrição","Valor","Status"].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>)}</tr></thead>
              <tbody>
                {despesas.map((d,i)=>(
                  <tr key={i} className="border-b border-slate-50 last:border-0">
                    <td className="px-5 py-3 text-sm">{d.desc}</td>
                    <td className="px-5 py-3 text-sm font-bold text-red-600">R$ {d.valor.toLocaleString("pt-BR")}</td>
                    <td className="px-5 py-3"><Badge variant={d.status==="pago"?"green":"yellow"}>{d.status==="pago"?"Pago ✓":"Pendente"}</Badge></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      )}

      {/* Modal Auxílio Rápido */}
      <Modal open={auxModal!==null} onClose={()=>setAuxModal(null)} title={`Auxílio Rápido — ${auxModal}`}>
        <p className="text-sm text-slate-500 mb-4">Selecione como deseja auxiliar o franqueado neste contrato:</p>
        <div className="space-y-2">
          {[
            ["📄 Gerar documento manualmente","Documento gerado e enviado!"],
            ["✉️ Enviar e-mail ao estudante","E-mail enviado ao estudante!"],
            ["📞 Contatar empresa supervisora","Abrindo contato com a empresa..."],
            ["🔔 Enviar lembrete de assinatura","Lembrete enviado a todos os envolvidos!"],
            ["⚠️ Marcar como urgente","Contrato marcado como urgente!"],
          ].map(([l,msg])=>(
            <Button key={l} variant="secondary" className="w-full justify-start" onClick={()=>{setAuxModal(null);show(msg as string);}}>{l}</Button>
          ))}
        </div>
      </Modal>
    </div>
  );
}
