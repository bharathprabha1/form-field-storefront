const {chromium}=require('@playwright/test');
const fs=require('node:fs');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
 const rows=[];
 for(const width of [320,375,768,1024,1440]){
  const page=await browser.newPage({viewport:{width,height:950},deviceScaleFactor:1});
  const errors=[],failed=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400)failed.push(r.url());});
  await page.goto(process.env.TEST_URL||'http://127.0.0.1:8080/');
  await page.locator('#products article').last().waitFor();
  await page.evaluate(async()=>{await Promise.all([...document.querySelectorAll("img[src]")].map(async i=>{i.loading='eager';try{await i.decode()}catch{}}))});
  const details=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,heroColumns:getComputedStyle(document.querySelector('.hero')).gridTemplateColumns,productWidth:document.querySelector('.product-card').getBoundingClientRect().width,images:[...document.querySelectorAll("img[src]")].every(i=>i.complete&&i.naturalWidth>0)}));
  if(details.scrollWidth>width||errors.length||failed.length||!details.images)throw Error(JSON.stringify({details,errors,failed}));
  await page.screenshot({path:`docs/screenshots/${width}px.png`,fullPage:true,animations:'disabled'});
  rows.push({...details,errors,failed});await page.close();
 }
 fs.writeFileSync('docs/responsive-results.json',JSON.stringify(rows,null,2)+'\n');
 const featurePage=await browser.newPage({viewport:{width:1440,height:950},deviceScaleFactor:1});
 await featurePage.goto(process.env.TEST_URL||'http://127.0.0.1:8080/');
 await featurePage.getByRole('button',{name:'View details for The Velora Tote'}).click();
 await featurePage.locator('#quick-image').evaluate(async i=>{await i.decode()});
 await featurePage.screenshot({path:'docs/screenshots/quick-view.png',animations:'disabled'});
 await featurePage.locator('#quick-quantity').fill('3');
 await featurePage.locator('#quick-add').click();
 await featurePage.locator('#close-quick').click();
 await featurePage.locator('#open-bag').click();
 await featurePage.screenshot({path:'docs/screenshots/shopping-bag.png',animations:'disabled'});
 await featurePage.close();
 await browser.close();console.log(rows);
})().catch(e=>{console.error(e);process.exit(1)});
