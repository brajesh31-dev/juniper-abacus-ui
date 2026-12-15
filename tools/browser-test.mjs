import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {join,resolve,extname} from 'node:path';
import {createRequire} from 'node:module';

const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
const type={'.js':'text/javascript','.css':'text/css','.html':'text/html','.txt':'text/plain','.json':'application/json'};
const dist=resolve('dist');
const server=createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost');
    const name=url.pathname.endsWith('/') ? url.pathname+'index.html':url.pathname;
    const file=join(dist,name);
    if(!file.startsWith(dist+'/'))throw new Error('Invalid path');
    const body=await readFile(file);
    res.writeHead(200,{'Content-Type':type[extname(file)]??'text/plain'});
    res.end(body);
  }catch{res.writeHead(404).end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser;
try{
  const binary=process.env.CHROME_PATH??['/usr/bin/google-chrome','/usr/bin/chromium'].find(existsSync);
  browser=await chromium.launch({headless:true,...(binary?{executablePath:binary}:{}),args:['--no-sandbox']});
  const origin='http://127.0.0.1:'+server.address().port;
 const slugs=['piece-ledger','tier-quote','restock-span'],tags=slugs.map(s=>'juniper-'+s);
 for(const mobile of [false,true]){
  const page=await browser.newPage({viewport:mobile?{width:390,height:840}:{width:1024,height:900},hasTouch:mobile,reducedMotion:mobile?'reduce':'no-preference'});
  const faults=[];page.on('pageerror',e=>faults.push(e.message));page.on('response',r=>{if(r.status()>=400)faults.push(r.url());});
  assert.equal((await page.goto(origin+'/')).status(),200);
  for(const tag of tags)assert.equal(await page.locator(tag).count(),1);
  for(const slug of slugs){
   assert.equal((await page.goto(origin+'/'+slug+'/')).status(),200);
   const tag='juniper-'+slug,el=page.locator(tag);await el.getByRole('heading').waitFor();
   assert.deepEqual(await page.evaluate(ts=>ts.filter(t=>customElements.get(t)),tags),[tag]);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
   await page.evaluate(()=>{window.events=[];document.addEventListener('juniper-change',e=>events.push({detail:e.detail,composed:e.composed,bubbles:e.bubbles}));});
   if(slug==='piece-ledger'){
    const value=()=>el.evaluate(e=>e.value), button=el.getByRole('button',{name:'Transfer'});
    await el.getByLabel('Pieces',{exact:true}).fill('2');
    if(!mobile)await el.evaluate(e=>{window.framesLog=[];const m=e.shadowRoot.querySelector('.mover');new MutationObserver(()=>framesLog.push([m.getAttribute('transform'),m.getAttribute('opacity')])).observe(m,{attributes:true});});
    if(mobile)await button.tap();else{await button.focus();await page.keyboard.press('Enter');}
    assert.deepEqual(await value(),[3,5,4]);
    if(mobile)assert.equal(await el.locator('.mover').getAttribute('opacity'),'0');
    else{
     await page.waitForFunction(()=>framesLog.some(([t,o])=>o==='0.97'&&Number(t.match(/translate\(([^ ]+)/)[1])>210));
     if(process.env.CAPTURE)await el.locator('svg').screenshot({path:process.env.CAPTURE});
     await page.waitForFunction(()=>framesLog.at(-1)?.[1]==='0');
    }
    await button.press('Enter');assert.deepEqual(await value(),[3,5,4]);assert(await el.getByText('preserve the source minimum',{exact:false}).isVisible());
    const svg=el.locator('svg');await svg.scrollIntoViewIfNeeded();
    const point=async(x,y)=>svg.evaluate((s,[a,b])=>{const p=new DOMPoint(a,b).matrixTransform(s.getScreenCTM());return {x:p.x,y:p.y};},[x,y]);
    const from=await point(193,49),to=await point(210,185);
    if(mobile){
     const session=await page.context().newCDPSession(page);
     await session.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[from]});
     await session.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[to]});
     await session.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
     await session.detach();
    }else{
     await page.mouse.move(from.x,from.y);await page.mouse.down();await page.mouse.move(to.x,to.y,{steps:6});
     await page.keyboard.press('Escape');await page.mouse.up();assert.deepEqual(await value(),[3,5,4]);
     await page.mouse.move(from.x,from.y);await page.mouse.down();await page.mouse.move(to.x,to.y,{steps:6});await page.mouse.up();
    }
    assert.deepEqual(await value(),[2,5,5]);assert(await page.evaluate(()=>events.length===2&&events.every(e=>e.composed&&e.bubbles)));
   }else if(slug==='tier-quote'){
    assert(await el.getByText('$300.00 total',{exact:false}).isVisible());
    await el.getByLabel('Units').fill('31');assert.equal(await el.evaluate(e=>e.value.totalCents),23125);
   }else{
    assert(await el.getByText('2026-12-22 to 2026-12-25').isVisible());
    const mode=el.getByLabel('Weekdays only');if(mobile)await mode.tap();else{await mode.focus();await page.keyboard.press('Space');}
    assert(await el.getByText('2026-12-20 to 2026-12-23').isVisible());
    await el.getByLabel('Minimum days').fill('6');assert(await el.getByText('Check the input ranges',{exact:false}).isVisible());
    assert.equal(await el.evaluate(e=>e.value.earliest),'2026-12-20');
   }
  }
  await page.goto(origin+'/examples/work-order/');
  const record=page.locator('#order');
  const units=page.locator('juniper-tier-quote').getByLabel('Units');
  assert.match(await record.textContent(),/Reporting 5, production 3, reserve 4.*\$300\.00.*2026-12-22 to 2026-12-25/);
  await units.fill('31');
  assert.match(await record.textContent(),/Reporting 5, production 3, reserve 4.*\$231\.25.*2026-12-22 to 2026-12-25/);
  await units.fill('-1');
  assert.match(await record.textContent(),/\$231\.25/);
  await page.evaluate(()=>{window.orderEvents=0;document.addEventListener('juniper-change',()=>window.orderEvents++)});
  await page.getByRole('button',{name:'Restore sample'}).click();
  assert.match(await record.textContent(),/\$300\.00/);
  assert.equal(await page.evaluate(()=>window.orderEvents),0);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
  assert.deepEqual(faults,[]);await page.close();console.log(mobile?'390px touch drag + reduced motion: PASS':'1024px keyboard + animation + mouse cancellation: PASS');
 }
}finally{await browser?.close();await new Promise(r=>server.close(r));}
