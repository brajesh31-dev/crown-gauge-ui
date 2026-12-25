const art=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
const items=[['ruby','Ruby jewel'],['gear','Blued gear'],['balance','Balance wheel']];
export class JewelTray extends HTMLElement {
 static formAssociated=true; static observedAttributes=['selected','disabled','name']; #form; #formDisabled=false;
 constructor(){super();this.#form=this.attachInternals();this.attachShadow({mode:'open'}).innerHTML=`<link rel="stylesheet" href="${new URL('./jewel-tray.css',import.meta.url)}">
 <fieldset><legend>Choose sample parts</legend><div class="bench"><img class="tray" src="${art('tray')}" alt="">
 ${items.map(([id,label])=>`<label class="part" data-id="${id}"><input type="checkbox" value="${id}" aria-label="${label}"><img src="${art(id)}" alt=""><span>${label}</span></label>`).join('')}</div></fieldset>
 <div class="footer"><output aria-live="polite"></output><button type="button">Empty tray</button></div>`;
 const s=this.shadowRoot;for(const input of s.querySelectorAll('input'))for(const name of ['input','change'])input.addEventListener(name,e=>{e.stopPropagation();this.#paint();this.#emit(name)});
 s.querySelector('button').addEventListener('click',()=>{if(this.value.length){this.value=[];this.#emit('input');this.#emit('change')}})}
 connectedCallback(){this.#paint()}
 attributeChangedCallback(name){if(name==='selected')this.value=(this.getAttribute('selected')||'').split(',').map(x=>x.trim());else this.#paint()}
 get value(){return [...this.shadowRoot.querySelectorAll('input:checked')].map(n=>n.value)} set value(v){const allowed=new Set(Array.isArray(v)?v:[]);this.shadowRoot.querySelectorAll('input').forEach(n=>n.checked=allowed.has(n.value));this.#paint()}
 get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',!!v)}
 formResetCallback(){this.value=(this.getAttribute('selected')||'').split(',').map(x=>x.trim())}
 formStateRestoreCallback(v){try{this.value=JSON.parse(String(v))}catch{this.value=[]}}
 formDisabledCallback(v){this.#formDisabled=v;this.#paint()}
 #emit(name){this.dispatchEvent(new CustomEvent(name,{bubbles:true,composed:true,detail:{value:this.value}}))}
 #paint(){const s=this.shadowRoot;if(!s)return;const d=this.disabled||this.#formDisabled;const value=this.value;s.querySelector('fieldset').disabled=d;s.querySelectorAll('.part').forEach(part=>part.classList.toggle('seated',value.includes(part.dataset.id)));s.querySelector('output').textContent=value.length+' of 3 seated';s.querySelector('button').disabled=d||value.length===0;const data=new FormData(),name=this.getAttribute('name');if(name)for(const id of value)data.append(name,id);this.#form.setFormValue(name?data:null,JSON.stringify(value))}
}
if(!customElements.get('cg-jewel-tray'))customElements.define('cg-jewel-tray',JewelTray);
