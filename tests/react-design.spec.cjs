const {test,expect}=require('@playwright/test');
test('React catalogue search, category and sort',async({page})=>{
 await page.goto('/react/');await expect(page.locator('article')).toHaveCount(12);
 await page.getByRole('button',{name:'Accessories',exact:true}).click();await expect(page.locator('article')).toHaveCount(4);
 await page.getByLabel('Sort products').selectOption('low');await expect(page.locator('article h3').first()).toHaveText('The Weekend Cap');
 await page.getByRole('searchbox').fill('not found');await expect(page.getByText('No products found')).toBeVisible();
 await page.getByRole('button',{name:'Clear filters'}).click();await expect(page.locator('article')).toHaveCount(12);
});
test('React shopping bag persists and recalculates',async({page})=>{
 await page.goto('/react/');await page.getByRole('button',{name:'Add The Velora Tote to React bag'}).click();
 await page.getByRole('button',{name:/Bag 1/}).click();const bag=page.getByRole('dialog');
 await expect(bag.getByText('$44.95')).toBeVisible();
 await bag.getByRole('button',{name:'Increase The Velora Tote'}).click();await bag.getByRole('button',{name:'Increase The Velora Tote'}).click();
 await expect(bag.getByText('$114.00').last()).toBeVisible();await expect(bag.getByText('$0.00')).toBeVisible();
 await page.keyboard.press('Escape');await expect(page.getByRole('button',{name:/Bag 3/})).toBeFocused();
 await page.reload();await expect(page.getByRole('button',{name:/Bag 3/})).toBeVisible();
 await page.getByRole('button',{name:/Bag 3/}).click();await bag.getByRole('button',{name:'Remove'}).click();await expect(bag.getByText('Your bag is empty.')).toBeVisible();
});
test('React API failure and retry',async({page})=>{
 await page.route('**/data/products.json',r=>r.fulfill({status:503,body:'Unavailable'}));await page.goto('/react/');
 await expect(page.getByRole('alert')).toBeVisible();await page.unroute('**/data/products.json');await page.getByRole('button',{name:'Retry'}).click();await expect(page.locator('article')).toHaveCount(12);
});
test('React renders untrusted catalogue text as text',async({page})=>{
 const rows=require('../dist/data/products.json');const data=structuredClone(rows);data[0].name='<img src=x onerror=alert(1)>';
 await page.route('**/data/products.json',r=>r.fulfill({json:data}));await page.goto('/react/');
 await expect(page.locator('article h3').first()).toHaveText(data[0].name);await expect(page.locator('img[src="x"]')).toHaveCount(0);
});
test('React and design layout never overflow at five widths',async({page})=>{
 for(const route of ['/react/','/design/'])for(const width of [320,375,768,1024,1440]){
 await page.setViewportSize({width,height:900});await page.goto(route);if(route.includes('react'))await expect(page.locator('article')).toHaveCount(12);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 }
});
test('Design study reference dimensions match HTML geometry',async({page})=>{
 await page.setViewportSize({width:1440,height:900});await page.goto('/design/');
 const {elements}=require('../docs/design/geometry.json');
 for(const [selector,expected] of Object.entries(elements)){const rect=await page.locator(selector).boundingBox();for(const [key,value] of Object.entries(expected))expect(Math.abs(rect[key]-value),selector+' '+key).toBeLessThanOrEqual(1);}
});
