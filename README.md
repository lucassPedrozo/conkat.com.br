# conkat.app

Site institucional do Conkat. Feito com [Astro](https://astro.build) (site estático), sem framework de
interface no cliente: as animações usam CSS e um script pequeno (`src/scripts/site.ts`).

## Rodar localmente

Precisa do **Node.js 22.23.4 ou mais novo** (exigência do Astro). Confira com `node -v`.

```bash
npm install
npm run dev
```

Abra <http://localhost:4321>. Para gerar a versão de produção: `npm run build` (sai em `dist/`).

## Onde mexer

| O quê | Onde |
|---|---|
| Todo o texto do site e `APP_LIVE` (lojas) | `src/lib/content.ts` |
| Cores, tipos, espaçamento e movimento | `src/styles/global.css` |
| Seções da página | `src/components/` |
| Textos legais (`/termos/`, `/privacidade/`, `/excluir-conta/`) | `src/pages/*.md`, com cópia em `docs/legal` do app |
| Telas do app dentro dos celulares | `src/components/app/` |
| Interações (cabeçalho, carrossel, passos) | `src/scripts/site.ts` |
| Fotos | `src/assets/photos/` (otimizadas no build) |
| Instagram do app (`@conkat.app`) | `INSTAGRAM` em `src/lib/content.ts` |
| Página "Apoie o projeto" (`/apoie`) e chave Pix | `src/pages/apoie.astro` e `SUPPORT` em `src/lib/content.ts` |

## Página "Apoie o projeto"

Fica em `/apoie/`, numa página à parte, com link no menu e no rodapé da página inicial. Ela não
está no `sitemap.xml` e tem `noindex` (não aparece no Google). O QR code e o "Pix copia e cola" são gerados no
build a partir da chave em `SUPPORT` (`src/lib/pix.ts`, padrão BR Code do Banco Central), sem
JavaScript para o QR.

## Página do anúncio compartilhado

O app compartilha `https://conkat.app/anuncio/<id>`. O molde é `src/pages/anuncio.astro`; quem preenche é a função
do Cloudflare Pages `functions/anuncio/[id].js`, que lê `GET /listings/:id` da API pública. Assim a prévia no
WhatsApp já sai com título, preço e foto. A página não mostra os contatos do prestador e tem `noindex`.

O `npm run dev` não executa a função. Para testar: `npm run build` e `npx wrangler pages dev dist`.
As regras de texto ficam em `src/lib/anuncio.js`, com teste em `npm test`. `/anuncio/` sem o código vai para a página inicial
(`functions/anuncio/index.js`).

## Publicação

A `main` é a branch publicada: a Cloudflare gera o site a cada push nela. Outras branches ganham uma prévia
em `<branch>.conkat-site.pages.dev`, que não entra no Google.

- `public/_headers`: proteções (Content-Security-Policy e outras), tempo de cache e `noindex` nos endereços `pages.dev`.
  Um script ou uma fonte de outro endereço só carrega se estiver liberado ali.
- Configurado no painel da Cloudflare, fora do código: redirecionamento de `www.conkat.app` e de
  `conkat-site.pages.dev` para `conkat.app`.

## Google e outros buscadores

| O quê | Onde |
|---|---|
| Título e descrição da página inicial | `SITE` em `src/lib/content.ts` |
| Título e descrição dos textos legais | topo de cada `.md` em `src/pages/` |
| Endereço oficial, prévia do link e `robots` | `src/layouts/Base.astro` |
| Nome do site, marca, logo e cidades (dados estruturados) | `src/pages/index.astro` |
| Mapa do site | `src/pages/sitemap.xml.ts`, gerado no build |
| Aviso ao Bing e a outros buscadores (IndexNow) | chave em `public/<chave>.txt` |

Ficam fora do Google de propósito: `/apoie/`, `/anuncio/<id>` e a página de erro. Ao mudar um texto legal, troque também a data
`updated` no topo do `.md`: ela vai para o mapa do site.

Para avisar os buscadores do IndexNow depois de mudar uma página:
`https://api.indexnow.org/indexnow?url=<página>&key=<chave>`. O Google não usa o IndexNow; para ele, vale o mapa do site no Search Console.

## Lançamento nas lojas

1. Preencher `STORE_LINKS` em `src/lib/content.ts`.
2. Pôr os selos oficiais da Apple e do Google em `src/assets/lojas/`: `app-store.svg` e `google-play.svg` (ou `.png`).
3. Trocar `APP_LIVE` para `true`. Faltando algo dos passos 1 e 2, o build para com a lista do que falta, e o site publicado não muda.
4. Para o link do anúncio abrir direto no app: publicar `public/.well-known/assetlinks.json` (com a chave de assinatura do
   Google Play) e `public/.well-known/apple-app-site-association` (com o Team ID da Apple), e declarar o endereço no
   `app.json` do app. Depende das contas das lojas e de uma versão nova do app.

## Marca e design

- `brand/`: logo (variação 2B), exploração e script do arquivo de marca no Figma.
- `figma/`: script do esboço do site no Figma e a auditoria de conteúdo (`figma/AUDITORIA-COPY.md`).

## Fontes

- **Unageo** (títulos): SIL Open Font License 1.1 — `public/fonts/OFL-Unageo.txt`.
- **Inter** (texto): SIL Open Font License 1.1, via `@fontsource-variable/inter`.
- A logo está em contornos (inclui a Ahellya, cuja licença ainda precisa ser confirmada com o autor).
