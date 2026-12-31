'use strict';
const {chromium}=require('playwright');
const fs=require('node:fs'),assert=require('node:assert/strict');
const spec=require('../../docs/design/geometry.json');
const url=process.env.TEST_URL||'http://127.0.0.1:8080/';
const out='docs/v7/generated';
(async()=>{
 fs.mkdirSync(out,{recursive:true});
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,args:['--no-sandbox','--disable-dev-shm-usage']});
 try{
  const page=await browser.newPage({viewport:spec.viewport,deviceScaleFactor:1,reducedMotion:'reduce'});
  await page.goto(new URL('design/',url).href);
  await page.evaluate(()=>document.fonts.ready);
  await page.locator('.study>img').evaluate(i=>i.decode());
  const geometry={};
  for(const [selector,target] of Object.entries(spec.elements)){
   const actual=await page.locator(selector).boundingBox();
   const delta=Object.fromEntries(Object.keys(target).map(k=>[k,actual[k]-target[k]]));
   assert.ok(Object.values(delta).every(x=>Math.abs(x)<=1),selector+' exceeded 1px tolerance');
   geometry[selector]={target,actual,delta};
  }
  const baselineStyle=await page.addStyleTag({content:'@media(min-width:851px){.copy h1 span,.description span{display:inline!important;transform:none!important}}'});
  await page.screenshot({path:out+'/baseline.png',clip:{x:0,y:0,width:1440,height:600},animations:'disabled'});
  await baselineStyle.evaluate(e=>e.remove());
  await page.screenshot({path:out+'/implementation.png',clip:{x:0,y:0,width:1440,height:600},animations:'disabled'});
  const responsive=[];
  for(const width of [320,375,768,1024,1440]){
   await page.setViewportSize({width,height:900});
   const dimensions=await page.evaluate(()=>({viewport:innerWidth,width:document.documentElement.scrollWidth}));
   assert.ok(dimensions.width<=width,JSON.stringify(dimensions));
   responsive.push(dimensions);
  }
  fs.writeFileSync(out+'/geometry.json',JSON.stringify({browser:browser.version(),geometry,responsive},null,2));
  await page.close();
  const profiles=[];
  for(const route of ['', 'react/']){
   for(let trial=1;trial<=3;trial++){
    const context=await browser.newContext({viewport:{width:375,height:812},deviceScaleFactor:1,reducedMotion:'reduce'});
    const p=await context.newPage(),cdp=await context.newCDPSession(p);
    await cdp.send('Network.enable');await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
    await p.addInitScript(()=>{
     window.__profile={longTasks:[],lcp:null,cls:0};
     for(const type of ['longtask','largest-contentful-paint','layout-shift']){
      if(!PerformanceObserver.supportedEntryTypes.includes(type))continue;
      const observer=new PerformanceObserver(list=>{for(const e of list.getEntries()){
       if(type==='longtask')window.__profile.longTasks.push(e.duration);
       if(type==='largest-contentful-paint')window.__profile.lcp=e.startTime;
       if(type==='layout-shift'&&!e.hadRecentInput)window.__profile.cls+=e.value;
      }}); observer.observe({type,buffered:true});
     }
    });
    const responses=[],errors=[];
    p.on('response',r=>responses.push(r.status()));p.on('pageerror',e=>errors.push(e.message));
    await p.goto(new URL(route,url).href,{waitUntil:'load'});await p.locator('article').last().waitFor();
    await p.waitForTimeout(1500);
    const metrics=await p.evaluate(()=>{
     const nav=performance.getEntriesByType('navigation')[0];
     const resources=performance.getEntriesByType('resource');
     return {fcp:performance.getEntriesByName('first-contentful-paint')[0]?.startTime??null,lcp:window.__profile.lcp,cls:window.__profile.cls,longTasks:window.__profile.longTasks,load:nav.loadEventEnd,transferredBytes:nav.transferSize+resources.reduce((sum,r)=>sum+r.transferSize,0),resources:resources.map(r=>({path:new URL(r.name).pathname,transferBytes:r.transferSize,durationMs:r.duration,initiator:r.initiatorType}))};
    });
    assert.equal(errors.length,0);assert.ok(responses.every(x=>x<400));
    profiles.push({route:route||'/',trial,...metrics});await context.close();
   }
  }
  fs.writeFileSync(out+'/profile-results.json',JSON.stringify({browser:browser.version(),method:'Fresh contexts; cache disabled through CDP; 375x812 CSS px; reduced motion; no network/CPU throttle; 1.5s observation after load; local static server. Not Lighthouse or field data.',profiles},null,2));
  console.log('PASS: 28 geometry checks; 5 responsive widths; six local profile runs');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exit(1)});
