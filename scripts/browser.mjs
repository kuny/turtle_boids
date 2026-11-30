import { createServer } from 'vite';
import { chromium } from 'playwright';
export async function browserSession(params = {}) {
  const server = await createServer({ server: { host: '127.0.0.1', port: 0 } });
  await server.listen();
  let browser;
  try {
    browser = await chromium.launch({headless:true});
    const page = await browser.newPage({viewport:{width:1080,height:1920}, deviceScaleFactor:1});
    const errors=[];
    page.on('pageerror', e=>errors.push(e.message));
    await page.goto(`${server.resolvedUrls.local[0]}?${new URLSearchParams(params)}`);
    await page.waitForFunction(()=>window.turtle?.ready, {timeout:15000});
    return {page,errors,close:async()=>{await browser.close(); await server.close();}};
  } catch(error) { await browser?.close(); await server.close(); throw error; }
}
