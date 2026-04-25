// ============================================================
// SMARTER ONE V2 — Templates de Documentos
// Lei 11.788/2008 — Rodada 5 (TCE + Plano unificado, formato A4)
// ============================================================

export interface ContratoData {
  numero: string;
  dataAssinatura: string;
  cidadeAssinatura: string;
  tipoEstagio: string;
  estudante: Record<string,string|any>;
  empresa: Record<string,string|any>;
  instituicao: Record<string,string|any>;
  smarter: Record<string,string|any>;
  estagio: Record<string,any>;
}

export function valorExtenso(v: number): string {
  if (v === 0) return "zero reais";
  const n = ["zero","um","dois","tres","quatro","cinco","seis","sete","oito","nove","dez","onze","doze","treze","quatorze","quinze","dezesseis","dezessete","dezoito","dezenove"];
  const dz = ["","","vinte","trinta","quarenta","cinquenta","sessenta","setenta","oitenta","noventa"];
  const ct = ["","cem","duzentos","trezentos","quatrocentos","quinhentos","seiscentos","setecentos","oitocentos","novecentos"];
  if (v < 20) return n[v] + " reais";
  if (v < 100) return dz[Math.floor(v/10)] + (v%10?" e "+n[v%10]:"") + " reais";
  if (v < 1000) return ct[Math.floor(v/100)] + (v%100?" e "+valorExtenso(v%100).replace(" reais",""):"") + " reais";
  const mil = Math.floor(v/1000); const r = v%1000;
  return (mil===1?"um mil":valorExtenso(mil).replace(" reais","")+" mil") + (r?" e "+valorExtenso(r):" reais");
}

export function dataExtenso(d: string): string {
  const m = ["janeiro","fevereiro","marco","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
  const p = d.split("/"); if (p.length<3) return d;
  return parseInt(p[0])+" de "+m[parseInt(p[1])-1]+" de "+p[2];
}

export function validarTCE(c: ContratoData): string[] {
  const a: string[] = [];
  const ch = parseInt(String(c.estagio.chSemanal))||0;
  if (ch>30) a.push("A carga horaria semanal ("+ch+"h) ultrapassa o limite de 30h da Lei 11.788/08.");
  if (!c.empresa.supervisor) a.push("Informe o Supervisor da Empresa antes de gerar o TCE.");
  if (!c.instituicao.orientador) a.push("Informe o Orientador da Instituicao de Ensino.");
  if (!c.estagio.apoliceSeguro) a.push("Informe a Apolice de Seguro de Vida Obrigatoria.");
  if (c.estagio.dataInicio&&c.estagio.dataFim) {
    try {
      const ini=new Date(String(c.estagio.dataInicio).split("/").reverse().join("-"));
      const fim=new Date(String(c.estagio.dataFim).split("/").reverse().join("-"));
      if((fim.getTime()-ini.getTime())/(1000*60*60*24)>730) a.push("O estagio ultrapassa 2 anos. Verifique excecao legal (PcD).");
    } catch(_){}
  }
  return a;
}

// ── CSS A4 profissional ────────────────────────────────────────
export const DOC_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { background: #f1f5f9; }
  .doc-smarter {
    font-family: Arial, Helvetica, sans-serif;
    font-size: 11.5px;
    color: #1a1a1a;
    width: 210mm;
    min-height: 297mm;
    margin: 0 auto;
    padding: 18mm 20mm 18mm 20mm;
    background: white;
    box-shadow: 0 4px 24px rgba(0,0,0,0.12);
    line-height: 1.55;
    position: relative;
  }
  .doc-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
    padding-bottom: 10px;
    border-bottom: 2px solid #0f2a5e;
  }
  .doc-logo-area { display: flex; align-items: center; gap: 10px; }
  .doc-logo-box {
    background: #0f2a5e;
    color: #f5c400;
    font-weight: 900;
    font-size: 16px;
    padding: 6px 12px;
    border-radius: 6px;
    letter-spacing: -0.5px;
  }
  .doc-logo-sub { font-size: 9px; color: #666; }
  .doc-title-area { text-align: right; }
  .doc-title { font-size: 13px; font-weight: 900; text-transform: uppercase; color: #0f2a5e; line-height: 1.2; }
  .doc-subtitle { font-size: 9px; color: #888; margin-top: 2px; }
  .doc-numero { font-size: 10px; color: #0f2a5e; font-weight: 700; margin-top: 2px; }
  .doc-section { margin: 10px 0; }
  .doc-section-title {
    font-size: 10px; font-weight: 900; color: white; text-transform: uppercase;
    background: #0f2a5e; padding: 3px 8px; border-radius: 3px; margin-bottom: 6px;
    letter-spacing: 0.5px;
  }
  .doc-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0; border: 1px solid #ccc; border-radius: 3px; overflow: hidden; font-size: 10.5px; }
  .doc-field { padding: 3px 7px; border-bottom: 1px solid #e5e7eb; }
  .doc-field:last-child { border-bottom: none; }
  .doc-field.full { grid-column: 1/-1; }
  .doc-field label { font-weight: 700; color: #374151; font-size: 9px; text-transform: uppercase; display: block; margin-bottom: 1px; }
  .doc-field span { color: #1f2937; }
  .doc-intro { font-size: 11px; text-align: justify; margin-bottom: 10px; line-height: 1.6; }
  .doc-clausulas p { margin: 7px 0; text-align: justify; font-size: 11px; line-height: 1.6; }
  .doc-clausulas p strong { color: #0f2a5e; }
  .doc-atividades { padding: 5px 9px; background: #f8fafc; border-left: 2px solid #0f2a5e; margin: 4px 0; font-size: 10.5px; }
  .doc-table { width: 100%; border-collapse: collapse; font-size: 10.5px; margin: 6px 0; }
  .doc-table th { background: #0f2a5e; color: white; padding: 4px 8px; text-align: center; font-size: 9.5px; }
  .doc-table td { border: 1px solid #ddd; padding: 4px 8px; text-align: center; }
  .doc-table tr:nth-child(even) td { background: #f9fafb; }
  .doc-cidade-data { text-align: right; margin-top: 16px; font-size: 11px; font-style: italic; }
  .doc-assinaturas { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-top: 30px; }
  .doc-assinaturas-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-top: 30px; }
  .doc-assinaturas-center { display: flex; justify-content: center; margin-top: 30px; }
  .doc-assinatura { text-align: center; }
  .doc-linha { border-bottom: 1px solid #333; height: 36px; margin-bottom: 4px; }
  .doc-assinatura p { font-size: 9.5px; font-weight: 700; margin-top: 2px; }
  .doc-assinatura .sub { font-weight: 400; color: #666; font-size: 9px; }
  .doc-calculo { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 4px; padding: 8px 12px; margin: 8px 0; font-size: 11px; }
  .doc-calculo .total { font-size: 13px; font-weight: 900; color: #0f2a5e; border-top: 1px solid #ddd; padding-top: 5px; margin-top: 5px; }
  .doc-destaque { background: #fefce8; border: 1px solid #fbbf24; border-radius: 4px; padding: 8px 12px; margin: 8px 0; font-size: 11px; }
  .doc-watermark { position: fixed; top: 50%; left: 50%; transform: translate(-50%,-50%) rotate(-35deg); font-size: 80px; font-weight: 900; color: rgba(15,42,94,0.04); pointer-events: none; white-space: nowrap; z-index: 0; }
  .doc-pagebreak { page-break-before: always; padding-top: 18mm; }
  .doc-footer { position: absolute; bottom: 12mm; left: 20mm; right: 20mm; border-top: 1px solid #e5e7eb; padding-top: 4px; display: flex; justify-content: space-between; font-size: 9px; color: #9ca3af; }
  @media print { .doc-smarter { box-shadow: none; margin: 0; } }
`;

function logo(smarter: Record<string,any>): string {
  return smarter._logoUrl
    ? '<img src="'+smarter._logoUrl+'" style="height:40px;"/>'
    : '<div class="doc-logo-box">S</div>';
}

function header(titulo: string, subtitulo: string, numero: string, sm: Record<string,any>): string {
  return '<div class="doc-header"><div class="doc-logo-area">'+logo(sm)+'<div class="doc-logo-sub">'+sm.razaoSocial+'<br/>CNPJ: '+sm.cnpj+'</div></div><div class="doc-title-area"><div class="doc-title">'+titulo+'</div><div class="doc-subtitle">'+subtitulo+'</div>'+(numero?'<div class="doc-numero">Contrato No '+numero+'</div>':'')+' </div></div>';
}

function field(label: string, value: string, full?: boolean): string {
  return '<div class="doc-field'+(full?' full':'')+'"><label>'+label+'</label><span>'+(value||"—")+'</span></div>';
}

function sectionTitle(t: string): string {
  return '<div class="doc-section-title">'+t+'</div>';
}

function assinaturas4(partes: [string,string][]): string {
  const cols = partes.map(([nome,cargo]) =>
    '<div class="doc-assinatura"><div class="doc-linha"></div><p>'+nome+'</p><p class="sub">'+cargo+'</p></div>'
  );
  return '<div class="doc-assinaturas">'+cols.join("")+'</div>';
}

function assinaturas2(partes: [string,string][]): string {
  const cols = partes.map(([nome,cargo]) =>
    '<div class="doc-assinatura"><div class="doc-linha"></div><p>'+nome+'</p><p class="sub">'+cargo+'</p></div>'
  );
  return '<div class="doc-assinaturas-2">'+cols.join("")+'</div>';
}

function horarioTable(horarios: any[]): string {
  const dias = ["Domingo","Segunda-feira","Terca-feira","Quarta-feira","Quinta-feira","Sexta-feira","Sabado"];
  const rows = dias.map(dia => {
    const h = horarios.find((x:any) => x.dia===dia || (x.dia&&dia.includes(x.dia.split("-")[0].split("ç")[0])));
    return '<tr><td style="text-align:left;padding-left:8px">'+dia+'</td><td>'+(h?h.h1:"—")+'</td><td>'+(h?h.h2:"—")+'</td></tr>';
  });
  return '<table class="doc-table"><thead><tr><th style="text-align:left;padding-left:8px">Dia da Semana</th><th>Horario Inicial</th><th>Horario Final</th></tr></thead><tbody>'+rows.join("")+'</tbody></table>';
}

// ── TCE + PLANO UNIFICADO ──────────────────────────────────────
export function gerarTCE(c: ContratoData): string {
  const e=c.estudante, emp=c.empresa, ies=c.instituicao, sm=c.smarter, est=c.estagio;
  const hs = (est.horarios as any[])||[];
  const intv = est.intervalo ? est.intervalo+" minutos" : "Sem intervalo";
  const bolsa = Number(est.valorBolsa);
  const bolsaFmt = "R$ "+bolsa.toLocaleString("pt-BR",{minimumFractionDigits:2})+" ("+valorExtenso(bolsa)+") mensais";
  const hoje = new Date().toLocaleDateString("pt-BR");

  return '<div class="doc-smarter"><div class="doc-watermark">SMARTER</div>'+

    header("TERMO DE COMPROMISSO DE ESTAGIO E ACORDO DE COOPERACAO", "Conforme Lei No 11.788, de 25 de setembro de 2008", c.numero, sm)+

    '<p class="doc-intro" style="margin-top:10px">Aos '+dataExtenso(c.dataAssinatura)+', na cidade de <strong>'+c.cidadeAssinatura+'</strong>, a <strong>INSTITUICAO DE ENSINO</strong> abaixo relacionada e a <strong>UNIDADE CONCEDENTE</strong> abaixo relacionada, atraves de seus representantes, celebram entre si o <strong>AGENTE DE INTEGRACAO</strong> juntamente com o(a) <strong>ESTAGIARIO(A)</strong>, formalizando as condicoes basicas para a realizacao de Estagio <strong>'+c.tipoEstagio+'</strong> do(a) estudante junto a Unidade Concedente, de acordo com a Lei No 11.788/2008.</p>'+

    '<div class="doc-section">'+sectionTitle("1 — Instituicao de Ensino")+
    '<div class="doc-grid">'+
    field("Nome Fantasia",ies.nomeFan)+field("CNPJ",ies.cnpj)+
    field("Razao Social",ies.razaoSocial,true)+
    field("Endereco",ies.endereco,true)+
    field("Bairro / Cidade / UF",ies.bairro+" — "+ies.cidade+"/"+ies.estado)+field("CEP",ies.cep)+
    field("Telefone",ies.telefone)+field("E-mail",ies.email)+
    field("Orientador(a)",ies.orientador)+field("Cargo",ies.cargoOrientador)+
    '</div></div>'+

    '<div class="doc-section">'+sectionTitle("2 — Unidade Concedente")+
    '<div class="doc-grid">'+
    field("Nome Fantasia",emp.nomeFan)+field("CNPJ",emp.cnpj)+
    field("Razao Social",emp.razaoSocial,true)+
    field("Endereco",emp.endereco,true)+
    field("Bairro / Cidade / UF",emp.bairro+" — "+emp.cidade+"/"+emp.estado)+field("CEP",emp.cep)+
    field("Telefone",emp.telefone)+field("E-mail",emp.email)+
    field("Supervisor(a)",emp.supervisor)+field("Cargo",emp.cargoSupervisor)+
    field("E-mail do Supervisor",emp.emailSupervisor)+field("Tel. Supervisor",emp.telefoneSupervisor)+
    '</div></div>'+

    '<div class="doc-section">'+sectionTitle("3 — Estagiario(a)")+
    '<div class="doc-grid">'+
    field("Nome Completo",e.nome,true)+
    field("CPF",e.cpf)+field("RG",e.rg)+
    field("Data de Nascimento",e.dataNascimento)+field("Celular",e.celular)+
    field("E-mail",e.email,true)+
    field("Endereco",e.endereco,true)+
    field("Bairro / Cidade / UF",e.bairro+" — "+e.cidade+"/"+e.estado)+field("CEP",e.cep)+
    field("Curso",e.curso)+field("Periodo",e.periodo+"o Periodo")+
    '</div></div>'+

    '<div class="doc-section">'+sectionTitle("4 — Agente de Integracao")+
    '<div class="doc-grid">'+
    field("Razao Social",sm.razaoSocial)+field("CNPJ",sm.cnpj)+
    field("Endereco",sm.endereco,true)+
    field("Telefone",sm.telefone)+field("E-mail",sm.email)+
    '</div></div>'+

    '<div class="doc-section">'+sectionTitle("5 — Clausulas do Termo")+
    '<div class="doc-clausulas">'+
    '<p><strong>CLAUSULA 1a — Inexistencia de Vinculo Empregaticio:</strong> O presente Termo de Compromisso de Estagio nao caracteriza a vinculacao empregaticia entre o(a) ESTAGIARIO(A) e a UNIDADE CONCEDENTE. O presente Termo visa assegurar a complementacao de aprendizagem atraves de treinamento pratico, integracao social e desenvolvimento do(a) ESTAGIARIO(A), conforme art. 3o da Lei No 11.788/2008.</p>'+
    '<p><strong>CLAUSULA 2a — Vigencia:</strong> Este Termo tera vigencia de <strong>'+est.dataInicio+'</strong> ate <strong>'+est.dataFim+'</strong>, podendo ser rescindido a qualquer momento por qualquer uma das partes, mediante comunicacao previa, ou prorrogado atraves de Termo Aditivo, observado o prazo maximo de 2 (dois) anos na mesma concedente (art. 11).</p>'+
    '<p><strong>CLAUSULA 3a — Jornada e Horario:</strong> As atividades de estagio se farao conforme quadro abaixo, com <strong>'+intv+'</strong> de intervalo, perfazendo <strong>'+est.chSemanal+' horas semanais</strong> e <strong>'+est.chDiaria+' horas diarias</strong>. A jornada devera ser compativel com o horario escolar do(a) ESTAGIARIO(A) (art. 10).</p>'+
    horarioTable(hs)+
    '<p><strong>CLAUSULA 4a — Periodo de Provas:</strong> Durante o periodo de avaliacao escolar, previamente comunicado pelo(a) ESTAGIARIO(A) no inicio do periodo letivo a UNIDADE CONCEDENTE, a jornada diaria podera ser reduzida a metade, sem prejuizo do valor da bolsa-auxilio (art. 10, par. 2o).</p>'+
    '<p><strong>CLAUSULA 5a — Recesso Remunerado:</strong> O(A) ESTAGIARIO(A) tem direito ao recesso remunerado de 30 (trinta) dias apos doze meses de estagio na mesma concedente, ou proporcional ao tempo estagiado se menos de um ano, devendo ser concedido preferencialmente durante ferias escolares (art. 13).</p>'+
    '<p><strong>CLAUSULA 6a — Compatibilidade com o Curso:</strong> As atividades desenvolvidas deverao ser compativeis com o contexto basico da profissao do curso do(a) ESTAGIARIO(A), conforme Plano de Estagio aprovado pela Instituicao de Ensino (art. 7o).</p>'+
    '<p><strong>CLAUSULA 7a — Atividades do Estagio:</strong> As atividades poderão ser ampliadas, reduzidas, alteradas ou substituidas mediante formalizacao de Termo Aditivo. As atividades inicialmente desenvolvidas pelo(a) ESTAGIARIO(A) sao:</p>'+
    '<div class="doc-atividades">'+est.atividades+'</div>'+
    '<p><strong>CLAUSULA 8a — Bolsa-Auxilio e Beneficios:</strong> A UNIDADE CONCEDENTE remunerara em <strong>'+bolsaFmt+'</strong> o(a) ESTAGIARIO(A), a titulo de bolsa-auxilio, pago mensalmente. O valor podera variar segundo frequencia mensal, atividades desempenhadas ou entendimento entre as partes. Beneficios concedidos: <strong>'+est.beneficios+'</strong>. (art. 12).</p>'+
    '<p><strong>CLAUSULA 9a — Normas Internas:</strong> O(A) ESTAGIARIO(A) devera cumprir o programa de estagio, bem como as normas internas da UNIDADE CONCEDENTE, observando os dispositivos legais aplicaveis.</p>'+
    '<p><strong>CLAUSULA 10a — Supervisao e Acompanhamento:</strong> O(A) ESTAGIARIO(A) devera fornecer informacoes para o acompanhamento e supervisao do programa de estagio quando solicitado, dentro do prazo estipulado pela UNIDADE CONCEDENTE e pela INSTITUICAO DE ENSINO.</p>'+
    '<p><strong>CLAUSULA 11a — Encerramento Automatico:</strong> Na eventual conclusao, abandono ou trancamento do curso, bem como o descumprimento das normas estabelecidas, ou a reducao do numero de estagiarios para menos de 1 (um) ano letivo conforme nivel de ensino, havera interrupcao automatica do Termo (art. 11).</p>'+
    '<p><strong>CLAUSULA 12a — Papel do Agente de Integracao:</strong> Fica <strong>'+sm.razaoSocial+'</strong> como centralizador do processo de estagio entre a UNIDADE CONCEDENTE e o(a) ESTAGIARIO(A). Quaisquer alteracoes necessarias neste Termo devem ser comunicadas ao AGENTE DE INTEGRACAO (art. 5o, par. 1o).</p>'+
    '<p><strong>CLAUSULA 13a — Seguro Contra Acidentes Pessoais:</strong> Na vigencia deste Termo, o(a) ESTAGIARIO(A) estara coberto(a) pelo Seguro Contra Acidentes Pessoais, Apolice No <strong>'+est.apoliceSeguro+'</strong>, Seguradora: <strong>'+est.seguradora+'</strong>, sob responsabilidade do AGENTE DE INTEGRACAO (art. 9o, IV).</p>'+
    '<p><strong>CLAUSULA 14a — Obrigacoes da Unidade Concedente:</strong> 14.1 garantir ao(a) ESTAGIARIO(A) o cumprimento das exigencias escolares, inclusive quanto ao horario escolar; 14.2 proporcionar atividades de aprendizagem social, profissional e cultural compativeis com sua formacao; 14.3 proporcionar condicoes de treinamento pratico e de relacionamento humano; 14.4 fornecer a INSTITUICAO DE ENSINO subsidios para acompanhamento, supervisao e avaliacao do estagio; 14.5 realizar a avaliacao do(a) estagiario(a) ao final do estagio, com emissao de relatorio de desempenho.</p>'+
    '<p><strong>CLAUSULA 15a — Obrigacoes do(a) Estagiario(a):</strong> 15.1 cumprir com empenho e interesse a programacao estabelecida; 15.2 observar as diretrizes e normas internas da concedente; 15.3 comunicar a INSTITUICAO DE ENSINO qualquer fato relevante sobre o estagio; 15.4 elaborar e entregar relatorio sobre o estagio conforme periodicidade estabelecida.</p>'+
    '<p><strong>CLAUSULA 16a — Obrigacoes da Instituicao de Ensino:</strong> 16.1 avaliar as instalacoes do local de realizacao do estagio e sua adequacao a formacao do(a) ESTAGIARIO(A); 16.2 notificar a UNIDADE CONCEDENTE quando ocorrer transferencia, trancamento ou abandono de curso; 16.3 indicar orientador da area para acompanhar e avaliar as atividades do(a) ESTAGIARIO(A); 16.4 exigir do(a) estagiario(a) a apresentacao periodica de relatorio das atividades.</p>'+
    '<p><strong>CLAUSULA 17a — Obrigacoes do Agente de Integracao:</strong> 17.1 ajustar as condicoes de realizacao e fazer o acompanhamento administrativo; 17.2 encaminhar a negociacao do seguro contra acidentes pessoais; 17.3 disponibilizar ao(a) estagiario(a) o relatorio de acompanhamento periodicamente; 17.4 disponibilizar a INSTITUICAO DE ENSINO as informacoes para acompanhamento, avaliacao e controle do estagio; 17.5 notificar a UNIDADE CONCEDENTE sobre responsabilidades legais caso identifique violacao dos compromissos assumidos.</p>'+
    '</div></div>'+

    '<p style="font-size:11px;text-align:justify;margin-top:8px">E por assim estarem de acordo, justos e compromissados, assinam o presente Termo de Compromisso de Estagio em 4 (quatro) vias de igual teor e forma, na cidade de '+c.cidadeAssinatura+', '+dataExtenso(c.dataAssinatura)+'.</p>'+
    assinaturas4([[ies.nomeFan,"INSTITUICAO DE ENSINO"],[emp.nomeFan,"UNIDADE CONCEDENTE"],[e.nome,"ESTAGIARIO(A)"],[sm.razaoSocial,"AGENTE DE INTEGRACAO"]])+

    // ── PLANO DE ESTAGIO (pag 2 do mesmo PDF) ──────────────────
    '<div class="doc-pagebreak">'+
    header("PLANO DE ESTAGIO", "Conforme Lei No 11.788/2008 — Vinculado ao TCE No "+c.numero, c.numero, sm)+
    '<div class="doc-section" style="margin-top:10px">'+
    '<div class="doc-grid">'+
    field("Aluno(a)",e.nome)+field("E-mail",e.email)+
    field("Curso",e.curso+"  —  "+e.periodo+"o Periodo",true)+
    field("Instituicao de Ensino",ies.razaoSocial,true)+
    field("CNPJ da Instituicao",ies.cnpj,true)+
    field("Empresa Concedente",emp.razaoSocial,true)+
    field("CNPJ da Empresa",emp.cnpj)+field("Ramo de Atividade","—")+
    field("Contato do RH / Responsavel",emp.representante)+field("Telefone",emp.telefone)+
    field("E-mail da Empresa",emp.email,true)+
    field("Periodo do Estagio","De "+est.dataInicio+" a "+est.dataFim,true)+
    '</div></div>'+

    '<div class="doc-section">'+sectionTitle("Descricao das Atividades")+
    '<p style="font-size:10px;font-weight:700;margin-bottom:4px">Principais atividades que o(a) estagiario(a) desempenhara:</p>'+
    '<div class="doc-atividades" style="min-height:60px">'+est.atividades+'</div>'+
    '</div>'+

    '<div class="doc-section">'+sectionTitle("Quadro de Horarios do Estagio")+
    horarioTable(hs)+
    '<p style="font-size:10px;margin-top:4px">Intervalo: <strong>'+intv+'</strong> &nbsp;|&nbsp; Carga horaria diaria: <strong>'+est.chDiaria+'h</strong> &nbsp;|&nbsp; Carga horaria semanal: <strong>'+est.chSemanal+'h</strong></p>'+
    '</div>'+

    '<div class="doc-section">'+
    '<div class="doc-grid">'+
    field("Cidade onde sera desenvolvido o estagio",est.localEstagio||emp.cidade+"/"+emp.estado,true)+
    '</div></div>'+

    '<div class="doc-section">'+sectionTitle("Supervisores do Estagio")+
    '<div class="doc-grid">'+
    field("Coordenador(a) — Escola",ies.orientador)+field("Gestor(a) — Empresa",emp.supervisor)+
    field("Telefone da Escola",ies.telefone)+field("Telefone da Empresa",emp.telefoneSupervisor)+
    field("E-mail da Escola",ies.email)+field("E-mail da Empresa",emp.emailSupervisor)+
    field("Visto (Escola)","_______________________________")+field("Visto (Empresa)","_______________________________")+
    field("Data","_______________________________")+field("Data","_______________________________")+
    '</div></div>'+

    '<div class="doc-section">'+sectionTitle("Seguro de Vida")+
    '<div class="doc-grid">'+
    field("Numero da Apolice",est.apoliceSeguro)+field("Seguradora",est.seguradora)+
    '</div></div>'+

    assinaturas4([[ies.nomeFan,"INSTITUICAO DE ENSINO"],[emp.nomeFan,"UNIDADE CONCEDENTE"],[e.nome,"ESTAGIARIO(A)"],[sm.razaoSocial,"AGENTE DE INTEGRACAO"]])+
    '<div class="doc-footer"><span>FAVOR PREENCHER TODOS OS CAMPOS E ASSINAR</span><span>'+sm.razaoSocial+' — CNPJ: '+sm.cnpj+'</span></div>'+
    '</div>'+
    '</div>';
}

export function gerarReciboBolsa(c: ContratoData, mesRef: string): string {
  const e=c.estudante, emp=c.empresa, est=c.estagio, sm=c.smarter;
  const valor=Number(est.valorBolsa);
  const hoje=new Date().toLocaleDateString("pt-BR");
  return '<div class="doc-smarter"><div class="doc-watermark">SMARTER</div>'+
    header("RECIBO DE PAGAMENTO DE BOLSA-AUXILIO","Lei No 11.788/2008",c.numero,sm)+
    '<div class="doc-section" style="margin-top:14px"><div class="doc-grid">'+
    field("Estagiario(a)",e.nome,true)+
    field("CPF",e.cpf)+field("Mes de Referencia",mesRef)+
    field("Empresa",emp.razaoSocial,true)+
    field("CNPJ",emp.cnpj)+field("Valor Pago","R$ "+valor.toLocaleString("pt-BR",{minimumFractionDigits:2}))+
    '</div></div>'+
    '<p style="font-size:11px;text-align:justify;margin:14px 0">Eu, <strong>'+e.nome+'</strong>, portador(a) do CPF <strong>'+e.cpf+'</strong>, declaro ter recebido da empresa <strong>'+emp.razaoSocial+'</strong>, inscrita sob o CNPJ: <strong>'+emp.cnpj+'</strong>, a importancia de <strong>R$ '+valor.toLocaleString("pt-BR",{minimumFractionDigits:2})+' ('+valorExtenso(valor)+')</strong>, referente a bolsa-auxilio do estagio desenvolvido no mes de <strong>'+mesRef+'</strong>.</p>'+
    '<p class="doc-cidade-data">'+c.cidadeAssinatura+', '+hoje+'</p>'+
    '<div class="doc-assinaturas-center"><div class="doc-assinatura" style="min-width:220px"><div class="doc-linha"></div><p>'+e.nome+'</p><p class="sub">CPF: '+e.cpf+'</p></div></div>'+
    '<div class="doc-footer"><span>Recibo de Pagamento de Bolsa-Auxilio</span><span>'+sm.razaoSocial+'</span></div>'+
  '</div>';
}

export function gerarRescisao(c: ContratoData, ultimoDia: string, motivo: string): string {
  const e=c.estudante, emp=c.empresa, ies=c.instituicao, sm=c.smarter, est=c.estagio;
  const hoje=new Date().toLocaleDateString("pt-BR");
  return '<div class="doc-smarter"><div class="doc-watermark">SMARTER</div>'+
    header("RESCISAO AO TERMO DE COMPROMISSO DE ESTAGIO","Lei No 11.788/2008",c.numero,sm)+
    '<p style="font-size:11px;text-align:justify;margin:14px 0">A empresa <strong>'+emp.razaoSocial+'</strong>, inscrita sob o CNPJ: <strong>'+emp.cnpj+'</strong>, doravante denominada <strong>UNIDADE CONCEDENTE</strong>, por seu representante <strong>'+emp.representante+'</strong>, e de outro lado o(a) ESTAGIARIO(A) <strong>'+e.nome+'</strong>, CPF: <strong>'+e.cpf+'</strong>, rescindem por este instrumento o Termo de Compromisso de Estagio firmado em <strong>'+est.dataInicio+'</strong>, sendo o ultimo dia de estagio em <strong>'+(ultimoDia||"—")+'</strong>.</p>'+
    (motivo?'<p style="font-size:11px;margin:8px 0"><strong>Motivo da Rescisao:</strong> '+motivo+'</p>':'')+
    '<p style="font-size:11px;text-align:justify;margin:8px 0">As partes, em face da presente rescisao, conferem-se mutuamente plena, total e irrevogavel quitacao de todas as obrigacoes legais assumidas. Firmam o presente instrumento em 04 (quatro) vias de igual teor e forma.</p>'+
    '<p class="doc-cidade-data">'+c.cidadeAssinatura+', '+hoje+'</p>'+
    assinaturas4([[ies.nomeFan,"INSTITUICAO DE ENSINO"],[emp.nomeFan,"EMPRESA"],[e.nome,"ESTAGIARIO(A)"],[sm.razaoSocial,"AGENTE DE INTEGRACAO"]])+
    '<div class="doc-footer"><span>Rescisao ao TCE</span><span>'+sm.razaoSocial+'</span></div>'+
  '</div>';
}

export function gerarReciboRescisao(c: ContratoData, diasBolsa: number, mesesRecesso: number, descontos: number): string {
  const e=c.estudante, emp=c.empresa, sm=c.smarter, est=c.estagio;
  const bolsaDia=Number(est.valorBolsa)/30;
  const bolsaProp=bolsaDia*diasBolsa;
  const recessoProp=(Number(est.valorBolsa)/12)*mesesRecesso;
  const total=bolsaProp+recessoProp-descontos;
  const fmt=(v:number)=>"R$ "+v.toLocaleString("pt-BR",{minimumFractionDigits:2});
  const hoje=new Date().toLocaleDateString("pt-BR");
  return '<div class="doc-smarter"><div class="doc-watermark">SMARTER</div>'+
    header("RECIBO DE RESCISAO","Lei No 11.788/2008",c.numero,sm)+
    '<p style="font-size:11px;text-align:justify;margin:14px 0">Eu <strong>'+e.nome+'</strong>, portador(a) do CPF <strong>'+e.cpf+'</strong>, declaro ter recebido da empresa <strong>'+emp.razaoSocial+'</strong>, inscrita sob o CNPJ: <strong>'+emp.cnpj+'</strong>, a importancia de <strong>'+fmt(total)+' ('+valorExtenso(Math.round(total))+')</strong>, conforme discriminado abaixo:</p>'+
    '<div class="doc-calculo">'+
    '<p>Bolsa-auxilio referente a <strong>'+diasBolsa+' dias</strong>: <strong>'+fmt(bolsaProp)+'</strong></p>'+
    '<p>Recesso proporcional referente a <strong>'+mesesRecesso.toFixed(0)+'/12</strong>: <strong>'+fmt(recessoProp)+'</strong></p>'+
    '<p>Descontos: <strong>'+fmt(descontos)+'</strong></p>'+
    '<p class="total">TOTAL A RECEBER: '+fmt(total)+'</p>'+
    '</div>'+
    '<p class="doc-cidade-data">'+c.cidadeAssinatura+', '+hoje+'</p>'+
    '<div class="doc-assinaturas-center"><div class="doc-assinatura" style="min-width:220px"><div class="doc-linha"></div><p>'+e.nome+'</p><p class="sub">CPF: '+e.cpf+'</p></div></div>'+
    '<div class="doc-footer"><span>Recibo de Rescisao</span><span>'+sm.razaoSocial+'</span></div>'+
  '</div>';
}

export function gerarTermoRecesso(c: ContratoData, diasRecesso: number, dataInicioRec: string, dataFimRec: string, periodoAquisitivo: string): string {
  const e=c.estudante, emp=c.empresa, sm=c.smarter;
  const hoje=new Date().toLocaleDateString("pt-BR");
  return '<div class="doc-smarter"><div class="doc-watermark">SMARTER</div>'+
    header("TERMO DE RECESSO REMUNERADO","Art. 13 da Lei No 11.788/2008",c.numero,sm)+
    '<div class="doc-section" style="margin-top:14px"><div class="doc-grid">'+
    field("Estagiario(a)",e.nome,true)+
    field("CPF",e.cpf)+field("Empresa",emp.razaoSocial)+
    field("Periodo Aquisitivo",periodoAquisitivo||"—",true)+
    field("Quantidade de Dias",String(diasRecesso)+" dia(s)")+field("Data de Inicio do Recesso",dataInicioRec||"—")+
    field("Data Final do Recesso",dataFimRec||"—")+field("Data de Solicitacao",hoje)+
    '</div></div>'+
    '<p style="font-size:11px;text-align:justify;margin:14px 0">Eu, <strong>'+e.nome+'</strong>, portador(a) do CPF: <strong>'+e.cpf+'</strong>, estagiario(a) da empresa <strong>'+emp.razaoSocial+'</strong>, venho solicitar autorizacao para entrar em gozo de recesso remunerado, conforme art. 13 da Lei 11.788/2008, de <strong>'+diasRecesso+' dia(s)</strong>, no periodo de <strong>'+(dataInicioRec||"—")+'</strong> a <strong>'+(dataFimRec||"—")+'</strong>, referente ao periodo estagiado de <strong>'+(periodoAquisitivo||"—")+'</strong> efetivamente cumprido.</p>'+
    '<p class="doc-cidade-data">'+c.cidadeAssinatura+', '+hoje+'</p>'+
    assinaturas2([[e.nome,"ESTAGIARIO(A)"],[emp.razaoSocial,"EMPRESA"]])+
    '<div class="doc-footer"><span>Termo de Recesso Remunerado</span><span>'+sm.razaoSocial+'</span></div>'+
  '</div>';
}

export function gerarTermoRealizacao(c: ContratoData, chTotal: number, desempenho: string): string {
  const e=c.estudante, emp=c.empresa, ies=c.instituicao, sm=c.smarter, est=c.estagio;
  const hoje=new Date().toLocaleDateString("pt-BR");
  return '<div class="doc-smarter"><div class="doc-watermark">SMARTER</div>'+
    header("TERMO DE REALIZACAO DE ESTAGIO","Lei No 11.788/2008",c.numero,sm)+
    '<div class="doc-section" style="margin-top:14px"><div class="doc-grid">'+
    field("Estudante",e.nome,true)+
    field("Instituicao de Ensino",ies.razaoSocial,true)+
    field("Curso",e.curso,true)+
    field("Empresa Concedente",emp.razaoSocial,true)+
    field("Periodo Realizado",est.dataInicio+" a "+est.dataFim)+field("Carga Horaria Total",chTotal.toLocaleString("pt-BR")+" horas")+
    field("Supervisor(a)",emp.supervisor)+field("Desempenho",desempenho)+
    '</div></div>'+
    '<p style="font-size:11px;text-align:justify;margin:12px 0">Declaramos para os devidos fins que o(a) estudante <strong>'+e.nome+'</strong>, matriculado(a) na instituicao de ensino <strong>'+ies.razaoSocial+'</strong>, no curso de <strong>'+e.curso+'</strong>, realizou com a concedente <strong>'+emp.razaoSocial+'</strong> o estagio no periodo de <strong>'+est.dataInicio+'</strong> a <strong>'+est.dataFim+'</strong>, totalizando <strong>'+chTotal.toLocaleString("pt-BR")+' horas</strong> sob a supervisao de <strong>'+emp.supervisor+'</strong>.</p>'+
    '<p style="font-size:11px;font-weight:700;margin:8px 0">Durante esse periodo, o(a) estagiario(a) realizou as seguintes atividades:</p>'+
    '<div class="doc-atividades">'+est.atividades+'</div>'+
    '<p style="font-size:11px;text-align:justify;margin:8px 0">O desempenho do(a) estagiario(a) no exercicio das atividades mencionadas foi considerado <strong>'+desempenho+'</strong>.</p>'+
    '<p style="font-size:11px;margin:8px 0">Contato: tel. <strong>'+emp.telefone+'</strong> / e-mail: <strong>'+emp.email+'</strong>.</p>'+
    '<p class="doc-cidade-data">'+c.cidadeAssinatura+', '+hoje+'</p>'+
    '<div class="doc-assinaturas-center"><div class="doc-assinatura" style="min-width:240px"><div class="doc-linha"></div><p>'+emp.razaoSocial+'</p><p class="sub">EMPRESA CONCEDENTE</p></div></div>'+
    '<div class="doc-footer"><span>Termo de Realizacao de Estagio</span><span>'+sm.razaoSocial+'</span></div>'+
  '</div>';
}

export function gerarTermoAditivo(c: ContratoData, clausulaAlterada: string, descricaoAlteracao: string, novaVigencia: string): string {
  const e=c.estudante, emp=c.empresa, ies=c.instituicao, sm=c.smarter, est=c.estagio;
  const hoje=new Date().toLocaleDateString("pt-BR");
  return '<div class="doc-smarter"><div class="doc-watermark">SMARTER</div>'+
    header("TERMO ADITIVO AO CONTRATO DE ESTAGIO","Lei No 11.788/2008",c.numero,sm)+
    '<p style="font-size:11px;text-align:justify;margin:14px 0">Pelo presente instrumento particular, a empresa <strong>'+emp.razaoSocial+'</strong>, CNPJ: <strong>'+emp.cnpj+'</strong>, sede em <strong>'+emp.cidade+'/'+emp.estado+'</strong>, representada por <strong>'+emp.representante+'</strong>, denominada UNIDADE CONCEDENTE, e o(a) estudante <strong>'+e.nome+'</strong>, CPF: <strong>'+e.cpf+'</strong>, aluno(a) do curso de <strong>'+e.curso+'</strong>, denominado(a) ESTAGIARIO(A), com a interveniencia de <strong>'+ies.razaoSocial+'</strong>, CNPJ: <strong>'+ies.cnpj+'</strong>, celebram atraves do Agente de Integracao <strong>'+sm.razaoSocial+'</strong>, CNPJ: <strong>'+sm.cnpj+'</strong>, o presente TERMO ADITIVO, conforme Lei No 11.788/2008.</p>'+
    '<p style="font-size:11px;margin:8px 0">Este Termo Aditivo altera a clausula referente a <strong>'+(clausulaAlterada||"—")+'</strong> do Termo de Compromisso de Estagio firmado em <strong>'+est.dataInicio+'</strong>:</p>'+
    '<div class="doc-destaque"><p style="font-size:11px"><strong>Descricao da Alteracao:</strong></p><p style="font-size:11px;margin-top:6px;min-height:40px">'+(descricaoAlteracao||"—")+'</p></div>'+
    (novaVigencia?'<p style="font-size:11px;margin:6px 0">Nova vigencia: <strong>'+novaVigencia+'</strong>.</p>':'')+
    '<p style="font-size:11px;text-align:justify;margin:8px 0">Permanecem inalteradas as demais clausulas do Termo de Compromisso de Estagio, do qual este Termo Aditivo passa a fazer parte integrante.</p>'+
    '<p style="font-size:11px;margin:6px 0">As partes assinam este Termo Aditivo em 04 (quatro) vias de igual teor e forma.</p>'+
    '<p class="doc-cidade-data">'+c.cidadeAssinatura+', '+hoje+'</p>'+
    assinaturas4([[ies.nomeFan,"INSTITUICAO DE ENSINO"],[emp.nomeFan,"EMPRESA"],[e.nome,"ESTAGIARIO(A)"],[sm.razaoSocial,"AGENTE DE INTEGRACAO"]])+
    '<div class="doc-footer"><span>Termo Aditivo ao Contrato de Estagio</span><span>'+sm.razaoSocial+'</span></div>'+
  '</div>';
}

export function gerarContratoPrestacao(c: ContratoData, valorMensal: number, dataAssinatura: string): string {
  const emp=c.empresa, sm=c.smarter;
  const fmt=(v:number)=>"R$ "+v.toLocaleString("pt-BR",{minimumFractionDigits:2});
  return '<div class="doc-smarter"><div class="doc-watermark">SMARTER</div>'+
    header("CONTRATO DE PRESTACAO DE SERVICOS DE GESTAO DE ESTAGIARIO","",dataAssinatura,sm)+
    '<div class="doc-section" style="margin-top:10px"><div class="doc-grid">'+
    field("CONTRATANTE — Razao Social",emp.razaoSocial,true)+
    field("CNPJ",emp.cnpj)+field("Representante",emp.representante)+
    field("Cargo do Representante",emp.cargoRepresentante)+field("Endereco",emp.endereco+", "+emp.cidade+"/"+emp.estado)+
    field("CONTRATADA — Razao Social",sm.razaoSocial,true)+
    field("CNPJ",sm.cnpj)+field("Responsavel",sm.responsavel)+
    field("Endereco",sm.endereco+", "+sm.cidade+"/"+sm.estado,true)+
    '</div></div>'+
    '<div class="doc-clausulas">'+
    '<p><strong>CLAUSULA 1a — Do Objeto:</strong> O presente Contrato tem por objeto a prestacao de servicos de gestao de estagiarios, incluindo recrutamento, selecao, elaboracao documental (TCE, Plano de Estagio, Termos) e acompanhamento administrativo.</p>'+
    '<p><strong>CLAUSULA 2a — Da Remuneracao:</strong> A CONTRATANTE pagara a CONTRATADA <strong>'+fmt(valorMensal)+' ('+valorExtenso(valorMensal)+')</strong> mensais por estagiario ativo, incluindo taxa administrativa, seguro de vida e gestao documental.</p>'+
    '<p><strong>CLAUSULA 3a — Do Pagamento:</strong> Pagamento no dia 05 de cada mes via PIX (CNPJ: '+sm.cnpj+') ou boleto bancario. Em caso de atraso, incidira multa de 2% (dois por cento) mais juros de 1% (um por cento) ao mes.</p>'+
    '<p><strong>CLAUSULA 4a — Obrigacoes da CONTRATANTE:</strong> a) informar requisitos do cargo e candidato; b) comunicar aprovacao de candidatos; c) informar caso candidato firme contrato de trabalho diferente do estagio (penalidade de 60% do valor da bolsa); d) fornecer materiais necessarios; e) informar aprovacao em ate 5 dias uteis.</p>'+
    '<p><strong>CLAUSULA 5a — Obrigacoes da CONTRATADA:</strong> a) realizar selecao conforme normas vigentes; b) disponibilizar acesso ao sistema de gestao; c) apresentar candidatos em ate 15 dias uteis da solicitacao; d) manter toda a documentacao do estagio em dia.</p>'+
    '<p><strong>CLAUSULA 6a — Da Vigencia:</strong> O presente Contrato entra em vigor na data de sua assinatura, por prazo indeterminado, podendo ser rescindido conforme Clausula 7a.</p>'+
    '<p><strong>CLAUSULA 7a — Da Rescisao:</strong> Rescisao por descumprimento das obrigacoes ou mediante aviso previo minimo de 60 (sessenta) dias. Em caso de rescisao com estagiarios ativos, a CONTRATANTE permanece obrigada ao pagamento das mensalidades ate o termino dos contratos vigentes.</p>'+
    '<p><strong>CLAUSULA 8a — Da Confidencialidade:</strong> As partes manterao em absoluto sigilo as informacoes obtidas em razao deste Contrato. Violacao resultara em multa de R$ 5.000,00 (cinco mil reais), sem prejuizo de perdas e danos.</p>'+
    '<p><strong>CLAUSULA 9a — Das Disposicoes Gerais:</strong> Notificacoes por e-mail tem validade de comunicacao escrita. Nulidade de clausulas nao prejudica as demais. Alteracoes somente por escrito com anuencia de ambas as partes. Nao constitui vinculo trabalhista entre as partes.</p>'+
    '<p><strong>CLAUSULA 10a — Do Foro:</strong> Fica eleito o Foro da Comarca de <strong>'+sm.cidade+'</strong>, com exclusao de qualquer outro, para dirimir quaisquer controversias oriundas deste Contrato.</p>'+
    '</div>'+
    '<p style="font-size:11px;margin-top:10px">Por estarem justas e contratadas, as partes assinam o presente Contrato em 2 (duas) vias de igual teor e conteudo.</p>'+
    '<p class="doc-cidade-data">'+sm.cidade+', '+dataExtenso(dataAssinatura)+'</p>'+
    assinaturas4([[sm.razaoSocial,"CONTRATADA — CNPJ: "+sm.cnpj],[emp.razaoSocial,"CONTRATANTE — CNPJ: "+emp.cnpj],["TESTEMUNHA 1","CPF: ____________________"],["TESTEMUNHA 2","CPF: ____________________"]])+
    '<div class="doc-footer"><span>Contrato de Prestacao de Servicos</span><span>'+sm.razaoSocial+'</span></div>'+
  '</div>';
}
