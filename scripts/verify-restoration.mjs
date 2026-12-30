import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { serveBuild } from './serve-build.mjs';
const browser=await chromium.launch({headless:true});
try {
 const context=await browser.newContext({viewport:{width:390,height:844}});await serveBuild(context);const page=await context.newPage();
 await page.goto('http://127.0.0.1:3100/engine');await page.getByRole('button',{name:'Simulator',exact:true}).click();await page.getByText('1.5×',{exact:true}).waitFor();await page.getByRole('button',{name:/EXIT EXPERIENCE/}).click();await page.waitForURL('http://127.0.0.1:3100/');
 await page.locator('#engine-launch-footer').scrollIntoViewIfNeeded();await page.locator('#engine-launch-footer').click();const before=await page.evaluate(()=>JSON.parse(sessionStorage.getItem('outgrow-engine-origin')).scroll);await page.getByRole('heading',{name:'WELCOME TO THE OUTGROW ENGINE.'}).waitFor();await page.getByRole('button',{name:/EXIT EXPERIENCE/}).click();await page.waitForURL('http://127.0.0.1:3100/');await page.waitForFunction(()=>document.activeElement?.id==='engine-launch-footer');const after=await page.evaluate(()=>scrollY);assert.ok(Math.abs(before-after)<150,`scroll restoration ${before} -> ${after}`);console.log('Intro simulator access and footer scroll/focus restoration passed');
}finally{await browser.close();}

