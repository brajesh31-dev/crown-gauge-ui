const asset=name=>new URL('./art/'+name+'.webp',import.meta.url).href;
const specimens=Object.freeze({empty:0,shim:1.25,spacer:2.8,collar:4.5});
const valid=id=>Object.prototype.hasOwnProperty.call(specimens,id)?id:'empty';
const round=(v,fallback=10)=>v==null||v===''||!Number.isFinite(Number(v))?fallback:Math.round(Number(v)*20)/20;
export class MicrometerBench extends HTMLElement {
  static formAssociated=true;
  static observedAttributes=['gap','specimen','disabled'];
  #internals; #gap=10; #specimen='empty'; #captured=null; #disabled=false; #drag=null;
  constructor(){
    super();this.#internals=this.attachInternals();
    this.attachShadow({mode:'open'}).innerHTML=`
    <link rel="stylesheet" href="${new URL('./micrometer-bench.css',import.meta.url)}">
    <div class="bench">
      <div class="stage">
        <div class="engraving" aria-hidden="true"><b>MICROMETER</b><span>WORKSHOP / 06</span></div>
        <img class="frame" src="${asset('frame')}" alt="">
        <div class="contact-track" aria-hidden="true"></div>
        <img class="specimen" src="${asset('shim')}" alt="">
        <div class="spindle" aria-hidden="true"><img src="${asset('spindle')}" alt=""></div>
        <div class="scale" aria-hidden="true"><span>0</span><span>5</span><span>10 mm</span></div>
        <button type="button" class="handle" aria-label="Move spindle. Drag left to close or right to open." title="Drag to adjust spindle"></button>
        <span class="contact-light" aria-hidden="true"></span>
      </div>
      <div class="console">
        <div class="reading"><span>JAWS / MM</span><strong class="readout">10.00</strong><span class="captured">No reading held</span></div>
        <div class="adjust"><label for="gap">Spindle opening</label><input type="range" id="gap" min="0" max="10" step=".05" value="10"><div class="increments"><button class="closer" type="button" aria-label="Close by 0.05 millimetres">−</button><button class="opening" type="button" aria-label="Open by 0.05 millimetres">+</button><button class="open" type="button">Open jaws</button></div></div>
      </div>
      <div class="lower"><label for="specimen">Specimen</label><select id="specimen"><option value="empty">Empty jaws</option><option value="shim">Thin shim</option><option value="spacer">Spacer</option><option value="collar">Collar</option></select><button class="capture" type="button">Hold reading</button></div>
      <div class="foot"><output class="status" aria-live="polite">Jaws open</output><span>SIMULATED MEASUREMENT</span></div>
    </div>`;
    const s=this.shadowRoot,r=s.querySelector('#gap'),handle=s.querySelector('.handle');
    r.addEventListener('input',e=>{e.stopPropagation();this.#set(Number(r.value),true,false)});
    r.addEventListener('change',e=>{e.stopPropagation();this.#emit('change')});
    s.querySelector('#specimen').addEventListener('change',e=>{e.stopPropagation();this.#choose(e.target.value,true)});
    s.querySelector('.closer').addEventListener('click',()=>this.#set(this.#gap-.05,true,true));
    s.querySelector('.opening').addEventListener('click',()=>this.#set(this.#gap+.05,true,true));
    s.querySelector('.open').addEventListener('click',()=>this.#set(10,true,true));
    s.querySelector('.capture').addEventListener('click',()=>{if(this.#inactive()||!this.#contact())return;this.#captured={specimen:this.#specimen,reading:this.#gap};this.#paint();this.#emit('input');this.#emit('change')});
    handle.addEventListener('pointerdown',e=>{if(e.button!==0||this.#inactive()||this.#drag)return;handle.focus({preventScroll:true});handle.setPointerCapture(e.pointerId);this.#drag={id:e.pointerId,x:e.clientX,gap:this.#gap,captured:this.#captured,width:s.querySelector('.stage').clientWidth};handle.classList.add('dragging')});
    handle.addEventListener('pointermove',e=>{const d=this.#drag;if(d?.id!==e.pointerId)return;this.#set(d.gap+(e.clientX-d.x)*10/(d.width*.21),true,false)});
    handle.addEventListener('pointerup',e=>{if(this.#drag?.id!==e.pointerId)return;const start=this.#drag.gap;this.#drag=null;handle.classList.remove('dragging');if(this.#gap!==start)this.#emit('change')});
    for(const name of ['pointercancel','lostpointercapture'])handle.addEventListener(name,e=>{if(this.#drag?.id===e.pointerId)this.#cancel()});
    handle.addEventListener('keydown',e=>{const steps={ArrowLeft:-.05,ArrowDown:-.05,ArrowRight:.05,ArrowUp:.05,PageDown:-1,PageUp:1};if(e.key in steps){e.preventDefault();this.#set(this.#gap+steps[e.key],true,true)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();this.#set(e.key==='Home'?0:10,true,true)}});
  }
  connectedCallback(){this.#paint()}
  disconnectedCallback(){this.#cancel()}
  attributeChangedCallback(name,old,value){if(name==='gap'){this.#cancel();this.#set(round(value),false,false)}else if(name==='specimen'){this.#cancel();this.#choose(value,false)}else{if(this.#inactive())this.#cancel();this.#paint()}}
  get value(){return {gap:this.#gap,specimen:this.#specimen,captured:this.#captured?{...this.#captured}:null}}
  set value(v){if(!v||typeof v!=='object')return;this.#cancel();this.#specimen=valid(v.specimen);this.#captured=null;this.#set(round(v.gap),false,false);if(v.captured&&v.captured.specimen===this.#specimen&&specimens[v.captured.specimen]===v.captured.reading&&v.captured.specimen!=='empty')this.#captured={...v.captured};this.#paint()}
  get disabled(){return this.hasAttribute('disabled')} set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  formDisabledCallback(v){this.#disabled=v;if(v)this.#cancel();this.#paint()}
  formResetCallback(){this.value={specimen:this.getAttribute('specimen'),gap:round(this.getAttribute('gap'))}}
  formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{}}
  #inactive(){return this.disabled||this.#disabled}
  #contact(){return this.#specimen!=='empty'&&this.#gap===specimens[this.#specimen]}
  #cancel(){if(!this.#drag)return;const d=this.#drag;this.#drag=null;this.shadowRoot.querySelector('.handle').classList.remove('dragging');this.#gap=d.gap;this.#captured=d.captured;this.#paint()}
  #set(v,user,commit){if(user&&this.#inactive())return;const next=Math.min(10,Math.max(specimens[this.#specimen],round(v,this.#gap))),changed=next!==this.#gap;this.#gap=next;this.#paint();if(user&&changed){this.#emit('input');if(commit)this.#emit('change')}}
  #choose(v,user){if(user&&this.#inactive())return;const next=valid(v),changed=next!==this.#specimen;this.#specimen=next;if(changed){this.#gap=Math.max(this.#gap,specimens[next]);this.#captured=null}this.#paint();if(user&&changed){this.#emit('input');this.#emit('change')}}
  #emit(type){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:this.value}))}
  #paint(){const s=this.shadowRoot;if(!s)return;const off=this.#inactive(),contact=this.#contact(),stage=s.querySelector('.stage'),min=specimens[this.#specimen];
    stage.style.setProperty('--gap',this.#gap/10);stage.style.setProperty('--thickness',min/10);stage.classList.toggle('contact',contact);stage.classList.toggle('empty-jaws',this.#specimen==='empty');
    const range=s.querySelector('#gap');range.min=String(min);range.value=String(this.#gap);range.setAttribute('aria-valuetext',this.#gap.toFixed(2)+' millimetres');
    s.querySelector('#specimen').value=this.#specimen;s.querySelector('.readout').textContent=this.#gap.toFixed(2);
    s.querySelector('.captured').textContent=this.#captured?'HELD '+this.#captured.reading.toFixed(2)+' mm':'No reading held';
    s.querySelector('.status').textContent=contact?'Contact reached · ready to hold':this.#gap===0?'Jaws closed · no specimen':'Jaws open · '+(this.#gap-min).toFixed(2)+' mm clearance';
    s.querySelectorAll('button,input,select').forEach(e=>e.disabled=off);
    s.querySelector('.closer').disabled=off||this.#gap===min;s.querySelector('.opening').disabled=off||this.#gap===10;s.querySelector('.open').disabled=off||this.#gap===10;s.querySelector('.capture').disabled=off||!contact||this.#captured?.specimen===this.#specimen&&this.#captured?.reading===this.#gap;
    this.#internals.setFormValue(JSON.stringify(this.value));
  }
}
if(!customElements.get('cg-micrometer-bench'))customElements.define('cg-micrometer-bench',MicrometerBench);
