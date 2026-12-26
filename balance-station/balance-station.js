const file=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
const weights=Object.freeze([{id:'w1',mass:1},{id:'w2',mass:2},{id:'w3',mass:3},{id:'w5',mass:5}]);
const zones=['tray','left','right'],valid=x=>zones.includes(x)?x:'tray';
const defaults=()=>Object.fromEntries(weights.map(w=>[w.id,'tray']));
export class BalanceStation extends HTMLElement {
 static formAssociated=true;static observedAttributes=['placements','disabled'];
 #internals;#placement=defaults();#formDisabled=false;#selected='w1';#drag=null;
 constructor(){super();this.#internals=this.attachInternals();this.attachShadow({mode:'open'}).innerHTML=`
 <link rel="stylesheet" href="${new URL('./balance-station.css',import.meta.url)}">
 <section class="bench">
 <div class="scene"><div class="legend" aria-hidden="true"><b>BALANCE</b><span>COMPARATIVE MASS / 08</span></div>
 <img class="base" src="${file('base')}" alt=""><div class="beam"><img src="${file('beam')}" alt=""></div>
 <div class="pan left" data-zone="left"><img src="${file('pan')}" alt=""><div class="weights"></div><span class="mass left-mass">0 g</span></div>
 <div class="pan right" data-zone="right"><img src="${file('pan')}" alt=""><div class="weights"></div><span class="mass right-mass">0 g</span></div>
 <div class="tray" data-zone="tray"><span>BENCH TRAY</span><div class="weights"></div></div>
 </div>
 <div class="lower"><div class="readout"><span>DIFFERENCE / G</span><strong class="delta">0</strong><output class="status" aria-live="polite">Empty balance</output></div><div class="operating"><label for="weight">Selected calibration mass</label><select id="weight">${weights.map(w=>`<option value="${w.id}">${w.mass} g</option>`).join('')}</select><div class="commands"><button type="button" data-place="left">Left pan</button><button type="button" data-place="tray">Tray</button><button type="button" data-place="right">Right pan</button></div></div></div>
 <fieldset><legend>Direct assignment</legend><div class="assignments">${weights.map(w=>`<label>${w.mass} g<select data-weight="${w.id}"><option value="tray">Tray</option><option value="left">Left</option><option value="right">Right</option></select></label>`).join('')}</div></fieldset>
 <div class="foot"><button class="clear" type="button">Clear pans</button><span>SIMULATED MASS COMPARISON</span></div>
 </section>`;
 const s=this.shadowRoot;
 for(const w of weights){const button=document.createElement('button');button.type='button';button.className='weight';button.dataset.id=w.id;button.innerHTML=`<img src="${file('weight')}" alt=""><span>${w.mass}</span>`;button.setAttribute('aria-label','Select '+w.mass+' gram mass');s.querySelector('.tray .weights').append(button);
 button.addEventListener('click',()=>{if(this.#inactive())return;this.#selected=w.id;this.#paint()});
 button.addEventListener('pointerdown',e=>{if(this.#inactive()||e.button!==0||this.#drag)return;button.setPointerCapture(e.pointerId);this.#drag={id:e.pointerId,weight:w.id,x:e.clientX,y:e.clientY,button,moved:false};this.#selected=w.id;this.#paint()});
 button.addEventListener('pointermove',e=>{const d=this.#drag;if(d?.id!==e.pointerId)return;if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>5)d.moved=true;if(d.moved){button.classList.add('moving');button.style.setProperty('--dx',e.clientX-d.x+'px');button.style.setProperty('--dy',e.clientY-d.y+'px')}});
 button.addEventListener('pointerup',e=>{const d=this.#drag;if(d?.id!==e.pointerId)return;const zone=[...s.querySelectorAll('[data-zone]')].find(z=>{const r=z.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom});this.#cancel();if(d.moved&&zone)this.#move(w.id,zone.dataset.zone,true)});for(const type of ['pointercancel','lostpointercapture'])button.addEventListener(type,e=>{if(this.#drag?.id===e.pointerId)this.#cancel()});
 }
 s.querySelector('#weight').addEventListener('change',e=>{e.stopPropagation();this.#selected=e.target.value;this.#paint()});s.querySelectorAll('[data-weight]').forEach(select=>select.addEventListener('change',e=>{e.stopPropagation();this.#selected=select.dataset.weight;this.#move(select.dataset.weight,select.value,true)}));
 s.querySelectorAll('[data-place]').forEach(button=>button.addEventListener('click',()=>this.#move(this.#selected,button.dataset.place,true)));
 s.querySelector('.clear').addEventListener('click',()=>{if(this.#inactive()||Object.values(this.#placement).every(z=>z==='tray'))return;this.#placement=defaults();this.#paint();this.#emit()});
 }
 connectedCallback(){this.#paint()}disconnectedCallback(){this.#cancel()}
 attributeChangedCallback(name,old,value){if(name==='placements'){try{this.value=JSON.parse(value)}catch{this.value=defaults()}}else{if(this.#inactive())this.#cancel();this.#paint()}}
 get value(){return {...this.#placement}}
 set value(v){this.#cancel();this.#placement=Object.fromEntries(weights.map(w=>[w.id,valid(v?.[w.id])]));this.#paint()}
 get masses(){return {left:weights.filter(w=>this.#placement[w.id]==='left').reduce((n,w)=>n+w.mass,0),right:weights.filter(w=>this.#placement[w.id]==='right').reduce((n,w)=>n+w.mass,0)}}
 get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 formDisabledCallback(v){this.#formDisabled=v;if(v)this.#cancel();this.#paint()}
 formResetCallback(){try{this.value=JSON.parse(this.getAttribute('placements'))}catch{this.value=defaults()}}
 formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{}}
 #inactive(){return this.disabled||this.#formDisabled}
 #cancel(){if(!this.#drag)return;const b=this.#drag.button;this.#drag=null;b.classList.remove('moving');b.style.removeProperty('--dx');b.style.removeProperty('--dy')}
 #move(id,zone,user){if(this.#inactive()||!weights.some(w=>w.id===id)||!zones.includes(zone)||zone===this.#placement[id])return;this.#placement={...this.#placement,[id]:zone};this.#paint();if(user)this.#emit()}
 #emit(){for(const type of ['input','change'])this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{placements:this.value,masses:this.masses}}))}
 #paint(){const s=this.shadowRoot;if(!s)return;const {left,right}=this.masses,d=right-left,angle=Math.max(-14,Math.min(14,d*2)),off=this.#inactive(),scene=s.querySelector('.scene');scene.style.setProperty('--angle',angle+'deg');scene.style.setProperty('--deflection',Math.sin(angle*Math.PI/180));scene.style.setProperty('--spread',Math.cos(angle*Math.PI/180));s.querySelector('.left-mass').textContent=left+' g';s.querySelector('.right-mass').textContent=right+' g';s.querySelector('.delta').textContent=d>0?'+'+d:String(d);s.querySelector('.status').textContent=left===right?(left===0?'Empty balance':'Balanced'):(d>0?'Right pan heavier':'Left pan heavier');
 for(const w of weights){const b=s.querySelector('[data-id="'+w.id+'"]'),parent=s.querySelector('[data-zone="'+this.#placement[w.id]+'"] .weights');if(b.parentElement!==parent){const focused=s.activeElement===b;parent.append(b);if(focused)b.focus({preventScroll:true})}b.setAttribute('aria-pressed',String(this.#selected===w.id));b.disabled=off;s.querySelector('[data-weight="'+w.id+'"]').value=this.#placement[w.id]}
 s.querySelector('#weight').value=this.#selected;s.querySelectorAll('select,button').forEach(e=>e.disabled=off);s.querySelectorAll('[data-place]').forEach(e=>e.disabled=off||this.#placement[this.#selected]===e.dataset.place);s.querySelector('.clear').disabled=off||Object.values(this.#placement).every(z=>z==='tray');this.#internals.setFormValue(JSON.stringify(this.value));}
}
if(!customElements.get('cg-balance-station'))customElements.define('cg-balance-station',BalanceStation);
