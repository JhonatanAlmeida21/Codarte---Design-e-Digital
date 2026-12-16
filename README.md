# Codarte — site institucional

Site de divulgação dos serviços da **Codarte**, construído com HTML, CSS e JavaScript puro (sem build, sem dependências). O **layout editorial** foi remodelado a partir de um print de referência (barra escura com marca centralizada, hero com manchete grande e painel vertical, faixa escura de três categorias, bloco editorial, faixa de ícones e grade de cards). Todo o conteúdo e a **identidade visual** seguem o Brandbook v1.1 da Codarte, com **fundo predominantemente escuro** e as logos oficiais do pacote `Codarte_Logos.zip`.

## Como visualizar

Abra `index.html` no navegador. Para uma prévia mais próxima da hospedagem:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Estrutura

```
├── index.html                  # conteúdo, SEO e dados estruturados
├── styles.css                  # design system, layout e responsividade
├── script.js                   # menu, filtros, FAQ, animações e formulários
├── robots.txt
├── sitemap.xml
└── assets/
    ├── logos/                      # logos oficiais extraídas de Codarte_Logos.zip
    │   ├── degrade_claro.svg       # usada no cabeçalho, hero e bloco editorial
    │   ├── monocromatico_branco.svg # usada nas artes das categorias
    │   └── demais variantes PNG/SVG disponíveis para ajustes
    ├── favicon.svg
    └── og-codarte.png              # imagem de compartilhamento (1200x630)
```

## Seções (layout do anexo aplicado à Codarte)

| Bloco do anexo | Codarte |
|---|---|
| Barra escura com marca centralizada | Cabeçalho fixo com logo + nome no canto esquerdo, menu reorganizado e CTA “Orçamento” |
| Manchete grande + imagem vertical | Hero com “A nova maneira de ter presença digital” e painel Código + Arte |
| Faixa escura com três categorias | Desenvolvimento Web · Social Media · Um estúdio, tudo junto |
| Bloco editorial com imagem | Liberdade para criar. Qualidade para crescer. |
| Faixa com quatro ícones | Publicação, performance, acessibilidade e manutenção |
| “BEST OF …” + grade de quatro cards | O melhor da Codarte — galeria filtrável com 8 serviços |
| Faixa de conversa | Conheça a Codarte — fale com gente, sem robotização |
| Processo em etapas | Do primeiro contato ao ar em 6 passos |
| formulário de busca | Consulta de domínio via WhatsApp |
| Vitrine | Portfólio e depoimentos em breve + WhatsApp e e-mail |
| FAQ | Perguntas frequentes (12 perguntas) |
| Rodapé em colunas | Serviços, empresa, atendimento |

As fotos de moda do anexo foram substituídas por **artes em CSS e pelas logos oficiais da Codarte** — nenhum asset externo foi copiado. O tema usa Deep Blue como base, superfícies azul-escuras nos cards e textos em Cloud White/Aqua Light para manter contraste AA.

## Identidade aplicada

- **Blue Spectrum:** Deep Blue `#09152D`, Electric Blue `#397BFF`, Digital Violet `#9C7CFF`, Aqua Light `#55D9E8`, Cloud White `#F8FAFF`.
- **Degradê institucional:** azul 0% → violeta 55% → aqua 100%; degradê escuro auxiliar nos botões para contraste com texto branco.
- **Tipografia:** Syne (marca e títulos) e Space Grotesk (textos, menus e botões), via Google Fonts.
- **Símbolo:** monograma C + A sem sombras, brilho, contorno ou efeitos 3D, aplicado nas variantes oficiais `degrade_claro` e `monocromatico_branco` sobre fundo escuro.

## Interações

- Menu mobile com `aria-expanded` e fechamento por Escape/clique fora.
- Filtro da galeria (Todos / Web / Social) com `aria-pressed`.
- FAQ em `<details>` com apenas um item aberto por vez.
- Formulário de orçamento e consulta de domínio sem backend: abrem o WhatsApp com mensagem pronta.
- Navegação ativa e animações de entrada com `IntersectionObserver`.
- Ícones com animações suaves (flutuar, pulsar e balançar) e aceleração no hover; tudo é desativado com `prefers-reduced-motion`.

## Acessibilidade e SEO

Navegação por teclado, `skip link`, foco visível, contraste tratado para WCAG AA, títulos semânticos, `lang="pt-BR"`, Open Graph/Twitter Card, canonical, `robots.txt`, `sitemap.xml` e dados estruturados `ProfessionalService`.

## Publicação no GitHub Pages

- **Site:** https://jhonatanalmeida21.github.io/Codarte---Design-e-Digital/
- **Repositório:** https://github.com/JhonatanAlmeida21/Codarte---Design-e-Digital
- **Branch:** `main`, pasta raiz `/`.

Para atualizar o site, edite os arquivos na branch `main` ou faça commit/push local. O GitHub Pages republica automaticamente em alguns minutos.

Contatos já configurados: WhatsApp mantido de forma ofuscada em `script.js` (montado em tempo de execução, sem aparecer em texto simples no HTML) e e-mail `codarte.dd@gmail.com`.

