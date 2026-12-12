import {test, expect} from '@playwright/test';

test('desktop: gallery expands, tilt follows pointer, card flips, Persian menu and CTA work', async ({page}) => {
 await page.goto('/');
 const cta=page.getByRole('button',{name:'کشف پروژه‌ها'});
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