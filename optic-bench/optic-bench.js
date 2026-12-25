const file = name => new URL('./art/' + name + '.webp', import.meta.url).href;
const zooms = [1, 2, 4];
const clamp = (value, fallback=50) => {
  const number = Number(value);
  return value == null || value === '' || !Number.isFinite(number)
    ? fallback : Math.min(100, Math.max(0, Math.round(number)));
};
const validZoom = value => zooms.includes(Number(value)) ? Number(value) : 2;

export class OpticBench extends HTMLElement {
  static formAssociated = true;
  static observedAttributes = ['magnification', 'x', 'y', 'disabled', 'src', 'alt'];
  #internals; #state = {magnification:2,x:50,y:50}; #formDisabled=false; #drag;
  constructor(){
    super();
    this.#internals=this.attachInternals();
    this.attachShadow({mode:'open'}).innerHTML=`
      <link rel="stylesheet" href="${new URL('./optic-bench.css',import.meta.url)}">
      <div class="bench">
        <div class="machine">
          <img class="housing" src="${file('bench')}" alt="">
          <button class="viewer" type="button" aria-label="Inspect specimen. Drag or use arrow keys to pan."><img class="specimen" src="${file('specimen')}" alt=""><span class="crosshair" aria-hidden="true"></span><span class="glass" aria-hidden="true"></span></button>
          <img class="cartridge" src="${file('cartridge')}" alt="">
          <button class="turret" type="button" aria-label="Change objective magnification"><img src="${file('turret')}" alt=""></button>
          <div class="focus-mark" aria-hidden="true"></div>
          <div class="legend" aria-hidden="true"><b>OPTIC</b><span>BENCH / 05</span></div>
        </div>
        <div class="instrument-controls">
          <div class="measurement"><span>OPTICAL FIELD</span><strong class="readout">2×</strong><small class="coords">50, 50</small></div>
          <fieldset><legend>Objective</legend><div class="objectives">
            ${zooms.map(z=>`<label><input type="radio" name="objective" value="${z}"><span>${z}×</span></label>`).join('')}
          </div></fieldset>
          <button class="center" type="button">Center</button>
        </div>
        <div class="foot"><span class="status" aria-live="polite">2× · center field</span><span>Drag the optical field · turn objective</span></div>
      </div>`;
    const s=this.shadowRoot,viewer=s.querySelector('.viewer'),turret=s.querySelector('.turret');
    s.querySelectorAll('input').forEach(input=>input.addEventListener('change',e=>{e.stopPropagation();this.#change({...this.#state,magnification:Number(input.value)},true,true)}));
    turret.addEventListener('click',()=>this.#stepZoom(1));
    turret.addEventListener('keydown',e=>{
      if (['ArrowRight','ArrowUp','ArrowLeft','ArrowDown','Home','End'].includes(e.key)) {
        e.preventDefault();
        if(e.key==='Home'||e.key==='End')this.#change({...this.#state,magnification:e.key==='Home'?1:4},true,true);
        else this.#stepZoom(['ArrowRight','ArrowUp'].includes(e.key)?1:-1);
      }
    });
    viewer.addEventListener('pointerdown',e=>{
      if(this.#inactive()||e.button!==0||this.#drag)return;
      viewer.focus({preventScroll:true});viewer.setPointerCapture(e.pointerId);
      this.#drag={id:e.pointerId,x:e.clientX,y:e.clientY,initial:this.value,w:viewer.clientWidth,h:viewer.clientHeight,moved:false};
      viewer.classList.add('dragging');
    });
    viewer.addEventListener('pointermove',e=>{
      const d=this.#drag;if(d?.id!==e.pointerId)return;
      if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>3)d.moved=true;
      const factor=100*Math.max(1,d.initial.magnification-1);
      this.#change({...this.#state,x:d.initial.x-(e.clientX-d.x)*10000/(d.w*factor),y:d.initial.y-(e.clientY-d.y)*10000/(d.h*factor)},true,false);
    });
    viewer.addEventListener('pointerup',e=>{
      const d=this.#drag;if(d?.id!==e.pointerId)return;
      this.#drag=null;viewer.classList.remove('dragging');
      if(!d.moved){
        const box=viewer.getBoundingClientRect();
        this.#change({...this.#state,x:(e.clientX-box.left)/box.width*100,y:(e.clientY-box.top)/box.height*100},true,true);
      }else if(this.#different(d.initial,this.#state))this.#emit('change');
    });
    for(const name of ['pointercancel','lostpointercapture'])viewer.addEventListener(name,e=>{
      if(this.#drag?.id===e.pointerId)this.#cancel();
    });
    viewer.addEventListener('keydown',e=>{
      const shifts={ArrowLeft:[-5,0],ArrowRight:[5,0],ArrowUp:[0,-5],ArrowDown:[0,5],Home:[0,0]};
      if(!(e.key in shifts))return;e.preventDefault();
      const [dx,dy]=shifts[e.key];
      this.#change({...this.#state,x:e.key==='Home'?50:this.#state.x+dx,y:e.key==='Home'?50:this.#state.y+dy},true,true);
    });
    s.querySelector('.center').addEventListener('click',()=>this.#change({...this.#state,x:50,y:50},true,true));
  }
  connectedCallback(){this.#paint()}
  disconnectedCallback(){this.#cancel()}
  attributeChangedCallback(name,old,value){
    if(name==='magnification'){this.#cancel();this.#change({...this.#state,magnification:validZoom(value)},false,false)}
    else if(name==='x'||name==='y'){this.#cancel();this.#change({...this.#state,[name]:clamp(value)},false,false)}
    else{if(this.#inactive())this.#cancel();this.#paint()}
  }
  get value(){return {...this.#state}} set value(value){if(!value||typeof value!=='object')return;this.#cancel();this.#change({...this.#state,...value},false,false)}
  get disabled(){return this.hasAttribute('disabled')} set disabled(value){this.toggleAttribute('disabled',Boolean(value))}
  formDisabledCallback(value){this.#formDisabled=value;if(value)this.#cancel();this.#paint()}
  formResetCallback(){this.value={magnification:validZoom(this.getAttribute('magnification')),x:clamp(this.getAttribute('x')),y:clamp(this.getAttribute('y'))}}
  formStateRestoreCallback(value){try{this.value=JSON.parse(value)}catch{}}
  #inactive(){return this.disabled||this.#formDisabled}
  #different(a,b){return a.x!==b.x||a.y!==b.y||a.magnification!==b.magnification}
  #stepZoom(direction){const index=zooms.indexOf(this.#state.magnification);this.#change({...this.#state,magnification:zooms[(index+direction+zooms.length)%zooms.length]},true,true)}
  #cancel(){if(!this.#drag)return;const initial=this.#drag.initial;this.#drag=null;this.shadowRoot.querySelector('.viewer').classList.remove('dragging');this.#change(initial,false,false)}
  #change(value,user,commit){
    if(user&&this.#inactive())return;
    const next={magnification:validZoom(value.magnification),x:clamp(value.x),y:clamp(value.y)};
    const changed=this.#different(next,this.#state);this.#state=next;this.#paint();
    if(user&&changed){this.#emit('input');if(commit)this.#emit('change')}
  }
  #emit(type){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:this.value}))}
  #paint(){
    const s=this.shadowRoot;if(!s)return;
    const {magnification,x,y}=this.#state,off=this.#inactive(),i=zooms.indexOf(magnification);
    const viewer=s.querySelector('.viewer'),image=s.querySelector('.specimen');
    const src=this.getAttribute('src')||file('specimen');
    if(image.getAttribute('src')!==src)image.src=src;
    image.alt=this.getAttribute('alt')||'Original watch movement specimen';
    viewer.style.setProperty('--scale',magnification);
    viewer.style.setProperty('--origin-x',x+'%');viewer.style.setProperty('--origin-y',y+'%');
    s.querySelector('.turret').style.setProperty('--turn',(i*120)+'deg');
    s.querySelector('.cartridge').style.transform='translate('+((x-50)*.19)+'%, '+((y-50)*.08)+'%)';
    s.querySelector('.readout').textContent=magnification+'×';s.querySelector('.coords').textContent=x+', '+y;
    s.querySelector('.status').textContent=magnification+'× · field '+x+' / '+y;
    viewer.setAttribute('aria-label','Inspect specimen, '+magnification+'×, field '+x+' '+y+'. Drag or use arrow keys to pan.');
    s.querySelector('.turret').setAttribute('aria-label','Change objective magnification, currently '+magnification+' times');
    s.querySelectorAll('input').forEach(el=>{el.checked=Number(el.value)===magnification;el.disabled=off});
    s.querySelectorAll('button').forEach(el=>el.disabled=off);
    s.querySelector('.center').disabled=off||(x===50&&y===50);
    s.querySelector('.bench').classList.toggle('disabled',off);
    this.#internals.setFormValue(JSON.stringify(this.value));
  }
}
if(!customElements.get('cg-optic-bench'))customElements.define('cg-optic-bench',OpticBench);
