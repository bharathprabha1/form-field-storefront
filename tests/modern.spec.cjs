const {test,expect}=require('@playwright/test');
test('editorial category navigation updates catalogue and focus',async({page})=>{
 await page.goto('/');
 await expect(page.locator('#products article')).toHaveCount(12,{timeout:12000});
 await page.getByRole('button',{name:'Browse accessories collection'}).click();
 await expect(page.locator('#products article')).toHaveCount(4);
 await expect(page.getByRole('button',{name:'Accessories',exact:true})).toHaveAttribute('aria-pressed','true');
 await expect(page.locator('#collection-title')).toBeFocused();
 await page.getByRole('button',{name:'Browse footwear collection'}).click();
 await expect(page.locator('#products article')).toHaveCount(4);
 await expect(page.locator('#products h3').first()).toHaveText('The Day Sneaker');
 await page.getByRole('link',{name:'View all essentials'}).click();
 await expect(page.locator('#products article')).toHaveCount(12);
});
test('campaign quick view and focus restoration work',async({page})=>{
 await page.goto('/');
 await expect(page.locator('#products article')).toHaveCount(12,{timeout:12000});
 await page.getByRole('button',{name:'Explore featured tote'}).click();
 await expect(page.getByRole('dialog',{name:'The Velora Tote'})).toBeVisible();
 await expect(page.locator('#quick-price')).toHaveText('$38.00');
 await page.keyboard.press('Escape');
 await expect(page.getByRole('button',{name:'Explore featured tote'})).toBeFocused();
});
test('search shortcut and reduced-motion preference preserve interaction',async({page})=>{
 await page.emulateMedia({reducedMotion:'reduce'});
 await page.goto('/');
 await expect(page.locator('#products article')).toHaveCount(12,{timeout:12000});
 await page.keyboard.press('/');
 await expect(page.getByRole('searchbox')).toBeFocused();
 await page.getByRole('searchbox').fill('cap');
 await expect(page.locator('#products article')).toHaveCount(1);
 expect(await page.locator('.hero-copy .primary-btn').evaluate(el=>getComputedStyle(el).animationName)).toBe('none');
 expect(await page.locator('.category-tile img').first().evaluate(el=>getComputedStyle(el).transitionDuration)).toBe('0s');
});
test('campaign responsive source, project links and all new sections load',async({page})=>{
 await page.setViewportSize({width:375,height:900});
 await page.goto('/');
 await expect(page.locator('#campaign-image')).toBeVisible();
 await expect.poll(()=>page.locator('#campaign-image').evaluate(img=>img.complete&&img.naturalWidth>0)).toBe(true);
 expect(await page.locator('#campaign-image').evaluate(img=>img.currentSrc)).toMatch(/campaign(?:-mobile)?\.webp$/);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
 await expect(page.getByRole('heading',{name:'Shop by category'})).toBeVisible();
 await expect(page.getByRole('link',{name:'Engineering evidence',exact:true})).toHaveAttribute('href','evidence/');
 await expect(page.getByRole('link',{name:'Project evidence'})).toHaveAttribute('href','evidence/');
});
