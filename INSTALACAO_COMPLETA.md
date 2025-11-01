# 🚀 Guia Completo de Instalação

## ✅ Checklist de Pré-requisitos

Antes de começar, certifique-se de ter:

- [ ] Node.js versão 18 ou superior instalado
- [ ] npm (vem com Node.js)
- [ ] Editor de código (VS Code recomendado)
- [ ] Navegador moderno (Chrome, Firefox, Edge)

---

## 📥 Passo 1: Instalar Node.js

### Windows

1. Acesse: https://nodejs.org
2. Baixe a versão **LTS (Recommended)**
3. Execute o instalador
4. Siga as instruções (deixe as opções padrão)
5. Reinicie o terminal/cmd

### Verificar Instalação

Abra o terminal e execute:

```bash
node --version
# Deve mostrar: v18.x.x ou superior

npm --version
# Deve mostrar: 9.x.x ou superior
```

---

## 📂 Passo 2: Navegar até a Pasta do Projeto

```bash
# Windows (CMD ou PowerShell)
cd D:\Guilherme\Codigos\Mentores\mentores

# Verificar se está na pasta certa
dir
# Deve ver: package.json, README.md, etc
```

---

## 📦 Passo 3: Instalar Dependências

```bash
# Limpar cache (opcional, mas recomendado)
npm cache clean --force

# Instalar todas as dependências
npm install
```

Este comando vai instalar:
- Next.js
- React
- Tailwind CSS
- next-themes
- react-icons
- framer-motion

**Tempo estimado:** 2-5 minutos (depende da internet)

### Se der erro de permissão:

```bash
# Windows (rodar como Administrador)
# PowerShell:
npm install --legacy-peer-deps

# Ou
npm install --force
```

---

## 🚀 Passo 4: Rodar o Projeto

```bash
npm run dev
```

**Saída esperada:**

```
ready - started server on 0.0.0.0:3000, url: http://localhost:3000
event - compiled client and server successfully
```

---

## 🌐 Passo 5: Acessar no Navegador

Abra seu navegador e acesse:

```
http://localhost:3000
```

Você deve ver o **Dashboard de Mentorias**! 🎉

---

## 🛑 Parar o Servidor

No terminal onde está rodando, pressione:

```
Ctrl + C
```

---

## 🔧 Comandos Úteis

```bash
# Rodar em desenvolvimento
npm run dev

# Fazer build de produção
npm run build

# Rodar versão de produção
npm start

# Limpar e reinstalar tudo
rm -rf node_modules package-lock.json
npm install
```

---

## 🐛 Solução de Problemas Comuns

### Erro: "npm: command not found"

**Solução:** Node.js não está instalado ou não está no PATH.

1. Reinstale o Node.js
2. Reinicie o terminal
3. Teste: `node --version`

---

### Erro: "Cannot find module 'next'"

**Solução:** Dependências não foram instaladas.

```bash
npm install
```

---

### Erro: "Port 3000 is already in use"

**Solução:** Porta 3000 já está em uso.

```bash
# Usar outra porta
npm run dev -- -p 3001

# Ou matar o processo na porta 3000 (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

---

### Erro: "EACCES: permission denied"

**Solução:** Problema de permissões.

```bash
# Windows: Rodar terminal como Administrador

# Ou tentar:
npm install --unsafe-perm
```

---

### Página em branco ou erro 404

**Soluções:**

1. Certifique-se que `npm run dev` está rodando
2. Limpe o cache do navegador (Ctrl+Shift+Del)
3. Acesse: http://localhost:3000 (não https)
4. Verifique erros no console (F12)

---

### Estilos não aparecem / Design quebrado

**Soluções:**

1. Pare o servidor (Ctrl+C)
2. Limpe a pasta `.next`:
   ```bash
   rm -rf .next
   npm run dev
   ```
3. Verifique se Tailwind CSS está configurado

---

## 📁 Estrutura de Pastas (Importante)

Certifique-se que tem estas pastas/arquivos:

```
mentores/
├── components/         ✅ Componentes React
├── data/              ✅ Dados das fases
├── lib/               ✅ Funções auxiliares
├── pages/             ✅ Páginas Next.js
├── public/            ✅ Arquivos públicos
├── styles/            ✅ Estilos CSS
├── package.json       ✅ Dependências
├── next.config.js     ✅ Config Next.js
└── tailwind.config.js ✅ Config Tailwind
```

---

## 🎯 Próximos Passos

Depois de rodar com sucesso:

1. ✅ Adicione seu primeiro mentorado
2. ✅ Explore as 6 fases da Trilha Ignição
3. ✅ Adicione anotações em cada fase
4. ✅ Confira os materiais, perguntas e desafios

---

## 📞 Precisa de Ajuda?

Se ainda tiver problemas:

1. Verifique se seguiu TODOS os passos
2. Tire print do erro completo
3. Entre em contato com o suporte técnico
4. WhatsApp: (12) 98106-2959

---

## 🎉 Tudo Funcionando?

Parabéns! Agora você pode:

- Gerenciar seus mentorados
- Acompanhar o progresso nas 6 fases
- Usar os materiais guia para mentorias efetivas
- Registrar anotações importantes

**Boas mentorias!** 🚀

