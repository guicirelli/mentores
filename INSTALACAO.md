# 📦 Guia de Instalação e Setup

## 1️⃣ Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn
- Git (opcional)

## 2️⃣ Instalação

### Opção A: Clonar/Baixar este projeto

```bash
# Se estiver usando Git
git clone [seu-repositorio]
cd mentores

# Instalar dependências
npm install
```

### Opção B: Criar do zero (seguindo o prompt)

```bash
# Criar projeto Next.js
npx create-next-app@latest . --javascript --eslint false --tailwind --no-src-dir --no-app --no-turbopack

# Instalar dependências adicionais
npm install next-themes react-icons framer-motion
```

## 3️⃣ Configuração Inicial

### Editar informações da sua marca

1. **content/settings/business.json**
   - Altere nome da marca, email, telefone
   - Adicione links das redes sociais

2. **content/settings/general.json**
   - Configure URL do site
   - Edite título e descrição SEO

3. **content/settings/theme.json**
   - Personalize cores da marca
   - Ajuste configurações de header/footer

4. **content/settings/sections.json**
   - Edite todo o conteúdo das seções
   - Personalize CTAs, features, preços, depoimentos

### Adicionar suas imagens

Coloque na pasta `public/`:
- `logo.png` - Logo da sua marca
- `og-image.png` - Imagem para redes sociais (1200x630px)
- `favicon.ico` - Ícone do navegador

## 4️⃣ Executar em Desenvolvimento

```bash
npm run dev
```

Acesse: http://localhost:3000

## 5️⃣ Build e Export

```bash
# Gerar build estático
npm run build
```

Os arquivos estarão na pasta `out/`

## 6️⃣ Deploy no Netlify

### Método 1: Drag & Drop

1. Faça o build: `npm run build`
2. Acesse [Netlify](https://app.netlify.com)
3. Arraste a pasta `out/` para fazer upload

### Método 2: Git (Recomendado)

1. Conecte seu repositório no Netlify
2. Configure:
   - Build command: `npm run build`
   - Publish directory: `out`
3. Deploy automático a cada push

## 7️⃣ Checklist Final

- [ ] Instalou todas as dependências
- [ ] Editou business.json com seus dados
- [ ] Personalizou cores em theme.json
- [ ] Ajustou todo conteúdo em sections.json
- [ ] Adicionou suas imagens na pasta public
- [ ] Testou em desenvolvimento (npm run dev)
- [ ] Testou no mobile (Chrome DevTools)
- [ ] Fez build sem erros (npm run build)
- [ ] Fez deploy no Netlify

## 🆘 Problemas Comuns

### Erro ao instalar dependências

```bash
# Limpar cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Build falha

- Verifique se todos os JSONs estão válidos
- Confirme que não há erros de sintaxe nos componentes
- Rode `npm run build` para ver erros detalhados

### Imagens não aparecem

- Certifique-se que estão em `/public`
- Use caminhos relativos começando com `/`
- Exemplo: `/logo.png` e não `./logo.png`

## 🎨 Dicas de Personalização

### Mudar cores

Edite `content/settings/theme.json`:
```json
{
  "colors": {
    "brand": "#SUA_COR",
    "brandDark": "#SUA_COR_ESCURA"
  }
}
```

E também em `tailwind.config.js` se necessário.

### Adicionar nova seção

1. Crie o componente em `components/ui/`
2. Adicione na `pages/index.js`
3. Configure conteúdo em `sections.json`

### Remover seção

Comente ou remova da `pages/index.js` e do layout.

---

**Tempo estimado total: 30-60 minutos**

Para suporte adicional, consulte a [documentação do Next.js](https://nextjs.org/docs)

