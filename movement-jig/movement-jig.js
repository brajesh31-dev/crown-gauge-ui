const img = n => new URL('./art/'+n+'.webp',import.meta.url).href;
const parts=[['mainplate','Mainplate'],['bridge','Gear bridge'],['rotor','Winding rotor']];
const limit=n=>Number.isFinite(n)?Math.max(0,Math.min(3,Math.round(n))):0;
/** Ordered, reversible local assembly control. Nothing here operates equipment. */
export class MovementJig extends HTMLElement {
 static formAssociated=true;static observedAttributes=['value','disabled'];
 #form;#value=0;#selected=null;#fieldDisabled=false;#drag=null;#skipClick=false;#status='Choose the mainplate.';
 constructor(){
  super();this.#form=this.attachInternals();this.attachShadow({mode:'open'}).innerHTML=`<link rel="stylesheet" href="${new URL('./movement-jig.css',import.meta.url)}">
  <div class="assembly"><div class="scene" aria-label="Movement assembly scene">
   <img class="fixture" src="${img('fixture')}" alt=""><img class="arm" src="${img('arm')}" alt="">
   <div class="ring"></div>
   <div class="carrier"><img src="${img('carrier')}" alt=""></div>
   ${parts.map(([id,name],i)=>`<img class="part-art p${i}" data-part="${id}" src="${img(id)}" alt=""><button class="part-hit p${i}" type="button" data-part="${id}" aria-label="Select ${name}" aria-pressed="false"><span>${i+1} · ${name}</span></button>`).join('')}
   <button class="socket" type="button" aria-label="Install selected part"><span>SEAT</span></button>
  </div><aside class="readout"><p class="serial">MOVEMENT / 04</p><div class="meter" role="progressbar" aria-label="Assembly progress" aria-valuemin="0" aria-valuemax="3" aria-valuenow="0"><strong>0%</strong><span>0 / 3 layers</span></div>
   <ol>${parts.map(([id,name],i)=>`<li data-stage="${i+1}"><span class="check" aria-hidden="true"></span>${name}</li>`).join('')}</ol>
   <p class="status" role="status" aria-live="polite"></p><div class="actions"><button type="button" data-undo>Undo last</button><button type="button" data-reset>Reset jig</button></div>
  </aside></div><p class="instruction">Select a layer, then the receiving cradle. Or drag a part into the cradle. The jig accepts the layers in their proper demonstration order.</p>`;
  const s=this.shadowRoot;
  for(const b of s.querySelectorAll('.part-hit')){
   b.addEventListener('click',()=>{if(this.#skipClick){this.#skipClick=false;return}this.#choose(b.dataset.part)});
   b.addEventListener('pointerdown',e=>{if(this.#inactive()||b.disabled||e.button!==0||this.#drag)return;this.#skipClick=false;this.#drag={id:e.pointerId,part:b.dataset.part,x:e.clientX,y:e.clientY,moved:false,button:b};});
   b.addEventListener('pointermove',e=>{const d=this.#drag;if(d?.id!==e.pointerId)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(!d.moved&&Math.hypot(dx,dy)>7){d.moved=true;b.setPointerCapture(e.pointerId);this.#choose(d.part)}if(d.moved){const art=s.querySelector('.part-art[data-part="'+d.part+'"]');art.classList.add('dragging');art.style.setProperty('--dx',dx+'px');art.style.setProperty('--dy',dy+'px');}});
   b.addEventListener('pointerup',e=>{const d=this.#drag;if(d?.id!==e.pointerId)return;this.#drag=null;if(!d.moved)return;this.#skipClick=true;setTimeout(()=>{this.#skipClick=false},0);const art=s.querySelector('.part-art[data-part="'+d.part+'"]');art.classList.remove('dragging');art.style.removeProperty('--dx');art.style.removeProperty('--dy');const box=s.querySelector('.socket').getBoundingClientRect();if(e.clientX>=box.left&&e.clientX<=box.right&&e.clientY>=box.top&&e.clientY<=box.bottom)this.#install();else{this.#status='Part returned to its carrier.';this.#paint()}});
   for(const name of ['pointercancel','lostpointercapture'])b.addEventListener(name,e=>{if(this.#drag?.id===e.pointerId)this.#cancelDrag()});
   b.addEventListener('keydown',e=>{if(e.key==='Escape'){this.#cancelDrag();this.#selected=null;this.#status='Selection cancelled.';this.#paint()}});
  }
  s.querySelector('.socket').addEventListener('click',()=>this.#install());
  s.querySelector('[data-undo]').addEventListener('click',()=>{if(this.value){this.#selected=null;this.#commit(this.value-1);this.#status='Removed '+parts[this.value][1]+'.';this.#paint()}});
  s.querySelector('[data-reset]').addEventListener('click',()=>{this.#selected=null;this.#status='Choose the mainplate.';if(this.value)this.#commit(0);else this.#paint()});
 }
 connectedCallback(){this.#paint()}
 disconnectedCallback(){this.#cancelDrag()}
 attributeChangedCallback(name,old,val){if(name==='value')this.value=Number(val||0);else{if(this.#inactive())this.#cancelDrag();this.#paint()}}
 get value(){return this.#value}set value(n){this.#cancelDrag();this.#value=limit(n);this.#selected=null;this.#status=this.value===3?'All three layers seated.':'Choose '+parts[this.value][1]+'.';this.#paint()}
 get installed(){return parts.slice(0,this.value).map(x=>x[0])}
 get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',!!v)}
 formDisabledCallback(v){this.#fieldDisabled=v;if(v)this.#cancelDrag();this.#paint()}
 formResetCallback(){this.value=Number(this.getAttribute('value')||0)}
 formStateRestoreCallback(v){this.value=Number(v)}
 #inactive(){return this.disabled||this.#fieldDisabled}
 #choose(id){if(this.#inactive()||!parts.slice(this.value).some(x=>x[0]===id))return;this.#selected=id;this.#status=parts.find(x=>x[0]===id)[1]+' selected. Seat it in the cradle.';this.#paint()}
 #cancelDrag(){const d=this.#drag;if(!d)return;this.#drag=null;const art=this.shadowRoot.querySelector('.part-art[data-part="'+d.part+'"]');art.classList.remove('dragging');art.style.removeProperty('--dx');art.style.removeProperty('--dy');this.#status='Part returned to its carrier.';this.#paint()}
 #install(){if(this.#inactive()||!this.#selected||this.value===3)return;const expected=parts[this.value];if(this.#selected!==expected[0]){this.#status='Seat '+expected[1]+' first. No layer was installed.';this.#paint();return}this.#selected=null;this.#status=expected[1]+' seated.';this.#commit(this.value+1);if(this.value===3){this.#status='All three layers seated.';this.#paint()}else this.shadowRoot.querySelector('.part-hit[data-part="'+parts[this.value][0]+'"]').focus({preventScroll:true})}
 #commit(n){const next=limit(n);if(next===this.value)return;this.#value=next;this.#paint();for(const name of ['input','change'])this.dispatchEvent(new CustomEvent(name,{bubbles:true,composed:true,detail:{value:this.value,installed:this.installed}}))}
 #paint(){const s=this.shadowRoot;if(!s)return;const v=this.value,d=this.#inactive(),scene=s.querySelector('.scene');scene.dataset.stage=String(v);scene.dataset.selected=this.#selected||'';scene.classList.toggle('disabled',d);
 for(let i=0;i<parts.length;i++){const id=parts[i][0],a=s.querySelector('.part-art[data-part="'+id+'"]'),b=s.querySelector('.part-hit[data-part="'+id+'"]');a.classList.toggle('installed',i<v);a.classList.toggle('selected',id===this.#selected);b.disabled=d||i<v;b.hidden=i<v;b.setAttribute('aria-pressed',String(id===this.#selected))}
 const m=s.querySelector('.meter');m.setAttribute('aria-valuenow',v);m.setAttribute('aria-valuetext',v+' of 3 layers');m.querySelector('strong').textContent=Math.round(v/3*100)+'%';m.querySelector('span').textContent=v+' / 3 layers';s.querySelectorAll('[data-stage]').forEach(li=>{if(li.matches('li'))li.classList.toggle('done',Number(li.dataset.stage)<=v)});
 s.querySelector('.socket').disabled=d||!this.#selected||v===3;s.querySelector('[data-undo]').disabled=d||v===0;s.querySelector('[data-reset]').disabled=d||(!v&&!this.#selected);s.querySelector('.status').textContent=this.#status;this.#form.setFormValue(String(v));
 }
}
if(!customElements.get('cg-movement-jig'))customElements.define('cg-movement-jig',MovementJig);
