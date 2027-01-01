// Fetch the self-hosted JSON mock API with jQuery AJAX.
export async function loadCatalog() {
  const rows = await window.jQuery.ajax({url:new URL('./data/products.json',import.meta.url).href,dataType:'json',timeout:8000});
  if (!Array.isArray(rows) || !rows.length) throw new Error('Invalid catalog');
  const allowed = new Set(['tee','tote','cap','sneaker','sweatshirt','linen-shirt','desert-boot','slide','scarf','crossbody','socks','slip-on']);
  const seen = new Set();
  const strings = ['name','category','detail','tag','alt','description'];
  for (const row of rows) {
    if (!row || !allowed.has(row.id) || seen.has(row.id) ||
        !Number.isFinite(row.price) || row.price <= 0 ||
        strings.some(key => typeof row[key] !== 'string')) throw new Error('Invalid catalog item');
    seen.add(row.id);
  }
  return rows;
}
// Escape catalog strings before rendering them into HTML attributes or text.
export const escapeHTML = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
export const money = amount => new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(amount);
