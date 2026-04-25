
"use client";
import { useState } from "react";
import { franqueados, contratos } from "@/lib/mock-data";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { Zap, Plus, TrendingUp, TrendingDown, CheckCircle, Undo2, Pencil, X, Settings, Mail } from "lucide-react";

const TAXA_SISTEMA = 200;
const TAXA_ESTAGIARIO = 13;
const estAtivos = contratos.filter(c=>c.status==="ativo").length;
const taxaTotal = TAXA_SISTEMA + (estAtivos * TAXA_ESTAGIARIO);

const meses = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];

const lancamentosBase = [
  {id:"l1",desc:"Mensalidade — TechCorp Brasil",tipo:"entrada",valor:480,data:"05/04/2025",status:"pago",categoria:"Empresa",cancelado:false},
  {id:"l2",desc:"Mensalidade — Grupo Santander",tipo:"entrada",valor:480,data:"05/04/2025",status:"pago",categoria:"Empresa",cancelado:false},
  {id:"l3",desc:"Taxa Smarter Franqueadora",tipo:"saida",valor:taxaTotal,data:"01/04/2025",status:"pago",categoria:"Taxa",cancelado:false},
  {id:"l4",desc:"Mensalidade — Logística Brasil",tipo:"entrada",valor:480,data:"05/04/2025",status:"pendente",categoria:"Empresa",cancelado:false},
  {id:"l5",desc:"Mensalidade — MediCare Saúde",tipo:"entrada",valor:480,data:"05/04/2025",status:"pago",categoria:"Empresa",cancelado:false},
  {id:"l6",desc:"Mensalidade — Educação Total",tipo:"entrada",valor:480,data:"05/04/2025",status:"vencido",categoria:"Empresa",cancelado:false},
  {id:"l7",desc:"Aluguel Escritório",tipo:"saida",valor:1800,data:"01/04/2025",status:"pago",categoria:"Operacional",cancelado:false},
  {id:"l8",desc:"Marketing Digital",tipo:"saida",valor:650,data:"10/04/2025",status:"pendente",categoria:"Marketing",cancelado:false},
];

export default function FinanceiroPage() {
  const [items, setItems] = useState(lancamentosBase);
  const [mesSel, setMesSel] = useState(3); // Abril
  const [pixModal, setPixModal] = useState<string|null>(null);
  const [novoLanc, setNovoLanc] = useState(false);
  const [tipoNovo, setTipoNovo] = useState<"entrada"|"saida">("entrada");
  const [editModal, setEditModal] = useState<string|null>(null);
  const [pixConfig, setPixConfig] = useState(false);
  const [emailConfig, setEmailConfig] = useState(false);
  const [pixDados, setPixDados] = useState({chave:"",tipo:"CPF",msg:"Olá! Segue a cobrança referente ao serviço de estágio. Qualquer dúvida entre em contato."});
  const [emailDados, setEmailDados] = useState({smtp:"smtp.gmail.com",porta:"587",usuario:"",senha:"",msgPadrao:"Prezado(a), segue a cobrança do mês de estágio."});
  const { show } = useToast();

  const ativos = items.filter(l=>!l.cancelado);
  const entradas = ativos.filter(l=>l.tipo==="entrada"&&l.status==="pago").reduce((a,b)=>a+b.valor,0);
  const saidas = ativos.filter(l=>l.tipo==="saida"&&l.status==="pago").reduce((a,b)=>a+b.valor,0);
  const pendentes = ativos.filter(l=>l.status==="pendente"||l.status==="vencido").reduce((a,b)=>a+b.valor,0);
  const saldo = entradas - saidas;

  const darBaixa = (id:string) => { setItems(p=>p.map(l=>l.id===id?{...l,status:"pago"}:l)); show("Baixa registrada! ✓"); };
  const voltarAberto = (id:string) => { setItems(p=>p.map(l=>l.id===id?{...l,status:"pendente"}:l)); show("Lançamento voltou para em aberto."); };
  const cancelar = (id:string) => { setItems(p=>p.map(l=>l.id===id?{...l,cancelado:true}:l)); show("Lançamento cancelado."); };
  const editItem = items.find(l=>l.id===editModal);

  return (
    <div>
      {/* Seletor de mês + botões config */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-500 uppercase">Mês:</span>
          <div className="flex gap-1 flex-wrap">
            {meses.map((m,i)=>(
              <button key={m} onClick={()=>setMesSel(i)} className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${mesSel===i?"bg-[#0f2a5e] text-white":"bg-slate-100 text-slate-500 hover:bg-slate-200"}`}>{m.slice(0,3)}</button>
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={()=>setPixConfig(true)}><Settings size={13}/>Config. Pix</Button>
          <Button variant="secondary" size="sm" onClick={()=>setEmailConfig(true)}><Mail size={13}/>Config. E-mail</Button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-4 mb-5">
        {[
          {label:"Entradas Recebidas",value:`R$ ${entradas.toLocaleString("pt-BR")}`,color:"green",icon:<TrendingUp size={18}/>},
          {label:"Saídas Pagas",value:`R$ ${saidas.toLocaleString("pt-BR")}`,color:"red",icon:<TrendingDown size={18}/>},
          {label:"Saldo do Mês",value:`R$ ${saldo.toLocaleString("pt-BR")}`,color:"blue",icon:"💰"},
          {label:"A Receber",value:`R$ ${pendentes.toLocaleString("pt-BR")}`,color:"yellow",icon:"⏳"},
        ].map((k,i)=>(
          <Card key={i} className="p-5">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 text-sm ${k.color==="green"?"bg-emerald-100 text-emerald-600":k.color==="red"?"bg-red-100 text-red-600":k.color==="blue"?"bg-blue-100 text-blue-600":"bg-amber-100 text-amber-600"}`}>{typeof k.icon==="string"?k.icon:k.icon}</div>
            <p className="text-xs text-slate-500">{k.label}</p>
            <p className={`text-2xl font-black mt-1 ${k.color==="green"?"text-emerald-600":k.color==="red"?"text-red-600":k.color==="blue"?"text-[#0f2a5e]":"text-amber-600"}`}>{k.value}</p>
          </Card>
        ))}
      </div>

      {/* Banner taxa */}
      <div className="mb-5 p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-center justify-between">
        <div>
          <p className="text-sm font-bold text-blue-800">📊 Taxa Smarter — {meses[mesSel]}/2025</p>
          <p className="text-xs text-blue-600 mt-0.5">R$ {TAXA_SISTEMA} fixo + {estAtivos} estagiários × R$ {TAXA_ESTAGIARIO} = <strong>R$ {taxaTotal}/mês</strong></p>
        </div>
        <Badge variant="blue">Calculado automaticamente</Badge>
      </div>

      {/* Resumo do mês */}
      <Card className="mb-5 p-5">
        <h3 className="text-sm font-bold mb-3">📋 Resumo de {meses[mesSel]}</h3>
        <div className="grid grid-cols-3 gap-4 text-sm">
          <div className="text-center p-3 bg-emerald-50 rounded-xl">
            <p className="text-xs text-slate-500">Receita Total</p>
            <p className="text-xl font-black text-emerald-600">R$ {entradas.toLocaleString("pt-BR")}</p>
            <p className="text-xs text-slate-400">{ativos.filter(l=>l.tipo==="entrada"&&l.status==="pago").length} recebimentos</p>
          </div>
          <div className="text-center p-3 bg-red-50 rounded-xl">
            <p className="text-xs text-slate-500">Despesas Totais</p>
            <p className="text-xl font-black text-red-600">R$ {saidas.toLocaleString("pt-BR")}</p>
            <p className="text-xs text-slate-400">{ativos.filter(l=>l.tipo==="saida"&&l.status==="pago").length} pagamentos</p>
          </div>
          <div className="text-center p-3 bg-blue-50 rounded-xl">
            <p className="text-xs text-slate-500">Resultado Líquido</p>
            <p className={`text-xl font-black ${saldo>=0?"text-blue-600":"text-red-600"}`}>R$ {saldo.toLocaleString("pt-BR")}</p>
            <p className="text-xs text-slate-400">{saldo>=0?"Positivo ✓":"Negativo ⚠️"}</p>
          </div>
        </div>
      </Card>

      {/* Ações */}
      <div className="flex gap-2 mb-4 justify-between">
        <div className="flex gap-2">
          <Button onClick={()=>{setTipoNovo("entrada");setNovoLanc(true);}}><Plus size={14}/>Nova Entrada</Button>
          <Button variant="secondary" onClick={()=>{setTipoNovo("saida");setNovoLanc(true);}}><Plus size={14}/>Nova Saída</Button>
        </div>
        <Button variant="yellow" onClick={()=>show("Cobrança Pix enviada para todos os pendentes! ⚡")}><Zap size={14}/>Cobrar Pendentes via Pix</Button>
      </div>

      {/* Lançamentos */}
      <Card>
        <div className="p-5 border-b border-slate-100"><h2 className="font-bold">Lançamentos — {meses[mesSel]}/2025</h2></div>
        <table className="w-full">
          <thead><tr className="border-b border-slate-100">{["Descrição","Cat.","Tipo","Data","Valor","Status","Ações"].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-4 py-3">{h}</th>)}</tr></thead>
          <tbody>
            {items.map(l=>(
              <tr key={l.id} className={`border-b border-slate-50 last:border-0 ${l.cancelado?"opacity-40 line-through":""} hover:bg-slate-50/50`}>
                <td className="px-4 py-3 text-sm font-medium">{l.desc}</td>
                <td className="px-4 py-3"><Badge variant="gray">{l.categoria}</Badge></td>
                <td className="px-4 py-3"><Badge variant={l.tipo==="entrada"?"green":"red"}>{l.tipo==="entrada"?"↑":"↓"} {l.tipo.charAt(0).toUpperCase()+l.tipo.slice(1)}</Badge></td>
                <td className="px-4 py-3 text-sm text-slate-400">{l.data}</td>
                <td className="px-4 py-3 text-sm font-bold">
                  <span className={l.tipo==="entrada"?"text-emerald-600":"text-red-600"}>{l.tipo==="entrada"?"+":"-"} R$ {l.valor.toLocaleString("pt-BR")}</span>
                </td>
                <td className="px-4 py-3">
                  {l.cancelado?<Badge variant="gray">Cancelado</Badge>:<Badge variant={l.status==="pago"?"green":l.status==="pendente"?"yellow":"red"}>{l.status==="pago"?"Pago":l.status==="pendente"?"Pendente":"Vencido"}</Badge>}
                </td>
                <td className="px-4 py-3">
                  {!l.cancelado&&(
                    <div className="flex gap-1">
                      {l.status!=="pago"&&<button className="p-1.5 rounded-lg hover:bg-emerald-50 text-emerald-500 hover:text-emerald-700 transition-colors" title="Dar baixa" onClick={()=>darBaixa(l.id)}><CheckCircle size={13}/></button>}
                      {l.status==="pago"&&<button className="p-1.5 rounded-lg hover:bg-amber-50 text-amber-500 hover:text-amber-700 transition-colors" title="Voltar para aberto" onClick={()=>voltarAberto(l.id)}><Undo2 size={13}/></button>}
                      <button className="p-1.5 rounded-lg hover:bg-blue-50 text-slate-400 hover:text-blue-600 transition-colors" title="Editar" onClick={()=>setEditModal(l.id)}><Pencil size={13}/></button>
                      <button className="p-1.5 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 transition-colors" title="Cancelar" onClick={()=>cancelar(l.id)}><X size={13}/></button>
                      {l.tipo==="entrada"&&l.status!=="pago"&&<button className="p-1.5 rounded-lg hover:bg-amber-50 text-amber-400 hover:text-amber-600 transition-colors" title="Cobrar Pix" onClick={()=>setPixModal(l.desc)}><Zap size={13}/></button>}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Mensalidades Franqueados */}
      <h2 className="text-sm font-bold text-slate-700 mt-6 mb-3">💳 Mensalidades dos Franqueados</h2>
      <Card>
        <table className="w-full">
          <thead><tr className="border-b border-slate-100">{["Franqueado","Estagiários","Mensalidade","Taxa/Estag.","Total","Status","Ação"].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>)}</tr></thead>
          <tbody>
            {franqueados.map(f=>{
              const totalFranq = f.mensalidade + f.contratos * TAXA_ESTAGIARIO;
              return (
                <tr key={f.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                  <td className="px-5 py-3"><p className="text-sm font-semibold">{f.nome.replace("Smarter ","")}</p><p className="text-xs text-slate-400">{f.responsavel}</p></td>
                  <td className="px-5 py-3 text-sm text-center font-medium">{f.contratos}</td>
                  <td className="px-5 py-3 text-sm font-medium">R$ {f.mensalidade.toLocaleString("pt-BR")}</td>
                  <td className="px-5 py-3 text-xs text-slate-500">R$ {(f.contratos*TAXA_ESTAGIARIO).toLocaleString("pt-BR")}</td>
                  <td className="px-5 py-3 text-sm font-black text-[#0f2a5e]">R$ {totalFranq.toLocaleString("pt-BR")}</td>
                  <td className="px-5 py-3"><Badge variant={f.mensalidadeStatus==="pago"?"green":f.mensalidadeStatus==="pendente"?"yellow":"red"}>{f.mensalidadeStatus==="pago"?"Pago ✓":f.mensalidadeStatus==="pendente"?"Pendente":"Vencido"}</Badge></td>
                  <td className="px-5 py-3">
                    {f.mensalidadeStatus!=="pago"
                      ?<Button variant="yellow" size="sm" onClick={()=>setPixModal(f.nome)}><Zap size={12}/>Pix</Button>
                      :<span className="text-xs text-slate-300">—</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>

      {/* Pix Modal */}
      <Modal open={pixModal!==null} onClose={()=>setPixModal(null)} title="⚡ Cobrança via Pix">
        <p className="text-sm text-slate-500 mb-4">{pixModal}</p>
        <div className="w-44 h-44 mx-auto mb-4 bg-slate-100 rounded-xl flex items-center justify-center">
          <svg viewBox="0 0 100 100" width="120" height="120">
            <rect width="100" height="100" fill="white"/>
            <rect x="5" y="5" width="35" height="35" rx="3" fill="#0f2a5e"/><rect x="10" y="10" width="25" height="25" rx="1" fill="white"/><rect x="14" y="14" width="17" height="17" rx="1" fill="#0f2a5e"/>
            <rect x="60" y="5" width="35" height="35" rx="3" fill="#0f2a5e"/><rect x="65" y="10" width="25" height="25" rx="1" fill="white"/><rect x="69" y="14" width="17" height="17" rx="1" fill="#0f2a5e"/>
            <rect x="5" y="60" width="35" height="35" rx="3" fill="#0f2a5e"/><rect x="10" y="65" width="25" height="25" rx="1" fill="white"/><rect x="14" y="69" width="17" height="17" rx="1" fill="#0f2a5e"/>
          </svg>
        </div>
        <div className="bg-slate-50 rounded-xl p-3 text-xs font-mono text-slate-600 break-all mb-2">{pixDados.chave||"00020126580014br.gov.bcb.pix0136smarter-estagios-key"}</div>
        {pixDados.msg&&<p className="text-xs text-slate-500 bg-slate-50 rounded-xl p-2 mb-4 italic">💬 {pixDados.msg}</p>}
        <div className="flex gap-2">
          <Button variant="secondary" className="flex-1 justify-center" onClick={()=>{show("Código Pix copiado! ✓");setPixModal(null);}}>📋 Copiar Pix</Button>
          <Button className="flex-1 justify-center" onClick={()=>{show("E-mail de cobranca enviado com QR Code e Pix! ✉️");setPixModal(null);}}>✉️ Enviar por E-mail</Button>
          <Button variant="secondary" className="flex-1 justify-center" onClick={()=>{
            const inp = document.createElement("input"); inp.type="file"; inp.accept=".pdf,.png,.jpg";
            inp.onchange=(e:any)=>{
              const f=e.target.files[0];
              if(f){show("Boleto \""+f.name+"\" anexado e enviado por e-mail! ✓");setPixModal(null);}
            }; inp.click();
          }}>📎 Anexar Boleto</Button>
        </div>
      </Modal>

      {/* Config Pix */}
      <Modal open={pixConfig} onClose={()=>setPixConfig(false)} title="Configurar Chave Pix">
        <div className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-600 block mb-1">Tipo de Chave</label>
            <select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500 bg-white" value={pixDados.tipo} onChange={e=>setPixDados(p=>({...p,tipo:e.target.value}))}>
              {["CPF","CNPJ","E-mail","Telefone","Chave Aleatória"].map(t=><option key={t}>{t}</option>)}
            </select>
          </div>
          <Input label="Chave Pix" placeholder="Digite sua chave…" value={pixDados.chave} onChange={e=>setPixDados(p=>({...p,chave:e.target.value}))}/>
          <div>
            <label className="text-xs font-bold text-slate-600 block mb-1">Mensagem padrão enviada com a cobrança</label>
            <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-20 resize-none focus:outline-none focus:border-blue-500" value={pixDados.msg} onChange={e=>setPixDados(p=>({...p,msg:e.target.value}))}/>
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={()=>setPixConfig(false)}>Cancelar</Button>
            <Button onClick={()=>{setPixConfig(false);show("Chave Pix salva! ✓");}}>Salvar</Button>
          </div>
        </div>
      </Modal>

      {/* Config E-mail */}
      <Modal open={emailConfig} onClose={()=>setEmailConfig(false)} title="Configurar Envio de E-mail">
        <div className="space-y-4">
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-700">
            Configure o e-mail que será usado para enviar cobranças, documentos e notificações automaticamente.
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Servidor SMTP" value={emailDados.smtp} onChange={e=>setEmailDados(p=>({...p,smtp:e.target.value}))} placeholder="smtp.gmail.com"/>
            <Input label="Porta" value={emailDados.porta} onChange={e=>setEmailDados(p=>({...p,porta:e.target.value}))} placeholder="587"/>
          </div>
          <Input label="E-mail / Usuário" value={emailDados.usuario} onChange={e=>setEmailDados(p=>({...p,usuario:e.target.value}))} placeholder="seuemail@gmail.com"/>
          <Input label="Senha / App Password" value={emailDados.senha} onChange={e=>setEmailDados(p=>({...p,senha:e.target.value}))} placeholder="Senha de aplicativo"/>
          <div>
            <label className="text-xs font-bold text-slate-600 block mb-1">Mensagem padrão de cobrança</label>
            <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-20 resize-none focus:outline-none focus:border-blue-500" value={emailDados.msgPadrao} onChange={e=>setEmailDados(p=>({...p,msgPadrao:e.target.value}))}/>
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={()=>setEmailConfig(false)}>Cancelar</Button>
            <Button onClick={()=>{show("Testando conexão…");setTimeout(()=>show("E-mail configurado com sucesso! ✓"),1000);setEmailConfig(false);}}>Salvar e Testar</Button>
          </div>
        </div>
      </Modal>

      {/* Editar lançamento */}
      <Modal open={editModal!==null} onClose={()=>setEditModal(null)} title="Editar Lançamento">
        {editItem&&(
          <div className="space-y-4">
            <Input label="Descrição" defaultValue={editItem.desc}/>
            <div className="grid grid-cols-2 gap-3">
              <Input label="Valor (R$)" defaultValue={String(editItem.valor)}/>
              <Input label="Data" type="date"/>
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={()=>setEditModal(null)}>Cancelar</Button>
              <Button onClick={()=>{setEditModal(null);show("Lançamento atualizado! ✓");}}>Salvar</Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Novo lançamento */}
      <Modal open={novoLanc} onClose={()=>setNovoLanc(false)} title={tipoNovo==="entrada"?"Nova Entrada":"Nova Saída"}>
        <div className="space-y-4">
          <Input label="Descrição" placeholder="Ex: Mensalidade TechCorp"/>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Valor (R$)" placeholder="480"/>
            <Input label="Data" type="date"/>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 block mb-1">Categoria</label>
            <select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500 bg-white">
              {["Empresa","Taxa","Operacional","Marketing","RH","Outros"].map(c=><option key={c}>{c}</option>)}
            </select>
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="secondary" onClick={()=>setNovoLanc(false)}>Cancelar</Button>
            <Button onClick={()=>{setNovoLanc(false);show("Lançamento registrado! ✓");}}>Salvar</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
