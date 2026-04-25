// ============================================================
// SMARTER ONE V2 — Mock Data
// ============================================================

export const franqueados = [
  { id: "f1", nome: "Smarter São Paulo Centro", responsavel: "Carlos Mendes", cidade: "São Paulo", uf: "SP", ultimoLogin: "hoje, 09:14", contratos: 87, vagas: 32, empresas: 24, crmUso: 91, pontuacao: 9850, nivel: "Elite", status: "ativo", mensalidade: 3200, mensalidadeStatus: "pago" },
  { id: "f2", nome: "Smarter Campinas", responsavel: "Priscila Souza", cidade: "Campinas", uf: "SP", ultimoLogin: "hoje, 08:55", contratos: 64, vagas: 21, empresas: 18, crmUso: 78, pontuacao: 7620, nivel: "Pro", status: "ativo", mensalidade: 2800, mensalidadeStatus: "pago" },
  { id: "f3", nome: "Smarter Curitiba", responsavel: "Rafael Lima", cidade: "Curitiba", uf: "PR", ultimoLogin: "ontem, 18:30", contratos: 52, vagas: 15, empresas: 14, crmUso: 65, pontuacao: 6340, nivel: "Growth", status: "ativo", mensalidade: 2600, mensalidadeStatus: "pago" },
  { id: "f4", nome: "Smarter BH", responsavel: "Amanda Costa", cidade: "Belo Horizonte", uf: "MG", ultimoLogin: "há 2 dias", contratos: 41, vagas: 12, empresas: 11, crmUso: 54, pontuacao: 5100, nivel: "Pro", status: "ativo", mensalidade: 2400, mensalidadeStatus: "pendente" },
  { id: "f5", nome: "Smarter Recife", responsavel: "João Ferreira", cidade: "Recife", uf: "PE", ultimoLogin: "há 3 dias", contratos: 38, vagas: 8, empresas: 9, crmUso: 42, pontuacao: 4280, nivel: "Starter", status: "atencao", mensalidade: 2200, mensalidadeStatus: "pendente" },
  { id: "f6", nome: "Smarter Manaus", responsavel: "Fernanda Reis", cidade: "Manaus", uf: "AM", ultimoLogin: "há 9 dias", contratos: 12, vagas: 2, empresas: 4, crmUso: 15, pontuacao: 1020, nivel: "Starter", status: "inativo", mensalidade: 2000, mensalidadeStatus: "vencido" },
  { id: "f7", nome: "Smarter Fortaleza", responsavel: "Marcos Alves", cidade: "Fortaleza", uf: "CE", ultimoLogin: "há 7 dias", contratos: 28, vagas: 6, empresas: 8, crmUso: 38, pontuacao: 3150, nivel: "Starter", status: "atencao", mensalidade: 2200, mensalidadeStatus: "vencido" },
];

export const empresas = [
  { id: "e1", nome: "TechCorp Brasil", cnpj: "12.345.678/0001-90", setor: "Tecnologia", cidade: "São Paulo", uf: "SP", responsavel: "Maria Santos", email: "maria@techcorp.com.br", tel: "(11) 99999-1111", estagiarios: 12, cobrancaStatus: "pago", status: "ativa", franqueadoId: "f1" },
  { id: "e2", nome: "Grupo Santander", cnpj: "90.400.888/0001-42", setor: "Financeiro", cidade: "São Paulo", uf: "SP", responsavel: "Roberto Pires", email: "roberto@santander.com.br", tel: "(11) 99999-2222", estagiarios: 8, cobrancaStatus: "pago", status: "ativa", franqueadoId: "f1" },
  { id: "e3", nome: "Logística Brasil", cnpj: "34.567.890/0001-12", setor: "Logística", cidade: "Campinas", uf: "SP", responsavel: "Ana Campos", email: "ana@logbrasil.com.br", tel: "(19) 99999-3333", estagiarios: 5, cobrancaStatus: "pendente", status: "ativa", franqueadoId: "f2" },
  { id: "e4", nome: "MediCare Saúde", cnpj: "56.789.012/0001-34", setor: "Saúde", cidade: "Curitiba", uf: "PR", responsavel: "Dr. Paulo Lima", email: "paulo@medicare.com.br", tel: "(41) 99999-4444", estagiarios: 7, cobrancaStatus: "pago", status: "ativa", franqueadoId: "f3" },
  { id: "e5", nome: "Educação Total", cnpj: "78.901.234/0001-56", setor: "Educação", cidade: "BH", uf: "MG", responsavel: "Cláudia Mendes", email: "claudia@edutotal.com.br", tel: "(31) 99999-5555", estagiarios: 3, cobrancaStatus: "vencido", status: "atencao", franqueadoId: "f4" },
];

export const estudantes = [
  { id: "s1", nome: "Ana Lima", cpf: "123.456.789-00", email: "ana@email.com", tel: "(11) 98888-1111", cidade: "São Paulo", uf: "SP", instituicao: "USP", curso: "Administração", periodo: "4º", disc: "D", discDescricao: "Dominância", status: "em_estagio", matching: 94, candidaturas: 3, franqueadoId: "f1" },
  { id: "s2", nome: "Pedro Carvalho", cpf: "234.567.890-00", email: "pedro@email.com", tel: "(19) 98888-2222", cidade: "Campinas", uf: "SP", instituicao: "UNICAMP", curso: "Engenharia", periodo: "5º", disc: "C", discDescricao: "Conformidade", status: "em_processo", matching: 87, candidaturas: 2, franqueadoId: "f2" },
  { id: "s3", nome: "Juliana Rocha", cpf: "345.678.901-00", email: "juliana@email.com", tel: "(11) 98888-3333", cidade: "São Paulo", uf: "SP", instituicao: "PUC-SP", curso: "Direito", periodo: "3º", disc: "I", discDescricao: "Influência", status: "disponivel", matching: 72, candidaturas: 1, franqueadoId: "f1" },
  { id: "s4", nome: "Lucas Freitas", cpf: "456.789.012-00", email: "lucas@email.com", tel: "(11) 98888-4444", cidade: "São Paulo", uf: "SP", instituicao: "FATEC", curso: "Sistemas de Informação", periodo: "4º", disc: "S", discDescricao: "Estabilidade", status: "disponivel", matching: 68, candidaturas: 2, franqueadoId: "f1" },
  { id: "s5", nome: "Mariana Nunes", cpf: "567.890.123-00", email: "mariana@email.com", tel: "(11) 98888-5555", cidade: "São Paulo", uf: "SP", instituicao: "FGV", curso: "Marketing", periodo: "3º", disc: "I", discDescricao: "Influência", status: "em_estagio", matching: 91, candidaturas: 2, franqueadoId: "f1" },
  { id: "s6", nome: "Rafael Torres", cpf: "678.901.234-00", email: "rafael@email.com", tel: "(11) 98888-6666", cidade: "São Paulo", uf: "SP", instituicao: "UNICAMP", curso: "Ciência da Computação", periodo: "5º", disc: "C", discDescricao: "Conformidade", status: "aprovado", matching: 98, candidaturas: 1, franqueadoId: "f1" },
];

export const vagas = [
  { id: "v1", titulo: "Dev Frontend Jr", empresa: "TechCorp Brasil", empresaId: "e1", area: "TI", cidade: "São Paulo", modalidade: "Híbrido", bolsa: 1500, horario: "08h–14h", cargaHoraria: 30, descricao: "Desenvolvimento de interfaces web com React e TypeScript. Apoio à equipe de front-end no desenvolvimento de features e correção de bugs.", requisitos: "Cursando TI, Engenharia ou áreas correlatas. Conhecimento básico em HTML/CSS/JS.", status: "aberta", candidatos: 14, discDesejado: "C", franqueadoId: "f1" },
  { id: "v2", titulo: "Analista Financeiro", empresa: "Grupo Santander", empresaId: "e2", area: "Finanças", cidade: "São Paulo", modalidade: "Presencial", bolsa: 1200, horario: "09h–15h", cargaHoraria: 30, descricao: "Apoio nas rotinas financeiras, análise de dados e suporte ao time de planejamento financeiro.", requisitos: "Cursando Finanças, Economia ou Contabilidade. Excel intermediário.", status: "aberta", candidatos: 8, discDesejado: "C", franqueadoId: "f1" },
  { id: "v3", titulo: "Aux. Logística", empresa: "Logística Brasil", empresaId: "e3", area: "Operações", cidade: "Campinas", modalidade: "Presencial", bolsa: 900, horario: "07h–13h", cargaHoraria: 30, descricao: "Suporte às operações logísticas, controle de estoque e organização de documentos.", requisitos: "Cursando Logística, Administração ou áreas correlatas.", status: "aberta", candidatos: 22, discDesejado: "S", franqueadoId: "f2" },
  { id: "v4", titulo: "Aux. Enfermagem", empresa: "MediCare Saúde", empresaId: "e4", area: "Saúde", cidade: "Curitiba", modalidade: "Presencial", bolsa: 800, horario: "06h–12h", status: "pausada", candidatos: 6, discDesejado: "S", franqueadoId: "f3" },
  { id: "v5", titulo: "Assistente de Marketing", empresa: "Educação Total", empresaId: "e5", area: "Marketing", cidade: "BH", modalidade: "Remoto", bolsa: 1000, horario: "14h–20h", status: "encerrada", candidatos: 18, discDesejado: "I", franqueadoId: "f4" },
];

export const contratos = [
  { id: "c1", estudante: "Ana Lima", estudanteId: "s1", empresa: "TechCorp Brasil", empresaId: "e1", curso: "Administração", instituicao: "USP", inicio: "2025-01-15", fim: "2025-07-15", bolsa: 1500, auxTransporte: 200, cargaHoraria: 30, status: "ativo", docsGerados: 7, docsTotal: 9, franqueadoId: "f1" },
  { id: "c2", estudante: "Rafael Torres", estudanteId: "s6", empresa: "TechCorp Brasil", empresaId: "e1", curso: "Ciência da Computação", instituicao: "UNICAMP", inicio: "2025-05-01", fim: "2025-11-01", bolsa: 1800, auxTransporte: 250, cargaHoraria: 30, status: "aguardando_assinatura", docsGerados: 2, docsTotal: 9, franqueadoId: "f1" },
  { id: "c3", estudante: "Mariana Nunes", estudanteId: "s5", empresa: "Grupo Santander", empresaId: "e2", curso: "Marketing", instituicao: "FGV", inicio: "2025-02-01", fim: "2025-08-01", bolsa: 1200, auxTransporte: 150, cargaHoraria: 25, status: "ativo", docsGerados: 9, docsTotal: 9, franqueadoId: "f1" },
  { id: "c4", estudante: "Pedro Carvalho", estudanteId: "s2", empresa: "MediCare Saúde", empresaId: "e4", curso: "Engenharia", instituicao: "UNICAMP", inicio: "2024-10-01", fim: "2025-04-01", bolsa: 1100, auxTransporte: 180, cargaHoraria: 20, status: "vencido", docsGerados: 9, docsTotal: 9, franqueadoId: "f3" },
];

export const documentosContrato = [
  { tipo: "Termo de Compromisso de Estágio", sigla: "TCE", status: "assinado", data: "15/01/2025", partes: ["Estudante", "Empresa", "Instituição", "Franqueado"] },
  { tipo: "Plano de Atividades", sigla: "PA", status: "assinado", data: "15/01/2025", partes: ["Estudante", "Empresa"] },
  { tipo: "Avaliação Semestral", sigla: "AS", status: "pendente", data: null, partes: ["Empresa"] },
  { tipo: "Recibo de Bolsa", sigla: "RB", status: "enviado", data: null, partes: ["Estudante"] },
  { tipo: "Declaração de Estágio", sigla: "DE", status: "nao_gerado", data: null, partes: ["Franqueado"] },
  { tipo: "Termo Aditivo", sigla: "TA", status: "nao_gerado", data: null, partes: ["Estudante", "Empresa", "Franqueado"] },
  { tipo: "Parecer Técnico", sigla: "PT", status: "assinado", data: "16/01/2025", partes: ["Franqueado"] },
  { tipo: "Recesso Remunerado", sigla: "RR", status: "nao_gerado", data: null, partes: ["Estudante", "Empresa"] },
  { tipo: "Termo de Rescisão", sigla: "TR", status: "nao_gerado", data: null, partes: ["Estudante", "Empresa", "Franqueado"] },
];

export const crmLeads = [
  { id: "l1", empresa: "Startup Inovar", contato: "Maria Fernandes", email: "maria@inovar.com.br", tel: "(11) 99111-1111", etapa: "proposta", ultimoContato: "hoje", proximaAcao: "Enviar proposta revisada", prioridade: "alta", responsavel: "Carlos Mendes", pontos: 150, diasSemContato: 0 },
  { id: "l2", empresa: "Construções Omega", contato: "Roberto Pinto", email: "roberto@omega.com.br", tel: "(11) 99222-2222", etapa: "negociacao", ultimoContato: "ontem", proximaAcao: "Agendar reunião de fechamento", prioridade: "alta", responsavel: "Carlos Mendes", pontos: 200, diasSemContato: 1 },
  { id: "l3", empresa: "Farmácias Bem Estar", contato: "Cláudia Lima", email: "claudia@bemesstar.com.br", tel: "(11) 99333-3333", etapa: "apresentacao", ultimoContato: "há 3 dias", proximaAcao: "Realizar apresentação", prioridade: "media", responsavel: "Carlos Mendes", pontos: 100, diasSemContato: 3 },
  { id: "l4", empresa: "DataTech Solutions", contato: "André Costa", email: "andre@datatech.com.br", tel: "(11) 99444-4444", etapa: "primeiro_contato", ultimoContato: "há 14 dias", proximaAcao: "Retomar contato urgente", prioridade: "alta", responsavel: "Carlos Mendes", pontos: 50, diasSemContato: 14 },
  { id: "l5", empresa: "Distribuidora ABC", contato: "Luciana Torres", email: "luciana@abc.com.br", tel: "(11) 99555-5555", etapa: "novo_lead", ultimoContato: "há 10 dias", proximaAcao: "Primeiro contato", prioridade: "media", responsavel: "Carlos Mendes", pontos: 25, diasSemContato: 10 },
  { id: "l6", empresa: "Indústria Forte", contato: "Paulo Silveira", email: "paulo@forte.com.br", tel: "(11) 99666-6666", etapa: "fechado", ultimoContato: "há 5 dias", proximaAcao: "Onboarding", prioridade: "baixa", responsavel: "Carlos Mendes", pontos: 500, diasSemContato: 5 },
  { id: "l7", empresa: "Alimentos Sul", contato: "Regina Campos", email: "regina@sul.com.br", tel: "(11) 99777-7777", etapa: "perdido", ultimoContato: "há 20 dias", proximaAcao: "Tentar reativar em 30 dias", prioridade: "baixa", responsavel: "Carlos Mendes", pontos: 0, diasSemContato: 20 },
];

export const funcionarios = [
  { id: "fn1", nome: "Carlos Mendes", email: "carlos@smartersp.com.br", tel: "(11) 98877-1111", cargo: "Gerente", salario: 5500, comissao: 3, status: "ativo", admissao: "2022-03-01", permissoes: ["crm","administrativo","financeiro","estagios","vagas","documentos","relatorios"], franqueadoId: "f1" },
  { id: "fn2", nome: "Beatriz Souza", email: "beatriz@smartersp.com.br", tel: "(11) 98877-2222", cargo: "Consultora de Estágios", salario: 3200, comissao: 2, status: "ativo", admissao: "2023-06-15", permissoes: ["crm","estagios","vagas","documentos"], franqueadoId: "f1" },
  { id: "fn3", nome: "Thiago Martins", email: "thiago@smartersp.com.br", tel: "(11) 98877-3333", cargo: "Financeiro", salario: 3800, comissao: 0, status: "ativo", admissao: "2023-01-10", permissoes: ["financeiro","relatorios"], franqueadoId: "f1" },
  { id: "fn4", nome: "Camila Rocha", email: "camila@smartersp.com.br", tel: "(11) 98877-4444", cargo: "Assistente", salario: 2200, comissao: 1, status: "inativo", admissao: "2024-02-01", permissoes: ["estagios","documentos"], franqueadoId: "f1" },
];

export const engajamentoRede = [
  { franqueadoId: "f5", nome: "Smarter Recife", problema: "Sem vagas novas há 5 dias", prioridade: "alta", ultimoContato: "há 4 dias", proximaAcao: "Ligar para verificar demanda", responsavel: "Equipe Engajamento" },
  { franqueadoId: "f6", nome: "Smarter Manaus", problema: "Sem login há 9 dias + mensalidade vencida", prioridade: "alta", ultimoContato: "há 8 dias", proximaAcao: "Contato urgente — risco de desativação", responsavel: "Equipe Engajamento" },
  { franqueadoId: "f7", nome: "Smarter Fortaleza", problema: "Queda de 3 posições no ranking + CRM parado", prioridade: "alta", ultimoContato: "há 6 dias", proximaAcao: "Treinamento de CRM + Meta de vagas", responsavel: "Equipe Engajamento" },
  { franqueadoId: "f4", nome: "Smarter BH", problema: "Mensalidade pendente + CRM 54%", prioridade: "media", ultimoContato: "há 2 dias", proximaAcao: "Enviar cobrança Pix + dica de CRM", responsavel: "Equipe Engajamento" },
];

export const discProfiles = {
  D: {
    nome: "Dominância",
    emoji: "🦁",
    cor: "#ef4444",
    descricao: "Você é direto, decidido e orientado a resultados. Tem energia para superar obstáculos, liderança natural e foco em alcançar metas. Age com rapidez e não teme desafios.",
    pontosFort: ["Liderança assertiva", "Alta capacidade de decisão", "Foco em resultados", "Determinação e coragem", "Visão estratégica"],
    pontosDesenv: ["Pode ser impaciente com processos", "Tende a desconsiderar sentimentos alheios", "Dificuldade em delegar e ouvir"],
    areas: ["Gestão", "Empreendedorismo", "Direito", "Administração", "Vendas Estratégicas", "Liderança de Equipes"],
    grafico: { D:85, I:40, S:25, C:35 },
  },
  I: {
    nome: "Influência",
    emoji: "🦋",
    cor: "#f59e0b",
    descricao: "Você é comunicativo, entusiasta e inspira as pessoas ao seu redor. Tem grande habilidade para construir relacionamentos, persuadir e criar ambientes motivadores e colaborativos.",
    pontosFort: ["Comunicação natural e envolvente", "Criatividade e inovação", "Alta inteligência emocional", "Facilidade de relacionamento", "Motivação de equipes"],
    pontosDesenv: ["Pode ter dificuldade com prazos e detalhes", "Tende ao excesso de otimismo", "Dificuldade em manter o foco por longo tempo"],
    areas: ["Marketing", "Comunicação", "Publicidade", "RH", "Eventos", "Vendas", "Atendimento ao Cliente"],
    grafico: { D:35, I:85, S:50, C:25 },
  },
  S: {
    nome: "Estabilidade",
    emoji: "🌳",
    cor: "#10b981",
    descricao: "Você é confiável, paciente e consistente. Valoriza harmonia, trabalha melhor em ambientes estáveis e é um pilar de apoio para as equipes. Sua lealdade e dedicação são seus maiores ativos.",
    pontosFort: ["Confiabilidade e consistência", "Excelente trabalho em equipe", "Paciência e equilíbrio emocional", "Escuta ativa", "Lealdade e comprometimento"],
    pontosDesenv: ["Resistência a mudanças repentinas", "Dificuldade em dizer não", "Pode ser passivo em situações de conflito"],
    areas: ["Saúde", "Educação", "Logística", "Atendimento", "Administrativo", "Recursos Humanos", "Suporte"],
    grafico: { D:20, I:45, S:85, C:55 },
  },
  C: {
    nome: "Conformidade",
    emoji: "🔬",
    cor: "#3b82f6",
    descricao: "Você é analítico, preciso e sistemático. Preza pela qualidade e pelo detalhe em tudo que faz. Toma decisões baseadas em dados e evidências, seguindo processos com rigor e excelência.",
    pontosFort: ["Análise crítica apurada", "Alta precisão e qualidade", "Pensamento lógico e estruturado", "Organização e planejamento", "Segurança nas decisões"],
    pontosDesenv: ["Pode ser perfeccionista em excesso", "Dificuldade com ambiguidade e urgência", "Pode se isolar ao se concentrar em tarefas"],
    areas: ["TI", "Engenharia", "Finanças", "Contabilidade", "Ciência de Dados", "Qualidade", "Auditoria"],
    grafico: { D:30, I:20, S:50, C:85 },
  },
};

export const discPerguntas = [
  {
    id: 1,
    enunciado: "Quando você precisa tomar uma decisão importante e rápida, você geralmente:",
    opcoes: [
      { texto: "Decide com confiança, sem medo de errar — resultado importa mais", disc: "D" },
      { texto: "Conversa com outros, busca consenso e garante que todos topam", disc: "I" },
      { texto: "Avalia com calma, pesa os prós e contras antes de agir", disc: "S" },
      { texto: "Pesquisa, analisa dados e só decide quando tem certeza", disc: "C" },
    ],
  },
  {
    id: 2,
    enunciado: "Quando surge um problema no trabalho, sua primeira reação é:",
    opcoes: [
      { texto: "Assumir o controle e resolver diretamente, sem esperar", disc: "D" },
      { texto: "Compartilhar com a equipe e resolver juntos de forma criativa", disc: "I" },
      { texto: "Manter a calma, seguir o protocolo e encontrar solução estável", disc: "S" },
      { texto: "Investigar a causa raiz com detalhes antes de propor solução", disc: "C" },
    ],
  },
  {
    id: 3,
    enunciado: "Colegas e amigos provavelmente te descrevem como:",
    opcoes: [
      { texto: "Direto, determinado e focado em resultados", disc: "D" },
      { texto: "Animado, sociável e cheio de ideias", disc: "I" },
      { texto: "Confiável, paciente e sempre disposto a ajudar", disc: "S" },
      { texto: "Cuidadoso, preciso e muito organizado", disc: "C" },
    ],
  },
  {
    id: 4,
    enunciado: "Qual tipo de ambiente de trabalho te deixa mais motivado?",
    opcoes: [
      { texto: "Dinâmico, com autonomia, metas desafiadoras e poder de decisão", disc: "D" },
      { texto: "Colaborativo, criativo, com liberdade de expressão e reconhecimento", disc: "I" },
      { texto: "Estável, harmonioso, com rotina clara e boas relações", disc: "S" },
      { texto: "Organizado, com processos bem definidos e foco em qualidade", disc: "C" },
    ],
  },
  {
    id: 5,
    enunciado: "Em reuniões de equipe, você costuma:",
    opcoes: [
      { texto: "Liderar a discussão, propor objetivos claros e tomar decisões", disc: "D" },
      { texto: "Engajar todos, trazer entusiasmo e propor ideias inovadoras", disc: "I" },
      { texto: "Ouvir atentamente, apoiar o grupo e buscar consenso", disc: "S" },
      { texto: "Fazer perguntas técnicas, analisar riscos e verificar dados", disc: "C" },
    ],
  },
  {
    id: 6,
    enunciado: "Ao receber críticas sobre seu trabalho, você prefere:",
    opcoes: [
      { texto: "Feedback direto e objetivo — sem rodeios, foco na solução", disc: "D" },
      { texto: "Feedback positivo, motivador, que reconheça seu esforço", disc: "I" },
      { texto: "Feedback calmo, em privado, com cuidado para não magoar", disc: "S" },
      { texto: "Feedback detalhado, com evidências e exemplos concretos", disc: "C" },
    ],
  },
  {
    id: 7,
    enunciado: "O que mais te incomoda no trabalho?",
    opcoes: [
      { texto: "Lentidão, burocracia e falta de autonomia para agir", disc: "D" },
      { texto: "Ambientes frios, sem colaboração ou reconhecimento", disc: "I" },
      { texto: "Mudanças frequentes e falta de previsibilidade", disc: "S" },
      { texto: "Erros, imprecisão e trabalho feito sem cuidado", disc: "C" },
    ],
  },
  {
    id: 8,
    enunciado: "Quando você assume um novo projeto, sua principal preocupação é:",
    opcoes: [
      { texto: "Definir metas claras, prazos e garantir que haverá resultado", disc: "D" },
      { texto: "Apresentar o projeto de forma inspiradora e engajar todos", disc: "I" },
      { texto: "Entender bem o processo, garantir estabilidade e não errar", disc: "S" },
      { texto: "Mapear todos os riscos, planejar cada etapa com detalhes", disc: "C" },
    ],
  },
  {
    id: 9,
    enunciado: "Qual frase te representa melhor?",
    opcoes: [
      { texto: '"Prefiro pedir perdão a pedir permissão."', disc: "D" },
      { texto: '"O sucesso é melhor quando compartilhado com todos."', disc: "I" },
      { texto: '"Devagar e sempre — consistência vence a pressa."', disc: "S" },
      { texto: '"Se vale a pena fazer, vale a pena fazer direito."', disc: "C" },
    ],
  },
  {
    id: 10,
    enunciado: "Em situações de conflito com um colega, você tende a:",
    opcoes: [
      { texto: "Enfrentar diretamente e resolver na hora, sem deixar arrastar", disc: "D" },
      { texto: "Buscar diálogo, mostrar empatia e encontrar um acordo", disc: "I" },
      { texto: "Evitar confronto e buscar manter a paz do ambiente", disc: "S" },
      { texto: "Analisar a situação com calma e buscar uma solução lógica", disc: "C" },
    ],
  },
];

// Contrato completo para geração de documentos
export const contratoCompleto = {
  numero: "001/2025",
  dataAssinatura: "15/01/2025",
  cidadeAssinatura: "São Paulo",
  tipoEstagio: "Não Obrigatório",
  // Estudante
  estudante: { nome:"Ana Lima", cpf:"123.456.789-00", rg:"12.345.678-9", dataNascimento:"10/03/2002", telefone:"(11) 98888-1111", celular:"(11) 98888-1111", email:"ana@email.com", endereco:"Rua das Flores, 100", bairro:"Jardim Paulista", cidade:"São Paulo", estado:"SP", cep:"01310-000", curso:"Administração de Empresas", periodo:"4º", semestre:"2025/1", previsaoConclusao:"Julho/2026", disc:"D" },
  // Empresa
  empresa: { nomeFan:"TechCorp", razaoSocial:"TechCorp Brasil Ltda.", cnpj:"12.345.678/0001-90", endereco:"Av. Paulista, 1000", bairro:"Bela Vista", cidade:"São Paulo", estado:"SP", cep:"01310-100", telefone:"(11) 3333-1111", email:"rh@techcorp.com.br", representante:"Carlos Mendes", cargoRepresentante:"Diretor de RH", supervisor:"Maria Santos", cargoSupervisor:"Coordenadora de RH", emailSupervisor:"maria@techcorp.com.br", telefoneSupervisor:"(11) 99999-2222" },
  // Instituição
  instituicao: { nomeFan:"USP", razaoSocial:"Universidade de São Paulo", cnpj:"63.025.530/0001-04", endereco:"Rua da Reitoria, 374", bairro:"Cidade Universitária", cidade:"São Paulo", estado:"SP", cep:"05508-220", telefone:"(11) 3091-1000", email:"estagios@usp.br", orientador:"Prof. Dr. José Silva", cargoOrientador:"Coordenador de Estágios" },
  // Smarter
  smarter: { razaoSocial:"Smarter Estágios Agente de Integração Ltda.", cnpj:"XX.XXX.XXX/0001-XX", endereco:"Rua das Palmeiras, 200", bairro:"Centro", cidade:"São Paulo", estado:"SP", cep:"01000-000", telefone:"(11) 99000-0000", email:"contato@smarter.com.br", responsavel:"Diretor Executivo" },
  // Estágio
  estagio: { dataInicio:"15/01/2025", dataFim:"15/07/2025", valorBolsa:1500, valorBolsaExtenso:"um mil e quinhentos reais", auxilioTransporte:200, beneficios:"Auxílio Transporte", chDiaria:6, chSemanal:30, intervalo:60, atividades:"Apoio nas rotinas administrativas, elaboração de relatórios, atendimento ao cliente, suporte ao time financeiro e organização de documentos.", localEstagio:"Av. Paulista, 1000 — São Paulo/SP", diasSemana:"Segunda a Sexta", horarioInicio:"08:00", horarioFim:"14:00", horarios:[{dia:"Segunda-feira",h1:"08:00",h2:"14:00"},{dia:"Terça-feira",h1:"08:00",h2:"14:00"},{dia:"Quarta-feira",h1:"08:00",h2:"14:00"},{dia:"Quinta-feira",h1:"08:00",h2:"14:00"},{dia:"Sexta-feira",h1:"08:00",h2:"14:00"}], apoliceSeguro:"212709/M-65358303000126", seguradora:"PORTO SEGURO S.A", valorEmpresa:1800, vencimento:5 },
};

export type StatusDocumento = "nao_gerado"|"rascunho"|"gerado"|"enviado_assinatura"|"aguardando_assinatura"|"assinado"|"cancelado"|"vencido";

export const tiposDocumento = [
  { id:"tce", titulo:"Termo de Compromisso de Estágio", sigla:"TCE", obrigatorio:true, assinantes:["IES","Empresa","Estagiário","Smarter"], descricao:"Documento principal que formaliza o estágio conforme Lei 11.788/2008" },
  { id:"pe",  titulo:"Plano de Estágio", sigla:"PE", obrigatorio:true, assinantes:["IES","Empresa"], descricao:"Plano de atividades e horários do estagiário" },
  { id:"ta",  titulo:"Termo Aditivo", sigla:"TA", obrigatorio:false, assinantes:["IES","Empresa","Estagiário","Smarter"], descricao:"Alterações de prazo, bolsa, atividades ou carga horária" },
  { id:"tr",  titulo:"Rescisão ao Termo de Compromisso", sigla:"TR", obrigatorio:false, assinantes:["IES","Empresa","Estagiário","Smarter"], descricao:"Encerramento antecipado do estágio" },
  { id:"rr",  titulo:"Recibo de Rescisão", sigla:"RR", obrigatorio:false, assinantes:["Estagiário"], descricao:"Recibo com cálculo de bolsa proporcional e recesso" },
  { id:"rec", titulo:"Termo de Recesso Remunerado", sigla:"REC", obrigatorio:false, assinantes:["Estagiário","Empresa"], descricao:"Recesso remunerado de 30 dias por ano (Lei 11.788/08)" },
  { id:"rpb", titulo:"Recibo de Pagamento de Bolsa", sigla:"RPB", obrigatorio:true, assinantes:["Estagiário"], descricao:"Comprovante mensal de pagamento da bolsa-auxílio" },
  { id:"re",  titulo:"Termo de Realização de Estágio", sigla:"RE", obrigatorio:false, assinantes:["Empresa"], descricao:"Declaração ao final do estágio" },
  { id:"as",  titulo:"Avaliação Semestral", sigla:"AS", obrigatorio:true, assinantes:["Empresa"], descricao:"Avaliação de desempenho obrigatória a cada 6 meses" },
  { id:"pt",  titulo:"Parecer Técnico", sigla:"PT", obrigatorio:false, assinantes:["Smarter"], descricao:"Parecer do franqueado sobre o candidato" },
  { id:"cps", titulo:"Contrato de Prestação de Serviços", sigla:"CPS", obrigatorio:false, assinantes:["Smarter","Empresa"], descricao:"Contrato entre Smarter e empresa parceira" },
];
