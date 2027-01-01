const {test,expect}=require('@playwright/test');
test('AJAX failure shows error and retry restores catalog',async({page})=>{
 await page.route('**/data/products.json',route=>route.fulfill({status:503,body:'temporary failure'}));
 await page.goto('/');
 await expect(page.getByRole('alert')).toContainText('could not be loaded');
 await expect(page.locator('#products article')).toHaveCount(0);
 await page.unroute('**/data/products.json');
 await page.getByRole('button',{name:'Retry'}).click();
 await expect(page.locator('#products article')).toHaveCount(12);
 await expect(page.locator('#catalog-error')).not.toBeVisible();
});

test.describe('catalogue ready',()=>{
test.beforeEach(async({page})=>{await page.goto('/');await expect(page.locator('#products article')).toHaveCount(12,{timeout:12000});});
test('category, search and clear filter',async({page})=>{
 await page.getByRole('button',{name:'Accessories',exact:true}).click();
 await expect(page.locator('#products article')).toHaveCount(4);
 await page.getByRole('searchbox').fill('cap');
 await expect(page.locator('#products article')).toHaveCount(1);
 await expect(page.getByRole('heading',{name:'The Weekend Cap'})).toBeVisible();
 await page.getByRole('searchbox').fill('unknown');
 await expect(page.getByText('No products found')).toBeVisible();
 await page.getByRole('button',{name:'Clear filters'}).click();
 await expect(page.locator('#products article')).toHaveCount(12);
});
test('price sort in both directions',async({page})=>{
 await page.getByLabel('Sort products').selectOption('low');
 await expect(page.locator('#products h3').first()).toHaveText('The Everyday Crew Socks');
 await page.getByLabel('Sort products').selectOption('high');
 await expect(page.locator('#products h3').first()).toHaveText('The Desert Boot');
});
test('cart total, quantity, persistence, removal and demo',async({page})=>{
 await page.getByRole('button',{name:'Add The Velora Tote to bag'}).click();
 await page.getByRole('button',{name:'Add The Everyday Tee to bag'}).click();
 await page.getByRole('button',{name:'Open shopping bag, 2 items'}).click();
 await expect(page.locator('#subtotal')).toHaveText('$66.00');
 await page.getByRole('button',{name:'Increase The Velora Tote quantity'}).click();
 await expect(page.locator('#subtotal')).toHaveText('$104.00');
 await page.getByRole('button',{name:'Review demo order'}).click();
 await expect(page.locator('#checkout-message')).toContainText('No order or payment was submitted');
 await page.reload();
 await page.getByRole('button',{name:'Open shopping bag, 3 items'}).click();
 await expect(page.locator('#subtotal')).toHaveText('$104.00');
 await page.getByRole('button',{name:'Remove The Velora Tote'}).click();
 await page.getByRole('button',{name:'Remove The Everyday Tee'}).click();
 await expect(page.locator('#subtotal')).toHaveText('$0.00');
 await expect(page.getByRole('button',{name:'Review demo order'})).toBeDisabled();
 await page.keyboard.press('Escape');
 await expect(page.locator('#bag')).not.toBeVisible();
 await expect(page.locator('#open-bag')).toBeFocused();
});
for(const width of [320,375,768,1024,1440]){
 test(`responsive layout at ${width}px`,async({page})=>{
  await page.setViewportSize({width,height:900});
  await expect(page.getByRole('heading',{level:1})).toBeVisible();
  await expect(page.locator('#products article')).toHaveCount(12);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  await page.getByRole('button',{name:'Add The Everyday Tee to bag'}).click();
  await page.locator('#open-bag').click();
  await expect(page.locator('#subtotal')).toHaveText('$28.00');
  const dialog=await page.locator('#bag').boundingBox();
  expect(dialog.x).toBeGreaterThanOrEqual(0);
  expect(dialog.x+dialog.width).toBeLessThanOrEqual(width+1);
 });
}
test('no page errors and local assets load',async({page})=>{
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 const assets=[]; page.on('response',r=>{if(r.status()>=400)assets.push(r.url());});
 await page.reload();await expect(page.locator('#products article')).toHaveCount(12);
 expect(errors).toEqual([]);expect(assets).toEqual([]);
});


test('catalog request uses JSON and product images are lazy loaded',async({page})=>{
 const responsePromise=page.waitForResponse(r=>r.url().includes('/data/products.json'));
 await page.reload(); const response=await responsePromise;
 expect(response.ok()).toBeTruthy();
 expect((await response.json()).length).toBe(12);
 await expect(page.locator('#products img[loading="lazy"]')).toHaveCount(12);
});
test('375px product prices align and 320px search has full row',async({page})=>{
 await page.setViewportSize({width:375,height:900});
 await page.locator('.product-enter').last().evaluate(el=>Promise.all(el.getAnimations().map(a=>a.finished)));
 const prices=await page.locator('#products .price').evaluateAll(nodes=>nodes.map(n=>Math.round(n.getBoundingClientRect().top)));
 expect(prices[0]).toBe(prices[1]);
 expect(prices[2]).toBe(prices[3]);
 await page.setViewportSize({width:320,height:900});
 const [search,sort]=await page.locator('.tools > label').evaluateAll(nodes=>nodes.map(n=>({x:n.getBoundingClientRect().x,y:n.getBoundingClientRect().y,w:n.getBoundingClientRect().width})));
 expect(search.x).toBe(sort.x);expect(search.w).toBe(sort.w);expect(sort.y).toBeGreaterThan(search.y);
});
test('catalog content is escaped rather than parsed as markup',async({page})=>{
 await page.route('**/data/products.json',async route=>{
 const data=JSON.parse(require('node:fs').readFileSync('dist/data/products.json','utf8'));
 data[0].name='<img src=x onerror=alert(1)>';
 await route.fulfill({json:data});
 });
 await page.reload();await expect(page.locator('#products h3').first()).toHaveText('<img src=x onerror=alert(1)>');
 await expect(page.locator('#products h3 img')).toHaveCount(0);
});
test('wishlist persists, filters and removes saved items',async({page})=>{
 await page.getByRole('button',{name:'Save The Everyday Tee',exact:true}).click();
 await expect(page.getByRole('button',{name:'Save The Everyday Tee',exact:true})).toHaveAttribute('aria-pressed','true');
 await expect(page.locator('#saved-count')).toHaveText('1');
 await page.reload();
 await expect(page.locator('#saved-count')).toHaveText('1');
 await page.locator('#saved-filter').click();
 await expect(page.locator('#products article')).toHaveCount(1);
 await page.getByRole('button',{name:'Save The Everyday Tee',exact:true}).click();
 await expect(page.locator('#products article')).toHaveCount(0);
 await expect(page.locator('#empty-message')).toContainText('No saved items');
 await page.getByRole('button',{name:'Clear filters'}).click();
 await expect(page.locator('#products article')).toHaveCount(12);
});
test('quick view validates quantity, adds items and restores focus',async({page})=>{
 const view=page.getByRole('button',{name:'View details for The Velora Tote'});
 await view.click();
 await expect(page.locator('#quick-title')).toHaveText('The Velora Tote');
 await expect(page.locator('#quick-description')).toContainText('canvas carryall');
 await page.locator('#quick-quantity').fill('0');
 await page.locator('#quick-add').click();
 await expect(page.locator('#quick-message')).toContainText('whole quantity');
 await page.locator('#quick-quantity').fill('3');
 await page.locator('#quick-add').click();
 await expect(page.locator('#quick-message')).toHaveText('Added 3 items to your bag.');
 await page.locator('#quick-save').click();
 await expect(page.locator('#quick-save')).toHaveAttribute('aria-pressed','true');
 await page.keyboard.press('Escape');
 await expect(page.locator('#quick-view')).not.toBeVisible();
 await expect(view).toBeFocused();
 await expect(page.locator('#bag-count')).toHaveText('3');
});
test('delivery estimate applies threshold and recalculates after removal',async({page})=>{
 await page.getByRole('button',{name:'Add The Day Sneaker to bag'}).click();
 await page.locator('#open-bag').click();
 await expect(page.locator('#shipping-message')).toContainText('$21.00');
 await expect(page.locator('#delivery')).toHaveText('$6.95');
 await expect(page.locator('#grand-total')).toHaveText('$85.95');
 await page.getByRole('button',{name:'Increase The Day Sneaker quantity'}).click();
 await expect(page.locator('#delivery')).toHaveText('Free');
 await expect(page.locator('#grand-total')).toHaveText('$158.00');
 await expect(page.locator('#shipping-progress')).toHaveJSProperty('value',100);
 await page.getByRole('button',{name:'Remove The Day Sneaker'}).click();
 await expect(page.locator('#shipping-panel')).not.toBeVisible();
 await expect(page.locator('#grand-total')).toHaveText('$0.00');
});
test('mobile navigation keeps both links and quick view inside viewport',async({page})=>{
 await page.setViewportSize({width:320,height:780});
 await expect(page.getByRole('navigation').getByRole('link',{name:'Our approach'})).toBeVisible();
 await page.getByRole('button',{name:'View details for The Everyday Tee'}).click();
 const rect=await page.locator('#quick-view').boundingBox();
 expect(rect.x).toBeGreaterThanOrEqual(0);expect(rect.x+rect.width).toBeLessThanOrEqual(320);
 expect(rect.y).toBeGreaterThanOrEqual(0);expect(rect.y+rect.height).toBeLessThanOrEqual(781);
 await expect(page.locator('#quick-add')).toBeVisible();
});
});
