const {test,expect}=require('@playwright/test');
test('V8 scroll indicator follows scrolling without intercepting the page',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/');
 await expect(page.locator('#products article')).toHaveCount(12,{timeout:12000});
 const bar=page.locator('.reading-progress');await expect(bar).toHaveAttribute('aria-hidden','true');
 expect(await bar.evaluate(el=>getComputedStyle(el).pointerEvents)).toBe('none');
 await page.evaluate(()=>window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'}));
 await expect.poll(()=>bar.evaluate(el=>new DOMMatrix(getComputedStyle(el).transform).a)).toBeGreaterThan(.95);
});
test('V8 reduced-motion preference and evidence link remain intact',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});await page.goto('/');
 await expect(page.locator('.reading-progress')).toBeHidden();
 expect(await page.locator('.hero-copy h1 em').evaluate(el=>getComputedStyle(el).animationName)).toBe('none');
 expect(await page.locator('#campaign-image').evaluate(el=>getComputedStyle(el).animationName)).toBe('none');
 await expect(page.getByRole('link',{name:'Personal DevTools evidence'})).toHaveAttribute('href',/bharath-devtools-practice/);
 await expect(page.locator('#products article')).toHaveCount(12,{timeout:12000});
});
