import { chromium } from 'playwright-core';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root = path.resolve('out');
const server = http.createServer((req,res)=>{
 let file = path.join(root, decodeURIComponent(new URL(req.url,'http://localhost').pathname));
 if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file=path.join(file,'index.html');
 if (!fs.existsSync(file)) {res.writeHead(404);res.end();return;}
 const types={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
 res.setHeader('Content-Type',types[path.extname(file)]||'application/octet-stream');fs.createReadStream(file).pipe(res);
});
await new Promise(resolve=>server.listen(4181,'127.0.0.1',resolve));
let browser;
try {
 browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:900}});
 await page.goto('http://127.0.0.1:4181');await page.waitForTimeout(4500);
 await page.mouse.move(1300,600);
 await page.evaluate(()=>window.scrollTo(0,850));await page.waitForTimeout(600);
 let bottom=await page.locator('header').evaluate(el=>el.getBoundingClientRect().bottom);
 if(bottom>1) throw new Error('Header did not hide: '+bottom);
 console.log('PASS header hides on scroll down');
 await page.evaluate(()=>window.scrollTo(0,700));await page.waitForTimeout(600);
 let top=await page.locator('header').evaluate(el=>el.getBoundingClientRect().top);
 if(Math.abs(top)>1) throw new Error('Header did not return');
 console.log('PASS header returns on scroll up');
 await page.locator('dl').first().scrollIntoViewIfNeeded();await page.waitForTimeout(2100);
 const text=await page.locator('dl').first().innerText();
 if(!text.includes('15+')||!text.includes('500+')) throw new Error('Counter values missing: '+text);
 console.log('PASS experience and client counters visible');
} finally {await browser?.close();server.close();}
