const fs=require('fs'),assert=require('assert'),nodes={}
const document={getElementById:id=>nodes[id]??={checked:true,style:{}}},setInterval=()=>0
eval(fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0]+`
$('level').value=0;begin();startCommand();support('E');order(0,'搜救');order(1,'降溫')
function until(second){while(t<second&&!done)tick();assert.equal(t,second)}


let ready=c[0].teams[1].ready
until(ready-1);assert.equal(c[0].w,2400);until(ready+9);assert.equal(c[0].w,2390);assert(z[0].h<64)
let h=z[0].h;order(1,'待命');until(t+10);assert(z[0].h>h)
order(1,'射水');until(89);assert.equal(c[1].state,'途中');until(90);assert.equal(c[1].state,'就位')
until(139);assert.equal(z[0].v,1);until(179);assert.equal(c[2].state,'途中');until(180);assert.equal(c[2].state,'就位')
until(300);assert.equal(waiting,1);sel=1;leave();assert.equal(c[1].eta,720);tick();assert(!done)
sel=0;order(1,'殘火檢查');until(360+c[0].teams[1].enter);assert(done&&z[0].safe)
begin();startCommand();chooseSource(0,1);order(0,'射水');chooseSource(1,1);assert.equal(c[0].teams[1].source,0)
order(1,'降溫');let delay=c[0].teams[1].ready;until(50);assert.equal(c[0].w,2400-(51-delay));assert(z[0].f<38)
order(0,'待命');chooseSource(1,1);let w=c[0].w;until(100);assert.equal(w,c[0].w)
c[0].w=0;let h0=z[0].h;until(115);assert(z[0].h<h0);order(1,'射水');z[0].f=.01;tick();assert(!z[0].f);assert(!owner(1));until(490);assert(z[0].f>0)
done=true;begin();startCommand();z[0].f=85;z[1].h=74.9;tick();assert(z[1].f>0)
done=true;begin();startCommand();target=1;order(0,'降溫');until(c[0].teams[0].ready-1);z[0].f=85;z[1].h=74.9;target=0;order(1,'搜救');z[0].h=95;tick();assert(!z[1].f&&c[0].teams[1].exit===60);done=true
$('level').value=1;begin();startCommand();chooseSource(0,1);order(0,'射水');order(1,'射水')
let [first,second]=c[0].teams
assert.notDeepStrictEqual(first.hose.end,second.hose.end)
until(55);assert.equal(c[0].w,Math.round((2400-(56-second.ready)*1.8)*100)/100)
order(0,'搜救');until(t+first.enter-1);assert.equal(z[0].progress,0);until(t+2);assert(z[0].progress>0);done=true
$('level').value=10;begin();startCommand();assert.equal(z.filter(r=>r.f).length,1)
let engine=c[0],crew=engine.teams[0]
assert(paths[engine.slot].some(([x,y])=>x===310&&y===187))
order(0,'降溫');let line=crew.hose,readyAt=crew.ready
until(5);let before=crewPositions(engine,crew,0)
order(0,'射水');assert.strictEqual(crew.hose,line);assert.equal(readyAt,crew.ready);assert.deepStrictEqual(before,crewPositions(engine,crew,0))
until(readyAt+3);before=crewPositions(engine,crew,0);order(0,'降溫');assert.strictEqual(crew.hose,line);assert.deepStrictEqual(before,crewPositions(engine,crew,0))
order(0,'待命');assert.deepStrictEqual(before,crewPositions(engine,crew,0));order(0,'射水');assert.deepStrictEqual(before,crewPositions(engine,crew,0))
until(t+3);target=1;order(0,'降溫');assert.deepStrictEqual(before,crewPositions(engine,crew,0));assert(crew.hose.connected)
until(t+3);before=crewPositions(engine,crew,0);target=3;order(0,'搜救');assert.deepStrictEqual(before,crewPositions(engine,crew,0))
done=true
$('level').value=0;begin();startCommand();until(90)
sel=1;c[1].parkAt-=6000
function checkFocus(){
draw();let html=$('map').innerHTML
assert.equal((html.match(/class="medicFocus"/g)||[]).length,2)
assert.equal((html.match(/class="medicFocus" data-team="1"/g)||[]).length,2)
assert(!html.includes('class="fireFocus"'))
}
checkFocus();sel=0;c[0].parkAt-=6000;draw();
assert.equal(($('map').innerHTML.match(/class="fireFocus" data-team="1"/g)||[]).length,4)
assert.equal(($('map').innerHTML.match(/class="fireFocus" data-team="2"/g)||[]).length,3)
assert(!$('map').innerHTML.includes('medicFocus'));sel=1
let light=foundPatient({name:'A',life:91,heatDose:3,smokeDose:6})
let severe=foundPatient({name:'B',life:32,heatDose:40,smokeDose:28})
for(let patient of [light,severe])receivePatient(c[0],{patient})
medicalTick();assert.equal(c[1].patient,severe);assert.equal(severe.stage,'前往接應');checkFocus();assert.equal(light.stage,'待接手')
sel=1;leave();assert.equal(sent,0);assert.equal(c[1].state,'就位')
until(severe.until);assert.equal(severe.stage,'評估中');checkFocus()
until(severe.until);assert.equal(severe.stage,'處置中');checkFocus()
until(severe.until);assert.equal(severe.stage,'移送上車');checkFocus();assert(severe.hp>severe.initial);assert(light.hp<light.initial)
until(severe.until);assert.equal(severe.stage,'可後送');checkFocus();leave();assert.equal(sent,1);assert.equal(waiting,1)
support('A');until(t+180);assert.equal(c.at(-1).patient,light)
light.hp=.001;tick();assert(done&&light.stage==='罹難');assert($('debrief').innerHTML.includes('死亡人數'))
$('level').value=0;begin();assert.equal(t,0);assert($('dispatchBrief').innerHTML.includes('預估 1 人'));startCommand()
assert(!canAdvanced());support('A');support('A');assert(canAdvanced());assert.equal(callSign('A'),'溪南92');support('A')
assert.deepEqual(c.filter(x=>x.a).map(x=>x.id),['溪南91','中山91','新安91','溪南92'])
done=true;$('level').value=9;begin();assert.equal(c[0].k,'C');assert(c.some(x=>x.id==='海港95'));assert.equal(callSign('B'),'海港96');assert.equal(etaFor('E'),270);startCommand()
let focus=z[0],initial=focus.f
fireTick(focus,0,[1],[0],[1]);assert.equal(focus.f,initial)
fireTick(focus,0,[3],[0],[0]);assert.equal(focus.f,initial)
fireTick(focus,0,[3],[0],[1]);assert(focus.f<initial)
until(92);assert(focus.exploded);done=true
let seed=17;Math.random=()=>((seed=seed*16807%2147483647)/2147483647)
for(let l=0;l<=11;l++){
$('level').value=l;begin();assert(!started);tick();assert(t===0);support('E');assert(requests===0);begin();assert(started);if(l===9){support('C');support('E');support('B');support('E')}else{support('E');support('E');if(total>=4&&c.filter(x=>x.a).length<4)support('A')}
while(!done&&t<3000){
for(sel=0;sel<c.length;sel++){
let x=c[sel];if(x.slot<0)continue
if(x.a){if(waiting)leave();continue}
for(let [i,q] of x.teams.entries()){
if(q.m==='搜救'||q.m==='殘火檢查'||isLine(q)&&z[q.p].f&&x.w)continue
let ember=z.findIndex((r,p)=>!r.f&&!r.safe&&!c.some(y=>y.teams.some(v=>v.m==='殘火檢查'&&v.p===p)))
if(ember>=0){target=ember;order(i,'殘火檢查');continue}
let fires=z.map((r,p)=>({p,r})).filter(o=>o.r.f).sort((a,b)=>b.r.f-a.r.f)
if(l===9&&x.w){
let required=fires.filter(o=>c.filter(car=>car.w&&!car.repair).flatMap(car=>car.teams).filter(g=>g.m==='射水'&&g.p===o.p).length<o.r.grade)
if(required.length){target=required[0].p;order(i,'射水');continue}
}
let victim=z.findIndex((r,p)=>r.v&&r.h<80&&!c.some(y=>y.teams.some(v=>v.m==='搜救'&&!v.exit&&v.p===p)))
if(victim>=0&&(!fires.length||fires[0].r.f<65)){target=victim;order(i,'搜救')}
else if(fires.length&&x.w){target=fires[0].p;let n=hydrants.findIndex((_,k)=>!owner(k+1));chooseSource(i,n+1);order(i,'射水')}
}
}
sel=0;tick();draw()
}
console.log(l+1,t,$('result').textContent);assert(done&&sent===total&&z.every(r=>!r.f))
}
$('level').value=0;$('auto').checked=false;begin();assert(c[0].state==='待停');manual(2);assert(c[0].slot===2);startCommand();order(0,'降溫');until(c[0].teams[0].ready);order(0,'待命');leave();assert(c[0].state==='補水');for(let i=0;i<300;i++)tick();assert(c[0].state==='待停');$('auto').checked=true;delegate();assert(c[0].slot>=0);for(let i=0;i<5;i++)support('E');assert(requests===4);console.log('OK')
`)












