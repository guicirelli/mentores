# ⚡ Quick Start - 5 Minutos

## 🚀 Instalação Rápida

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em desenvolvimento
npm run dev
```

Acesse: **http://localhost:3000**

---

## ✏️ Personalizar em 3 Passos

### 1️⃣ Suas Informações (2 min)

Edite `content/settings/business.json`:

```json
{
  "brandName": "SEU NOME",
  "brandEmail": "seu@email.com",
  "brandPhone": "+55 11 99999-9999"
}
```

### 2️⃣ Seu Conteúdo (3 min)

Edite `content/settings/sections.json`:

```json
{
  "hero": {
    "title": "SEU TÍTULO PRINCIPAL",
    "subtitle": "SEU SUBTÍTULO",
    "ctaPrimary": "SEU BOTÃO"
  }
}
```

### 3️⃣ Suas Cores (1 min)

Edite `content/settings/theme.json`:

```json
{
  "colors": {
    "brand": "#3cb8ff"  // Sua cor principal
  }
}
```

**Salve e veja as mudanças instantaneamente!** 🎉

---

## 📦 Build e Deploy

```bash
# Build para produção
npm run build

# Testar build localmente
npm start
```

**Deploy no Netlify:**
1. Arraste a pasta `out/` para https://app.netlify.com/drop
2. Pronto! ✅

---

## 📂 Arquivos Importantes

```
content/settings/
├── business.json    ← Seus dados de contato
├── general.json     ← SEO e configurações gerais
├── theme.json       ← Cores e aparência
└── sections.json    ← TODO o conteúdo do site

components/ui/       ← Componentes prontos
pages/index.js       ← Página principal
```

---

## 🎨 Editar Seções

Todas editáveis em `sections.json`:

- ✅ **topRibbon** - Banner topo (promoções)
- ✅ **hero** - Seção principal
- ✅ **about** - Sobre você/empresa
- ✅ **features** - Seus diferenciais (3-6)
- ✅ **pricing** - Planos e preços (1-3)
- ✅ **testimonials** - Depoimentos (2-6)
- ✅ **cta** - Chamada final para ação

---

## 🆘 Comandos Úteis

```bash
# Desenvolvimento
npm run dev

# Build produção
npm run build

# Limpar e reinstalar
rm -rf node_modules package-lock.json
npm install

# Ver estrutura de pastas
tree -L 2 -I node_modules
```

---

## ✅ Checklist Mínimo

- [ ] `npm install` executado com sucesso
- [ ] `npm run dev` funcionando
- [ ] Editou seu nome em `business.json`
- [ ] Editou título principal em `sections.json`
- [ ] Testou no navegador (localhost:3000)

**Tudo funcionando?** Agora personalize o resto! 🚀

Para guia completo, veja `INSTALACAO.md` e `PERSONALIZACAO.md`

