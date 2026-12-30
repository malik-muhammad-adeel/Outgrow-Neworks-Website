import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { serveBuild } from './serve-build.mjs';
const browser=await chromium.launch({headless:true});
try {
 const context=await browser.newContext({viewport:{width:390,height:844}});await serveBuild(context);
 const page=await context.newPage();const errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 page.on('console',message=>{if(message.type()==='error' && /hydrat|didn't match|server rendered/i.test(message.text()))errors.push(message.text());});
 for(const route of ['/','/services','/approach','/']){
  await page.goto('http://127.0.0.1:3100'+route);
  const reveals=page.locator('[data-motion-reveal]');
  for(let i=0;i<await reveals.count();i++){await reveals.nth(i).scrollIntoViewIfNeeded();await page.waitForFunction(el=>!el.hasAttribute('data-reveal-pending'),await reveals.nth(i).elementHandle());}
 }
 await page.emulateMedia({reducedMotion:'reduce'});await page.reload();assert.deepEqual(errors,[]);
 console.log('Hydration console checks and reveal visibility passed on home, services and approach, including reload and reduced motion.');
}finally{await browser.close();}
