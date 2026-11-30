import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
import {browserSession} from './browser.mjs';
await mkdir('output',{recursive:true});
const s=await browserSession({export:'1'});
try {
 const capture=async n=>s.page.evaluate(n=>{window.turtle.frame(n);return {state:window.turtle.snapshot(),image:document.querySelector('canvas').toDataURL()};},n);
 const a=await capture(300);await capture(600);assert.deepEqual(await capture(300),a);
 await s.page.screenshot({path:'output/preview.png'});
 assert.equal(await s.page.locator('form').count(),0);
 await s.page.goto(s.page.url().split('?')[0]+'?dev=1');await s.page.waitForSelector('form');
 await s.page.locator('[name="population"]').fill('40');await s.page.getByRole('button',{name:'Apply & restart'}).click();
 assert.equal((await s.page.evaluate(()=>window.turtle.snapshot())).boids.length,40);
 await s.page.setViewportSize({width:390,height:844});await s.page.goto(s.page.url().split('?')[0]);await s.page.waitForFunction(()=>window.turtle?.ready);
 assert.equal(await s.page.locator('form').count(),0);
 assert(await s.page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 const tick=(await s.page.evaluate(()=>window.turtle.snapshot())).tick;await s.page.waitForTimeout(200);assert((await s.page.evaluate(()=>window.turtle.snapshot())).tick>tick);
 assert.deepEqual(s.errors,[]);console.log('Browser checks passed: deterministic pixels/state, sprites, studio, mobile, live progression.');
}finally{await s.close();}
