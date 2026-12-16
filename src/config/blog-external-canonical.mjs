// @ts-check
/**
 * Artigos com canônica na Monjo (seo-blog-1612, decisão do Henrique de 16/12/2026): a Torno publica o mesmo
 * texto reescrito e aponta o <link rel="canonical"> para usemonjo.com. O `canonical_url` do frontmatter segue
 * sendo o da Torno (rota, schema, manifesto); estas páginas ficam fora do sitemap e sem hreflang.
 * @type {ReadonlyMap<string, string>}
 */
export const externalCanonical = new Map(
  [
    'agente-ia-erp-permissoes-acoes',
    'assistente-ia-documentos-internos-testar-respostas',
    'controle-documentos-qualidade-lista-mestra-sistema-aceite',
    'ocr-pdf-sistema-revisao-dados-aceite',
  ].map((slug) => [`https://tornostudio.com/blog/${slug}/`, `https://usemonjo.com/blog/${slug}/`]),
);
