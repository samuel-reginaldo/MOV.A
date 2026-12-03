# MOVA — Site responsivo

Site institucional do **MOVA**, app de mobilidade e rotina universitária (mapa de salas, caronas, grupos de estudo e chat). Projeto da disciplina **Ferramentas Web e UX** (N3) — Prof. Claudinei Dias (Ney).

O layout foi construído a partir do projeto no Figma (página *02 — Website MOVA*) e implementado com **HTML, CSS e JavaScript puros**, sem frameworks nem bibliotecas.

- Figma: https://www.figma.com/design/DZGvYShVEDRFvBLrBPK0Of/MOVA-—-Wireframe-Mobile?node-id=130-223
- Site publicado (GitHub Pages):(https://carlusbranding.github.io/mova-page/)
- Equipe: Carlos Junio dos Santos, Samuel Reginaldo, Vitor, Thiago

## Páginas

| Arquivo | Conteúdo |
|---|---|
| `index.html` | Início: hero, "um dia com o MOVA", módulos, depoimentos, universidades, download |
| `funcionalidades.html` | Mapa e Salas, Caronas, Estudos e Chats |
| `universidades.html` | Proposta para instituições, painel de gestão, etapas e formulário de contato |
| `seguranca.html` | Camadas de proteção e perguntas frequentes (FAQ) |
| `baixar.html` | Lojas, QR code, passo a passo e requisitos |

## Estrutura

```
mova-site/
├── index.html, funcionalidades.html, universidades.html, seguranca.html, baixar.html
├── css/
│   ├── tokens.css          # variáveis: cores, fontes, espaçamentos, raios
│   ├── base.css            # reset, container, seções, acessibilidade
│   ├── components.css      # botões, cabeçalho, rodapé, FAQ, modal, celulares
│   └── home.css, funcionalidades.css, universidades.css, seguranca.css, baixar.css
├── js/
│   ├── menu.js             # menu hambúrguer (mobile)
│   ├── reveal.js           # animação de entrada ao rolar (IntersectionObserver)
│   ├── faq.js              # acordeão do FAQ
│   └── form.js             # validação do formulário e modal de confirmação
└── assets/
    ├── fonts/              # Outfit e Inter (woff2, hospedadas no projeto)
    ├── icons/              # ícones SVG
    └── img/                # logo, telas do app, QR code, ilustrações
```

## Boas práticas de UI/UX aplicadas

- **Design tokens** em CSS (`css/tokens.css`): paleta, tipografia e espaçamentos centralizados.
- **Tipografia fluida** com `clamp()` e **grid/flexbox** — sem larguras fixas que quebrem no mobile.
- **Responsivo** para mobile, tablet e desktop (breakpoints principais: 1280, 1100, 900, 720 px). Menu vira hambúrguer em ≤ 960 px.
- **Componentes reutilizados**: botões, cartões, ícones, cabeçalho, rodapé, acordeão e modal.
- **Acessibilidade**: link "pular para o conteúdo", `aria-current`, `aria-expanded`, foco visível, navegação por teclado no FAQ e no modal (ESC e foco preso), textos alternativos e respeito a `prefers-reduced-motion`.
- **Feedback ao usuário**: estados de hover/foco, mensagens de erro por campo e confirmação de envio.

## Como rodar localmente

Não há dependências nem etapa de build. Basta abrir `index.html` no navegador, ou servir a pasta:

```bash
python3 -m http.server 8000
# acesse http://localhost:8000
```

## Como publicar no GitHub Pages

1. Crie um repositório público no GitHub e envie o conteúdo desta pasta (os arquivos devem ficar na raiz do repositório).
2. Em **Settings → Pages**, escolha *Deploy from a branch*, branch `main`, pasta `/ (root)`.
3. Após alguns minutos o site estará em `https://<usuario>.github.io/<repositorio>/`.

Todos os caminhos são relativos, então funciona em subpasta do GitHub Pages sem ajustes.

## Observações

- O **formulário** de `universidades.html` valida os campos, mas o envio é **simulado** (não há back-end); ao enviar, é exibido o modal de confirmação.
- As respostas do **FAQ** em `seguranca.html` são textos de exemplo, pois o Figma traz apenas as perguntas — ajuste conforme a equipe preferir.
- O botão "Entrar" leva para `baixar.html`, pois o login acontece no app.
- Escopo desta entrega: apenas o site (o app mobile não faz parte).
