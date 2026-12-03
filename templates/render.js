// Usage: node render.js <page.html> <slideCount> <outPrefix> [width] [height]
// Screenshots #s1..#sN of the page to <outPrefix>-1.png ... Run from this folder.
const {chromium}=require('playwright');
const [page,n,out,w='1080',h='1350']=process.argv.slice(2);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:+w,height:+h}});
await p.goto('file://'+require('path').resolve(page));await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
for(let i=1;i<=+n;i++){await (await p.$('#s'+i)).screenshot({path:out+'-'+i+'.png'})}await b.close()})();
