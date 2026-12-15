'use strict';
const $=q=>document.querySelector(q);
const all=q=>[...document.querySelectorAll(q)];
const figure=(file,cap)=>`<figure><button type="button" class="media" aria-label="Enlarge image: ${cap}"><img src="${file}.${file==="concept"?"webp":"jpg"}" alt="${cap}"></button><figcaption>${cap}</figcaption></figure>`;
const story=(label,title,body)=>`<div class="story"><div class="meta">${label}</div><h3>${title}</h3>${body}</div>`;
const facts=spec=>'<div class="facts">'+spec.map(([v,s])=>`<span><b>${v}</b>${s}</span>`).join('')+'</div>';
const chooser=options=>`<section class="gallery"><div class="controls">${options.map(([name],i)=>`<button aria-pressed="${i===0}">${name}</button>`).join('')}</div>${options.map(([,file,c],i)=>`<div class="panel" ${i?'hidden':''}>${figure(file,c)}</div>`).join('')}</section>`;
const projects={
 robot:{name:'Autonomous robot',tag:'Georgia Tech / ME 2110 / Fall 2026',title:'Autonomous <em>robot</em>',content:
 facts([['4','team members'],['40 s','competition round'],['$86.74','of a $120 parts budget']])+
 `<div class="split">${figure('robot','Team CAD assembly showing the proposed mechanisms and shared base.')}${story('My role','Making everything fit','<p>Our robot had to start inside a 12 × 24 × 18 inch box, then unfold to reach targets around the field. I managed our CAD models and coordinated the design, fabrication and testing schedule.</p><p>I helped assemble the robot and worked on the conceptual design, alternatives, overview and conclusions for our final report.</p>')}</div>
 <div class="split reverse">${story('Iteration','One piston, two arms','<p>Our early concepts used separate actuators for different tasks. After several failures, we looked for movements we could combine.</p><p>The redesigned piston moved a lever that lifted a retaining bar. That freed both spring-loaded arms at once. The CAD concept also linked this motion to a sorting ramp and a retrieval arm.</p>')}${chooser([['At rest','rest','Retracted piston and retaining bar.'],['Released','release','The lever raises the bar to free the arms.'],['Ramp','ramp','Proposed linkage for the sorting ramp.'],['Early ideas','ideas','Early concepts, with the Sprint 1 selections highlighted.']])}</div>
 <div class="split">${figure('gear','Rear axle and drive gears in the team model.')}${story('Bench testing','Checking the controls','<p>In the Arduino IDE, our bench test used a two-second cycle. The motors ran for one second and stopped for one second, reversing direction each cycle. The serial monitor reported when any of nine digital inputs changed state.</p><p>It was a useful way to isolate electrical behavior before testing the mechanisms together.</p><a class="textlink" href="#models">Explore the wheel in 3D</a>')}</div>
 <div class="split reverse">${story('Competition','What the field revealed','<p>Our average rose from 16.7 points in Sprint 3 to 23 in the final competition, an improvement of about 38%. On the second run, the arms knocked down both targets. They also struck a post and turned the robot away from its next task.</p><p>We hadn’t tested the complete redesign on the field. Next time I’d check every arm’s swing path against nearby obstacles before committing to the mounting points.</p>')}${figure('team','Our four-person team at Georgia Tech’s design competition.')}</div>`},
 sandwich:{name:'Countertop sandwich maker',tag:'Georgia Tech / ME 2110 / Fall 2026',title:'Countertop <em>sandwich maker</em>',content:
 facts([['8','condiment reservoirs'],['< 2 min','target cycle time'],['±5%','target portion accuracy by weight']])+
 `<div class="split">${chooser([['Original sketch','sketch','Team sketch of the conveyor, cartridges and control panel.'],['Concept render','concept','Visualization based on our sketches. The finishes and exploded assembly are illustrative.']])}${story('Industrial design','Lunch on a busy morning','<p>Parents told our team that speed mattered most when making several sandwiches. They also wanted consistent portions and fewer parts to wash.</p><p>I helped develop the hand-drawn views, contributed to the abstract and formatted our presentation. Drawing the appliance made us decide where a parent would load ingredients, make selections and pick up the finished sandwich.</p>')}</div>
 <div class="split reverse">${story('Concept development','One belt, two jobs','<p>We considered trays, rotating platforms and conveyors. A single belt could position the bread under the dispensers and carry the finished sandwich out to the user.</p><p>We kept long-term food storage outside the appliance. Leaving out refrigeration kept the footprint smaller, and removable cartridges made cleaning easier to plan. The speed and portion figures were design targets for a future prototype.</p>')}${chooser([['Top view','plan','Layout of the eight condiment reservoirs.'],['Nozzle','nozzle','Detail study of a proposed dispensing nozzle.'],['Roller','belt','Conveyor, side rail and end roller.'],['Front view','elevation','Front elevation with the touchscreen at the center.']])}</div>`},
 vehicle:{name:'Gravity-powered vehicle',tag:'Kennesaw State / Spring 2025',title:'Gravity-powered <em>vehicle</em>',content:
 facts([['2nd','in the ME department'],['7','design concepts'],['20 × 9 in','launch opening']])+
 `<div class="split">${figure('build','Wooden vehicle body and wheel assembly on the workbench.')}${story('Mechanical design','Getting a clean release','<p>Our seven-person team built a vehicle that had to pass through a narrow opening and travel as far as possible on energy from a falling weight. Once it took off, there were no motors or electronics to correct its course.</p><p>I designed a 3D-printed connector with an integrated funnel guide. The challenge was catching the tow-rope nut securely without lifting the front of the vehicle at release. I also worked on wheel sizing and weight distribution to keep it tracking straight.</p>')}</div>
 <section class="detail"><h3>From SolidWorks to the finished part</h3>
 <div class="connector-set">${figure('connector-7d77','Front view of the connector in SolidWorks.')}${figure('connector-d2d1','The opening and chamfered edges from above.')}${figure('car','The printed part between the wheels.')}</div></section>
 <div class="detail"><h3>From the workbench to the hallway</h3>
 <div class="cars"><img src="wood.jpg" alt="Wooden body before painting"><img src="clamps.jpg" alt="Clamps on the wood body during assembly"><video controls playsinline muted preload="metadata" poster="test2.jpg" aria-label="Silent footage of the vehicle leaving the launch platform and travelling down the hall" src="run.mp4"></video></div>
 <p class="note">The wooden body, clamping setup and a silent clip of the vehicle leaving the rig and rolling down the hall.</p></div>
 <div class="split reverse">${story('Design selection','Seven concepts, one build','<p>We used a weighted matrix to evaluate safety, durability, manufacturability, part availability and repairability. Our final build combined ideas from several designs, including my connector.</p><p>I also contributed to our free-body analysis of the forces acting on the vehicle. We placed second in the Mechanical Engineering department’s competition.</p>')}${figure('test2','The launch rig converts the falling weight’s energy into forward motion.')}</div>`},
 research:{name:'Crawling development',tag:'Kennesaw State / 2024 – 2025',title:'How children <em>crawl</em>',content:
 `<div class="split">${figure('poster','Presenting our research at the 51st Academy Annual Meeting & Scientific Symposium.')}${story('Pediatric biomechanics','A different way to study motion','<p>How do children with limb differences adapt the way they crawl? I worked with Dr. Mark Geil’s team at Kennesaw State University and Children’s Healthcare of Atlanta to compare patterns in children with and without limb differences.</p><p>I used pressure mat data and quadrupedal gait analysis software to look at differences in how children moved across the mat. Working alongside a hospital team helped me see how an engineering measurement could inform a question about childhood development.</p>')}</div>
 <div class="split reverse">${story('Research presentation','Sharing the work','<p>In February 2025, I presented our findings at the American Academy of Orthotists and Prosthetists’ 51st Annual Meeting. Explaining our work to people outside the lab is still one of the things I’m proudest of.</p>')}<div class="story"><div class="meta">KSU Symposium of Student Scholars</div><h3>Comparing crawling development in children with limb loss or limb difference to typically developing children</h3><p>Larissa Brehm, Analise Oliver, Maya Tulchinsky, Diana Mansouri and Mark Daniel Geil</p><a class="textlink" href="https://digitalcommons.kennesaw.edu/undergradsymposiumksu/spring2025/spring2025/296/" target="_blank" rel="noopener">Read the research at KSU</a></div></div>`}
};
const detail=$('#case'),home=$('#home'),dlg=$('#zoom'),siteTitle=document.title;
function route(){
 const key=location.hash.slice(1);
 const keys=Object.keys(projects),idx=keys.indexOf(key);
 home.hidden=idx!==-1;detail.hidden=!home.hidden;
 if(dlg.open)dlg.close();
 detail.replaceChildren();
 if(idx!==-1){
  const p=projects[key],next=keys[(idx+1)%keys.length];document.title=p.name+' | Diana Mansouri';
  detail.innerHTML=`<div class="casebar"><a class="caseback" href="#work">All work</a><span class="meta">${p.tag}</span></div><h1 class="casename">${p.title}</h1>${p.content}<a class="next" href="#${next}"><span class="meta">Next project</span>${projects[next].name}</a>`;
  detail.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
 }else{
  document.title=siteTitle;const dest=document.getElementById(key||'top');if(dest)dest.scrollIntoView({behavior:'instant'});
 }
}
window.addEventListener('hashchange',route);
detail.addEventListener('click',ev=>{
 const b=ev.target.closest('.controls button');
 if(b){
  const el=b.closest('.gallery');const btns=[...el.querySelectorAll('.controls button')];btns.forEach(t=>t.setAttribute('aria-pressed',t===b));el.querySelectorAll('.panel').forEach((p,k)=>p.hidden=btns[k]!==b);
 }
 const view=ev.target.closest('.media');if(view){const i=view.querySelector('img'),im=dlg.querySelector('img');im.src=i.src;im.alt=i.alt;dlg.querySelector('p').textContent=i.alt;dlg.showModal()}
});
dlg.addEventListener('click',e=>{if(e.target===dlg||e.target.closest('button'))dlg.close()});
if(location.hash)route();
const info={
 wheel:'The recessed wheel from our third robot sprint. The hub and rim are both 19.05 mm wide.',
 diana:'Three pieces arranged for printing. Rotate the layout to see the square opening and inside faces.',
 piston:'A reference mount for the robot’s pneumatic system. The mounting plate has four fastener holes.'
};
const cache={},can=$('#canvas'),ctx=can.getContext('2d'),still=$('#still');
let part='wheel',mode=false,yaw=0,pitch=0,drag=null;
function reset(){yaw=part==='wheel'?-.69:.53;pitch=part==='wheel'?-.44:part==='piston'?2.08:-.97;draw()}
function draw(){
 if(!mode||!cache[part])return;
 const {v,f}=cache[part],C=Math.cos(yaw),S=Math.sin(yaw),A=Math.cos(pitch),B=Math.sin(pitch);
 const vv=v.map(([x,y,z])=>{let u=x*C+z*S,w=z*C-x*S;return [u,A*y-B*w,B*y+A*w]});
 const N=can.width,buffer=ctx.createImageData(N,N),pixels=buffer.data;
 const depth=new Float32Array(N*N).fill(-Infinity);
 const points=vv.map(a=>[N*(.5+.44*a[0]),N*(.5-.44*a[1]),a[2]]);
 for(const [i,j,k] of f){
  const a=vv[i],b=vv[j],c=vv[k],x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],l=c[0]-a[0],m=c[1]-a[1],n=c[2]-a[2];
  const nx=y*n-z*m,ny=z*l-x*n,nz=x*m-y*l;
  if(nz<=1e-10)continue;
  const d=Math.hypot(nx,ny,nz),diff=Math.max(0,(-.54*nx+.62*ny+.57*nz)/d);
  const spec=84*Math.pow(Math.max(0,(-.29*nx+.36*ny+.885*nz)/d),24);
  const red=68+119*diff+spec,green=13+39*diff+spec,blue=30+46*diff+spec;
  const [ax,ay,az]=points[i],[bx,by,bz]=points[j],[cx,cy,cz]=points[k];
  const x0=Math.floor(Math.min(ax,bx,cx)),x1=Math.ceil(Math.max(ax,bx,cx)),y0=Math.floor(Math.min(ay,by,cy)),y1=Math.ceil(Math.max(ay,by,cy));
  const div=1/((by-cy)*(ax-cx)+(cx-bx)*(ay-cy));
  for(let py=y0;py<=y1;py++)for(let px=x0;px<=x1;px++){
   const u=((by-cy)*(px-cx)+(cx-bx)*(py-cy))*div;
   if(u<-.000001)continue;
   const v=((cy-ay)*(px-cx)+(ax-cx)*(py-cy))*div;
   if(v<-.000001||u+v>1.000001)continue;
   const dz=u*az+v*bz+(1-u-v)*cz,id=py*N+px;if(depth[id]>=dz)continue;
   depth[id]=dz;const r=id*4;pixels[r]=red;pixels[r+1]=green;pixels[r+2]=blue;pixels[r+3]=255;
  }
 }
 ctx.putImageData(buffer,0,0);
}
async function show(active){
 mode=active;const selected=part;
 $('#studio').setAttribute('aria-pressed',!mode);$('#rotate').setAttribute('aria-pressed',mode);
 $('#reset').hidden=!mode;can.hidden=true;still.hidden=false;
 $('#hint').textContent=mode?'Loading model…':'Studio finishes are illustrative.';
 if(!mode)return;
 try{
  if(!cache[selected]){const res=await fetch(''+selected+'.json');if(!res.ok)throw Error();cache[selected]=await res.json()}
  if(!mode||part!==selected)return;
  can.hidden=false;still.hidden=true;reset();$('#hint').textContent='Drag the model or use the arrow keys to rotate.';
 }catch{if(part===selected){show(false);$('#hint').textContent='3D view unavailable. Select Rotate in 3D to retry.'}}
}
$('#studio').onclick=()=>show(false);$('#rotate').onclick=()=>show(true);$('#reset').onclick=reset;
all('#parts button').forEach(b=>b.onclick=()=>{part=b.dataset.model;all('#parts button').forEach(c=>c.setAttribute('aria-pressed',b===c));still.src=''+part+'.webp';still.alt='Studio render of the '+b.firstChild.textContent.trim();$('#partinfo').textContent=info[part];show(mode)});
can.onpointerdown=e=>{drag=[e.clientX,e.clientY];can.setPointerCapture(e.pointerId)};
can.onpointermove=e=>{if(!drag)return;yaw+=(e.clientX-drag[0])*.012;pitch+=(e.clientY-drag[1])*.012;drag=[e.clientX,e.clientY];draw()};
can.onpointerup=can.onpointercancel=can.onlostpointercapture=()=>drag=null;
can.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();yaw+=e.key==='ArrowRight'?.14:e.key==='ArrowLeft'?-.14:0;pitch+=e.key==='ArrowUp'?-.14:e.key==='ArrowDown'?.14:0;draw()};
