const {chromium}=require('playwright');
const T={
 hero:[['https://neighborhoodhero.vercel.app/',[['h0',0],['h1',350],['h2',700],['h3',1050],['h4',1300],['hslide','Now picture your yard',110],['hform','Show us the mess',130]]]],
 circ:[['https://circular-clean-techecosystem.vercel.app/',[['c0',0],['cloop','Closing the Loop',150]]],['https://circular-clean-techecosystem.vercel.app/circe-drive/',[['cdrive',0]]]],
 star:[['https://www.stardelta.net/',[['s0',0],['sdiv','Nine divisions',150]]],['https://www.stardelta.net/track-record/',[['strack',0],['strack2',800]]],['https://www.stardelta.net/request-a-quote/',[['squote',0]]]],
 roco:[['https://www.rocoflexusa.com/',[['r0',0],['rcards',1650],['rcol','Explore the collections',130]]],['https://www.rocoflexusa.com/gallery',[['rgal',0],['rgal2',700]]],['https://www.rocoflexusa.com/request-a-quote',[['rquote',0]]]]};
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1440,height:900},deviceScaleFactor:2});
await Promise.all(T[process.argv[2]].map(async([u,ss])=>{try{const p=await ctx.newPage();await p.goto(u,{waitUntil:'load',timeout:40000});await p.waitForTimeout(3500);
 if(process.argv[2]!='hero'){for(let y=0;y<7000;y+=800){await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);await p.waitForTimeout(150)}}
 for(const [n,t,o] of ss){const y=typeof t=='number'?t:await p.evaluate(([t,o])=>{const e=[...document.querySelectorAll('h1,h2,h3')].find(e=>e.innerText.includes(t));return e.getBoundingClientRect().top+scrollY-o},[t,o]);
  await p.evaluate(y=>scrollTo({top:y,behavior:'instant'}),y);await p.waitForTimeout(1500);await p.screenshot({path:`raw/${n}.png`})}
 if(!u.match(/(app|com|net)\/$/))console.log('==',u,(await p.evaluate(()=>document.querySelector('main').innerText)).replace(/\n+/g,' | ').slice(0,900))
 }catch(e){console.log(u,e.message)}}));await b.close()})()
