import {chromium} from 'playwright';
import {serveBuild} from './serve-build.mjs';
import assert from 'node:assert/strict';
const browser=await chromium.launch({headless:true});
try{for(const width of [1440,768,390,360]){const context=await browser.newContext({viewport:{width,height:1000},reducedMotion:'reduce'});await serveBuild(context);const page=await context.newPage();await page.goto('http://127.0.0.1:3100/');await page.locator('.home-hero h1').waitFor();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));assert.equal(await page.locator('.home-hero h1').count(),1);await page.locator('.home-hero').screenshot({path:`artifacts/verification/hero-refined-${width}.png`});await context.close();}console.log('Hero screenshots and overflow checks passed at 1440, 768, 390 and 360px.');}finally{await browser.close();}
