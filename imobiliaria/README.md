# Traço Imóveis — Landing Page

Landing page responsiva para imobiliária, focada em conversão via WhatsApp, construída com **HTML, CSS e JavaScript puros** (sem frameworks, sem build step).

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## Preview

> Adicione aqui um screenshot depois de publicar, ex:
> `![preview](preview.png)`

## ✨ Funcionalidades

- **Foco em conversão**: CTAs de WhatsApp no header, hero, cards de imóveis, formulário e botão flutuante fixo
- **Deep links inteligentes para WhatsApp**: cada botão abre o WhatsApp com uma mensagem já preenchida (ex: nome do imóvel de interesse)
- **Formulário de lead sem backend**: os dados preenchidos são enviados direto para o WhatsApp via `wa.me`
- **SEO básico**: meta tags, Open Graph, Twitter Card, `canonical`, dados estruturados (Schema.org `RealEstateAgent` e `FAQPage`)
- **Totalmente responsivo**: desktop, tablet e mobile, com barra de CTA fixa no mobile
- **Animações leves**: planta baixa desenhada em SVG, scroll reveal via `IntersectionObserver`, respeitando `prefers-reduced-motion`
- **Acessibilidade**: HTML semântico, `aria-*` nos componentes interativos, foco visível no teclado

## 🗂 Estrutura do projeto

```
.
├── index.html      # Estrutura da página, conteúdo e SEO (meta tags, JSON-LD)
├── style.css       # Design system (cores, tipografia, layout, responsivo)
├── script.js       # Interatividade (menu, FAQ, formulário, links de WhatsApp, animações)
└── README.md
```

Não há dependências, bundler ou processo de build — é só HTML/CSS/JS abrindo direto no navegador.

## 🚀 Como rodar localmente

Basta abrir o `index.html` no navegador. Para evitar eventuais bloqueios de CORS/cache do navegador, recomenda-se subir um servidor local simples:

```bash
# Com Python
python3 -m http.server 8000

# Ou com Node
npx serve .
```

Depois acesse `http://localhost:8000`.

## ⚙️ Configuração obrigatória antes de publicar

### 1. Número de WhatsApp

Edite `script.js`, no topo do arquivo:

```js
const CONFIG = {
  whatsappNumber: '5511999999999', // <-- troque pelo número real (código do país + DDD + número)
  defaultMessage: 'Olá! Vi o site da Traço Imóveis e gostaria de mais informações.'
};
```

### 2. Dados da imobiliária

No `index.html`, atualize:

- Nome, endereço, CRECI e e-mail no `<footer>`
- Links de Instagram/Facebook
- Bloco `JSON-LD` (`RealEstateAgent`) com telefone, endereço e área de atuação reais
- Tags `<meta property="og:*">` e `<meta name="twitter:*">` com a URL final do site

### 3. Imóveis listados

No `script.js`, edite o array `PROPERTIES` com os imóveis reais (título, bairro, preço, metragem, quartos, vagas e imagem):

```js
const PROPERTIES = [
  {
    title: 'Apartamento reformado',
    place: 'Pinheiros, São Paulo',
    price: 'R$ 890.000',
    area: '78 m²',
    beds: '2 quartos',
    park: '1 vaga',
    badge: 'Novo',
    img: 'URL_DA_FOTO_REAL'
  },
  // ...
];
```

> As imagens atuais vêm do Unsplash como placeholder — troque pelas fotos reais dos imóveis antes de publicar.

### 4. SEO

- Ajuste `<title>`, `<meta name="description">` e `<link rel="canonical">` no `<head>`
- Gere um `sitemap.xml` e `robots.txt` se for publicar em produção
- Otimize e comprima as imagens reais antes de subir (formato WebP recomendado)

## 🎨 Design system

Definido em variáveis CSS no topo do `style.css`:

| Token | Uso |
|---|---|
| `--ink` `#14283D` | Fundos escuros, textos de destaque |
| `--blueprint` `#2E5FA3` | Links, acentos, linhas técnicas |
| `--brass` `#C7973A` | CTAs secundários, selos, detalhes |
| `--paper` `#F6F4EE` | Fundo principal |
| `--whatsapp` `#25D366` | Botões de WhatsApp |

Tipografia: **Fraunces** (títulos), **Inter** (corpo), **IBM Plex Mono** (rótulos técnicos/specs).

## 📦 Deploy

Como é um site 100% estático, pode ser publicado em qualquer um destes serviços gratuitamente:

- [GitHub Pages](https://pages.github.com/)
- [Netlify](https://www.netlify.com/)
- [Vercel](https://vercel.com/)
- [Cloudflare Pages](https://pages.cloudflare.com/)

### Publicando no GitHub Pages

```bash
git init
git add .
git commit -m "Landing page inicial"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git push -u origin main
```

Depois, em **Settings → Pages**, selecione a branch `main` e a pasta raiz (`/`).

## 📄 Licença

Livre para uso e adaptação neste projeto.