const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const a of process.argv.slice(2)){const i=a.indexOf('=');const n=a.slice(0,i),u=a.slice(i+1);
 try{
 for(const [k,o] of [['desk',{viewport:{width:1440,height:900}}],['phone',{viewport:{width:390,height:844},deviceScaleFactor:2,isMobile:true,hasTouch:true}]]){
  const c=await b.newContext(o),p=await c.newPage();
  await p.goto(u,{waitUntil:'load',timeout:60000});await p.waitForTimeout(6000);
  await p.screenshot({path:`shots/${n}-${k}.png`});
  if(k=='desk'){
   const h=await p.evaluate(()=>document.documentElement.scrollHeight);
   console.log('=====',n,p.url(),await p.title(),h);
   console.log((await p.evaluate(()=>document.body.innerText)).replace(/\n+/g,'\n').slice(0,5000));
   console.log('LINKS',await p.evaluate(()=>[...new Set([...document.links].map(a=>a.href))].slice(0,40).join(' ')));
   for(let j=1;j<=5;j++){const y=Math.min(j*850,h-900);await p.mouse.move(700,450);await p.evaluate(y=>window.scrollTo({top:y,behavior:'instant'}),y);await p.waitForTimeout(1500);await p.screenshot({path:`shots/${n}-s${j}.png`})}
  }
  await c.close()}
 }catch(e){console.log(n,'ERR',e.message)}
}await b.close()})()
