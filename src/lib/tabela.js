// Tabelas dos textos legais no celular: escreve o nome da coluna em cada célula (data-label), menos na primeira,
// que já é o título do bloco. Roda no build, sobre o HTML que o Astro gera a partir do Markdown.

const plain = (html) => html.replace(/<[^>]+>/g, '').trim().replace(/"/g, '&quot;');

/** @param {string} html */
export function labelCells(html) {
  return html.replace(/<table[\s\S]*?<\/table>/g, (table) => {
    const heads = [...table.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => plain(m[1]));
    return table.replace(/<tr[^>]*>[\s\S]*?<\/tr>/g, (row) => {
      let column = -1;
      return row.replace(/<td(?=[\s>])/g, (cell) => {
        column += 1;
        return column > 0 && heads[column] ? `${cell} data-label="${heads[column]}"` : cell;
      });
    });
  });
}
