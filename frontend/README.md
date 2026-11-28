
# Bella Cavalli — Beleza & Bem-Estar 🌹

![Angular](https://img.shields.io/badge/Angular-21-DD0031?logo=angular)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![SCSS](https://img.shields.io/badge/SCSS-CC6699?logo=sass&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?logo=git&logoColor=white)
![Status](https://img.shields.io/badge/Status-Em%20desenvolvimento-yellow)

Aplicação web desenvolvida para uma profissional da área
de estética e bem-estar, com foco na apresentação de serviços
e na implementação de um sistema de agendamento online.

## 🚀 Sobre o projeto

A Bella Cavalli é um projeto voltado para uma necessidade
real de negócio, desenvolvido de forma incremental,
com foco em:

- Experiência do usuário (UX)
- Responsividade
- Componentização
- Organização e manutenção do código
- Desempenho
- Otimização para mecanismos de busca (SEO)
- Evolução e escalabilidade da aplicação

O projeto também faz parte da minha evolução profissional
como desenvolvedor Full Stack, aplicando conhecimentos
técnicos na construção de uma solução real.

## 💻 Stack tecnológica

### Front-end

- Angular 21
- TypeScript
- HTML5
- SCSS

### Recursos do Angular

- Standalone Components
- Angular Signals
- Angular Forms
- Angular SSR
- Prerender (SSG)
- Hydration
- Event Replay

### Ferramentas de desenvolvimento

- Git
- GitHub
- Prettier
- Visual Studio Code
- npm

### Back-end (planejado)

- PHP
- Laravel
- MySQL
- API REST

## ✅ Funcionalidades implementadas

### Interface e experiência do usuário

- Página inicial responsiva
- Identidade visual personalizada
- Navegação adaptada para dispositivos móveis
- Catálogo com 8 procedimentos estéticos
- Cartões interativos com informações dos serviços
- Componentização da interface
- Separação dos dados da camada de apresentação

### Agendamento

- Interface de agendamento online
- Seleção de procedimentos
- Seleção de datas e horários
- Bloqueio de datas anteriores
- Validação de horários que já passaram
- Formulário com dados da cliente
- Máscara de telefone
- Validação dos campos obrigatórios
- Resumo da solicitação de agendamento

> Atualmente, os horários são demonstrativos.
> A consulta de disponibilidade real e a persistência
> dos agendamentos serão implementadas no back-end.

### Desempenho e SEO

- Configuração do Angular SSR
- Pré-renderização de conteúdo estático (SSG)
- Hydration e Event Replay
- Título e descrição personalizados
- Meta tags de SEO
- Open Graph básico
- Favicon personalizado
- Configuração do robots.txt

## 🗺️ Roadmap

### Front-end

- [x] Estrutura inicial da aplicação
- [x] Identidade visual
- [x] Layout responsivo
- [x] Catálogo de procedimentos
- [x] Interface de agendamento
- [x] Validação do formulário
- [x] Angular SSR e Prerender
- [x] Configuração inicial de SEO
- [ ] Refatoração do formulário com Signals e Computed
- [ ] Integração com a API

### Back-end

- [ ] Estrutura inicial do Laravel
- [ ] Modelagem do banco de dados
- [ ] Desenvolvimento da API REST
- [ ] Cadastro de procedimentos
- [ ] Gerenciamento de datas e horários disponíveis
- [ ] Persistência dos agendamentos
- [ ] Controle de conflitos de horários
- [ ] Autenticação e autorização

### Painel administrativo

- [ ] Login da profissional
- [ ] Dashboard administrativo
- [ ] Visualização da agenda
- [ ] Gerenciamento de agendamentos
- [ ] Bloqueio de datas e horários
- [ ] Integração com WhatsApp

### Publicação

- [ ] Definição do domínio oficial
- [ ] Configuração de hospedagem
- [ ] Sitemap.xml
- [ ] Dados estruturados (JSON-LD)
- [ ] Otimização de SEO local
- [ ] Publicação em produção

## 🏗️ Arquitetura planejada

```text
Cliente
   |
   v
Angular 21
   |
   | API REST / JSON
   v
PHP / Laravel
   |
   v
MySQL
```

O front-end será responsável pela interface e pela
experiência do usuário.

O back-end será responsável pelas regras de negócio,
autenticação, disponibilidade de horários e persistência
dos dados.

## 🎨 Identidade visual

O projeto utiliza uma identidade visual elegante,
inspirada no segmento de estética e bem-estar.

- Champanhe
- Dourado
- Vinho
- Marfim

## 📂 Estrutura do projeto

```text
bella-cavalli/
├── frontend/
│   ├── public/
│   │   ├── images/
│   │   │   └── procedimentos/
│   │   └── robots.txt
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/
│   │   │   │   ├── procedimentos/
│   │   │   │   └── agendamento/
│   │   │   ├── core/
│   │   │   │   └── data/
│   │   │   ├── app.config.ts
│   │   │   ├── app.config.server.ts
│   │   │   └── app.routes.server.ts
│   │   ├── index.html
│   │   ├── main.ts
│   │   ├── main.server.ts
│   │   └── server.ts
│   ├── angular.json
│   └── package.json
└── README.md
```

## ⚙️ Executando localmente

### Pré-requisitos

- Node.js compatível com Angular 21
- npm
- Git

### Instalação

Clone o repositório:

```bash
git clone https://github.com/Heron-Alves/bella-cavalli.git
```

Entre na pasta do front-end:

```bash
cd bella-cavalli/frontend
```

Instale as dependências:

```bash
npm ci
```

Inicie o servidor de desenvolvimento:

```bash
npm start
```

Acesse:

http://localhost:4200

## 📦 Build de produção

Para gerar a versão de produção da aplicação:

```bash
npm run build
```

O Angular realizará a compilação e a pré-renderização
das rotas configuradas.

Os arquivos gerados estarão disponíveis em:

```text
frontend/dist/frontend/
```

Para testar o conteúdo estático gerado:

```bash
npx serve dist/frontend/browser -l 4201
```

Acesse:

http://localhost:4201

## 📈 Evolução do projeto

O desenvolvimento está sendo realizado por etapas,
com versionamento no GitHub e validação das funcionalidades
a cada nova implementação.

O projeto também recebe melhorias a partir de estudos,
testes e feedbacks da comunidade de desenvolvedores.

A próxima etapa será o aprimoramento do gerenciamento
de estado do formulário utilizando Angular Signals e
Computed, seguido pela implementação do back-end.

## 👨‍💻 Desenvolvedor

**Heron Alves**

Desenvolvedor Backend & Full Stack

- GitHub: https://github.com/Heron-Alves
- LinkedIn: https://www.linkedin.com/in/heron-alves-542015216/

## 📌 Status

🚧 Projeto em desenvolvimento.
