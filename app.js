const $=s=>document.getElementById(s),C=$('world'),ctx=C.getContext('2d'),modal=$('modal'),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),icon=i=>'<i data-lucide="'+i+'"></i>',icons=()=>lucide.createIcons(),btn=(action,s,c='',title='')=>'<button class="'+c+'" onclick="'+action+'" '+(title?'aria-label="'+title+'" title="'+title+'"':'')+'>'+s+'</button>',links=ids=>[...new Set(ids)].map(i=>'<a href="'+sources[i][1]+'" target="_blank" rel="noopener">'+sources[i][0]+'</a>').join(''),routeColor=r=>layers[r.layer][1],routeBadge=r=>'<i class=marker style="background:'+routeColor(r)+'"></i>',lookup=g=>routes.filter(r=>r.goods.includes(g)),at=p=>routes.filter(r=>r.stops.includes(p)),tags=a=>'<div class=tags>'+a.map(g=>btn('chooseGood('+goods.indexOf(g)+')',g)).join('')+'</div>'
let era=0,enabled=layers.map(()=>true),good=null,chosen=null,step=-1,featured=0,lon=63,lat=23,z=1,W=0,H=0,scale,tex,spinning=false,fast=false,anim=0,playTimer,delay,hit=[],lines=[],graticule=true,labels=true,flow=true,small=false,frame=0
const picked=()=>routes.filter(r=>(!era||r.years.includes(era))&&enabled[r.layer]&&(!good||r.goods.includes(good)))
const visible=()=>chosen?[chosen]:picked()
const short=['All eras','Antiquity','301 – 800','801 – 1200','1201 – 1400','1401 – 1497','1498 – 1600']
function pause(){clearInterval(playTimer);playTimer=null;let b=$('play');if(b){b.innerHTML=icon('play');icons()}}
function stop(){spinning=false;$('spin').classList.remove('current');cancelAnimationFrame(anim)}
function popup(html){stop();pause();$('sheet').innerHTML=html;icons();if(!modal.open)modal.showModal();modal.scrollTop=0}
modal.onclick=e=>{if(e.target===modal)modal.close()}
function head(k,t){return '<small>'+k+'</small><h2>'+t+'</h2>'}
function row(action,title,note,mark=''){return btn(action,mark+'<span><b>'+title+'</b><span class=sub>'+note+'</span></span>'+icon('chevron-right'),'item')}
function rr(r){return row('details('+r.id+')',r.title,r.date+' · '+r.stops.length+(r.stops.length===1?' place':' stops'),routeBadge(r))}
function catalog(mode){
popup(head('Collection · All eras',mode)+'<input id=q type=search aria-label="Search collection" placeholder="Search routes, goods or places…" oninput="list()"><select id=type aria-label="Collection" onchange="list()">'+['Search','Routes','Goods','Places'].map(t=>'<option '+(t===mode?'selected':'')+' value="'+t+'">'+(t==='Search'?'All collections':t)+'</option>').join('')+'</select><div id=results></div>')
$('type').value=mode;list();if(mode==='Search')$('q').focus()}
function list(){let v=$('type').value,norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’' -]/g,''),q=norm($('q').value),match=s=>norm(s).includes(q),out=''
function group(t,a){if(a.length&&(v==='Search'||v===t))out+='<h3>'+t+' · '+a.length+'</h3>'+a.join('')}
group('Goods',goods.filter(match).map(g=>row('chooseGood('+goods.indexOf(g)+')',g,lookup(g).map(r=>r.title).join(' · '),icon('package-open'))))
group('Routes',routes.filter(r=>match([r.title,r.date,...r.goods,layers[r.layer][0],...r.stops.map(p=>p.name)].join(' '))).map(rr))
group('Places',[...all].sort((a,b)=>a.name.localeCompare(b.name)).filter(p=>match(p.name+' '+p.note)).map(p=>row("place('"+p.id+"')",p.name,at(p).map(r=>r.title).join(' · '),icon('map-pin'))))
$('results').innerHTML=out||'<p>No matches. Try pepper, Calicut or gold.</p>';icons()}
function details(i){let r=routes[i];popup(head(routeBadge(r)+layers[r.layer][0],r.title)+'<div class=sub>'+r.date+' · '+r.kind+'</div>'+(r===chosen?'<h3>'+r.stops[step].name+'</h3><p>'+r.stops[step].note+'</p><h3>Journey</h3>':'')+'<p>'+r.story+'</p>'+tags(r.goods)+(r===chosen?btn('modal.close()','Resume journey','primary'):btn('start('+i+')',icon('route')+(r.stops.length>1?'Follow this route':'Locate region'),'primary'))+'<h3>'+(r.stops.length===1?'Region':'Selected stops')+'</h3>'+r.stops.map((p,j)=>btn('start('+i+','+j+')','<b>'+(j+1)+'</b>'+p.name,'place')).join('')+'<h3>Evidence</h3><p class=sub>Dates indicate selected periods of activity. Lines show approximate connections between places. Stops may represent different merchants and shipments.</p>'+links(r.refs))}
function place(id){let p=places[id],a=at(p),v=p.p;popup(head('Place record',p.name)+'<div class=sub>'+Math.abs(v[1])+'° '+(v[1]<0?'S':'N')+' &nbsp; '+Math.abs(v[0])+'° '+(v[0]<0?'W':'E')+'</div><p>'+p.note+'</p>'+btn("locate('"+id+"')",icon('locate-fixed')+'View on globe','primary')+'<h3>Connected journeys</h3>'+a.map(rr).join('')+tags([...new Set(a.flatMap(r=>r.goods))])+'<h3>Further reading</h3>'+links(a.flatMap(r=>r.refs)))}
function locate(id){let p=places[id],r=visible().find(r=>r.stops.includes(p))||at(p)[0];start(r.id,r.stops.indexOf(p))}
function layerMenu(){popup(head('Explore by network','Route layers')+'<div class=between>'+btn('toggleAll(true)','Select all','border')+btn('toggleAll(false)','Clear all','border')+'</div>'+layers.map(([name,c,ic,d],i)=>'<label class=options style="color:'+c+'">'+icon(ic)+'<span>'+name+'<span class=sub>'+d+'</span></span><input class=layer type=checkbox '+(enabled[i]?'checked':'')+' onchange="applyLayers()"></label>').join('')+'<p class=sub>Layers overlap historically. Each journey has one primary layer for filtering. Era and goods filters stay active.</p>'+btn('modal.close()','Done','primary'))}
function toggleAll(v){document.querySelectorAll('.layer').forEach(b=>b.checked=v);applyLayers()}
function applyLayers(){expandMap(false);enabled=Array.from(document.querySelectorAll('.layer'),b=>b.checked);chosen=null;step=-1;featured=0;resetView();render()}
function preferences(){popup(head('Globe','Map options')+[['Place names','labels',labels],['Latitude and longitude','graticule',graticule],['Moving route lights','flow',flow]].map(([t,k,v])=>'<label class=options>'+t+'<input type=checkbox '+(v?'checked':'')+' onchange="'+k+'=this.checked;draw()"></label>').join('')+'<p class=sub>Moving lights show the order of each story. Trade went both ways and travel speeds varied.</p>'+btn('modal.close()','Done','primary'))}
function guide(){popup(head('Field guide','Reading the atlas')+'<p>Select a line or a place on the globe. Open Goods to trace an ingredient or use Layers to isolate a trading network. Drag to rotate, pinch or scroll to zoom. Rotate your phone for landscape mode or tap the diagonal arrows to hide the journey card. The chain icon copies a link to your route, stop and filters.</p><h3>How to read a line</h3><p>Each color identifies a network. The lines are editorial reconstructions between selected stops. Even a recorded voyage uses approximate geometry. Traveling lights follow the story order. Salt and gold often traveled opposite ways on the same trail.</p><h3>How to read the dates</h3><p>Each era collects journeys active at some point in the period. All eras superimposes the collection. Gaps indicate limits of coverage. The last era includes the 1497 departure of the fleet that reached India in 1498.</p><p>Some linked networks, such as the Saharan routes, extend beyond the traditional Silk Roads. Sichuan pepper appears as a regional record with no speculative export line.</p><h3>Credits</h3><p class=sub>Illustrative caravan artwork created for this atlas with AI. Terrain uses modern Natural Earth relief with elevation and water textures from WebGL Earth, adapted from Tartaria Atlas. D3, Lucide, DM Sans and Libre Caslon Display.</p><h3>Source library</h3>'+links([20,...routes.flatMap(r=>r.refs)]))}
function home(){expandMap(false);pause();era=0;enabled.fill(true);good=chosen=null;step=-1;featured=0;modal.close();resetView();render()}
function fit(rs){let a=rs.flatMap(r=>r.points.map(p=>p.p));if(!a.length)return;let pos=d3.geoCentroid({type:'MultiPoint',coordinates:a}),d=Math.max(...a.map(p=>d3.geoDistance(p,pos)));if(d>1.24){pos=d3.geoCentroid({type:'MultiPoint',coordinates:[a[0],a[a.length-1]]});d=Math.max(...a.map(p=>d3.geoDistance(p,pos)))}fly(...pos,clamp(.82/Math.sin(Math.min(1.57,d||.25)),1,4.5))}
function chooseGood(i){expandMap(false);pause();modal.close();chosen=null;step=-1;enabled.fill(true);era=0;good=goods[i];featured=0;render();fit(picked())}
function start(i,j=0){expandMap(false);pause();modal.close();chosen=routes[i];if(era&&!chosen.years.includes(era))era=0;if(good&&!chosen.goods.includes(good))good=null;enabled[chosen.layer]=true;step=j;render();if(j)fly(...chosen.stops[j].p,small?2.45:1.8);else if(chosen.id===21)fly(22,3,1);else fit([chosen])}
function moveStep(n){step+=n;render();fly(...chosen.stops[step].p,Math.max(1.5,Math.min(z,3)))}
function exitRoute(){chosen=null;step=-1;resetView();render();if(good)fit(picked())}
function changeEra(i,manual=true){if(manual)pause();era=i;featured=0;chosen=null;step=-1;resetView();render()}
function play(){if(playTimer){pause();return}changeEra(era===6?1:era+1,false);playTimer=setInterval(()=>{if(era===6)return pause();changeEra(era+1,false)},4600);timeline()}
function timeline(){$('period').innerHTML='<button id=play class=round title="Play or pause eras" onclick="play()">'+icon(playTimer?'pause':'play')+'</button><div><strong>'+eras[era][0]+'</strong><div class=sub>'+eras[era][1]+'</div></div>'
$('track').innerHTML=short.map((t,i)=>btn('changeEra('+i+')','<span class=desktop>'+t+'</span><span class=mobile>'+['All','200 BCE','301','801','1201','1401','1498'][i]+'</span>',i===era?'current':'',eras[i][1])).join('');icons()}
function rotateFeature(i){featured=i;render();let r=picked()[i];if(r)fit([r])}
function render(){updateAddress();$('card').classList.toggle('inRoute',!!chosen);let rs=picked(),n=rs.length,homeView=!era&&!good&&enabled.every(Boolean),a=homeView?[routes[1],routes[6],routes[9],routes[13],routes[21]]:rs
if(featured>=a.length)featured=0
let r=chosen||a[featured],p=chosen?.stops[step],out=''
if(!chosen&&homeView&&featured===0)out='<img class=hero src=caravan.jpg alt="Illustrated camel caravan outside a Silk Road city">'
out+='<div class=pad>'
if(chosen){out+='<div class=between><small>'+routeBadge(r)+' '+(step+1)+' of '+r.stops.length+'</small>'+btn('exitRoute()',icon('x'),'closeCard','Leave journey')+'</div><div class=strip>'+r.stops.map((_,i)=>'<i class="'+(i<=step?'done':'')+'"></i>').join('')+'</div><div class=sub>'+r.title+'</div><h1>'+p.name+'</h1><p class=stopText>'+p.note+'</p><div class=actions>'+(step?btn('moveStep(-1)','Back','border'):'')+btn('details('+r.id+')','Details','border')+(step<r.stops.length-1?btn('moveStep(1)','Next stop','primary'):btn('exitRoute()','Finish','primary'))+'</div><div class="desktop bottom">'+btn("place('"+p.id+"')",icon('map-pin')+'Connected journeys','icon')+'</div>'}
else if(!r){out+='<small>Current selection</small><h1>No matching journeys</h1><p>Try another era or restore all layers.</p>'+btn('home()','Reset atlas','primary')}
else{
let over=good?good+' · '+n+' '+(n===1?'record':'records'):homeView?'Featured journey':n+(n===1?' journey · ':' journeys · ')+eras[era][0]
out+='<div class=between><small>'+routeBadge(r)+over+'</small>'+(!homeView?btn('home()',icon('x'),'closeCard','Reset filters'):'')+'</div><h1>'+r.title+'</h1><div class="sub desktop">'+r.date+' &nbsp; · &nbsp; '+r.stops.length+(r.stops.length===1?' place':' stops')+'</div><p class=desktop>'+(r.id===1?'Follow silk from Chang’an to Merv through desert oases and the great trading cities of Central Asia.':r.story)+'</p>'+(homeView?'':tags(r.goods))+'<div class=actions>'+btn('start('+r.id+')',icon('route')+(r.stops.length===1?'Locate':'Trace route'),'primary')+btn('details('+r.id+')','Details','border')+(a.length>1?btn('browse()',icon('list'),'border mobile','Browse selected journeys'):'')+'</div>'
if(a.length>1)out+='<div class="between bottom desktop">'+btn('browse()',icon('book-open')+' '+(homeView?'All journeys':n+' journeys'),'icon')+'<div class=flex>'+btn('cycle(-1)',icon('chevron-left'),'icon','Previous story')+'<span class=sub>'+(featured+1)+' / '+a.length+'</span>'+btn('cycle(1)',icon('chevron-right'),'icon','Next story')+'</div></div>'}
$('card').innerHTML=out+'</div>';$('card').scrollTop=0;$('layers').innerHTML=icon('layers')+' Layers <b>'+enabled.filter(Boolean).length+'</b>';$('hint').textContent=chosen?'Select a place to explore its connections':good?'Tracing '+good+' · '+n+' records':era?eras[era][2]:'Drag to rotate  ·  Scroll to zoom  ·  Select a route or place'
timeline();draw()}
function cycle(n){let a=!era&&!good&&enabled.every(Boolean)?[1,6,9,13,21].map(i=>routes[i]):picked();featured=(featured+n+a.length)%a.length;render();fit([a[featured]])}
function browse(){popup(head('Current selection',good||eras[era][0])+'<p>'+eras[era][2]+'</p>'+picked().map(rr).join(''))}
let radius=150,projection,particles=[],lastTick=0
const sparks=$('sparks'), glowCtx=sparks.getContext('2d')
function expandMap(enabled=!document.body.classList.contains('expanded')){
  document.body.classList.toggle('expanded',enabled)
  const b=$('expand')
  b.title=enabled?'Show journey':'Expand globe'
  b.setAttribute('aria-label',b.title)
  b.setAttribute('aria-pressed',String(enabled))
  b.innerHTML=icon(enabled?'minimize-2':'maximize-2')
  icons();draw()
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
flow=!reduce
function resize(){W=C.clientWidth;H=C.clientHeight;scale=Math.min(devicePixelRatio,1.7);small=matchMedia("(max-width:800px) and (orientation:portrait)").matches
for(let e of [C,$('sky'),sparks]){e.width=W*scale;e.height=H*scale;e.getContext('2d').scale(scale,scale)}
let g=$('sky').getContext('2d'),glow=g.createRadialGradient(W*.6,H*.47,0,W*.6,H*.47,.72*Math.max(W,H))
glow.addColorStop(0,'#10333d');glow.addColorStop(.68,'#06151e');glow.addColorStop(1,'#030c13');g.fillStyle=glow;g.fillRect(0,0,W,H)
for(let i=0;i<W*H/290;i++){g.fillStyle='rgba(240,235,200,'+Math.random()*.53+')';g.beginPath();g.arc(Math.random()*W,Math.random()*H,.22+Math.random()**4,0,7);g.fill()}
draw()}
function draw(){
if(!W||!tex)return;glowCtx.clearRect(0,0,W,H)
let cardW=$('card').offsetWidth,free=small?H-$('card').offsetHeight-65:H,x=small?W*.5:(W+cardW)*.5,y=small?50+free*.5:H*.484
let base=small?Math.min(W*.445,free*.45):Math.min((W-cardW)*.398,H*.445)
radius=Math.max(64,base)*z
let R=radius,p=projection=d3.geoOrthographic().rotate([-lon,-lat]).translate([x,y]).scale(R).clipAngle(90),path=d3.geoPath(p,ctx),front=a=>d3.geoDistance(a,[lon,lat])<1.548
ctx.clearRect(0,0,W,H);hit=[];lines=[];particles=[]
ctx.save();ctx.shadowColor='#459ea77d';ctx.shadowBlur=50;circle(x,y,R,'#0f3b46');ctx.restore();raster(x,y,R,W*2,H*2);circle(x,y,R,null,'#98cfca99',1.2);circle(x,y,R+10,null,'#ddb87a77',.7)
ctx.save();ctx.translate(x,y);ctx.beginPath()
for(let i=0;i<360;i++){ctx.moveTo(0,R+5);ctx.lineTo(0,R+(i%10?8:14));ctx.rotate(Math.PI/180)}
ctx.strokeStyle='#efce8e85';ctx.lineWidth=.6;ctx.stroke();ctx.restore()
if(graticule){ctx.beginPath();path(d3.geoGraticule().step([15,15])());ctx.strokeStyle='#d7ede52a';ctx.lineWidth=.7;ctx.stroke()}
let rs=visible(),dots=[...new Set(rs.flatMap(r=>r.stops))].filter(s=>front(s.p)),boxes=[],focus=chosen?.stops[step],priority=['sa','xi','ve','ko','ax','ma','ti','ki','ls','lh','qo','ka','ad','tn','dh','ho','cg','pe','bu','sr','du']
let order=s=>s===focus?-2:priority.includes(s.id)?priority.indexOf(s.id):80
dots.sort((a,b)=>order(a)-order(b))
ctx.lineCap='round';ctx.lineJoin='round'
for(let r of rs){
if(r.points.length<2)continue
let d={type:'LineString',coordinates:r.points.map(t=>t.p)},col=routeColor(r),bold=chosen||good||rs.length<5
ctx.beginPath();path(d)
ctx.strokeStyle='#0c131d92';ctx.lineWidth=bold?5:3.7;ctx.stroke()
ctx.strokeStyle=col;ctx.lineWidth=bold?2.9:1.85;ctx.stroke()
let prev=null
for(let j=1;j<d.coordinates.length;j++){
let f=d3.geoInterpolate(d.coordinates[j-1],d.coordinates[j]),count=Math.ceil(f.distance*29)
for(let k=0;k<=count;k++){let loc=f(k/count||0),q=front(loc)?p(loc):null;if(q&&prev)lines.push([prev,q,r]);prev=q}}
if(flow)particles.push([r,col])
}
let size=small?12:R<285?12:13.5
for(let s of [...dots].reverse()){
let [X,Y]=p(s.p),is=s===focus,major=order(s)<20||dots.length<13,cr=is?6:major?3.7:2.5
if(major){ctx.shadowColor='#ffe1a6';ctx.shadowBlur=7}
circle(X,Y,cr,is?'#ffdf8f':'#fff3d8','#15242a',1.5);ctx.shadowBlur=0
if(is||major)circle(X,Y,cr+(is?6:2),null,is?'#ffce72':'#ffd599a6',is?2:1)
hit.push({X,Y,s})}
if(labels)for(let s of dots){let [X,Y]=p(s.p),S=s.name,fs=s===focus?size+2:size
if(order(s)>20&&dots.length>(small?13:29)&&z<1.3)continue
ctx.font='500 '+fs+'px system-ui';let w=ctx.measureText(S).width+5
for(let [a,b] of [[X+10,Y+4],[X-w-8,Y+4],[X-w/2,Y-11],[X-w/2,Y+21]]){
if(a<5||b<19||a+w>W-3||b>H-7||(!small&&a+w>W-62&&b>H*.1&&b<H*.92)||(small&&(b<68||b>free+48))||(!small&&cardW&&a<cardW+W*.032&&b>H*.04&&b<H*.94)||boxes.some(([u,v,l])=>a<u+l+6&&a+w+6>u&&Math.abs(v-b)<fs+7)||hit.some(t=>!t.w&&t.X>a-6&&t.X<a+w+5&&t.Y>b-17&&t.Y<b+8))continue
text(S,a,b,s===focus?'#ffdb98':'#fff7e3',fs,false);boxes.push([a,b,w]);hit.push({X:a,Y:b,w,s});break}}
$('readout').textContent=Math.abs(lat).toFixed(1)+'° '+(lat<0?'S':'N')+'   /   '+Math.abs(lon).toFixed(1)+'° '+(lon<0?'W':'E')
}
function shine(t){
requestAnimationFrame(shine)
if(document.hidden||!flow||!particles.length||fast||spinning||modal.open||t-lastTick<85||!tex)return
lastTick=t;glowCtx.clearRect(0,0,W,H)
for(let [r,col] of particles){let k=((t/12500+r.id*.174)%1)*(r.points.length-1),i=Math.floor(k),a=d3.geoInterpolate(r.points[i].p,r.points[i+1].p)(k-i)
if(d3.geoDistance(a,[lon,lat])>1.54)continue
let [x,y]=projection(a);glowCtx.shadowColor=col;glowCtx.shadowBlur=7;glowCtx.beginPath();glowCtx.arc(x,y,chosen?3:2.2,0,Math.PI*2);glowCtx.fillStyle='#fffbe7';glowCtx.fill();glowCtx.strokeStyle=col;glowCtx.stroke()}}
function update(){fast=true;cancelAnimationFrame(frame);frame=requestAnimationFrame(draw);clearTimeout(delay);delay=setTimeout(()=>{fast=false;draw()},145)}
function resetView(){stop();lon=63;lat=23;z=1;draw()}
function zoom(k){stop();z=clamp(z*k,.66,12);update()}
function turn(dx,dy){lon=(lon+dx+540)%360-180;lat=clamp(lat+dy,-85,85);update()}
function fly(x,y,k){stop();let a=lon,b=lat,c=z,d=(x-a+540)%360-180,t0=performance.now()
function glide(t){let f=reduce?1:clamp((t-t0)/650,0,1);f=f*f*(3-2*f);lon=(a+f*d+540)%360-180;lat=b+(y-b)*f;z=c+f*(k-c);update();if(f<1)anim=requestAnimationFrame(glide)}
anim=requestAnimationFrame(glide)}
function rotate(){if(spinning){stop();draw();return}stop();spinning=true;$('spin').classList.add('current');let d=0
function loop(t){if(!spinning)return;if(t-d>45){turn(.34,0);d=t}anim=requestAnimationFrame(loop)}loop(0)}
function near(e){
let x=e.offsetX,y=e.offsetY,threshold=e.pointerType==='touch'?14:9
let pts=hit.filter(t=>t.w?x>=t.X&&x<t.X+t.w&&Math.abs(y-t.Y+4)<10:Math.hypot(x-t.X,y-t.Y)<threshold)
let lineSet=new Set()
if(!pts.length)for(let [[a,b],[u,v],r] of lines){let dx=u-a,dy=v-b,k=clamp(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1),0,1)
if(Math.hypot(x-a-dx*k,y-b-dy*k)<threshold*.8)lineSet.add(r)}
return [...new Set([...pts.map(t=>t.s),...lineSet])]}
let ptr=new Map(),moved=false,dist=()=>{let [a,b]=ptr.values();return Math.hypot(a.x-b.x,a.y-b.y)}
C.onpointerdown=e=>{stop();$('tip').style.display='none';C.setPointerCapture(e.pointerId);ptr.set(e.pointerId,e);moved=ptr.size>1}
C.onpointermove=e=>{let old=ptr.get(e.pointerId),tip=$('tip')
if(!old){if(e.pointerType==='touch')return;let a=near(e);C.style.cursor=a.length?'pointer':'grab';tip.style.display=a.length?'block':'none';tip.textContent=a.map(v=>v.name||v.title).join(' · ');tip.style.left=Math.max(0,Math.min(e.offsetX+10,W-tip.offsetWidth-8))+'px';tip.style.top=Math.max(0,e.offsetY-43)+'px';return}
if(ptr.size===2){let d=dist();ptr.set(e.pointerId,e);zoom(dist()/Math.max(1,d));return}
let x=e.x-old.x,y=e.y-old.y;if(!moved&&Math.abs(x)+Math.abs(y)<4)return;moved=true;ptr.set(e.pointerId,e);turn(-x*65/radius,y*65/radius)}
C.onpointerleave=()=>$('tip').style.display='none'
C.onlostpointercapture=C.onpointercancel=e=>{if(ptr.has(e.pointerId)){moved=true;ptr.delete(e.pointerId)}}
C.onpointerup=e=>{if(!ptr.has(e.pointerId))return;ptr.delete(e.pointerId);if(moved)return;let a=near(e);if(!a.length)return
if(a.length===1)return a[0].name?place(a[0].id):details(a[0].id)
popup(head('At this point','Explore nearby')+a.map(v=>v.name?row("place('"+v.id+"')",v.name,'Place record'):rr(v)).join(''))}
C.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.0014))}
window.onkeydown=e=>{if(modal.open)return;if(e.key==='Escape')expandMap(false);if(e.key==='/'){e.preventDefault();catalog('Search')}if(e.key.startsWith('Arrow')){stop();turn(({ArrowRight:6,ArrowLeft:-6})[e.key]||0,({ArrowUp:6,ArrowDown:-6})[e.key]||0)}if(e.key==='+')zoom(1.24);if(e.key==='-')zoom(1/1.24)}
window.addEventListener('DOMContentLoaded',()=>{resize();readAddress();new ResizeObserver(resize).observe(C);new ResizeObserver(()=>draw()).observe($('card'));requestAnimationFrame(shine)})
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-')
function updateAddress(){
let info=new URLSearchParams()
if(chosen){info.set('route',slug(chosen.title));info.set('stop',chosen.stops[step].id)}
if(good)info.set('goods',slug(good))
if(era)info.set('era',era)
if(!enabled.every(Boolean))info.set('layers',enabled.map((v,i)=>v?i:'').join(''))
try{history.replaceState(null,'',location.pathname+location.search+(info.size?'#'+info:''))}catch{}
}
function readAddress(){
let info=new URLSearchParams(location.hash.slice(1))
good=goods.find(g=>slug(g)===info.get('goods'))||null
enabled=layers.map((_,i)=>!info.has('layers')||info.get('layers').includes(i))
era=Number(info.get('era'));if(!Number.isInteger(era)||!eras[era])era=0
let r=routes.find(r=>slug(r.title)===info.get('route'))
if(r)start(r.id,Math.max(0,r.stops.findIndex(s=>s.id===info.get('stop'))))
else{chosen=null;step=-1;featured=0;render();if(good)fit(picked());else resetView()}
}
async function copyView(){
try{await navigator.clipboard.writeText(location.href);let b=$('copy');b.innerHTML=icon('check');icons();setTimeout(()=>{b.innerHTML=icon('link');icons()},1800)}
catch{popup(head('Current view','Copy link')+'<input id=share type=search readonly>');$('share').value=location.href;$('share').select()}
}
window.addEventListener('hashchange',readAddress)
