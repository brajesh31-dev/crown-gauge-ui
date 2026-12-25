const src = name => new URL('./art/' + name + '.webp', import.meta.url).href;
const bound = n => typeof n === 'number' && Number.isFinite(n) ? Math.max(-12, Math.min(12, Math.round(n))) : 0;
export class CrownDial extends HTMLElement {
  static formAssociated = true;
  static observedAttributes = ['value','disabled'];
  #internals; #value = 0; #disabled = false; #drag = null;
  constructor() {
    super();
    this.#internals = this.attachInternals();
    this.attachShadow({mode:'open'}).innerHTML = `<link rel="stylesheet" href="${new URL('./crown-dial.css',import.meta.url)}">
      <section class="instrument"><div class="face">
        <img class="plate" src="${src('plate')}" alt="">
        <div class="rotor" aria-hidden="true"><img src="${src('crown')}" alt=""></div>
        <img class="jewel" src="${src('jewel')}" alt="">
      </div><div class="controls"><p class="eyebrow">CALIBRATION / No. 01</p>
      <label for="setting">Fine setting</label><output aria-live="polite"></output>
      <input id="setting" type="range" min="-12" max="12" step="1" value="0">
      <div class="limits"><span>−12</span><span>0</span><span>+12</span></div>
      <button type="button">Return to zero</button><small>Turn the crown or move the native range.</small></div></section>`;
    const s=this.shadowRoot, range=s.querySelector('input'), rotor=s.querySelector('.rotor');
    range.addEventListener('input',e=>{e.stopPropagation();this.#set(range.valueAsNumber,true)});
    range.addEventListener('change',e=>{e.stopPropagation();this.#emit('change')});
    rotor.addEventListener('pointerdown',e=>{if(this.#inactive()||e.button!==0||this.#drag)return;e.preventDefault();range.focus({preventScroll:true});rotor.setPointerCapture(e.pointerId);this.#drag={id:e.pointerId,x:e.clientX,y:e.clientY,start:this.value};rotor.classList.add('held')});
    rotor.addEventListener('pointermove',e=>{const d=this.#drag;if(d?.id!==e.pointerId)return;this.#set(d.start+(e.clientX-d.x+d.y-e.clientY)/9,true)});
    rotor.addEventListener('pointerup',e=>{if(this.#drag?.id!==e.pointerId)return;const old=this.#drag.start;this.#drag=null;rotor.classList.remove('held');if(this.value!==old)this.#emit('change')});
    for(const event of ['pointercancel','lostpointercapture'])rotor.addEventListener(event,e=>{if(this.#drag?.id===e.pointerId)this.#cancel()});
    range.addEventListener('keydown',e=>{if(e.key==='Escape'&&this.#drag){e.preventDefault();this.#cancel()}});
    s.querySelector('button').addEventListener('click',()=>{if(this.value!==0){this.#set(0,true);this.#emit('change')}});
  }
  connectedCallback(){this.#paint()}
  disconnectedCallback(){this.#cancel()}
  attributeChangedCallback(name,old,val){if(name==='value')this.value=val===null?0:Number(val);else{if(this.#inactive())this.#cancel();this.#paint()}}
  get value(){return this.#value} set value(v){this.#cancel();this.#set(v,false)}
  get disabled(){return this.hasAttribute('disabled')} set disabled(v){this.toggleAttribute('disabled',!!v)}
  formDisabledCallback(v){this.#disabled=v;if(v)this.#cancel();this.#paint()}
  formResetCallback(){this.value=Number(this.getAttribute('value')||0)}
  formStateRestoreCallback(v){this.value=Number(v)}
  #inactive(){return this.disabled||this.#disabled}
  #cancel(){if(!this.#drag)return;const old=this.#drag.start;this.#drag=null;this.shadowRoot?.querySelector('.rotor')?.classList.remove('held');this.#set(old,true)}
  #set(v,user){const next=bound(v),changed=next!==this.#value;this.#value=next;this.#paint();if(changed&&user)this.#emit('input')}
  #emit(type){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:{value:this.value}}))}
  #paint(){const s=this.shadowRoot;if(!s)return;const v=this.value,d=this.#inactive();s.querySelector('.face').style.setProperty('--turn',v*11+'deg');s.querySelector('.face').classList.toggle('nonzero',v!==0);s.querySelector('.face').classList.toggle('disabled',d);s.querySelector('output').textContent=(v>0?'+':'')+v+' clicks';const r=s.querySelector('input');r.value=String(v);r.disabled=d;r.setAttribute('aria-valuetext',v+' clicks');s.querySelector('button').disabled=d||v===0;this.#internals.setFormValue(String(v))}
}
if(!customElements.get('cg-crown-dial'))customElements.define('cg-crown-dial',CrownDial);
