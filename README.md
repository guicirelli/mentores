# 🎓 Sistema de Gestão de Mentorias - Instituto Organização

Sistema completo para mentores gerenciarem mentorados e acompanharem as 6 fases da **Trilha Ignição**.

## ✨ Funcionalidades

- 📝 **Gestão de Mentorados** - Adicione e organize seus mentorados
- 🎯 **6 Fases da Trilha Ignição** - Acompanhe o progresso em cada fase
- 📋 **Anotações por Fase** - Registre observações importantes sobre cada mentorado
- 📚 **Materiais de Apoio** - Lista de materiais para enviar em cada fase
- ❓ **Perguntas Guia** - Perguntas orientadoras para sessões de mentoria
- 🏆 **Desafios** - Desafios práticos para os mentorados completarem
- 💾 **Armazenamento Local** - Dados salvos no navegador (localStorage)
- 🎨 **Interface Moderna** - Design responsivo e intuitivo

## 🚀 Instalação Rápida

### Pré-requisitos

- Node.js 18+ instalado ([Baixar Node.js](https://nodejs.org))

### Passo a Passo

```bash
# 1. Entre na pasta do projeto
cd mentores

# 2. Instale as dependências
npm install

# 3. Rode o projeto em modo desenvolvimento
npm run dev
```

Acesse: **http://localhost:3000**

## 📂 Estrutura do Projeto

```
/
├── components/
│   ├── dashboard/           # Componentes do dashboard
│   │   ├── Sidebar.js      # Menu lateral
│   │   ├── DashboardLayout.js
│   │   ├── MentoradoCard.js
│   │   ├── FaseCard.js     # Card de cada fase
│   │   └── AddMentoradoModal.js
│   └── ui/                 # Componentes reutilizáveis
├── data/
│   └── fases.json          # Configuração das 6 fases
├── lib/
│   ├── storage.js          # Funções de armazenamento
│   └── utils.js            # Utilitários
├── pages/
│   ├── index.js            # Dashboard principal
│   ├── mentorado/[id].js   # Página de cada mentorado
│   ├── _app.js
│   └── _document.js
├── public/                 # Arquivos públicos
└── styles/
    └── globals.css         # Estilos globais
```

## 🎯 As 6 Fases da Trilha Ignição

### Fase 1: Apresentação Inicial + Trilha Ignição
**Objetivo:** Conhecer/Atualizar Mentorado
- Mapeamento de habilidades
- Definição de objetivos
- Identificação de gaps

### Fase 2: Trilha Ignição + Habilidades Técnicas
**Objetivo:** Desenvolver Base Técnica
- Roadmap de tecnologias
- Exercícios práticos
- Suporte com @goshDev

### Fase 3: Parear Mercado + Treinamentos
**Objetivo:** Conectar com Oportunidades
- Plataformas freelancer
- Prospecção de clientes
- Definição de nicho

### Fase 4: Vitrine + Treinamentos
**Objetivo:** Posicionamento Profissional
- Portfólio online
- Otimização LinkedIn
- Personal branding

### Fase 5: MVP + Treinamentos
**Objetivo:** Entregar Valor Real
- Desenvolvimento de MVP
- Gestão de projetos
- Primeiro cliente

### Fase 6: Divulgação + Nova Tração
**Objetivo:** Escalar Resultados
- Marketing pessoal
- Networking
- Métricas e KPIs

## 🛠️ Tecnologias Utilizadas

- **Next.js 14** - Framework React
- **Tailwind CSS** - Estilização
- **next-themes** - Tema dark/light
- **react-icons** - Ícones
- **localStorage** - Persistência de dados

## 📝 Como Usar

### 1. Adicionar Mentorado

1. Clique em "Adicionar Mentorado" no dashboard
2. Preencha nome, email, telefone e observações
3. Clique em "Adicionar"

### 2. Acompanhar Progresso

1. Clique no card do mentorado
2. Veja as 6 fases e o progresso atual
3. Clique em cada fase para expandir

### 3. Gerenciar Fase

Cada fase tem 4 abas:

- **Anotações:** Suas observações sobre o mentorado
- **Materiais:** Lista de materiais para enviar
- **Perguntas Guia:** Perguntas para fazer na sessão
- **Desafios:** Tarefas para o mentorado completar

### 4. Marcar Fase como Concluída

- Clique no ícone de check ao lado da fase
- A fase ficará marcada como concluída

### 5. Adicionar Anotações

- Expanda a fase desejada
- Vá na aba "Anotações"
- Digite e clique em "Adicionar"

## 🎨 Personalização

### Alterar Cores

Edite `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      brand: {
        DEFAULT: '#3cb8ff', // Sua cor primária
        dark: '#2a9fd9',    // Cor secundária
      },
    },
  },
}
```

### Customizar Fases

Edite `data/fases.json` para alterar:
- Materiais de envio
- Perguntas guia
- Desafios
- Cores das fases

## 📊 Estatísticas do Dashboard

O dashboard mostra automaticamente:
- Total de mentorados
- Mentorados em progresso
- Mentorados que concluíram todas as fases

## 💾 Dados e Backup

Os dados são salvos automaticamente no **localStorage** do navegador.

⚠️ **Importante:**
- Dados são salvos localmente (não há banco de dados)
- Para backup, você pode exportar os dados do localStorage
- Limpar cache do navegador apaga os dados

### Fazer Backup Manual

Abra o Console do navegador (F12) e rode:

```javascript
// Exportar dados
console.log(localStorage.getItem('mentores_data'));

// Importar dados
localStorage.setItem('mentores_data', 'SEU_BACKUP_JSON');
```

## 🚀 Deploy em Produção

```bash
# Build para produção
npm run build

# A pasta 'out' conterá os arquivos estáticos
```

### Deploy no Netlify

1. Conecte seu repositório GitHub
2. Configure:
   - Build command: `npm run build`
   - Publish directory: `out`
3. Deploy!

### Deploy no Vercel

```bash
npm install -g vercel
vercel
```

## 🐛 Solução de Problemas

### Erro: "npm não encontrado"

Instale o Node.js: https://nodejs.org

### Erro ao instalar dependências

```bash
# Limpar cache e reinstalar
rm -rf node_modules package-lock.json
npm install
```

### Página em branco

1. Verifique se `npm run dev` está rodando
2. Acesse http://localhost:3000
3. Verifique erros no console (F12)

### Dados desapareceram

Os dados ficam no localStorage do navegador. Se limpou o cache, os dados foram perdidos.

## 📱 Mobile

O sistema é totalmente responsivo e funciona perfeitamente em dispositivos móveis.

## 🤝 Contribuindo

Este é um projeto privado do Instituto Organização. Para sugestões ou problemas, entre em contato com a equipe de desenvolvimento.

## 📄 Licença

Propriedade do Instituto Organização © 2025

---

**Desenvolvido com ❤️ para mentores transformarem vidas**

📞 **Contato:** (12) 98106-2959  
🌐 **IA de Suporte:** @goshDev

