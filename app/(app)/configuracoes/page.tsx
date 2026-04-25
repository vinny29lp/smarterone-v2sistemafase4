
"use client";
import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { tiposDocumento } from "@/lib/mock-data";
import { Settings, Palette, FileText, Key } from "lucide-react";

const abas = ["Identidade Visual","Dados da Smarter","Templates de Documentos","API & Integrações"];

export default function ConfiguracoesPage() {
  const [aba, setAba] = useState("Identidade Visual");
  const [smarter, setSmarter] = useState({
    razaoSocial:"Smarter Estágios Agente de Integração Ltda.",
    cnpj:"XX.XXX.XXX/0001-XX",
    endereco:"Rua das Palmeiras, 200",
    bairro:"Centro",
    cidade:"São Paulo",
    estado:"SP",
    cep:"01000-000",
    telefone:"(11) 99000-0000",
    email:"contato@smarter.com.br",
    responsavel:"Diretor Executivo",
    banco:"Cora (403)",
    agencia:"0001",
    conta:"2463997-5",
    pix:"XX.XXX.XXX/0001-XX",
    taxaMensal:"200",
    taxaEstagiario:"13",
    foro:"São Paulo/SP",
  });
  const [apiKeys, setApiKeys] = useState({authentique:"",smtpHost:"smtp.gmail.com",smtpPort:"587",smtpUser:"",smtpPass:""});
  const [docConfig, setDocConfig] = useState(tiposDocumento.map(d=>({...d,ativo:true,exibirEmpresa:d.id!=="pt"&&d.id!=="cps",exibirEstudante:["rpb","rec","re","as"].includes(d.id)})));
  const { show } = useToast();
  const set = (k:string,v:string) => setSmarter(p=>({...p,[k]:v}));

  return (
    <div>
      <div className="flex gap-1 mb-5 bg-slate-100 rounded-xl p-1 w-fit">
        {abas.map(a=>(
          <button key={a} onClick={()=>setAba(a)} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${aba===a?"bg-white shadow text-[#0f2a5e]":"text-slate-500 hover:text-slate-700"}`}>{a}</button>
        ))}
      </div>

      {aba==="Identidade Visual"&&(
        <div className="grid grid-cols-2 gap-5">
          <Card className="p-5">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-2"><Palette size={14}/>Logo para Documentos</h3>
            <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center cursor-pointer hover:border-blue-400 transition-colors mb-4" onClick={()=>{
              const inp=document.createElement("input");inp.type="file";inp.accept="image/*";
              inp.onchange=(e:any)=>{
                const f=e.target.files[0]; if(!f)return;
                const reader=new FileReader();
                reader.onload=(ev)=>{ (window as any)._logoSmarter=ev.target?.result as string; show("Logo carregada! Salve para confirmar. ✓"); };
                reader.readAsDataURL(f);
              }; inp.click();
            }}>
              <div className="text-4xl mb-2">🏷️</div>
              <p className="text-sm font-semibold text-slate-500">Clique para fazer upload da logo</p>
              <p className="text-xs text-slate-400 mt-1">PNG ou SVG — recomendado 300x80px</p>
            </div>
            <div className="p-4 bg-[#0f2a5e] rounded-xl text-center mb-4">
              <p className="text-white font-black text-lg">S Smarter Estagios</p>
              <p className="text-[#f5c400] text-xs">Aprenda e Conquiste o Mundo</p>
            </div>
            <Button className="w-full justify-center" onClick={()=>show("Logo salva! Sera exibida em todos os documentos. ✓")}>Salvar Logo</Button>
          </Card>
          <Card className="p-5">
            <h3 className="text-sm font-bold mb-4">🎨 Cores dos Documentos</h3>
            <div className="space-y-3">
              {[["Cor Principal","#0f2a5e"],["Cor de Destaque","#f5c400"],["Cor do Texto","#1a1a1a"]].map(([l,v])=>(
                <div key={l} className="flex items-center gap-3">
                  <label className="text-sm flex-1">{l}</label>
                  <div className="w-8 h-8 rounded-xl border border-slate-200" style={{background:v}}/>
                  <input type="color" defaultValue={v} className="w-10 h-8 rounded cursor-pointer border border-slate-200"/>
                </div>
              ))}
            </div>
            <div className="mt-4">
              <label className="text-xs font-bold text-slate-600 block mb-1">Fonte dos Documentos</label>
              <select className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-500 bg-white">
                {["Arial (padrão)","Times New Roman","Helvetica","Calibri"].map(f=><option key={f}>{f}</option>)}
              </select>
            </div>
            <div className="mt-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4"/>
                <span className="text-sm">Exibir marca d'água nos documentos</span>
              </label>
            </div>
            <Button className="w-full justify-center mt-4" onClick={()=>show("Configurações visuais salvas! ✓")}>Salvar Cores</Button>
          </Card>
        </div>
      )}

      {aba==="Dados da Smarter"&&(
        <div className="grid grid-cols-2 gap-5">
          <Card className="p-5">
            <h3 className="text-sm font-bold mb-4">🏢 Dados da Empresa</h3>
            <div className="space-y-3">
              <Input label="Razão Social" value={smarter.razaoSocial} onChange={e=>set("razaoSocial",e.target.value)}/>
              <Input label="CNPJ" value={smarter.cnpj} onChange={e=>set("cnpj",e.target.value)}/>
              <Input label="Endereço" value={smarter.endereco} onChange={e=>set("endereco",e.target.value)}/>
              <div className="grid grid-cols-3 gap-2">
                <Input label="Cidade" value={smarter.cidade} onChange={e=>set("cidade",e.target.value)}/>
                <Input label="UF" value={smarter.estado} onChange={e=>set("estado",e.target.value)}/>
                <Input label="CEP" value={smarter.cep} onChange={e=>set("cep",e.target.value)}/>
              </div>
              <Input label="Telefone" value={smarter.telefone} onChange={e=>set("telefone",e.target.value)}/>
              <Input label="E-mail" value={smarter.email} onChange={e=>set("email",e.target.value)}/>
              <Input label="Responsável Legal" value={smarter.responsavel} onChange={e=>set("responsavel",e.target.value)}/>
              <Input label="Foro (cidade para contratos)" value={smarter.foro} onChange={e=>set("foro",e.target.value)}/>
            </div>
          </Card>
          <div className="space-y-5">
            <Card className="p-5">
              <h3 className="text-sm font-bold mb-4">💳 Dados Financeiros</h3>
              <div className="space-y-3">
                <Input label="Banco" value={smarter.banco} onChange={e=>set("banco",e.target.value)}/>
                <div className="grid grid-cols-2 gap-2">
                  <Input label="Agência" value={smarter.agencia} onChange={e=>set("agencia",e.target.value)}/>
                  <Input label="Conta" value={smarter.conta} onChange={e=>set("conta",e.target.value)}/>
                </div>
                <Input label="Chave Pix" value={smarter.pix} onChange={e=>set("pix",e.target.value)}/>
                <div className="grid grid-cols-2 gap-2">
                  <Input label="Taxa Mensal (R$)" value={smarter.taxaMensal} onChange={e=>set("taxaMensal",e.target.value)}/>
                  <Input label="Taxa/Estagiário (R$)" value={smarter.taxaEstagiario} onChange={e=>set("taxaEstagiario",e.target.value)}/>
                </div>
              </div>
            </Card>
            <Button className="w-full justify-center" onClick={()=>show("Dados da Smarter salvos! ✓")}>Salvar Dados</Button>
          </div>
        </div>
      )}

      {aba==="Templates de Documentos"&&(
        <Card>
          <div className="p-5 border-b border-slate-100">
            <h3 className="font-bold text-slate-800">Configuração dos Templates</h3>
            <p className="text-xs text-slate-400 mt-1">Configure quais documentos aparecem, quem pode ver e quais assinantes são obrigatórios.</p>
          </div>
          <table className="w-full">
            <thead><tr className="border-b border-slate-100">{["Documento","Sigla","Obrigatório","Ativo","Empresa vê","Estudante vê","Assinantes"].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-4 py-3">{h}</th>)}</tr></thead>
            <tbody>
              {docConfig.map((d,i)=>(
                <tr key={d.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                  <td className="px-4 py-3 text-sm font-medium">{d.titulo}</td>
                  <td className="px-4 py-3"><Badge variant="gray">{d.sigla}</Badge></td>
                  <td className="px-4 py-3"><Badge variant={d.obrigatorio?"red":"gray"}>{d.obrigatorio?"Sim":"Não"}</Badge></td>
                  <td className="px-4 py-3">
                    <button onClick={()=>setDocConfig(p=>p.map((x,j)=>j===i?{...x,ativo:!x.ativo}:x))} className={`w-10 h-5 rounded-full transition-all ${d.ativo?"bg-emerald-500":"bg-slate-200"}`}>
                      <div className={`w-4 h-4 bg-white rounded-full transition-all mx-0.5 ${d.ativo?"translate-x-5":""}`}/>
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={()=>setDocConfig(p=>p.map((x,j)=>j===i?{...x,exibirEmpresa:!x.exibirEmpresa}:x))} className={`w-10 h-5 rounded-full transition-all ${d.exibirEmpresa?"bg-blue-500":"bg-slate-200"}`}>
                      <div className={`w-4 h-4 bg-white rounded-full transition-all mx-0.5 ${d.exibirEmpresa?"translate-x-5":""}`}/>
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={()=>setDocConfig(p=>p.map((x,j)=>j===i?{...x,exibirEstudante:!x.exibirEstudante}:x))} className={`w-10 h-5 rounded-full transition-all ${d.exibirEstudante?"bg-violet-500":"bg-slate-200"}`}>
                      <div className={`w-4 h-4 bg-white rounded-full transition-all mx-0.5 ${d.exibirEstudante?"translate-x-5":""}`}/>
                    </button>
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-400">{d.assinantes.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="p-4 border-t border-slate-100">
            <Button onClick={()=>show("Templates configurados! ✓")}>Salvar Configurações</Button>
          </div>
        </Card>
      )}

      {aba==="API & Integrações"&&(
        <div className="grid grid-cols-2 gap-5">
          <Card className="p-5">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-2"><Key size={14}/>Authentique — Assinatura Digital</h3>
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-700 mb-4">
              Acesse app.authentique.com.br → Configurações → API para gerar sua chave.
            </div>
            <div className="space-y-3">
              <Input label="Chave de API" placeholder="auth_live_xxxxxxxxxxxx" value={apiKeys.authentique} onChange={e=>setApiKeys(p=>({...p,authentique:e.target.value}))}/>
              <Input label="Webhook URL" placeholder="https://api.smarter.com.br/webhooks/authentique"/>
            </div>
            <Button className="w-full justify-center mt-4" onClick={()=>show("Authentique configurado! ✓")}>Salvar e Testar</Button>
          </Card>
          <Card className="p-5">
            <h3 className="text-sm font-bold mb-4 flex items-center gap-2"><Settings size={14}/>Envio de E-mails (SMTP)</h3>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <Input label="Servidor SMTP" value={apiKeys.smtpHost} onChange={e=>setApiKeys(p=>({...p,smtpHost:e.target.value}))} placeholder="smtp.gmail.com"/>
                <Input label="Porta" value={apiKeys.smtpPort} onChange={e=>setApiKeys(p=>({...p,smtpPort:e.target.value}))} placeholder="587"/>
              </div>
              <Input label="Usuário / E-mail" value={apiKeys.smtpUser} onChange={e=>setApiKeys(p=>({...p,smtpUser:e.target.value}))} placeholder="email@gmail.com"/>
              <Input label="Senha / App Password" value={apiKeys.smtpPass} onChange={e=>setApiKeys(p=>({...p,smtpPass:e.target.value}))} placeholder="Senha de aplicativo"/>
            </div>
            <Button className="w-full justify-center mt-4" onClick={()=>{show("Testando conexão SMTP…");setTimeout(()=>show("E-mail configurado! ✓"),1000);}}>Salvar e Testar Conexão</Button>
          </Card>
        </div>
      )}
    </div>
  );
}
