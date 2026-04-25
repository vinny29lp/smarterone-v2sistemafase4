
"use client";
import { useState } from "react";
import { contratos } from "@/lib/mock-data";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { Download, AlertTriangle, CheckCircle } from "lucide-react";

const APOLICE = "212709/M-65358303000126";
const SEGURADORA = "PORTO SEGURO S.A";

// Mock dados enriquecidos
const estagiariosMock = [
  {id:"c1",nome:"Ana Lima",cpf:"123.456.789-00",dataNasc:"10/03/2002",sexo:"F",inicio:"15/01/2025",status:"ativo",empresa:"TechCorp Brasil"},
  {id:"c2",nome:"Rafael Torres",cpf:"678.901.234-00",dataNasc:"22/07/2001",sexo:"M",inicio:"01/05/2025",status:"ativo",empresa:"TechCorp Brasil"},
  {id:"c3",nome:"Mariana Nunes",cpf:"567.890.123-00",dataNasc:"15/04/2003",sexo:"F",inicio:"01/02/2025",status:"ativo",empresa:"Grupo Santander"},
  {id:"c4",nome:"Pedro Carvalho",cpf:"234.567.890-00",dataNasc:"08/11/2001",sexo:"M",inicio:"01/10/2024",status:"inativo",empresa:"MediCare Saude"},
];

export default function SegurosPage() {
  const [aba, setAba] = useState<"incluir"|"desativar">("incluir");
  const [incluirModal, setIncluirModal] = useState<string|null>(null);
  const [desativarModal, setDesativarModal] = useState<string|null>(null);
  const [incluidos, setIncluidos] = useState<string[]>([]);
  const [desativados, setDesativados] = useState<string[]>([]);
  const { show } = useToast();

  const ativos = estagiariosMock.filter(e=>e.status==="ativo");
  const inativos = estagiariosMock.filter(e=>e.status==="inativo");

  const confirmarInclusao = (id: string) => {
    setIncluidos(p=>[...p,id]);
    setIncluirModal(null);
    show("Estagiario(a) incluido(a) no seguro Porto Seguro! ✓");
  };

  const confirmarDesativacao = (id: string) => {
    setDesativados(p=>[...p,id]);
    setDesativarModal(null);
    show("Solicitacao de exclusao do seguro enviada. ✓");
  };

  const exportarLista = (tipo: "incluir"|"desativar") => {
    const lista = tipo==="incluir" ? ativos.filter(e=>!incluidos.includes(e.id)) : inativos;
    const rows = lista.map(e=>`${e.nome};${e.cpf};${e.dataNasc};${e.sexo};${e.inicio};${e.empresa}`).join("\n");
    const csv = "Nome;CPF;Data Nascimento;Sexo;Data Inicio;Empresa\n"+rows;
    const blob = new Blob([csv],{type:"text/csv"});
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href=url; a.download="lista-seguro-"+tipo+".csv"; a.click();
    URL.revokeObjectURL(url);
    show("Lista exportada! ✓");
  };

  const lembretePendentes = ativos.filter(e=>!incluidos.includes(e.id)).length;

  return (
    <div>
      {/* Info seguro */}
      <Card className="p-4 mb-5 border-l-4 border-blue-400">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-bold text-slate-800">Seguro de Vida Obrigatorio — Lei 11.788/2008</p>
            <p className="text-xs text-slate-500 mt-0.5">Apolice No <strong>{APOLICE}</strong> &bull; Seguradora: <strong>{SEGURADORA}</strong></p>
          </div>
          <Badge variant="green">Ativa</Badge>
        </div>
      </Card>

      {/* Alerta pendentes */}
      {lembretePendentes>0&&(
        <div className="mb-5 flex items-center gap-3 p-3 bg-amber-50 border border-amber-200 rounded-xl">
          <AlertTriangle size={16} className="text-amber-600 flex-shrink-0"/>
          <p className="text-sm font-semibold text-amber-800">
            {lembretePendentes} estagiario(s) ativo(s) ainda nao foram incluidos no seguro!
          </p>
          <Button variant="yellow" size="sm" className="ml-auto" onClick={()=>setAba("incluir")}>Resolver</Button>
        </div>
      )}

      {/* Abas */}
      <div className="flex gap-2 mb-5">
        <div className="flex gap-1 bg-slate-100 rounded-xl p-1">
          <button onClick={()=>setAba("incluir")} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${aba==="incluir"?"bg-white shadow text-[#0f2a5e]":"text-slate-500 hover:text-slate-700"}`}>
            Incluir no Seguro {lembretePendentes>0&&<span className="ml-1 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{lembretePendentes}</span>}
          </button>
          <button onClick={()=>setAba("desativar")} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${aba==="desativar"?"bg-white shadow text-[#0f2a5e]":"text-slate-500 hover:text-slate-700"}`}>
            Desativar do Seguro {inativos.length>0&&<span className="ml-1 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{inativos.length}</span>}
          </button>
        </div>
        <div className="ml-auto">
          <Button variant="secondary" size="sm" onClick={()=>exportarLista(aba)}><Download size={13}/>Exportar Lista</Button>
        </div>
      </div>

      {aba==="incluir"&&(
        <Card>
          <div className="p-4 border-b border-slate-100">
            <p className="text-sm font-bold">Estagiarios Ativos — Inclusao no Seguro</p>
            <p className="text-xs text-slate-400 mt-0.5">Novos estagios que precisam ser incluidos na apolice {APOLICE}</p>
          </div>
          <table className="w-full">
            <thead><tr className="border-b border-slate-100">{["Nome","CPF","Data Nasc.","Sexo","Inicio Estagio","Empresa","Situacao","Acao"].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>)}</tr></thead>
            <tbody>
              {ativos.map(e=>(
                <tr key={e.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                  <td className="px-5 py-3 text-sm font-semibold">{e.nome}</td>
                  <td className="px-5 py-3 text-sm font-mono">{e.cpf}</td>
                  <td className="px-5 py-3 text-sm">{e.dataNasc}</td>
                  <td className="px-5 py-3 text-sm">{e.sexo==="F"?"Feminino":"Masculino"}</td>
                  <td className="px-5 py-3 text-sm">{e.inicio}</td>
                  <td className="px-5 py-3 text-sm text-slate-600">{e.empresa}</td>
                  <td className="px-5 py-3">
                    {incluidos.includes(e.id)
                      ?<Badge variant="green">Incluido ✓</Badge>
                      :<Badge variant="yellow">Pendente</Badge>}
                  </td>
                  <td className="px-5 py-3">
                    {!incluidos.includes(e.id)&&(
                      <Button size="sm" onClick={()=>setIncluirModal(e.id)}>
                        <CheckCircle size={12}/>Incluir
                      </Button>
                    )}
                    {incluidos.includes(e.id)&&<span className="text-xs text-slate-300">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {aba==="desativar"&&(
        <Card>
          <div className="p-4 border-b border-slate-100">
            <p className="text-sm font-bold">Estagios Encerrados — Exclusao do Seguro</p>
            <p className="text-xs text-slate-400 mt-0.5">Estagiarios que encerraram o estagio e precisam ser removidos da apolice</p>
          </div>
          {inativos.length===0?(
            <div className="p-8 text-center text-slate-400">
              <CheckCircle size={32} className="mx-auto mb-2 text-emerald-400"/>
              <p className="text-sm">Nenhuma exclusao pendente! Todos os estagios encerrados ja foram processados.</p>
            </div>
          ):(
            <table className="w-full">
              <thead><tr className="border-b border-slate-100">{["Nome","CPF","Data Nasc.","Sexo","Inicio","Empresa","Situacao","Acao"].map(h=><th key={h} className="text-left text-[11px] font-bold text-slate-400 uppercase tracking-wide px-5 py-3">{h}</th>)}</tr></thead>
              <tbody>
                {inativos.map(e=>(
                  <tr key={e.id} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                    <td className="px-5 py-3 text-sm font-semibold">{e.nome}</td>
                    <td className="px-5 py-3 text-sm font-mono">{e.cpf}</td>
                    <td className="px-5 py-3 text-sm">{e.dataNasc}</td>
                    <td className="px-5 py-3 text-sm">{e.sexo==="F"?"Feminino":"Masculino"}</td>
                    <td className="px-5 py-3 text-sm">{e.inicio}</td>
                    <td className="px-5 py-3 text-sm text-slate-600">{e.empresa}</td>
                    <td className="px-5 py-3">
                      {desativados.includes(e.id)
                        ?<Badge variant="green">Desativado ✓</Badge>
                        :<Badge variant="red">Pendente Exclusao</Badge>}
                    </td>
                    <td className="px-5 py-3">
                      {!desativados.includes(e.id)&&(
                        <Button variant="danger" size="sm" onClick={()=>setDesativarModal(e.id)}>Desativar</Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>
      )}

      {/* Confirm incluir */}
      <Modal open={incluirModal!==null} onClose={()=>setIncluirModal(null)} title="Confirmar Inclusao no Seguro">
        {incluirModal&&(()=>{
          const e = ativos.find(x=>x.id===incluirModal)!;
          return (
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-xl text-sm space-y-2">
                <p><strong>Nome:</strong> {e.nome}</p>
                <p><strong>CPF:</strong> {e.cpf}</p>
                <p><strong>Data de Nascimento:</strong> {e.dataNasc}</p>
                <p><strong>Sexo:</strong> {e.sexo==="F"?"Feminino":"Masculino"}</p>
                <p><strong>Empresa:</strong> {e.empresa}</p>
                <p><strong>Inicio do Estagio:</strong> {e.inicio}</p>
              </div>
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-700">
                <strong>Apolice:</strong> {APOLICE} &bull; <strong>Seguradora:</strong> {SEGURADORA}
              </div>
              <div className="flex gap-3 justify-end">
                <Button variant="secondary" onClick={()=>setIncluirModal(null)}>Cancelar</Button>
                <Button onClick={()=>confirmarInclusao(incluirModal)}>Confirmar Inclusao ✓</Button>
              </div>
            </div>
          );
        })()}
      </Modal>

      {/* Confirm desativar */}
      <Modal open={desativarModal!==null} onClose={()=>setDesativarModal(null)} title="Confirmar Exclusao do Seguro">
        {desativarModal&&(()=>{
          const e = inativos.find(x=>x.id===desativarModal)!;
          return (
            <div className="space-y-4">
              <p className="text-sm text-slate-600">Confirma a solicitacao de exclusao do estagiario <strong>{e?.nome}</strong> da apolice de seguro?</p>
              <div className="flex gap-3 justify-end">
                <Button variant="secondary" onClick={()=>setDesativarModal(null)}>Cancelar</Button>
                <Button variant="danger" onClick={()=>confirmarDesativacao(desativarModal)}>Confirmar Exclusao</Button>
              </div>
            </div>
          );
        })()}
      </Modal>
    </div>
  );
}
