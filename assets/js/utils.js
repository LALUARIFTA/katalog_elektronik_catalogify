/* Pure, DOM-free helpers shared between the browser bundle and the node test. */
(function (root, factory) {
  const utils = factory();
  if (typeof module === 'object' && module.exports) {
    module.exports = utils;
  } else {
    root.CatalogifyUtils = utils;
  }
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const ESCAPE_MAP = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  };

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (ch) => ESCAPE_MAP[ch]);
  }

  function formatPrice(amountIDR, currency, exchangeRate) {
    if (currency === 'USD') {
      const usd = (amountIDR / exchangeRate).toFixed(0);
      return '$' + usd;
    }
    return 'Rp ' + amountIDR.toLocaleString('id-ID');
  }

  function filterProducts(products, query) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return products.slice();
    return products.filter((p) =>
      p.title.toLowerCase().includes(q) || p.spec.toLowerCase().includes(q)
    );
  }

  return { escapeHTML: escapeHTML, formatPrice: formatPrice, filterProducts: filterProducts };
});
