# Smarter One V2 — Protótipo Navegável

Plataforma SaaS de Gestão de Estágios — Smarter Estágios

## Stack
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- Lucide React (ícones)

## Instalação e uso local

```bash
# 1. Instale as dependências
npm install

# 2. Rode em modo desenvolvimento
npm run dev

# 3. Acesse no navegador
http://localhost:3000
```

## Build para produção

```bash
npm run build
npm start
```

## Deploy no Vercel

1. Suba o projeto para um repositório GitHub
2. Acesse vercel.com → "New Project" → importe o repositório
3. Deixe as configurações padrão (Next.js é detectado automaticamente)
4. Clique em "Deploy"

## Módulos disponíveis

| Rota                      | Módulo                        |
|---------------------------|-------------------------------|
| `/`                       | Login (seleção de perfil)     |
| `/dashboard`              | Dashboard Franqueadora        |
| `/franqueados`            | Lista de Franqueados          |
| `/franqueados/[id]`       | Detalhe do Franqueado         |
| `/gamificacao`            | Ranking e Missões             |
| `/empresas`               | Empresas Parceiras            |
| `/estudantes`             | Banco de Currículos           |
| `/vagas`                  | Vagas Publicadas              |
| `/processos-seletivos`    | Kanban Seletivo               |
| `/contratos`              | Contratos de Estágio          |
| `/financeiro`             | Financeiro + Pix              |
| `/crm`                    | CRM com Pipeline              |
| `/funcionarios`           | Equipe e Permissões           |
| `/engajamento`            | Painel Diário de Rede         |
| `/painel-empresa`         | Painel da Empresa             |
| `/painel-estudante`       | Painel do Estudante + DISC    |
| `/cadastro-estudante`     | Link Público — Estudante      |
| `/cadastro-empresa`       | Link Público — Empresa/Lead   |

## Perfis de acesso (simulados)

| Perfil         | Acesso                               |
|----------------|--------------------------------------|
| Franqueadora   | Dashboard completo + rede inteira    |
| Franqueado     | Dados da sua unidade                 |
| Empresa        | Painel Empresa                       |
| Estudante      | Painel Estudante + Teste DISC        |

## Dados
Todos os dados são mockados em `lib/mock-data.ts`.
Nenhum backend real é necessário nesta versão.

---
Smarter Estágios © 2025
