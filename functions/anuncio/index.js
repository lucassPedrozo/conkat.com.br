// /anuncio/ sem o código do anúncio: não há o que mostrar, então vai para a página inicial.
export const onRequest = ({ request }) => Response.redirect(new URL('/', request.url), 302);
