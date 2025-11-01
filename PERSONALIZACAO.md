# 🎨 Guia de Personalização

## 📝 Questionário Rápido para Configurar

Responda estas perguntas para configurar sua landing page:

### Informações Básicas (business.json)

1. **Nome da marca:** _____________________
2. **Slogan/tagline:** _____________________
3. **Email de contato:** _____________________
4. **Telefone/WhatsApp:** _____________________
5. **Instagram:** _____________________
6. **LinkedIn:** _____________________

### Hero Section (sections.json)

7. **Título principal (benefício claro):** _____________________
8. **Subtítulo (explicação em 1-2 linhas):** _____________________
9. **CTA primário:** _____________________
10. **CTA secundário:** _____________________

### Estatísticas Hero

11. **Stat 1 - Número:** _____ **Label:** _____________________
12. **Stat 2 - Número:** _____ **Label:** _____________________
13. **Stat 3 - Número:** _____ **Label:** _____________________

### Features/Diferenciais (3-6 benefícios)

14. **Benefício 1:** _____________________
15. **Benefício 2:** _____________________
16. **Benefício 3:** _____________________
17. **Benefício 4 (opcional):** _____________________
18. **Benefício 5 (opcional):** _____________________
19. **Benefício 6 (opcional):** _____________________

### Planos/Preços

**Plano 1:**
20. Nome: ___________
21. Preço: ___________
22. Features (liste 3-5): 
    - _____________________
    - _____________________
    - _____________________

**Plano 2 (Recomendado):**
23. Nome: ___________
24. Preço: ___________
25. Features (liste 4-6):
    - _____________________
    - _____________________
    - _____________________

**Plano 3 (opcional):**
26. Nome: ___________
27. Preço: ___________
28. Features (liste 5-7):
    - _____________________
    - _____________________
    - _____________________

### Depoimentos (2-6 clientes)

**Depoimento 1:**
29. Nome: ___________
30. Cargo: ___________
31. Texto: _____________________

**Depoimento 2:**
32. Nome: ___________
33. Cargo: ___________
34. Texto: _____________________

**Depoimento 3:**
35. Nome: ___________
36. Cargo: ___________
37. Texto: _____________________

### Visual

38. **Cor primária da marca (hex):** #_____________________
39. **Cor secundária (mais escura):** #_____________________

### TopRibbon

40. **Mensagem de urgência/promoção:** _____________________

### Domínio

41. **URL final:** https://_____________________

---

## 🔧 Como Aplicar as Respostas

### 1. business.json

Substitua os valores com suas respostas 1-6:

```json
{
  "brandName": "[Resposta 1]",
  "brandTagline": "[Resposta 2]",
  "brandEmail": "[Resposta 3]",
  "brandPhone": "[Resposta 4]",
  "social": {
    "instagram": "[Resposta 5]",
    "linkedin": "[Resposta 6]",
    "whatsapp": "https://wa.me/[número com DDI]"
  }
}
```

### 2. sections.json - Hero

```json
"hero": {
  "title": "[Resposta 7]",
  "subtitle": "[Resposta 8]",
  "ctaPrimary": "[Resposta 9]",
  "ctaSecondary": "[Resposta 10]",
  "stats": [
    { "number": "[Resposta 11 número]", "label": "[Resposta 11 label]" },
    { "number": "[Resposta 12 número]", "label": "[Resposta 12 label]" },
    { "number": "[Resposta 13 número]", "label": "[Resposta 13 label]" }
  ]
}
```

### 3. sections.json - Features

Use as respostas 14-19:

```json
"features": {
  "items": [
    {
      "icon": "FiZap",
      "title": "[Resposta 14]",
      "description": "[Descrição detalhada]"
    },
    // Repita para cada benefício
  ]
}
```

### 4. sections.json - Pricing

Use as respostas 20-28:

```json
"pricing": {
  "plans": [
    {
      "name": "[Resposta 20]",
      "price": "[Resposta 21]",
      "features": ["[Feature 1]", "[Feature 2]"],
      "featured": false
    },
    // Repita para outros planos
  ]
}
```

### 5. theme.json - Cores

Use as respostas 38-39:

```json
{
  "colors": {
    "brand": "#[Resposta 38]",
    "brandDark": "#[Resposta 39]"
  }
}
```

---

## 🎯 Dicas de CRO

### Headlines Efetivas

❌ **Ruim:** "Somos uma empresa de consultoria"  
✅ **Bom:** "Aumente suas vendas em 300% em 90 dias"

❌ **Ruim:** "Oferecemos mentoria"  
✅ **Bom:** "Acelere sua carreira com mentores do Google e Microsoft"

### CTAs Acionáveis

❌ **Ruim:** "Enviar", "Clique aqui", "Saiba mais"  
✅ **Bom:** "Quero Começar Agora", "Garantir Minha Vaga", "Falar com Especialista"

### Prova Social

- Use números reais e específicos
- Depoimentos curtos e focados em resultados
- Inclua cargo/empresa quando relevante

### Urgência Sutil

❌ **Ruim:** "COMPRE AGORA!!! ÚLTIMA CHANCE!!!"  
✅ **Bom:** "50% OFF para os primeiros 100 alunos"

---

## 📸 Checklist de Imagens

Prepare estas imagens antes de fazer upload:

- [ ] **Logo** (formato PNG transparente, ~200x50px)
- [ ] **Favicon** (32x32px ou .ico)
- [ ] **OG Image** (1200x630px para redes sociais)
- [ ] **Hero Image** (opcional, ~800x600px)
- [ ] **About Image** (opcional, ~600x400px)

**Ferramentas grátis:**
- Canva (criar imagens)
- Remove.bg (remover fundo)
- TinyPNG (comprimir)

---

**Tempo estimado para personalização completa: 45-90 minutos**

