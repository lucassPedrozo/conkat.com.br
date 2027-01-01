// /anuncio/<id>: preenche o molde estático (src/pages/anuncio.astro) com o anúncio da API pública, no servidor,
// para a prévia do link no WhatsApp ter título, preço e foto.
import { isListingId, toView } from '../../src/lib/anuncio.js';

const API = 'https://api.conkat.app';
/** O endereço oficial é sempre este, mesmo se a página abrir por www ou pages.dev. */
const SITE = 'https://conkat.app';
const TIMEOUT_MS = 8000;

/** `{ listing }`, `{ status: 404 }` (saiu do ar) ou `{ status: 503 }` (a API não respondeu). */
async function load(id) {
  if (!isListingId(id)) return { status: 404 };
  try {
    const response = await fetch(`${API}/listings/${id}`, { signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (response.status === 404) return { status: 404 };
    if (!response.ok) return { status: 503 };
    return { listing: await response.json() };
  } catch {
    return { status: 503 };
  }
}

const text = (value) => ({ element: (el) => { if (value) el.setInnerContent(value); else el.remove(); } });
const attr = (name, value) => ({ element: (el) => { el.setAttribute(name, value); } });
const remove = { element: (el) => { el.remove(); } };
const show = { element: (el) => { el.removeAttribute('hidden'); } };

export async function onRequestGet({ params, request, env }) {
  const url = new URL(request.url);
  const [template, result] = await Promise.all([
    env.ASSETS.fetch(new URL('/anuncio/', url)),
    load(params.id),
  ]);

  const headers = new Headers(template.headers);
  headers.delete('etag');
  headers.delete('content-length');
  headers.set('cache-control', result.listing ? 'public, max-age=60' : 'no-store');

  if (!result.listing) {
    const state = result.status === 404 ? 'gone' : 'error';
    return new HTMLRewriter()
      .on(`[data-state="${state}"]`, show)
      .transform(new Response(template.body, { status: result.status, headers }));
  }

  const view = toView(result.listing);
  const title = `${view.title} — Conkat`;
  const link = `${SITE}/anuncio/${params.id}`;
  const rewriter = new HTMLRewriter()
    .on('title', text(title))
    .on('meta[name="description"], meta[property="og:description"]', attr('content', view.preview))
    .on('meta[property="og:title"]', attr('content', title))
    .on('meta[property="og:url"]', attr('content', link))
    .on('link[rel="canonical"]', attr('href', link))
    .on('[data-state="ok"]', show)
    .on('[data-field="category"]', text(view.category))
    .on('[data-field="title"]', text(view.title))
    .on('[data-field="price"]', text(view.price))
    .on('[data-field="place"]', text(view.place))
    .on('[data-field="reach"]', text(view.reach))
    .on('[data-field="advertiser"]', text(view.advertiser))
    .on('[data-field="description"]', text(view.description))
    .on('[data-field="open"]', attr('href', `conkat://service/${params.id}`));

  if (!view.verified) rewriter.on('[data-field="verified"]', remove);
  if (view.image) {
    rewriter
      .on('[data-field="photo"]', { element: (el) => { el.setAttribute('src', view.image); el.removeAttribute('hidden'); } })
      .on('meta[property="og:image"]', attr('content', view.image))
      .on('meta[property="og:image:alt"]', attr('content', view.title))
      // As medidas do molde são as do og.png, não as da foto.
      .on('meta[property="og:image:width"], meta[property="og:image:height"]', remove);
  }
  return rewriter.transform(new Response(template.body, { status: 200, headers }));
}

// Robôs de prévia e verificadores de link perguntam com HEAD antes de abrir. A resposta é a mesma, sem o corpo.
export const onRequestHead = onRequestGet;
