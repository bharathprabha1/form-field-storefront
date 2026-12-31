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
test('repaired lab grid fits every target viewport and both toggle states',async({page})=>{
 await page.goto('/engineering/lab.html');
 for(const width of [320,375,768,1024,1440]){
  await page.setViewportSize({width,height:850});
  await expect(page.locator('#layout-status')).toContainText('overflow: no');
  expect(await page.locator('#sample-frame').evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBe(width);
  await page.locator('#layout-toggle').click();
  await expect(page.locator('#layout-status')).toContainText('overflow: no');
  expect(await page.locator('#sample-frame').evaluate(el=>el.scrollWidth<=el.clientWidth)).toBe(true);
 }
});
test('both lab catalog handlers load actual JSON and four products',async({page})=>{
 await page.goto('/engineering/lab.html');
 for(const id of ['bad-request','good-request']){
  const response=page.waitForResponse(r=>r.url().endsWith('/data/products.json'));
  await page.locator('#'+id).click();
  const result=await response;
  expect(result.status()).toBe(200);
  expect(result.headers()['content-type']).toContain('application/json');
  const json=await result.json();expect(Array.isArray(json)?json:json.products).toHaveLength(4);
  await expect(page.locator('#network-status')).toHaveText('HTTP 200 · 4 products loaded.');
 }
});
test('both lab handlers update status without runtime exceptions',async({page})=>{
 const errors=[];page.on('pageerror',error=>errors.push(error.message));
 await page.goto('/engineering/lab.html');
 await page.locator('#bad-handler').click();await expect(page.locator('#console-status')).toHaveText('Updated');
 await page.locator('#good-handler').click();await expect(page.locator('#console-status')).toHaveText('Repaired handler executed.');
 expect(errors).toEqual([]);
});
test('lab bounded performance fixtures complete',async({page})=>{
 await page.goto('/engineering/lab.html');
 await page.locator('#blocking').click();await expect(page.locator('#performance-status')).toContainText('Blocking task completed');
 await page.locator('#nonblocking').click();await expect(page.locator('#performance-status')).toContainText('Non-blocking timer completed');
});
