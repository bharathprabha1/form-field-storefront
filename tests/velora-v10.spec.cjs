const {test,expect}=require('@playwright/test');
test('VELORA welcome animation displays once, then leaves shopping usable',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});
 await page.addInitScript(()=>{window.__introSeen=false;new MutationObserver(records=>{if(records.some(r=>r.oldValue?.includes('velora-intro-active'))||document.documentElement?.classList.contains('velora-intro-active'))window.__introSeen=true;}).observe(document,{subtree:true,attributes:true,attributeOldValue:true,attributeFilter:['class']});});
 await page.goto('/',{waitUntil:'domcontentloaded'});
 await expect(page).toHaveTitle('VELORA — Elevate the everyday');
 await expect.poll(()=>page.evaluate(()=>window.__introSeen)).toBe(true);
 await expect(page.locator('html')).not.toHaveClass(/velora-intro-active/,{timeout:4000});
 await expect(page.locator('.velora-splash')).toBeHidden();
 await expect(page.locator('#products article')).toHaveCount(12);
 await page.locator('[data-launch-id="crossbody"]').click();
 await expect(page.locator('#quick-title')).toHaveText('The Daytrip Crossbody');
 await page.locator('#quick-add').click();await expect(page.locator('#bag-count')).toHaveText('1');await page.keyboard.press('Escape');
 await page.reload();await expect(page.locator('.velora-splash')).toBeHidden();
});
test('reduced motion skips splash, brand and 12 products render at five widths',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 for(const width of [320,375,768,1024,1440]){
  await page.setViewportSize({width,height:900});await page.goto('/');
  await expect(page.locator('.velora-splash')).toBeHidden();
  await expect(page.locator('header .wordmark')).toContainText('VELORA');
  await expect(page.locator('#products article')).toHaveCount(12);
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
 }
});
test('keyboard interaction dismisses intro immediately',async({page})=>{
 await page.goto('/',{waitUntil:'domcontentloaded'});await page.keyboard.press('Tab');await expect(page.locator('.velora-splash')).toBeHidden();
});
test('React uses VELORA branding and shared 12 products',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/react/');
 await expect(page.locator('header .wordmark')).toContainText('VELORA');
 await expect(page.locator('article')).toHaveCount(12);
 await expect(page.getByRole('heading',{name:'The Velora Tote'})).toBeVisible();
});
