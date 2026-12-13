import {test, expect} from '@playwright/test';

test('desktop: gallery expands, tilt follows pointer, card flips, Persian menu and CTA work', async ({page}) => {
 await page.goto('/');
 const cta=page.getByRole('button',{name:'کشف خودروها'});
 await expect(cta).toBeVisible({timeout:15000});
 await expect(cta.locator('canvas')).toHaveCount(1);
 await cta.click(); await expect.poll(()=>page.locator('#work').evaluate(el=>Math.abs(el.getBoundingClientRect().top))).toBeLessThan(250);
 const panels=page.locator('.ag-panel');
 await expect(panels.nth(2)).toHaveClass(/ag-panel--active/);
 await expect.poll(async()=> (await panels.nth(2).boundingBox()).width / (await panels.nth(0).boundingBox()).width).toBeGreaterThan(2);
 const initial=(await panels.nth(0).boundingBox()).width;
 await panels.nth(0).hover();
 await expect(panels.nth(0)).toHaveClass(/ag-panel--active/);
 await expect.poll(async()=> (await panels.nth(0).boundingBox()).width).toBeGreaterThan(initial*1.6);
 const card=page.locator('.tilted-card').first();
 await card.scrollIntoViewIfNeeded();
 await expect(card.locator('.tilted-card__body')).toBeVisible();
 const bounds=await card.boundingBox();
 await page.mouse.move(bounds.x+bounds.width*.82,bounds.y+bounds.height*.25);
 await expect.poll(()=>card.locator('.tilted-card__body').evaluate(el=>{const s=el.style.transform.match(/rotateY\((-?[\d.]+)/);return Math.abs(Number(s?.[1]||0));})).toBeGreaterThan(4);
 await card.click(); await expect(card).toHaveAttribute('data-flipped','');
 await page.getByRole('button',{name:'باز کردن منو'}).click();
 const item=page.locator('.sm-panel-item').first();
 await expect(item).toBeVisible();
 await expect.poll(()=>item.evaluate(el=>getComputedStyle(el,'::after').position)).toBe('static');
 await expect.poll(()=>item.evaluate(el=>{const r=el.getBoundingClientRect(), l=el.querySelector('.sm-panel-itemLabel').getBoundingClientRect();return r.right-l.right;})).toBeGreaterThan(25);
 await page.keyboard.press('Escape');
 await expect(page.locator('.staggered-menu-panel')).toHaveAttribute('aria-hidden','true');
});

test('mobile: touch expands gallery and flips card',async ({browser})=>{
 const page=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 await page.goto('http://127.0.0.1:3100/');
 const panels=page.locator('.ag-panel');
 await expect(panels.nth(2)).toHaveClass(/ag-panel--active/);
 await expect.poll(()=>page.locator('.accordion-gallery').evaluate(el=>getComputedStyle(el).flexDirection)).toBe('column');
 await expect.poll(async()=> (await panels.nth(2).boundingBox()).height / (await panels.nth(0).boundingBox()).height).toBeGreaterThan(2);
 const initial=(await panels.nth(0).boundingBox()).height;
 await panels.nth(0).tap();
 await expect(panels.nth(0)).toHaveClass(/ag-panel--active/);
 await expect.poll(async()=>(await panels.nth(0).boundingBox()).height).toBeGreaterThan(initial*1.6);
 const card=page.locator('.tilted-card').first();
 await card.tap();await expect(card).toHaveAttribute('data-flipped','');
 await page.close();
});

test('hero: complete light intro before showing content and remove decorative labels', async ({page}) => {
 await page.addInitScript(()=>{
  window.heroIntroSnapshots=[];
  const capture=()=>{
   const hero=document.querySelector('.hero');
   if(!hero)return;
   const state=hero.dataset.introState;
   const prior=window.heroIntroSnapshots.at(-1);
   if(prior?.state===state)return;
   const copy=hero.querySelector('.hero-copy');
   window.heroIntroSnapshots.push({state,light:hero.querySelector('.light-rays')?.dataset.lightIntro||null,copyVisibility:copy?getComputedStyle(copy).visibility:null});
  };
  new MutationObserver(capture).observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:['data-intro-state']});
 });
 await page.goto('/',{waitUntil:'domcontentloaded'});
 await expect(page.locator('.hero')).toHaveAttribute('data-intro-state','content',{timeout:20000});
 const snapshots=await page.evaluate(()=>window.heroIntroSnapshots);
 expect(snapshots[0].state).toBe('lighting');
 expect(snapshots[0].copyVisibility).toBe('hidden');
 expect(snapshots.at(-1).state).toBe('content');
 expect(snapshots.at(-1).light).toBe('complete');
 const cta=page.getByRole('button',{name:'کشف خودروها',exact:true});
 await expect(cta).toBeVisible();
 await expect(cta.locator('.specular-button__label')).toHaveText('کشف خودروها');
 await expect(page.locator('main')).not.toContainText(/SELECTED WORK|OUR APPROACH|WHAT WE DO|LET'S CREATE|INDEPENDENT DIGITAL STUDIO|اسکرول کنید|01 — 05|۰۱ — ۰۵/);
 await expect(page.locator('main .eyebrow')).toHaveCount(0);
});

test('hero: fallback reveals content if WebGL2 is unavailable', async ({page})=>{
 await page.addInitScript(()=>{
  const original=HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext=function(type,...args){if(type==='webgl2')return null;return original.call(this,type,...args)};
 });
 await page.goto('/',{waitUntil:'domcontentloaded'});
 await expect(page.locator('.light-rays')).toHaveAttribute('data-light-intro','unavailable');
 await expect(page.locator('.hero')).toHaveAttribute('data-intro-state','content',{timeout:10000});
 await expect(page.getByRole('button',{name:'کشف خودروها',exact:true})).toBeVisible();
});


test('APEX uses fifteen distinct generated local WebP assets and keeps visible color',async ({page,request})=>{
 await page.goto('/');
 await expect(page.getByRole('heading',{name:/فراتر از سرعت/})).toBeVisible({timeout:20000});
 await expect(page.locator('.hero-car img')).toHaveAttribute('src','/cars/hero.webp');
 const assets=["hero","obsidian","silver","crimson","midnight","speedster","cockpit","brakes","aero","showroom","collection","body","interior-detail","wheel-detail","rear-detail"];
 const hashes=new Set();
 const {createHash}=await import('node:crypto');
 for(const name of assets){
  const res=await request.get('/cars/'+name+'.webp');
  expect(res.ok(),name).toBeTruthy();
  expect(res.headers()['content-type']).toContain('image/webp');
  const bytes=await res.body();
  expect(bytes.length).toBeGreaterThan(10000);
  expect(bytes.subarray(8,12).toString()).toBe('WEBP');
  hashes.add(createHash('sha256').update(bytes).digest('hex'));
 }
 expect(hashes.size).toBe(15);
 const urls=await page.locator('main img').evaluateAll(imgs=>imgs.map(img=>img.getAttribute('src')).filter(Boolean));
 expect(urls.filter(u=>u.includes('unsplash'))).toHaveLength(0);
 await expect(page.locator('.hero-car img')).toHaveJSProperty('complete',true);
 expect(await page.locator('.hero-car img').evaluate(img=>img.naturalWidth)).toBeGreaterThan(1000);
 await expect(page.locator('.ag-panel').nth(2)).toHaveClass(/ag-panel--active/);
});