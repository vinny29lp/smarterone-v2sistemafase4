"use client";
import { useState } from "react";
import { empresas } from "@/lib/mock-data";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { ArrowLeft, Plus, Download, Eye, Send, Key, Settings, FileText, Link2, ExternalLink, CheckCircle } from "lucide-react";

const docStatusBadge: Record<string,string> = { assinado:"green",enviado:"blue",pendente:"yellow",nao_gerado:"gray",gerado:"purple" };
const docStatusLabel: Record<string,string> = { assinado:"Assinado ✓",enviado:"Enviado",pendente:"Pendente",nao_gerado:"Não Gerado",gerado:"Gerado" };

const docsEmpresa = [
  { tipo:"Contrato de Prestação de Serviços", status:"assinado", data:"Jan/2025" },
  { tipo:"Aditivo Contratual", status:"nao_gerado", data:null },
  { tipo:"Proposta Comercial", status:"gerado", data:"Dez/2024" },
];

export default function EmpresasPage() {
  const [busca, setBusca] = useState("");
  const [detalhe, setDetalhe] = useState<string|null>(null);
  const [novaEmpresa, setNovaEmpresa] = useState(false);
  const [addAssinatura, setAddAssinatura] = useState(false);
  const [configAuth, setConfigAuth] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [apiSalva, setApiSalva] = useState(false);
  const [gerarContrato, setGerarContrato] = useState(false);
  const [assinaturas, setAssinaturas] = useState(docsEmpresa);
  const { show } = useToast();

  const linkPublico = "https://smarter.com.br/cadastro-empresa?ref=f1";
  const lista = empresas.filter(e => e.nome.toLowerCase().includes(busca.toLowerCase()) || e.setor.toLowerCase().includes(busca.toLowerCase()));
  const empresa = empresas.find(e => e.id === detalhe);

  const adicionarAssinatura = (nome: string, emails: string) => {
    setAssinaturas(p => [...p, { tipo: nome, status: "enviado", data: new Date().toLocaleDateString("pt-BR") }]);
    setAddAssinatura(false);
    show("Documento enviado para assinatura via Authentique! ✉️");
  };

  if (detalhe && empresa) {
    return (
      <div>
        <div className="flex items-center gap-3 mb-6">
          <Button variant="secondary" size="sm" onClick={()=>setDetalhe(null)}><ArrowLeft size={14}/> Voltar</Button>
          <h2 className="text-lg font-bold">{empresa.nome}</h2>
          <Badge variant={empresa.status==="ativa"?"green":"yellow"}>{empresa.status==="ativa"?"Ativa":"Atenção"}</Badge>
        </div>

        <div className="grid grid-cols-3 gap-5 mb-5">
          <Card className="col-span-2 p-5">
            <h3 className="text-sm font-bold text-slate-700 mb-4">🏢 Dados da Empresa</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[["CNPJ",empresa.cnpj],["Setor",empresa.setor],["Cidade",`${empresa.cidade}, ${empresa.uf}`],
                ["Responsável",empresa.responsavel],["E-mail",empresa.email],["Telefone",empresa.tel],
                ["Estagiários Ativos",String(empresa.estagiarios)],["Mensalidade","R$ 480,00/mês"]].map(([l,v])=>(
                <div key={l} className="flex flex-col gap-0.5 py-1.5 border-b border-slate-50">
                  <span className="text-xs text-slate-400 font-medium">{l}</span>
                  <span className="font-semibold text-slate-800">{v}</span>
                </div>
              ))}
            </div>
          </Card>
          <div className="space-y-3">
            <Card className="p-4">
              <p className="text-xs font-bold text-slate-500 mb-3">Ações Rápidas</p>
              <div className="space-y-2">
                <Button className="w-full justify-center" size="sm" onClick={()=>setGerarContrato(true)}><FileText size={13}/>Gerar Contrato Prestação</Button>
                <Button className="w-full justify-center" size="sm" onClick={()=>setAddAssinatura(true)}><Plus size={13}/>Add Assinatura</Button>
                <Button variant="secondary" className="w-full justify-center" size="sm" onClick={()=>setConfigAuth(true)}><Key size={13}/>Config Authentique</Button>
                <Button variant="secondary" className="w-full justify-center" size="sm" onClick={()=>show("WhatsApp aberto!")}><ExternalLink size={13}/>WhatsApp</Button>
              </div>
            </Card>
            <Card className="p-4">
              <p className="text-xs font-bold text-slate-500 mb-2">Financeiro</p>
              <div className="flex justify-between text-sm mb-1"><span>Mensalidade</span><span className="font-bold">R$ 480,00</span></div>
              <Badge variant={empresa.cobrancaStatus==="pago"?"green":"yellow"}>{empresa.cobrancaStatus==="pago"?"Em dia":"Pendente"}</Badge>
            </Card>
          </div>
        </div>

        {/* Assinaturas / Documentos */}
        {!apiSalva && (
          <div className="mb-4 flex items-center gap-3 p-3 bg-amber-50 border border-amber-200 rounded-xl">
            <Key size={15} className="text-amber-600 shrink-0"/>
            <p className="text-xs text-amber-700 flex-1">Configure o Authentique para enviar documentos para assinatura digital.</p>
            <Button size="sm" variant="yellow" onClick={()=>setConfigAuth(true)}><Settings size={12}/>Configurar API</Button>
          </div>
        )}
        {apiSalva && (
          <div className="mb-4 flex items-center gap-2 p-2 bg-emerald-50 border border-emerald-200 rounded-xl">
            <CheckCircle size={14} className="text-emerald-600"/>
            <p className="text-xs text-emerald-700 font-semibold">Authentique conectado ✓</p>
          </div>
        )}

        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-slate-700">📄 Documentos & Assinaturas</h3>
          <Button size="sm" onClick={()=>setAddAssinatura(true)}><Plus size={13}/>Add Assinatura</Button>
        </div>
        <Card>
          <table className="w-full">
            <thead><tr className="border-b border-slate-100">{["Documento","Status","Data","Ações"].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>)}</tr></thead>
            <tbody>
              {assinaturas.map((doc,i)=>(
                <tr key={i} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                  <td className="px-5 py-3 text-sm font-medium">{doc.tipo}</td>
                  <td className="px-5 py-3"><Badge variant={docStatusBadge[doc.status] as any}>{docStatusLabel[doc.status]}</Badge></td>
                  <td className="px-5 py-3 text-sm text-slate-400">{doc.data||"—"}</td>
                  <td className="px-5 py-3">
                    <div className="flex gap-1.5">
                      {doc.status==="nao_gerado" && <Button size="sm" onClick={()=>show(doc.tipo+" gerado!")}>Gerar</Button>}
                      {doc.status!=="nao_gerado" && <Button size="sm" variant="secondary" onClick={()=>show("Visualizando…")}><Eye size={12}/>Ver</Button>}
                      {(doc.status==="gerado"||doc.status==="pendente") && <Button size="sm" variant="secondary" onClick={()=>show("Enviado para assinatura! ✉️")}><Send size={12}/>Enviar</Button>}
                      {doc.status==="assinado" && <Button size="sm" variant="secondary" onClick={()=>show("Download iniciado!")}><Download size={12}/>Baixar</Button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        {/* Modal Config Authentique */}
        <Modal open={configAuth} onClose={()=>setConfigAuth(false)} title="Configurar Authentique — API de Assinaturas">
          <div className="space-y-4">
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-700">
              <p className="font-bold mb-1">Como obter sua chave de API:</p>
              <p>1. Acesse app.authentique.com.br → Configurações → API</p>
              <p>2. Gere uma nova chave e cole abaixo</p>
            </div>
            <Input label="Chave de API do Authentique" placeholder="auth_live_xxxxxxxxxxxxxxxxxxxx" value={apiKey} onChange={e=>setApiKey(e.target.value)}/>
            <Input label="Webhook URL (para receber notificações)" placeholder="https://api.smarter.com.br/webhooks/authentique"/>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={()=>setConfigAuth(false)}>Cancelar</Button>
              <Button onClick={()=>{setApiSalva(true);setConfigAuth(false);show("Authentique configurado! Assinaturas digitais ativadas. ✓");}}>Salvar e Ativar</Button>
            </div>
          </div>
        </Modal>

        {/* Modal Add Assinatura */}
        <Modal open={addAssinatura} onClose={()=>setAddAssinatura(false)} title="Adicionar Documento para Assinatura">
          <div className="space-y-4">
            <Input label="Nome do Documento" placeholder="Ex: Contrato de Prestação de Serviços"/>
            <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center cursor-pointer hover:border-blue-400 transition-colors" onClick={()=>show("Selecione o arquivo PDF…")}>
              <FileText size={24} className="mx-auto text-slate-300 mb-2"/>
              <p className="text-sm font-semibold text-slate-500">Clique para anexar o PDF</p>
              <p className="text-xs text-slate-400">até 10MB</p>
            </div>
            <Input label="E-mail do Responsável da Empresa" placeholder="responsavel@empresa.com.br"/>
            <Input label="Outros e-mails (opcional)" placeholder="rh@empresa.com, juridico@empresa.com"/>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={()=>setAddAssinatura(false)}>Cancelar</Button>
              <Button onClick={()=>adicionarAssinatura("Novo Documento","")}>Enviar para Assinatura</Button>
            </div>
          </div>
        </Modal>

        {/* Modal Gerar Contrato Prestação */}
        <Modal open={gerarContrato} onClose={()=>setGerarContrato(false)} title="Gerar Contrato de Prestação de Serviços" size="lg">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Input label="Número do Contrato" defaultValue={`CPS-2025-${String(Math.floor(Math.random()*900)+100)}`}/>
              <Input label="Data de Início" type="date"/>
              <Input label="Vigência (meses)" placeholder="12"/>
              <Input label="Valor Mensal (R$)" placeholder="480"/>
            </div>
            <Input label="Empresa Contratante" defaultValue={empresa.nome}/>
            <Input label="CNPJ" defaultValue={empresa.cnpj}/>
            <Input label="Responsável Legal" defaultValue={empresa.responsavel}/>
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Serviços Incluídos</label>
              <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-20 resize-none focus:outline-none focus:border-blue-500"
                defaultValue="Intermediação e gestão de contratos de estágio; recrutamento e seleção de estagiários; elaboração de TCE, Plano de Atividades e demais documentos legais; acompanhamento durante a vigência do estágio."/>
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={()=>setGerarContrato(false)}>Cancelar</Button>
              <Button onClick={()=>{setGerarContrato(false);show("Contrato de Prestação gerado! Enviando para assinatura… ✓");}}>Gerar e Enviar para Assinatura</Button>
            </div>
          </div>
        </Modal>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-slate-500">{empresas.length} empresas parceiras</p>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={()=>show("Link copiado! "+linkPublico)}><Link2 size={14}/>Link de Autocadastro</Button>
          <Button onClick={()=>setNovaEmpresa(true)}><Plus size={14}/>Nova Empresa</Button>
        </div>
      </div>
      <Card>
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <h2 className="font-bold">Empresas Parceiras</h2>
          <input className="px-3 py-2 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-500 w-56"
            placeholder="Buscar empresa…" value={busca} onChange={e=>setBusca(e.target.value)}/>
        </div>
        <table className="w-full">
          <thead><tr className="border-b border-slate-100">{["Empresa","Setor","Cidade","Responsável","Estagiários","Status",""].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>)}</tr></thead>
          <tbody>
            {lista.map(e=>(
              <tr key={e.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 cursor-pointer" onClick={()=>setDetalhe(e.id)}>
                <td className="px-5 py-3"><p className="text-sm font-semibold">{e.nome}</p><p className="text-xs text-slate-400">{e.cnpj}</p></td>
                <td className="px-5 py-3 text-sm">{e.setor}</td>
                <td className="px-5 py-3 text-sm">{e.cidade}, {e.uf}</td>
                <td className="px-5 py-3 text-sm">{e.responsavel}</td>
                <td className="px-5 py-3 text-sm font-medium text-center">{e.estagiarios}</td>
                <td className="px-5 py-3"><Badge variant={e.status==="ativa"?"green":"yellow"}>{e.status==="ativa"?"Ativa":"Atenção"}</Badge></td>
                <td className="px-5 py-3"><Button variant="secondary" size="sm" onClick={ev=>{ev.stopPropagation();setDetalhe(e.id);}}>Ver →</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Modal Nova Empresa */}
      <Modal open={novaEmpresa} onClose={()=>setNovaEmpresa(false)} title="Cadastrar Nova Empresa" size="xl">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2"><Input label="Razão Social *" placeholder="Nome completo da empresa"/></div>
          <Input label="CNPJ *" placeholder="00.000.000/0001-00"/>
          <Input label="Setor / Ramo" placeholder="Tecnologia, Saúde…"/>
          <div className="col-span-2"><Input label="Endereço" placeholder="Rua, número, complemento"/></div>
          <Input label="Cidade" placeholder="São Paulo"/>
          <Input label="Estado" placeholder="SP"/>
          <Input label="Nome do Responsável *" placeholder="Quem assina os documentos?"/>
          <Input label="Cargo" placeholder="RH, Diretor…"/>
          <Input label="E-mail *" placeholder="rh@empresa.com.br"/>
          <Input label="Telefone / WhatsApp *" placeholder="(11) 99999-9999"/>
        </div>
        <div className="flex gap-3 mt-5 justify-end">
          <Button variant="secondary" onClick={()=>setNovaEmpresa(false)}>Cancelar</Button>
          <Button onClick={()=>{setNovaEmpresa(false);show("Empresa cadastrada! ✓");}}>Salvar Empresa</Button>
        </div>
      </Modal>
    </div>
  );
}
