const file=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
const defaultSamples=[12,17,14,23,29,27,35,31,22,25,18,32,41,36,30,26,39];
const normalizeData=v=>Array.isArray(v)?v.slice(0,64).map(Number).filter(Number.isFinite):[];
const rounded=(v,fallback=0)=>v==null||v===''||!Number.isFinite(Number(v))?fallback:Math.round(Number(v));
export class TraceRecorder extends HTMLElement {
 static formAssociated=true;static observedAttributes=['index','disabled'];
 #internals;#samples=[...defaultSamples];#index=8;#drag=null;#formDisabled=false;
 constructor(){super();this.#internals=this.attachInternals();this.attachShadow({mode:'open'}).innerHTML=`
 <link rel="stylesheet" href="${new URL('./trace-recorder.css',import.meta.url)}">
 <section class="bench"><div class="stage"><div class="legend" aria-hidden="true"><b>TRACE RECORDER</b><span>DATA STUDY / 09</span></div><div class="recorder">
 <img class="housing" src="${file('recorder')}" alt="">
 <div class="paper" aria-hidden="true"><svg class="chart" viewBox="0 0 300 80" preserveAspectRatio="none"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#9a9680" stroke-opacity=".24" stroke-width=".55"/></pattern></defs><rect width="300" height="80" fill="url(#grid)"/><g class="plotted"><path class="line" fill="none" stroke="#215b54" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round"/><g class="dots"></g></g><path d="M174 0V80" stroke="#bb8445" stroke-width="1.2" stroke-dasharray="2 3"/><circle class="point" cx="174" cy="40" r="3.8" fill="#b37a29" stroke="#fbf0d9" stroke-width="1.4"/></svg></div>
 </div><button class="feed" type="button" aria-label="Turn paper feed. Drag horizontally or use arrow keys."><img src="${file('knob')}" alt=""></button><div class="feed-caption" aria-hidden="true">PAPER FEED</div></div>
 <div class="controls"><div class="readout"><span>SAMPLE VALUE</span><strong class="reading">22</strong><small class="position">09 / 17</small></div><div class="navigation"><label for="index">Recording position</label><input id="index" type="range" min="0" max="16" value="8"><div class="buttons"><button class="previous" type="button" aria-label="Previous sample">−</button><button class="next" type="button" aria-label="Next sample">+</button><button class="first" type="button">Start of strip</button></div></div></div><div class="foot"><output class="status" aria-live="polite">Sample 9 of 17</output><span>LOCAL SUPPLIED DATA</span></div></section>`;
 const s=this.shadowRoot,r=s.querySelector('#index'),feed=s.querySelector('.feed');
 r.addEventListener('input',e=>{e.stopPropagation();this.#set(Number(r.value),true,false)});r.addEventListener('change',e=>{e.stopPropagation();this.#emit('change')});
 for(const [selector,delta] of [['.previous',-1],['.next',1]])s.querySelector(selector).addEventListener('click',()=>this.#set(this.#index+delta,true,true));
 s.querySelector('.first').addEventListener('click',()=>this.#set(0,true,true));
 feed.addEventListener('pointerdown',e=>{if(this.#inactive()||e.button!==0||this.#drag)return;feed.setPointerCapture(e.pointerId);this.#drag={id:e.pointerId,x:e.clientX,index:this.#index};feed.classList.add('dragging')});
 feed.addEventListener('pointermove',e=>{const d=this.#drag;if(d?.id===e.pointerId)this.#set(d.index+Math.round((e.clientX-d.x)/14),true,false)});
 feed.addEventListener('pointerup',e=>{const d=this.#drag;if(d?.id!==e.pointerId)return;this.#drag=null;feed.classList.remove('dragging');if(this.#index!==d.index)this.#emit('change')});
 for(const n of ['pointercancel','lostpointercapture'])feed.addEventListener(n,e=>{if(this.#drag?.id===e.pointerId)this.#cancel()});
 feed.addEventListener('keydown',e=>{const keys={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1,PageUp:5,PageDown:-5};if(e.key in keys){e.preventDefault();this.#set(this.#index+keys[e.key],true,true)}else if(e.key==='Home'||e.key==='End'){e.preventDefault();this.#set(e.key==='Home'?0:this.#samples.length-1,true,true)}});
 }
 connectedCallback(){this.#paint()}disconnectedCallback(){this.#cancel()}
 attributeChangedCallback(n,o,v){if(n==='index'){this.#cancel();this.#set(rounded(v,8),false,false)}else{if(this.#inactive())this.#cancel();this.#paint()}}
 get value(){return this.#index}set value(v){this.#cancel();this.#set(rounded(v),false,false)}
 get samples(){return [...this.#samples]}set samples(v){this.#cancel();this.#samples=normalizeData(v);this.#set(this.#index,false,false)}
 get reading(){return this.#samples[this.#index]??null}
 get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
 formDisabledCallback(v){this.#formDisabled=v;if(v)this.#cancel();this.#paint()}
 formResetCallback(){this.value=rounded(this.getAttribute('index'),8)}
 formStateRestoreCallback(v){this.value=rounded(v)}
 #inactive(){return this.disabled||this.#formDisabled||!this.#samples.length}
 #cancel(){if(!this.#drag)return;const d=this.#drag;this.#drag=null;this.shadowRoot.querySelector('.feed').classList.remove('dragging');this.#set(d.index,false,false)}
 #set(v,user,commit){if(user&&this.#inactive())return;const next=Math.min(Math.max(0,this.#samples.length-1),Math.max(0,rounded(v,this.#index))),changed=next!==this.#index;this.#index=next;this.#paint();if(user&&changed){this.#emit('input');if(commit)this.#emit('change')}}
 #emit(type){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{index:this.value,reading:this.reading}}))}
 #paint(){const s=this.shadowRoot;if(!s)return;const a=this.#samples,i=this.#index,off=this.#inactive(),min=a.length?Math.min(...a):0,max=a.length?Math.max(...a):0,span=max-min||1,y=n=>max===min?40:72-(n-min)/span*64,x=n=>n*36;const svgNS='http://www.w3.org/2000/svg',points=a.map((v,k)=>x(k)+','+y(v));s.querySelector('.line').setAttribute('d',points.length?'M'+points.join('L'):'');s.querySelector('.plotted').setAttribute('transform','translate('+(174-x(i))+' 0)');const dots=s.querySelector('.dots');dots.replaceChildren(...a.map((v,k)=>{const c=document.createElementNS(svgNS,'circle');c.setAttribute('cx',x(k));c.setAttribute('cy',y(v));c.setAttribute('r','1.7');c.setAttribute('fill','#215b54');return c}));const point=s.querySelector('.point');point.setAttribute('cy',this.reading===null?40:y(this.reading));point.style.display=a.length?'':'none';s.querySelector('.feed').style.setProperty('--turn',i*35+'deg');s.querySelector('.reading').textContent=this.reading===null?'—':String(this.reading);s.querySelector('.position').textContent=a.length?String(i+1).padStart(2,'0')+' / '+String(a.length).padStart(2,'0'):'NO DATA';s.querySelector('.status').textContent=a.length?'Sample '+(i+1)+' of '+a.length:'No samples';const r=s.querySelector('#index');r.max=String(Math.max(0,a.length-1));r.value=String(i);r.setAttribute('aria-valuetext',a.length?'Sample '+(i+1)+', value '+this.reading:'No samples');s.querySelectorAll('button,input').forEach(e=>e.disabled=off);s.querySelector('.previous').disabled=off||i===0;s.querySelector('.first').disabled=off||i===0;s.querySelector('.next').disabled=off||i===a.length-1;this.#internals.setFormValue(a.length?String(i):null)}
}
if(!customElements.get('cg-trace-recorder'))customElements.define('cg-trace-recorder',TraceRecorder);
