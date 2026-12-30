const {chromium}=require('@playwright/test');
const fs=require('node:fs');
const path=require('node:path');
(async()=>{
 const base=process.env.TEST_URL||'http://127.0.0.1:8080/';
 const dir='docs/modern-captures';fs.mkdirSync(dir,{recursive:true});
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
 const results=[];
 try{
 for(const [name,route] of [['storefront',''],['react','react/']]){
  for(const width of [320,375,768,1024,1440]){
   const page=await browser.newPage({viewport:{width,height:900},deviceScaleFactor:1,reducedMotion:'reduce'});
   const errors=[],failed=[];page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)failed.push({url:r.url(),status:r.status()})});
   await page.goto(new URL(route,base).href);
   await page.locator(name==='storefront'?'#products article':'article').last().waitFor({timeout:12000});
   await page.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].filter(i=>i.hasAttribute('src')).map(async i=>{i.loading='eager';await i.decode();}));});
   const layout=await page.evaluate(()=>({width:innerWidth,scrollWidth:document.documentElement.scrollWidth,images:[...document.images].filter(i=>i.hasAttribute('src')).every(i=>i.naturalWidth>0)}));
   if(layout.scrollWidth>width||errors.length||failed.length||!layout.images)throw Error(JSON.stringify({name,layout,errors,failed}));
   await page.screenshot({path:path.join(dir,`${name}-${width}.jpg`),type:'jpeg',quality:85,fullPage:true,animations:'disabled'});
   results.push({implementation:name,...layout,errors,failed});
   await page.close();
  }
 }
 fs.writeFileSync(path.join(dir,'responsive.json'),JSON.stringify(results,null,2)+'\n');
 console.log(JSON.stringify(results));
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
