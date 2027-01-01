const {test,expect}=require('@playwright/test');
test('V9 catalogue: 12 products, images, category filters, new arrival quick view and bag',async({page})=>{
 await page.goto('/');await expect(page.locator('#products article')).toHaveCount(12);
 for(const cat of ['Apparel','Accessories','Footwear']){await page.locator('.filter[data-category="'+cat+'"]').click();await expect(page.locator('#products article')).toHaveCount(4)}
 await page.locator('#shop-new').click();await expect(page.locator('#products article')).toHaveCount(9);
 await page.locator('[data-launch-id="crossbody"]').click();await expect(page.locator('#quick-title')).toHaveText('The Daytrip Crossbody');
 await page.locator('#quick-add').click();await expect(page.locator('#bag-count')).toHaveText('1');await page.keyboard.press('Escape');
 await page.locator('.filter[data-category="All"]').click();
 const imgs=page.locator('#products img');for(const img of await imgs.all()){await img.scrollIntoViewIfNeeded();await expect.poll(()=>img.evaluate(e=>e.complete&&e.naturalWidth>0)).toBe(true)}
});
test('V9 responsive at five widths, with reduced motion',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const width of [320,375,768,1024,1440]){await page.setViewportSize({width,height:900});await page.goto('/');await expect(page.locator('#products article')).toHaveCount(12);expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);expect(await page.locator('.hero-copy h1 em').evaluate(el=>getComputedStyle(el).animationName)).toBe('none')}
});
