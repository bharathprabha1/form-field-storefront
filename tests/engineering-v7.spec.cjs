const {test,expect}=require('@playwright/test');
test('engineering studio comparison is accessible and keyboard adjustable',async({page})=>{
 await page.goto('/engineering/'); await expect(page.getByRole('heading',{name:/Design-to-code/})).toBeVisible();
 const slider=page.getByRole('slider',{name:'Reveal implementation'});await slider.focus();await slider.press('End');
 await expect(page.locator('#compare-value')).toHaveText('100% implementation');
 await expect(slider).toHaveValue('100');
 await expect(page.locator('#design-metrics')).toContainText('28 geometry measurements');
 await expect(page.locator('#profile-summary')).toContainText('React · median LCP');
 expect(await page.locator('.compare img').evaluateAll(images=>images.every(i=>i.complete&&i.naturalWidth===1440))).toBe(true);
});
test('lab contains mobile overflow and repairs isolated grid',async({page})=>{
 await page.setViewportSize({width:320,height:850});await page.goto('/engineering/lab.html');
 await expect(page.locator('#layout-status')).toContainText('overflow: yes');await page.locator('#layout-toggle').click();
 await expect(page.locator('#layout-status')).toContainText('overflow: no');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(320);
});
test('lab uses actual missing request and recovers with twelve products',async({page})=>{
 await page.goto('/engineering/lab.html');
 const missing=page.waitForResponse(r=>r.url().endsWith('intentionally-missing-catalog.json'));await page.locator('#bad-request').click();expect((await missing).status()).toBe(404);
 await expect(page.locator('#network-status')).toContainText('HTTP 404');
 await page.locator('#good-request').click();await expect(page.locator('#network-status')).toHaveText('HTTP 200 · 12 products loaded.');
});
test('lab exposes intentional selector fault and working handler',async({page})=>{
 await page.goto('/engineering/lab.html');const error=page.waitForEvent('pageerror');
 await page.locator('#bad-handler').click();expect((await error).message).toMatch(/null|undefined/i);
 await page.locator('#good-handler').click();await expect(page.locator('#console-status')).toHaveText('Repaired handler executed.');
});
test('lab bounded performance fixtures complete',async({page})=>{
 await page.goto('/engineering/lab.html');
 await page.locator('#blocking').click();await expect(page.locator('#performance-status')).toContainText('Blocking task completed');
 await page.locator('#nonblocking').click();await expect(page.locator('#performance-status')).toContainText('Non-blocking timer completed');
});
