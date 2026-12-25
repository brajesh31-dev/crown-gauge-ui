const art = n => new URL('./art/'+n+'.webp',import.meta.url).href;
export class EscapementLatch extends HTMLElement {
 static formAssociated=true; static observedAttributes=['checked','disabled']; #form; #formDisabled=false;
 constructor(){super();this.#form=this.attachInternals();this.attachShadow({mode:'open'}).innerHTML=`<link rel="stylesheet" href="${new URL('./escapement-latch.css',import.meta.url)}">
 <label class="machine"><input type="checkbox" role="switch" aria-label="Enable sample escapement"><img class="housing" alt="" src="${art('housing')}"><img class="lever" alt="" src="${art('lever')}"><img class="jewel closed" alt="" src="${art('red')}"><img class="jewel open" alt="" src="${art('green')}"></label><div class="label"><span>ESCAPEMENT / No. 02</span><output aria-live="polite"></output></div>`;
 const input=this.shadowRoot.querySelector('input');for(const name of ['input','change'])input.addEventListener(name,e=>{e.stopPropagation();this.#render();this.dispatchEvent(new CustomEvent(name,{bubbles:true,composed:true,detail:{checked:this.checked,value:this.value}}))})}
 connectedCallback(){this.#render()}
 attributeChangedCallback(name){if(name==='checked')this.checked=this.hasAttribute('checked');else this.#render()}
 get checked(){return this.shadowRoot.querySelector('input').checked} set checked(v){this.shadowRoot.querySelector('input').checked=!!v;this.#render()}
 get value(){return this.checked?'engaged':'released'} set value(v){this.checked=v==='engaged'}
 get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',!!v)}
 formResetCallback(){this.checked=this.hasAttribute('checked')}formStateRestoreCallback(v){this.value=v}
 formDisabledCallback(v){this.#formDisabled=v;this.#render()}
 #render(){const s=this.shadowRoot;if(!s)return;const input=s.querySelector('input');input.disabled=this.disabled||this.#formDisabled;const box=s.querySelector('.machine');box.classList.toggle('engaged',this.checked);s.querySelector('output').textContent=this.checked?'Engaged':'Released';this.#form.setFormValue(this.value)}
}
if(!customElements.get('cg-escapement-latch'))customElements.define('cg-escapement-latch',EscapementLatch);
