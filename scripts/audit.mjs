import lighthouse from 'lighthouse';
import * as chromeLauncher from 'chrome-launcher';
import {writeFileSync} from 'node:fs';
const chrome=await chromeLauncher.launch({chromePath:process.env.CHROMIUM_PATH||undefined,chromeFlags:['--headless','--no-sandbox','--disable-dev-shm-usage']});
try{
 const url=process.env.TEST_URL||'http://127.0.0.1:8080/';
 const suffix=process.env.AUDIT_SUFFIX||'';
 const result=await lighthouse(url,{port:chrome.port,output:['html','json'],logLevel:'error',onlyCategories:['performance','accessibility','best-practices','seo']});
 const {lhr,report}=result;
 writeFileSync(`docs/audits/lighthouse-mobile${suffix}.html`,report[0]);
 writeFileSync(`docs/audits/lighthouse-mobile${suffix}.json`,report[1]);
 const scores=Object.fromEntries(Object.entries(lhr.categories).map(([k,v])=>[k,Math.round(v.score*100)]));
 const metrics=Object.fromEntries(['first-contentful-paint','largest-contentful-paint','total-blocking-time','cumulative-layout-shift','speed-index'].map(k=>[k,lhr.audits[k].displayValue]));
 console.log(JSON.stringify({scores,metrics,fetchTime:lhr.fetchTime,environment:lhr.environment},null,2));
 writeFileSync(`docs/audits/summary${suffix}.json`,JSON.stringify({scores,metrics,fetchTime:lhr.fetchTime,environment:lhr.environment},null,2)+'\n');
}finally{await chrome.kill();}
