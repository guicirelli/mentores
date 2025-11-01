# 📑 Menu Lateral (Sidebar) - Estrutura Completa

## 🎨 Visual da Sidebar

```
┌─────────────────────────────┐
│  [I] Instituto              │
│      Organizacionista       │
├─────────────────────────────┤
│                             │
│  🏠 Home                    │ ← Recursos do Mentor
│                             │
│  📚 Meu Conhecimento        │ ← SEU banco pessoal
│                             │
│  ─────────────────────      │ ← Divisor
│                             │
│  👥 Mentorados (3) ▼        │ ← Clique para abrir/fechar
│     ├─ João Silva           │
│     ├─ Maria Santos         │
│     └─ Pedro Costa          │
│                             │
└─────────────────────────────┘
```

---

## 📍 3 Seções do Menu

### **1. 🏠 Home**

**O que é:**
- Página de recursos do mentor
- Visão geral do sistema
- Adicionar mentorados

**O que tem:**
- Botão "Adicionar Novo Mentorado"
- Fluxo da Mentoria (6 fases)
- Materiais Prontos (exemplos)
- Perguntas Guia (preview)
- Desafios Práticos (preview)

**Quando usar:**
- Início de cada dia
- Adicionar novo mentorado
- Consultar fluxo geral
- Relembrar estrutura

---

### **2. 📚 Meu Conhecimento** ⭐ NOVO!

**O que é:**
- SEU bloco de anotações pessoal
- Banco de dicas, frases, argumentos
- Para usar com TODOS os mentorados

**O que salvar:**
- 💡 Dicas/Técnicas que funcionam
- 💬 Frases prontas motivacionais
- 🎯 Argumentos persuasivos
- 📚 Materiais/recursos úteis
- 🏋️ Exercícios práticos
- ❓ Perguntas importantes
- 📝 Templates reutilizáveis

**Quando usar:**
- ANTES da sessão (revisar)
- DURANTE (consultar rápido)
- DEPOIS (adicionar novos insights)

**Exemplos do que adicionar:**
```
✅ Estrutura de desenvolvimento de texto
✅ Frase: "Todo especialista já foi iniciante..."
✅ Argumento: Por que fazer portfólio
✅ Lista de plataformas freelancer
✅ Exercício: Comercial de 30s
✅ Pergunta: "Onde quer estar em 6 meses?"
✅ Template: Proposta comercial
```

---

### **3. 👥 Mentorados** (Expansível)

**O que é:**
- Lista de todos seus mentorados
- Clique para abrir/fechar
- Acesso rápido a cada um

**Como funciona:**
```
1. Clique em "Mentorados (3)" → Abre lista
2. Mostra APENAS os nomes
3. Clique no nome → Vai para página dele
```

**O que mostra:**
- Nome do mentorado
- Destaque se for página ativa
- Trunca nomes longos
- Tooltip com nome completo

**Quando usar:**
- Navegar entre mentorados
- Acesso rápido
- Durante sessões

---

## 🎯 Fluxo de Navegação

### **Cenário 1: Preparar Sessão**

```
1. Sidebar → Meu Conhecimento
2. Filtro → "Pergunta Importante"
3. Revisa perguntas que você salvou
4. Sidebar → [Nome Mentorado]
5. Revisa anotações da última vez
6. Pronto para sessão!
```

### **Cenário 2: Durante Sessão**

```
1. Está na página do mentorado
2. Mentorado pergunta sobre skills
3. Sidebar → Meu Conhecimento
4. Busca → "pareamento skills"
5. Encontra sua dica salva
6. Explica usando sua dica
7. Volta → Sidebar → [Mentorado]
8. Faz anotação sobre o que discutiu
```

### **Cenário 3: Adicionar Insight**

```
1. Terminou sessão
2. Teve insight importante
3. Sidebar → Meu Conhecimento
4. Adicionar → Nova dica
5. Salva para usar depois
```

---

## 📱 Responsividade

### **Desktop:**
- Sidebar sempre visível
- Largura fixa: 256px
- Scroll na lista de mentorados

### **Mobile:**
- Menu hambúrguer ≡ (topo esquerdo)
- Sidebar desliza da esquerda
- Overlay escuro ao clicar fora
- Fecha ao clicar em link

---

## 🎨 Cores e Identidade Visual

### **Gradientes:**
- **Home:** Azul → Índigo
- **Meu Conhecimento:** Roxo → Rosa
- **Mentorados:** Sem gradiente (texto)

### **Estados:**
- **Ativo:** Gradiente + sombra colorida
- **Hover:** Fundo cinza + texto branco
- **Normal:** Texto cinza

---

## 💡 Dicas de Uso

### **Organize seu conhecimento:**

Por **categoria:**
```
💡 Dicas → Técnicas gerais
💬 Frases → Para motivar
🎯 Argumentos → Para convencer
📚 Materiais → Links/recursos
```

Por **fase da mentoria:**
```
Tags: fase1, fase2, fase3...
Busca rápida por fase!
```

Por **tema:**
```
Tags: skills, networking, linkedin, ingles...
Agrupa por assunto!
```

### **Use tags inteligentemente:**

Ao invés de:
```
Tags: dica
```

Faça:
```
Tags: comunicacao, escrita, texto, fase1, importante
```

**Mais tags = mais fácil encontrar depois!**

---

## 🔄 Sincronização com Mentorados

**Importante:**

- ❌ Banco de Conhecimento ≠ Anotações do Mentorado
- ✅ Banco = Seu conhecimento geral (reutilizável)
- ✅ Anotações = Específicas de cada mentorado

**Exemplo:**

**No Banco de Conhecimento:**
```
Título: Como Fazer Comercial de Skills
Categoria: Template
Conteúdo: "[Profissão] + [Experiência] + [Resultado] + [Especialidade]"
```

**Nas Anotações do João (mentorado):**
```
"João criou comercial: 'Sou dev Python com 2 anos...'"
"Precisa melhorar foco em resultados"
"Próxima sessão: refinar comercial"
```

---

## ✅ Checklist de Uso

**Configure uma vez:**
- [ ] Adicione 5-10 dicas que você já usa
- [ ] Adicione 5 frases prontas
- [ ] Adicione 3-5 perguntas importantes
- [ ] Adicione materiais que sempre compartilha
- [ ] Organize com tags

**Use sempre:**
- [ ] Antes da sessão: revise conhecimentos relevantes
- [ ] Durante: consulte quando necessário
- [ ] Depois: adicione novos insights

**Mantenha atualizado:**
- [ ] Toda semana: adicione 1-2 conhecimentos novos
- [ ] Todo mês: revise e edite o que não usa mais
- [ ] Todo trimestre: reorganize categorias/tags

---

## 🎉 Resultado Final

**Um sistema completo com:**

✅ **Home** - Recursos e overview
✅ **Meu Conhecimento** - SEU banco pessoal
✅ **Mentorados** - Lista organizada
✅ **Navegação** fácil e rápida
✅ **Mobile** totalmente funcional

**Tudo que você precisa para mentorias organizadas!** 🚀

---

**Teste agora: http://localhost:3000/conhecimento** 📚

