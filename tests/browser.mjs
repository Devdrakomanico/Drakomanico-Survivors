import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
const html=await readFile(new URL('../index.html',import.meta.url));
const server=createServer((req,res)=>{res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'});res.end(html)});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const url='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true});
const errors=[];
await mkdir('test-results',{recursive:true});
try{
 const page=await browser.newPage({viewport:{width:1280,height:900}});
 page.on('pageerror',e=>errors.push(e.message));
 await page.goto(url);await page.locator('#startGame').waitFor();
 assert.match(await page.title(),/V1\.0/);
 await page.screenshot({path:'test-results/menu.png'});
 await page.locator('#openSettings').click();
 await page.locator('#musicVolume').evaluate(e=>{e.value='25';e.dispatchEvent(new Event('input',{bubbles:true}));});
 assert.equal(await page.locator('#musicValue').textContent(),'25%');
 await page.locator('#settingsBack').click();
 await page.locator('#startGame').click();
 await page.waitForFunction(()=>screen==='game'&&runActive);
 const x=await page.evaluate(()=>player.x);
 await page.keyboard.down('d');await page.waitForTimeout(250);await page.keyboard.up('d');
 assert.ok(await page.evaluate(()=>player.x)>x);
 await page.keyboard.press('p');await page.locator('#pauseScreen').waitFor();
 const t=await page.evaluate(()=>elapsed);
 await page.waitForTimeout(100);assert.equal(await page.evaluate(()=>elapsed),t);
 await page.locator('#resumeGame').click();
 await page.waitForFunction(()=>!paused);
 await page.waitForFunction(()=>AUDIO.ctx?.state==='running',{},{timeout:5000});
 // Accelerated integration test of the actual engine in Chromium: real step and choices.
 const result=await page.evaluate(()=>{
  let seed=123;const original=Math.random;Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
  try{startJourney();setAudioMuted(true);let phase2=false;const dirs=[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]];let direction=[0,0];
  for(let i=0;i<13000&&!gameOver&&!victory;i++){
   if(choosing){const priority={flame:9,fury:8,heart:7,regen:6,moon:5,hour:4,armor:3,steps:2,magnet:1,crit:0,restore:10};let best=0;for(let j=1;j<choices.length;j++)if(priority[choices[j].id]>priority[choices[best].id])best=j;chooseRelic(best);}
   if(i%4===0&&!cinematicBoss()){
    let score=-Infinity;for(const d of dirs){const len=Math.hypot(...d)||1,xx=player.x+d[0]/len*player.speed*.22,yy=player.y+d[1]/len*player.speed*.22;if(blocked(xx,yy))continue;
     let v=0;for(const e of foes){const distance=Math.hypot(xx-e.x,yy-e.y);if(distance<38)v-=Math.pow(38-distance,2)*.22;else if(distance<WEAPON.range+e.r&&clearLine(xx,yy,e.x,e.y,1))v+=5;}
     for(const g of gems){const distance=Math.hypot(xx-g.x,yy-g.y);if(distance<120&&clearLine(xx,yy,g.x,g.y,1))v+=g.value*6/(1+distance*.045);}
     if(!boss&&!gems.length&&!foes.some(e=>dist(e,player)<90))v-=Math.hypot(xx-WW/2,yy-WH/2)*.02;
     if(boss&&boss.state!=='entry'&&boss.hp>0){const distance=Math.hypot(xx-boss.x,yy-boss.y),spec=bossAttackSpec();v-=Math.abs(distance-(WEAPON.range+boss.r-5))*.8;if(distance<boss.r+player.r+4)v-=100;
      if(boss.state==='windup'){let danger=false;const k=boss.attack,dx=xx-boss.x,dy=yy-boss.y,forward=dx*Math.cos(boss.angle)+dy*Math.sin(boss.angle),side=Math.abs(-dx*Math.sin(boss.angle)+dy*Math.cos(boss.angle));if(k==='blast')danger=Math.hypot(xx-boss.blastX,yy-boss.blastY)<spec.range+player.r+8;else if(k==='slam')danger=distance<spec.range+player.r+8;else if(k==='slash')danger=distance<spec.range+player.r+8&&Math.abs(Math.atan2(Math.sin(Math.atan2(dy,dx)-boss.angle),Math.cos(Math.atan2(dy,dx)-boss.angle)))<BOSS.arc/2+.15;else if(k==='dash')danger=forward>=-8&&forward<boss.dashLeft+boss.r+8&&side<boss.r+player.r+8;else if(k==='wave')danger=waveAngles().some(a=>Math.abs(Math.sin(Math.atan2(dy,dx)-boss.angle-a)*distance)<15&&forward>0&&distance<spec.range+8);if(danger)v-=180;}
      if(boss.state==='dash'){const dx=xx-boss.x,dy=yy-boss.y;const f=dx*Math.cos(boss.angle)+dy*Math.sin(boss.angle),s=Math.abs(-dx*Math.sin(boss.angle)+dy*Math.cos(boss.angle));if(f>=-8&&f<boss.dashLeft+20&&s<26)v-=200;}
     }
     for(const w of bossWaves){const nx=w.x+Math.cos(w.angle)*w.speed*.15,ny=w.y+Math.sin(w.angle)*w.speed*.15;if(Math.hypot(xx-nx,yy-ny)<28)v-=120;}
     if(v>score){score=v;direction=d;}
    }
    keys.clear();if(direction[0]>0)keys.add('d');if(direction[0]<0)keys.add('a');if(direction[1]>0)keys.add('s');if(direction[1]<0)keys.add('w');
   }
   step(.05);if(boss?.phase===2)phase2=true;if(blocked(player.x,player.y))throw Error('Collision invariant failed');
  }render();return {victory,phase2,time:elapsed,kills,wins:profile.stats.wins};
  }finally{Math.random=original;}
 });
 console.log('Accelerated journey:',result);assert.ok(result.victory&&result.phase2&&result.time>=300&&result.wins===1);
 await page.locator('#victoryModal').waitFor();await page.screenshot({path:'test-results/victory.png'});
 await page.reload();await page.locator('#openLegacy').click();assert.equal(await page.evaluate(()=>profile.stats.wins),1);assert.equal(await page.evaluate(()=>AUDIO.music),.25);
 await page.screenshot({path:'test-results/legacy.png'});
 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 mobile.on('pageerror',e=>errors.push(e.message));
 await mobile.goto(url);await mobile.locator('#startGame').tap();
 const before=await mobile.evaluate(()=>player.x);
 const pad=mobile.locator('main > .touch [data-key="arrowright"]');await pad.waitFor({state:'visible'});await pad.scrollIntoViewIfNeeded();
 // Real pointer capture requires a trusted pointer. Use CDP touch input.
 const cdp=await mobile.context().newCDPSession(mobile);const box=await pad.boundingBox();
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:box.x+box.width/2,y:box.y+box.height/2}]});
 await mobile.waitForTimeout(250);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 assert.ok(await mobile.evaluate(()=>player.x)>before);
 await mobile.screenshot({path:'test-results/mobile.png'});
 assert.deepEqual(errors,[]);
 console.log('Chromium smoke, journey, persistence, and emulated touch passed.');
}finally{await browser.close();await new Promise(resolve=>server.close(resolve))}
