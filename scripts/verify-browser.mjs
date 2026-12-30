import { serveBuild } from './serve-build.mjs';
﻿import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
const base='http://127.0.0.1:3100';
await mkdir('artifacts/verification',{recursive:true});
const browser=await chromium.launch({headless:true});
const errors=[];const results=[];
try {
 for(const [width,height] of [[1440,900],[768,1024],[390,844],[844,390]]){
  const context=await browser.newContext({viewport:{width,height}});await serveBuild(context);const page=await context.newPage();page.on('pageerror',e=>errors.push(`${width}: ${e.message}`));
  await page.goto(`${base}/engine`);await page.getByRole('button',{name:'Skip intro',exact:true}).click();
  await page.getByRole('heading',{name:'WELCOME TO THE OUTGROW ENGINE.'}).waitFor();
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await page.screenshot({path:`artifacts/verification/engine-overview-${width}.png`,fullPage:true});
  for(const name of ['Optimization','Distribution','Creativity','Strategy'])await page.getByRole('navigation',{name:'Growth systems'}).getByRole('button',{name:new RegExp(name)}).click();
  await page.getByRole('button',{name:'Gain clarity',exact:true}).click();await page.getByRole('button',{name:'Explore creative concepts'}).click();await page.getByRole('button',{name:/Concept B/}).click();
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await page.screenshot({path:`artifacts/verification/engine-system-${width}.png`,fullPage:true});
  await page.getByRole('button',{name:'Route this concept'}).click();await page.getByRole('button',{name:'Meta',exact:true}).click();await page.getByRole('button',{name:'Budget',exact:true}).click();await page.getByText(/Illustrative allocation: 60% discovery/).waitFor();await page.getByRole('button',{name:'Audience',exact:true}).click();await page.getByRole('button',{name:'Inspect simulated observations'}).click();
  await page.getByText('Selected route: Concept B through Meta, for people seeking to gain clarity.').waitFor();await page.getByRole('button',{name:'Revisit the audience need'}).click();assert.equal(await page.getByRole('button',{name:'Gain clarity',exact:true}).getAttribute('aria-pressed'),'true');
  await page.getByRole('navigation',{name:'Growth systems'}).getByRole('button',{name:/Optimization/}).click();await page.getByRole('button',{name:'Revise the creative concept'}).click();assert.equal(await page.getByRole('button',{name:/Concept B/}).getAttribute('aria-pressed'),'true');
  await page.getByRole('button',{name:'Simulator',exact:true}).click();await page.getByText('1.5×',{exact:true}).waitFor();
  await page.getByRole('button',{name:'Lead-volume mode'}).click();assert.equal(await page.getByLabel('Monthly leads',{exact:true}).inputValue(),'50');await page.getByRole('button',{name:'Budget mode',exact:true}).click();assert.equal(await page.getByLabel('Monthly spend ($)',{exact:true}).inputValue(),'1000');
  await page.getByLabel('Cost per lead ($)',{exact:true}).fill('0');await page.getByText(/Enter finite, nonnegative/).waitFor();await page.getByLabel('Cost per lead ($)',{exact:true}).fill('20');
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await page.screenshot({path:`artifacts/verification/engine-simulator-${width}.png`,fullPage:true});
  assert.equal(await page.getByRole('link',{name:'LET’S BUILD YOUR GROWTH STRATEGY'}).getAttribute('href'),'/contact');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await page.keyboard.press('Escape');await page.getByRole('heading',{name:'WELCOME TO THE OUTGROW ENGINE.'}).waitFor();
  await page.reload();await page.getByRole('heading',{name:'WELCOME TO THE OUTGROW ENGINE.'}).waitFor();await page.getByRole('button',{name:/EXIT EXPERIENCE/}).click();await page.waitForURL(`${base}/`);
  await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await page.screenshot({path:`artifacts/verification/home-${width}.png`,fullPage:false});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  await page.locator('#engine-launch-home').click();await page.getByRole('heading',{name:'WELCOME TO THE OUTGROW ENGINE.'}).waitFor();await page.goBack();await page.waitForURL(`${base}/`);await page.goForward();await page.waitForURL(`${base}/engine`);await page.getByRole('button',{name:/EXIT EXPERIENCE/}).click();await page.waitForURL(`${base}/`);
  await page.locator('#engine-launch-footer').click();await page.waitForURL(`${base}/engine`);await page.getByRole('button',{name:/EXIT EXPERIENCE/}).click();await page.waitForURL(`${base}/`);
  await page.goto(`${base}/explore`);await page.getByLabel('Business goal').selectOption('website');await page.getByText(/Map the key visitor task/).waitFor();await page.getByRole('button',{name:'Reset blueprint'}).click();
  await page.getByRole('button',{name:'Service Fit Finder',exact:true}).click();await page.getByLabel('What needs attention?').selectOption('experience');await page.getByRole('link',{name:'Custom Websites',exact:true}).waitFor();
  await page.getByRole('button',{name:'Creative Decision Lab',exact:true}).click();await page.getByLabel('Audience intent').selectOption('evaluation');await page.getByRole('button',{name:/Format first/}).click();
  await page.getByRole('button',{name:'Work in Context',exact:true}).click();await page.getByLabel('Inspect a screen').selectOption('1');await page.getByRole('button',{name:'Proof and Methods',exact:true}).click();await page.getByLabel('Evidence category').selectOption('concept');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await page.screenshot({path:`artifacts/verification/explore-${width}.png`,fullPage:true});
  results.push(`${width}x${height}: Engine journey, feedback, simulator, reload, entry/exit, history, tools, overflow passed`);await context.close();
 }
 const context=await browser.newContext({reducedMotion:'reduce',viewport:{width:390,height:844}});await serveBuild(context);const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));await page.goto(`${base}/engine?fallback=1`);await page.getByRole('heading',{name:'WELCOME TO THE OUTGROW ENGINE.'}).waitFor();await page.getByRole('img',{name:/Connected Strategy/}).waitFor();await page.getByRole('button',{name:'Simulator',exact:true}).click();await page.getByText('1.5×',{exact:true}).waitFor();await page.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await page.screenshot({path:'artifacts/verification/fallback-reduced.png',fullPage:true});results.push('Forced fallback and reduced motion: passed');
 results.push('Disk-backed production artifacts: live HTTP and API verification blocked by local network access restrictions');
 assert.deepEqual(errors,[]);await writeFile('artifacts/verification/results.json',JSON.stringify({results,errors},null,2));console.log(results.join('\n'));
} finally {await browser.close();}

