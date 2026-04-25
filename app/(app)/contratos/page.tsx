
"use client";
import { useState } from "react";
import { contratos, tiposDocumento, contratoCompleto } from "@/lib/mock-data";
import { gerarTCE, gerarReciboBolsa, gerarRescisao, gerarReciboRescisao, gerarTermoRecesso, gerarTermoRealizacao, gerarTermoAditivo, gerarContratoPrestacao, validarTCE, DOC_CSS } from "@/lib/documents";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { Search, Plus, Download, Eye, Power, PowerOff, ArrowLeft, FileText, ChevronRight, Send, Edit2, CheckCircle, AlertTriangle, Clock, X } from "lucide-react";

const STATUS_BADGE: Record<string,string> = { ativo:"green",pendente:"yellow",encerrado:"gray",suspenso:"red",vencido:"red",aguardando_assinatura:"blue" };
const STATUS_LABEL: Record<string,string> = { ativo:"Ativo",pendente:"Pendente",encerrado:"Encerrado",suspenso:"Suspenso",vencido:"Vencido",aguardando_assinatura:"Aguard. Assinatura" };

type DocStatus = "nao_gerado"|"rascunho"|"gerado"|"enviado_assinatura"|"aguardando_assinatura"|"assinado"|"cancelado";
const DOC_STATUS_BADGE: Record<DocStatus,string> = { nao_gerado:"gray",rascunho:"yellow",gerado:"purple",enviado_assinatura:"blue",aguardando_assinatura:"blue",assinado:"green",cancelado:"red" };
const DOC_STATUS_LABEL: Record<DocStatus,string> = { nao_gerado:"Não Gerado",rascunho:"Rascunho",gerado:"Gerado",enviado_assinatura:"Enviado",aguardando_assinatura:"Aguardando",assinado:"Assinado ✓",cancelado:"Cancelado" };

const docsTipos = tiposDocumento;
const SEGURO = { apólice:"212709/M-65358303000126", seguradora:"PORTO SEGURO S.A" };

export default function ContratosPage() {
  const [busca, setBusca] = useState("");
  const [filtroStatus, setFiltroStatus] = useState("");
  const [detalhe, setDetalhe] = useState<string|null>(null);
  const [novoModal, setNovoModal] = useState(false);
  const [etapaForm, setEtapaForm] = useState(1);
  const [items, setItems] = useState<any[]>(contratos.map(c=>({...c,termino:(c as any).fim||"—",status:c.status as string})));
  const [docStatus, setDocStatus] = useState<Record<string,DocStatus>>({});
  const [docAtual, setDocAtual] = useState<string|null>(null);
  const [previewHtml, setPreviewHtml] = useState<string|null>(null);
  const [assinaturaModal, setAssinaturaModal] = useState<string|null>(null);
  const [avaliacaoModal, setAvaliacaoModal] = useState(false);
  const [aditivo, setAditivo] = useState({clausula:"",descricao:"",vigencia:""});
  const [rescisao, setRescisao] = useState({ultimoDia:"",motivo:"",dias:25,meses:35,descontos:0});
  const [recesso, setRecesso] = useState({dias:30,inicio:"",fim:"",periodo:""});
  const [realizacao, setRealizacao] = useState({chTotal:1524,desempenho:"muito bom"});
  const [mesReferencia, setMesReferencia] = useState("Abril/2025");
  const [valorCPS, setValorCPS] = useState(200);
  const [avaliacaoForm, setAvaliacaoForm] = useState<Record<string,string>>({});
  const [alertas, setAlertas] = useState<string[]>([]);
  const [alertasModal, setAlertasModal] = useState(false);

  // Form novo contrato
  const [form, setForm] = useState({
    numero:"",bolsa:"",dataInicio:"",dataFim:"",beneficios:"",valorEmpresa:"",vencimento:"5",
    estudanteId:"",empresaId:"",estado:"",cidade:"",atividades:"",
    chDiaria:"6",chSemanal:"30",diasSemana:"Segunda a Sexta",horarioInicio:"08:00",horarioFim:"14:00",intervalo:"60",
    supervisorNome:"",supervisorCargo:"",supervisorEmail:"",supervisorTel:"",supervisorAssina:false,
    coordNome:"",coordCargo:"",coordEmail:"",coordTel:"",
    numeroSeguro:SEGURO.apólice,seguradora:SEGURO.seguradora,
  });

  const { show } = useToast();
  const setF = (k:string,v:any) => setForm(p=>({...p,[k]:v}));
  const getDocStatus = (contratoId:string, docId:string): DocStatus => docStatus[`${contratoId}-${docId}`] || "nao_gerado";
  const setDocSt = (contratoId:string, docId:string, st:DocStatus) => setDocStatus(p=>({...p,[`${contratoId}-${docId}`]:st}));

  const lista = items.filter(c=>{
    const q = busca.toLowerCase();
    const m = !busca||c.estudante.toLowerCase().includes(q)||c.empresa.toLowerCase().includes(q)||c.curso.toLowerCase().includes(q);
    const s = !filtroStatus||c.status===filtroStatus;
    return m&&s;
  });

  const toggleStatus = (id:string) => {
    setItems(p=>p.map(c=>c.id===id?{...c,status:c.status==="ativo"?"suspenso":"ativo"}:c));
    show("Status atualizado!");
  };

  // Gerar documento
  const gerarDoc = (docId: string) => {
    const cd = contratoCompleto;
    let html = "";
    if (docId==="tce") {
      const erros = validarTCE(cd as any);
      if (erros.length>0) { setAlertas(erros); setAlertasModal(true); return; }
      html = gerarTCE(cd as any);
    } else if (docId==="pe") html = gerarTCE(cd as any); // Plano incluso no TCE (pag 2)
    else if (docId==="rpb") html = gerarReciboBolsa(cd as any, mesReferencia);
    else if (docId==="tr") html = gerarRescisao(cd as any, rescisao.ultimoDia||"—", rescisao.motivo);
    else if (docId==="rr") html = gerarReciboRescisao(cd as any, rescisao.dias, rescisao.meses/12, rescisao.descontos);
    else if (docId==="rec") html = gerarTermoRecesso(cd as any, recesso.dias, recesso.inicio, recesso.fim, recesso.periodo);
    else if (docId==="re") html = gerarTermoRealizacao(cd as any, realizacao.chTotal, realizacao.desempenho);
    else if (docId==="ta") html = gerarTermoAditivo(cd as any, aditivo.clausula, aditivo.descricao, aditivo.vigencia);
    else if (docId==="cps") html = gerarContratoPrestacao(cd as any, valorCPS, cd.dataAssinatura);
    else html = `<div class="doc-smarter"><div class="doc-header"><div class="doc-title">DOCUMENTO EM PREPARAÇÃO</div></div><p>Template em implementação.</p></div>`;
    const fullHtml = `<style>${DOC_CSS}</style>${html}`;
    setPreviewHtml(fullHtml);
    if (detalhe) setDocSt(detalhe, docId, "gerado");
    // Store for download
    (window as any)._lastDocHtml = fullHtml;
    (window as any)._lastDocId = docId;
  };

  const enviarAssinatura = (docId:string) => {
    if (detalhe) setDocSt(detalhe, docId, "aguardando_assinatura");
    setAssinaturaModal(null);
    show("Documento enviado para assinatura! Partes notificadas. ✉️");
  };

  const marcarAssinado = (docId:string) => {
    if (detalhe) setDocSt(detalhe, docId, "assinado");
    show("Documento marcado como assinado! ✓");
  };

  const contrato = items.find(c=>c.id===detalhe);
  const docInfo = docsTipos.find(d=>d.id===docAtual);

  // ── AVALIAÇÃO SEMESTRAL ─────────────────────────────────────
  const criterios = {
    interpessoais: ["Relacionamento com superiores","Relacionamento com orientador(es) na empresa","Relacionamento com colegas","Relacionamento com demais colaboradores"],
    pessoais: ["Assiduidade","Disciplina","Sociabilidade e desembaraço","Cooperação","Responsabilidade","Merecimento de confiança"],
    tecnicos: ["Rendimento","Facilidade de compreensão","Conhecimentos teóricos","Interesse","Organização e método no trabalho","Criatividade"],
  };
  const escala = ["Fraco","Regular","Bom","Muito Bom","Excelente"];

  if (detalhe && contrato) {
    // Alertas de pendências
    const pendencias: string[] = [];
    if (getDocStatus(detalhe,"pe")==="nao_gerado") pendencias.push("📋 Plano de Estágio ainda não foi gerado.");
    if (getDocStatus(detalhe,"tce")==="aguardando_assinatura") pendencias.push("✍️ TCE aguardando assinatura da Instituição de Ensino.");
    const diasFim = contrato.termino && contrato.termino!=="—" ? Math.ceil((new Date(contrato.termino.split("/").reverse().join("-")).getTime()-Date.now())/(86400000)) : null;
    if (diasFim && diasFim>0 && diasFim<=30) pendencias.push(`⏰ Avaliação semestral vence em ${diasFim} dias.`);

    return (
      <div>
        {/* Preview modal */}
        {previewHtml&&(
          <div className="fixed inset-0 bg-black/60 z-50 flex items-start justify-center overflow-y-auto py-8">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl mx-4">
              <div className="flex items-center justify-between p-4 border-b">
                <h2 className="font-bold">Visualizar Documento</h2>
                <div className="flex gap-2">
                  <Button size="sm" onClick={()=>{
                    const html=(window as any)._lastDocHtml||"";
                    const id=(window as any)._lastDocId||"documento";
                    const blob=new Blob([html],{type:"text/html"});
                    const url=URL.createObjectURL(blob);
                    const a=document.createElement("a");a.href=url;a.download=id+"-smarter.html";a.click();URL.revokeObjectURL(url);
                    show("Arquivo baixado! Abra no navegador e imprima como PDF (Ctrl+P). ✓");
                  }}><Download size={13}/>Baixar HTML</Button>
                  <button onClick={()=>setPreviewHtml(null)} className="p-2 hover:bg-slate-100 rounded-xl"><X size={16}/></button>
                </div>
              </div>
              <div className="p-6 overflow-auto max-h-[75vh]" dangerouslySetInnerHTML={{__html:previewHtml}}/>
            </div>
          </div>
        )}

        <div className="flex items-center gap-3 mb-5">
          <Button variant="secondary" size="sm" onClick={()=>setDetalhe(null)}><ArrowLeft size={14}/> Voltar</Button>
          <div>
            <h2 className="text-lg font-bold">{contrato.estudante} — {contrato.empresa}</h2>
            <p className="text-xs text-slate-400">Nº {contrato.numero||contrato.id} • Início: {contrato.inicio} • Término: {contrato.termino}</p>
          </div>
          <Badge variant={(STATUS_BADGE[contrato.status]||"gray") as any}>{STATUS_LABEL[contrato.status]||contrato.status}</Badge>
          <div className="ml-auto flex gap-2">
            <Button variant={contrato.status==="ativo"?"danger":"primary"} size="sm" onClick={()=>toggleStatus(contrato.id)}>
              {contrato.status==="ativo"?<><PowerOff size={13}/>Suspender</>:<><Power size={13}/>Reativar</>}
            </Button>
          </div>
        </div>

        {/* Alertas de pendências */}
        {pendencias.length>0&&(
          <div className="mb-4 space-y-2">
            {pendencias.map((p,i)=>(
              <div key={i} className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
                <AlertTriangle size={14} className="flex-shrink-0"/>{p}
              </div>
            ))}
          </div>
        )}

        {/* Dados rápidos */}
        <div className="grid grid-cols-4 gap-3 mb-5">
          {[
            ["Bolsa","R$ "+contrato.bolsa.toLocaleString("pt-BR")],
            ["Início",contrato.inicio],
            ["Término",contrato.termino],
            ["Documentos",`${Object.values(docStatus).filter((_,i)=>Object.keys(docStatus)[i].startsWith(detalhe)).filter(s=>s==="assinado").length}/${docsTipos.length} assinados`],
          ].map(([l,v])=>(
            <Card key={l} className="p-4"><p className="text-xs text-slate-400">{l}</p><p className="font-black text-sm mt-1">{v}</p></Card>
          ))}
        </div>

        {/* Módulo de documentos */}
        <h3 className="text-sm font-bold text-slate-700 mb-3">📄 Documentos do Estágio</h3>
        <div className="grid grid-cols-1 gap-3 mb-5">
          {docsTipos.map(doc=>{
            const st = getDocStatus(detalhe, doc.id);
            const gerado = st!=="nao_gerado"&&st!=="cancelado";
            return (
              <Card key={doc.id} className="p-4">
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-sm font-bold text-slate-800">{doc.titulo}</p>
                      {doc.obrigatorio&&<span className="text-[10px] text-red-500 font-bold bg-red-50 px-1.5 py-0.5 rounded">OBRIGATÓRIO</span>}
                    </div>
                    <p className="text-xs text-slate-400">{doc.descricao}</p>
                    <p className="text-xs text-slate-300 mt-0.5">Assinantes: {doc.assinantes.join(", ")}</p>
                  </div>
                  <Badge variant={DOC_STATUS_BADGE[st] as any}>{DOC_STATUS_LABEL[st]}</Badge>
                  <div className="flex gap-1.5 flex-wrap justify-end">
                    {/* Gerar / Ações especiais */}
                    {doc.id==="rpb"&&(
                      <Button size="sm" variant="secondary" onClick={()=>setDocAtual("rpb_config")}>Mês Ref.</Button>
                    )}
                    {doc.id==="tr"||doc.id==="rr"?(
                      <Button size="sm" variant="secondary" onClick={()=>setDocAtual(doc.id+"_config")}>Dados</Button>
                    ):null}
                    {doc.id==="ta"&&(
                      <Button size="sm" variant="secondary" onClick={()=>setDocAtual("ta_config")}>Dados</Button>
                    )}
                    {doc.id==="cps"&&(
                      <Button size="sm" variant="secondary" onClick={()=>setDocAtual("cps_config")}>Configurar</Button>
                    )}
                    {doc.id==="rec"&&(
                      <Button size="sm" variant="secondary" onClick={()=>setDocAtual("rec_config")}>Dados</Button>
                    )}
                    {doc.id==="re"&&(
                      <Button size="sm" variant="secondary" onClick={()=>setDocAtual("re_config")}>Dados</Button>
                    )}
                    {doc.id!=="as"&&(
                      <Button size="sm" onClick={()=>gerarDoc(doc.id)}><FileText size={12}/>{gerado?"Regerar":"Gerar"}</Button>
                    )}
                    {doc.id==="as"&&(
                      <Button size="sm" onClick={()=>setAvaliacaoModal(true)}>📋 Avaliação Online</Button>
                    )}
                    {gerado&&<Button size="sm" variant="secondary" onClick={()=>gerarDoc(doc.id)}><Eye size={12}/>Ver</Button>}
                    {gerado&&st!=="assinado"&&(
                      <Button size="sm" variant="secondary" onClick={()=>setAssinaturaModal(doc.id)}><Send size={12}/>Assinar</Button>
                    )}
                    {st==="aguardando_assinatura"&&(
                      <Button size="sm" variant="secondary" onClick={()=>marcarAssinado(doc.id)}><CheckCircle size={12}/>Marcar Assinado</Button>
                    )}
                    {gerado&&<Button size="sm" variant="secondary" onClick={()=>{gerarDoc(doc.id);}}><Download size={12}/>Baixar</Button>}
                    {st==="assinado"&&<Button size="sm" variant="secondary" onClick={()=>{gerarDoc(doc.id);show("Documento assinado baixado! ✓");}} >⬇️ Assinado</Button>}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* ── Modais de configuração de documento ── */}

        {/* Config Recibo de Bolsa */}
        <Modal open={docAtual==="rpb_config"} onClose={()=>setDocAtual(null)} title="Recibo de Bolsa — Mês de Referência">
          <div className="space-y-4">
            <Input label="Mês de Referência" placeholder="Ex: Abril/2025" value={mesReferencia} onChange={e=>setMesReferencia(e.target.value)}/>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={()=>setDocAtual(null)}>Cancelar</Button>
              <Button onClick={()=>{setDocAtual(null);gerarDoc("rpb");}}>Gerar Recibo</Button>
            </div>
          </div>
        </Modal>

        {/* Config Rescisão */}
        <Modal open={docAtual==="tr_config"||docAtual==="rr_config"} onClose={()=>setDocAtual(null)} title="Dados da Rescisão">
          <div className="space-y-4">
            <Input label="Último dia de Estágio" type="date" value={rescisao.ultimoDia} onChange={e=>setRescisao(p=>({...p,ultimoDia:e.target.value}))}/>
            <Input label="Motivo da Rescisão" placeholder="Ex: Conclusão do curso, pedido do estagiário…" value={rescisao.motivo} onChange={e=>setRescisao(p=>({...p,motivo:e.target.value}))}/>
            <div className="grid grid-cols-3 gap-3">
              <Input label="Dias de Bolsa" type="number" value={String(rescisao.dias)} onChange={e=>setRescisao(p=>({...p,dias:parseInt(e.target.value)||0}))}/>
              <Input label="Meses/12 Recesso" type="number" value={String(rescisao.meses)} onChange={e=>setRescisao(p=>({...p,meses:parseInt(e.target.value)||0}))}/>
              <Input label="Descontos (R$)" type="number" value={String(rescisao.descontos)} onChange={e=>setRescisao(p=>({...p,descontos:parseFloat(e.target.value)||0}))}/>
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={()=>setDocAtual(null)}>Cancelar</Button>
              <Button onClick={()=>{const t=docAtual?.replace("_config","") as string;setDocAtual(null);gerarDoc(t);}}>Gerar Documento</Button>
            </div>
          </div>
        </Modal>

        {/* Config Recesso */}
        <Modal open={docAtual==="rec_config"} onClose={()=>setDocAtual(null)} title="Dados do Recesso Remunerado">
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-3">
              <Input label="Dias de Recesso" type="number" value={String(recesso.dias)} onChange={e=>setRecesso(p=>({...p,dias:parseInt(e.target.value)||30}))}/>
              <Input label="Início" type="date" value={recesso.inicio} onChange={e=>setRecesso(p=>({...p,inicio:e.target.value}))}/>
              <Input label="Fim" type="date" value={recesso.fim} onChange={e=>setRecesso(p=>({...p,fim:e.target.value}))}/>
            </div>
            <Input label="Período Aquisitivo (ex: 15/01/2025 até 15/01/2026)" value={recesso.periodo} onChange={e=>setRecesso(p=>({...p,periodo:e.target.value}))}/>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={()=>setDocAtual(null)}>Cancelar</Button>
              <Button onClick={()=>{setDocAtual(null);gerarDoc("rec");}}>Gerar Termo de Recesso</Button>
            </div>
          </div>
        </Modal>

        {/* Config Realização */}
        <Modal open={docAtual==="re_config"} onClose={()=>setDocAtual(null)} title="Dados do Termo de Realização">
          <div className="space-y-4">
            <Input label="Carga Horária Total (horas)" type="number" value={String(realizacao.chTotal)} onChange={e=>setRealizacao(p=>({...p,chTotal:parseInt(e.target.value)||0}))}/>
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Avaliação de Desempenho</label>
              <select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500 bg-white" value={realizacao.desempenho} onChange={e=>setRealizacao(p=>({...p,desempenho:e.target.value}))}>
                {["fraco","regular","bom","muito bom","excelente"].map(o=><option key={o}>{o}</option>)}
              </select>
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={()=>setDocAtual(null)}>Cancelar</Button>
              <Button onClick={()=>{setDocAtual(null);gerarDoc("re");}}>Gerar Termo</Button>
            </div>
          </div>
        </Modal>

        {/* Config Termo Aditivo */}
        <Modal open={docAtual==="ta_config"} onClose={()=>setDocAtual(null)} title="Dados do Termo Aditivo">
          <div className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Cláusula Alterada</label>
              <select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500 bg-white" value={aditivo.clausula} onChange={e=>setAditivo(p=>({...p,clausula:e.target.value}))}>
                {["Prazo/Vigência","Valor da Bolsa","Carga Horária","Atividades","Supervisor","Local","Benefícios"].map(o=><option key={o}>{o}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Descrição da Alteração</label>
              <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-24 resize-none focus:outline-none focus:border-blue-500" placeholder="Descreva o que está sendo alterado…" value={aditivo.descricao} onChange={e=>setAditivo(p=>({...p,descricao:e.target.value}))}/>
            </div>
            <Input label="Nova Vigência (se aplicável)" placeholder="Ex: 15/01/2025 a 15/07/2025" value={aditivo.vigencia} onChange={e=>setAditivo(p=>({...p,vigencia:e.target.value}))}/>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={()=>setDocAtual(null)}>Cancelar</Button>
              <Button onClick={()=>{setDocAtual(null);gerarDoc("ta");}}>Gerar Termo Aditivo</Button>
            </div>
          </div>
        </Modal>

        {/* Config Contrato Prestação */}
        <Modal open={docAtual==="cps_config"} onClose={()=>setDocAtual(null)} title="Contrato de Prestação de Serviços">
          <div className="space-y-4">
            <Input label="Valor Mensal por Estagiário (R$)" type="number" value={String(valorCPS)} onChange={e=>setValorCPS(parseFloat(e.target.value)||200)}/>
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={()=>setDocAtual(null)}>Cancelar</Button>
              <Button onClick={()=>{setDocAtual(null);gerarDoc("cps");}}>Gerar Contrato</Button>
            </div>
          </div>
        </Modal>

        {/* Modal Enviar para Assinatura */}
        <Modal open={assinaturaModal!==null} onClose={()=>setAssinaturaModal(null)} title="Enviar para Assinatura Digital">
          {assinaturaModal&&(()=>{
            const d = docsTipos.find(x=>x.id===assinaturaModal);
            return (
              <div className="space-y-4">
                <p className="text-sm text-slate-500">Documento: <strong>{d?.titulo}</strong></p>
                <div className="space-y-2">
                  <p className="text-xs font-bold text-slate-600">Partes assinantes:</p>
                  {(d?.assinantes||[]).map(a=>(
                    <div key={a} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                      <div>
                        <p className="text-sm font-semibold">{a}</p>
                        <p className="text-xs text-slate-400">
                          {a==="Estagiário"?contratoCompleto.estudante.email:
                           a==="Empresa"?contratoCompleto.empresa.email:
                           a==="IES"?contratoCompleto.instituicao.email:
                           contratoCompleto.smarter.email}
                        </p>
                      </div>
                      <CheckCircle size={16} className="text-emerald-500"/>
                    </div>
                  ))}
                </div>
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-700">
                  🔐 Será enviado via Authentique. Configure a chave de API em Assinaturas → Configurações.
                </div>
                <div className="flex gap-3 justify-end">
                  <Button variant="secondary" onClick={()=>setAssinaturaModal(null)}>Cancelar</Button>
                  <Button onClick={()=>enviarAssinatura(assinaturaModal!)}>Confirmar Envio ✉️</Button>
                </div>
              </div>
            );
          })()}
        </Modal>

        {/* Alertas de validação */}
        <Modal open={alertasModal} onClose={()=>setAlertasModal(false)} title="⚠️ Validação do TCE — Lei 11.788/2008">
          <div className="space-y-3">
            {alertas.map((a,i)=>(
              <div key={i} className="flex items-start gap-2 p-3 bg-amber-50 border border-amber-200 rounded-xl">
                <AlertTriangle size={14} className="text-amber-600 flex-shrink-0 mt-0.5"/>
                <p className="text-sm text-amber-800">{a}</p>
              </div>
            ))}
            <p className="text-xs text-slate-500">Corrija os campos indicados antes de gerar o TCE.</p>
            <Button className="w-full justify-center" onClick={()=>setAlertasModal(false)}>Entendido</Button>
          </div>
        </Modal>

        {/* Avaliação Semestral Online */}
        <Modal open={avaliacaoModal} onClose={()=>setAvaliacaoModal(false)} title="Avaliação Semestral do Estagiário" size="xl">
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-3 p-3 bg-slate-50 rounded-xl text-sm">
              <div>
                <div className="flex gap-4 mb-2">
                  <label className="flex items-center gap-1"><input type="checkbox" className="w-4 h-4"/> Estágio Obrigatório</label>
                  <label className="flex items-center gap-1"><input type="checkbox" className="w-4 h-4" defaultChecked/> Estágio Não Obrigatório</label>
                </div>
                <p><strong>Estagiário(a):</strong> {contratoCompleto.estudante.nome}</p>
                <p><strong>Curso:</strong> {contratoCompleto.estudante.curso}</p>
              </div>
              <div>
                <p><strong>Empresa:</strong> {contratoCompleto.empresa.razaoSocial}</p>
                <p><strong>Avaliador:</strong> {contratoCompleto.empresa.supervisor}</p>
                <p><strong>Cargo:</strong> {contratoCompleto.empresa.cargoSupervisor}</p>
              </div>
            </div>

            {Object.entries(criterios).map(([secao, items])=>(
              <div key={secao}>
                <h4 className="text-sm font-bold text-slate-700 mb-2 uppercase">
                  {secao==="interpessoais"?"1.1 — Aspectos Interpessoais":secao==="pessoais"?"1.2 — Aspectos Pessoais":"1.3 — Aspectos Técnicos Profissionais"}
                </h4>
                <table className="w-full text-xs border-collapse">
                  <thead><tr className="bg-[#0f2a5e] text-white">
                    <th className="p-2 text-left">Critério</th>
                    {escala.map(e=><th key={e} className="p-2 text-center w-16">{e}</th>)}
                  </tr></thead>
                  <tbody>
                    {items.map((item,i)=>(
                      <tr key={i} className={i%2===0?"bg-white":"bg-slate-50"}>
                        <td className="p-2 border border-slate-100">{item}</td>
                        {escala.map(e=>(
                          <td key={e} className="p-2 border border-slate-100 text-center">
                            <input type="radio" name={`${secao}-${i}`} value={e} checked={avaliacaoForm[`${secao}-${i}`]===e} onChange={()=>setAvaliacaoForm(p=>({...p,[`${secao}-${i}`]:e}))} className="w-4 h-4"/>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}

            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">2. Descrição das atividades desenvolvidas:</label>
              <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-20 resize-none focus:outline-none focus:border-blue-500" onChange={e=>setAvaliacaoForm(p=>({...p,atividades:e.target.value}))}/>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">3. Observações e sugestões:</label>
              <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-16 resize-none focus:outline-none focus:border-blue-500" onChange={e=>setAvaliacaoForm(p=>({...p,observacoes:e.target.value}))}/>
            </div>

            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={()=>setAvaliacaoModal(false)}>Cancelar</Button>
              <Button onClick={()=>{setAvaliacaoModal(false);if(detalhe)setDocSt(detalhe,"as","assinado");show("Avaliação salva e PDF gerado! Documento anexado ao contrato. ✓");}}>
                Salvar e Gerar PDF ✓
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    );
  }

  // ── LISTA ────────────────────────────────────────────────────────
  return (
    <div>
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm text-slate-500">
          {items.length} contratos •{" "}
          <span className="text-emerald-600 font-semibold">{items.filter(c=>c.status==="ativo").length} ativos</span>
        </p>
        <Button onClick={()=>{setEtapaForm(1);setNovoModal(true);}}><Plus size={14}/>Novo Estágio</Button>
      </div>

      <div className="flex gap-3 mb-4">
        <div className="flex-1 relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
          <input className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-blue-500 bg-white" placeholder="Buscar…" value={busca} onChange={e=>setBusca(e.target.value)}/>
        </div>
        <select className="border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-500 bg-white" value={filtroStatus} onChange={e=>setFiltroStatus(e.target.value)}>
          <option value="">Todos os status</option>
          {["ativo","pendente","aguardando_assinatura","suspenso","vencido","encerrado"].map(s=><option key={s} value={s}>{STATUS_LABEL[s]||s}</option>)}
        </select>
      </div>

      <Card>
        <table className="w-full">
          <thead><tr className="border-b border-slate-100">{["Nº","Estudante","Empresa","Bolsa","Início","Término","Status","Docs","Ações"].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-4 py-3">{h}</th>)}</tr></thead>
          <tbody>
            {lista.map(c=>(
              <tr key={c.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50 cursor-pointer" onClick={()=>setDetalhe(c.id)}>
                <td className="px-4 py-3 text-xs text-slate-400 font-mono">{c.numero||c.id}</td>
                <td className="px-4 py-3 text-sm font-semibold">{c.estudante}</td>
                <td className="px-4 py-3 text-sm text-slate-600">{c.empresa}</td>
                <td className="px-4 py-3 text-sm font-medium">R$ {c.bolsa.toLocaleString("pt-BR")}</td>
                <td className="px-4 py-3 text-xs text-slate-400">{c.inicio}</td>
                <td className="px-4 py-3 text-xs text-slate-400">{c.termino}</td>
                <td className="px-4 py-3"><Badge variant={(STATUS_BADGE[c.status]||"gray") as any}>{STATUS_LABEL[c.status]||c.status}</Badge></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <div className="w-16 h-1.5 bg-slate-100 rounded-full">
                      <div className="h-1.5 bg-emerald-400 rounded-full" style={{width:`${Math.random()*60+10}%`}}/>
                    </div>
                    <span className="text-xs text-slate-400">docs</span>
                  </div>
                </td>
                <td className="px-4 py-3" onClick={e=>e.stopPropagation()}>
                  <div className="flex gap-1.5">
                    <Button size="sm" variant="secondary" onClick={()=>setDetalhe(c.id)}>📄 Docs</Button>
                    <button onClick={()=>toggleStatus(c.id)} className={`p-1.5 rounded-lg transition-colors ${c.status==="ativo"?"hover:bg-red-50 text-red-400":"hover:bg-emerald-50 text-emerald-400"}`}>
                      {c.status==="ativo"?<PowerOff size={13}/>:<Power size={13}/>}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* Modal Novo Estágio */}
      <Modal open={novoModal} onClose={()=>setNovoModal(false)} title={`Novo Estágio — Etapa ${etapaForm} de 3`} size="xl">
        <div className="flex gap-2 mb-5">
          {["1 — Dados Gerais","2 — Plano de Atividades","3 — Supervisão & Seguro"].map((l,i)=>(
            <div key={i} className={`flex-1 py-2 px-3 rounded-xl text-center text-xs font-bold transition-all ${etapaForm===i+1?"bg-[#0f2a5e] text-white":etapaForm>i+1?"bg-emerald-100 text-emerald-700":"bg-slate-100 text-slate-400"}`}>{l}</div>
          ))}
        </div>
        {etapaForm===1&&(
          <div className="grid grid-cols-2 gap-4">
            <Input label="Nº do Contrato" placeholder="2025/001" value={form.numero} onChange={e=>setF("numero",e.target.value)}/>
            <Input label="Bolsa (R$) *" placeholder="1500" value={form.bolsa} onChange={e=>setF("bolsa",e.target.value)}/>
            <Input label="Data de Início *" type="date" value={form.dataInicio} onChange={e=>setF("dataInicio",e.target.value)}/>
            <Input label="Data de Término *" type="date" value={form.dataFim} onChange={e=>setF("dataFim",e.target.value)}/>
            <Input label="Benefícios" placeholder="Aux. Transporte…" value={form.beneficios} onChange={e=>setF("beneficios",e.target.value)}/>
            <Input label="Valor Cobrado Empresa (R$)" placeholder="1800" value={form.valorEmpresa} onChange={e=>setF("valorEmpresa",e.target.value)}/>
            <div className="col-span-2"><p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Estagiário — buscar cadastrado</p></div>
            <div className="col-span-2">
              <label className="text-xs font-bold text-slate-600 block mb-1">Estagiário *</label>
              <select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500 bg-white">
                <option>Selecione o estagiário cadastrado…</option>
                <option>Ana Lima — Administração (USP)</option>
                <option>Rafael Torres — Ciência da Computação (UNICAMP)</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="text-xs font-bold text-slate-600 block mb-1">Empresa *</label>
              <select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500 bg-white">
                <option>Selecione a empresa cadastrada…</option>
                <option>TechCorp Brasil — São Paulo/SP</option>
                <option>Grupo Santander — São Paulo/SP</option>
              </select>
            </div>
          </div>
        )}
        {etapaForm===2&&(
          <div className="grid grid-cols-2 gap-4">
            <Input label="Estado" placeholder="SP" value={form.estado} onChange={e=>setF("estado",e.target.value)}/>
            <Input label="Cidade" placeholder="São Paulo" value={form.cidade} onChange={e=>setF("cidade",e.target.value)}/>
            <div className="col-span-2">
              <label className="text-xs font-bold text-slate-600 block mb-1">Atividades *</label>
              <textarea className="w-full border border-slate-200 rounded-xl p-3 text-sm h-24 resize-none focus:outline-none focus:border-blue-500" value={form.atividades} onChange={e=>setF("atividades",e.target.value)}/>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">C.H. Diária (máx. 6h)</label>
              <select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500 bg-white" value={form.chDiaria} onChange={e=>{setF("chDiaria",e.target.value);setF("chSemanal",String(parseInt(e.target.value)*(form.diasSemana.includes("Sábado")?6:5)));}}>
                {["4","5","6"].map(h=><option key={h} value={h}>{h}h/dia</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-slate-600 block mb-1">Dias</label>
              <select className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-blue-500 bg-white" value={form.diasSemana} onChange={e=>setF("diasSemana",e.target.value)}>
                {["Segunda a Sexta","Segunda a Sábado"].map(d=><option key={d}>{d}</option>)}
              </select>
            </div>
            <Input label="Horário Início" type="time" value={form.horarioInicio} onChange={e=>setF("horarioInicio",e.target.value)}/>
            <Input label="Horário Fim" type="time" value={form.horarioFim} onChange={e=>setF("horarioFim",e.target.value)}/>
            <div className="col-span-2 flex items-center gap-3 p-3 bg-blue-50 border border-blue-200 rounded-xl">
              <span className="text-lg">⏱</span>
              <p className="text-sm font-bold text-blue-800">Total: {parseInt(form.chDiaria)*(form.diasSemana.includes("Sábado")?6:5)}h / semana</p>
              {parseInt(form.chDiaria)*(form.diasSemana.includes("Sábado")?6:5)>30&&<span className="text-xs text-red-500 font-bold">⚠️ Excede limite legal (30h)</span>}
            </div>
          </div>
        )}
        {etapaForm===3&&(
          <div className="space-y-4">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Supervisor da Empresa</p>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Nome *" value={form.supervisorNome} onChange={e=>setF("supervisorNome",e.target.value)}/>
              <Input label="Cargo" value={form.supervisorCargo} onChange={e=>setF("supervisorCargo",e.target.value)}/>
              <Input label="E-mail" value={form.supervisorEmail} onChange={e=>setF("supervisorEmail",e.target.value)}/>
              <Input label="Telefone" value={form.supervisorTel} onChange={e=>setF("supervisorTel",e.target.value)}/>
            </div>
            <label className="flex items-center gap-3 p-3 border-2 border-slate-200 rounded-xl cursor-pointer hover:border-blue-400">
              <input type="checkbox" checked={form.supervisorAssina} onChange={e=>setF("supervisorAssina",e.target.checked)} className="w-4 h-4"/>
              <div><p className="text-sm font-semibold">Supervisor assina a TCE</p></div>
            </label>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider pt-1">Coordenador da Instituição</p>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Nome *" value={form.coordNome} onChange={e=>setF("coordNome",e.target.value)}/>
              <Input label="Cargo" value={form.coordCargo} onChange={e=>setF("coordCargo",e.target.value)}/>
              <Input label="E-mail" value={form.coordEmail} onChange={e=>setF("coordEmail",e.target.value)}/>
              <Input label="Telefone" value={form.coordTel} onChange={e=>setF("coordTel",e.target.value)}/>
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider pt-1">Seguro de Vida Obrigatório</p>
            <div className="grid grid-cols-2 gap-4">
              <Input label="Apólice" value={form.numeroSeguro} onChange={e=>setF("numeroSeguro",e.target.value)}/>
              <Input label="Seguradora" value={form.seguradora} onChange={e=>setF("seguradora",e.target.value)}/>
            </div>
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-700">
              ✅ Após salvar, todos os 11 documentos serão disponibilizados para geração com os dados preenchidos automaticamente.
            </div>
          </div>
        )}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100">
          <Button variant="secondary" onClick={()=>etapaForm>1?setEtapaForm(p=>p-1):setNovoModal(false)}>{etapaForm>1?"← Voltar":"Cancelar"}</Button>
          {etapaForm<3
            ?<Button onClick={()=>setEtapaForm(p=>p+1)}>Próximo <ChevronRight size={14}/></Button>
            :<Button onClick={()=>{setItems(p=>[...p,{id:"c"+(p.length+1),estudante:form.supervisorNome||"Novo Estagiário",empresa:"Empresa",curso:"—",inicio:form.dataInicio||"—",termino:form.dataFim||"—",fim:form.dataFim||"—",bolsa:parseFloat(form.bolsa)||0,status:"pendente",numero:form.numero,docsGerados:0,docsTotal:11}]);setNovoModal(false);setEtapaForm(1);show("Estágio criado! Documentos disponíveis para geração. ✓");}}>✓ Criar Estágio</Button>
          }
        </div>
      </Modal>
    </div>
  );
}
