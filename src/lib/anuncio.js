// Página pública do anúncio (/anuncio/<id>): transforma a resposta de GET /listings/:id no que a página mostra.
// Fica separado da função do Cloudflare para ser testado com `npm test`.

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** @param {unknown} id */
export const isListingId = (id) => typeof id === 'string' && UUID.test(id);

/** Mesmos textos de preço do app (`priceLabel` em conkat.app/src/i18n/format.ts). */
export function priceLabel(type, amount) {
  const value = Number(amount);
  if (type === 'negotiable' || amount == null || !Number.isFinite(value)) return 'Preço a combinar';
  const digits = Number.isInteger(value) ? 0 : 2;
  const money = `R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
  if (type === 'starting_from') return `a partir de ${money}`;
  if (type === 'hourly') return `${money} por hora`;
  if (type === 'daily') return `${money} por dia`;
  if (type === 'fixed') return `${money}, preço fechado`;
  return money;
}

/** "Cidade toda · Atende emergência", como no card do app. Vazio quando o prestador não marcou nada. */
export const reachLabel = (listing) =>
  [listing.servesWholeCity && 'Cidade toda', listing.attendsEmergencies && 'Atende emergência'].filter(Boolean).join(' · ');

/** Corta em palavra inteira, para a prévia do link. */
export function excerpt(text, max = 160) {
  const clean = String(text ?? '').replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const space = cut.lastIndexOf(' ');
  return `${cut.slice(0, space > max / 2 ? space : undefined).replace(/[\s.,;:]+$/, '')}…`;
}

/** Só https entra na página: o endereço vem de fora do site. */
const httpsUrl = (url) => (typeof url === 'string' && url.startsWith('https://') ? url : null);

export function toView(listing) {
  const price = priceLabel(listing.priceType, listing.priceAmount);
  const place = [listing.neighborhood, listing.city && `${listing.city.name}, ${listing.city.stateUf}`]
    .filter(Boolean)
    .join(' · ');
  const images = listing.images ?? [];
  const cover = images.find((image) => image.isCover) ?? images[0] ?? listing.coverImage;
  return {
    title: listing.title,
    category: listing.primaryCategory?.name ?? '',
    price,
    place,
    reach: reachLabel(listing),
    advertiser: listing.advertiser?.displayName ?? '',
    verified: Boolean(listing.advertiser?.isVerified),
    description: listing.description ?? '',
    preview: excerpt([price, place, listing.description].filter(Boolean).join(' · ')),
    image: httpsUrl(cover?.publicUrl),
  };
}
