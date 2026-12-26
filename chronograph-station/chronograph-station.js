const file=n=>new URL('./art/'+n+'.webp',import.meta.url).href;
const normalize=n=>Number.isFinite(Number(n))?Math.max(0,Math.min(35999999,Math.floor(Number(n)/10)*10)):0;
const clock=(ms)=>{const t=Math.floor(ms/10),m=Math.floor(t/6000),s=Math.floor(t/100)%60,c=t%100;return [m,s].map(x=>String(x).padStart(2,'0')).join(':')+'.'+String(c).padStart(2,'0')};
export class ChronographStation extends HTMLElement {
  static formAssociated=true;static observedAttributes=['elapsed','disabled'];
  #internals;#elapsed=0;#start=null;#laps=[];#raf=0;#formDisabled=false;
  constructor(){
    super();this.#internals=this.attachInternals();this.attachShadow({mode:'open'}).innerHTML=`
    <link rel="stylesheet" href="${new URL('./chronograph-station.css',import.meta.url)}">
    <section class="watch">
      <div class="scene">
        <div class="serial" aria-hidden="true"><b>CHRONOGRAPH</b><span>TIME STUDY / 07</span></div>
        <div class="instrument"><img class="case" src="${file('case')}" alt="">
        <div class="face" aria-hidden="true"><div class="marks">${Array.from({length:12},(_,i)=>`<span style="--i:${i}">${i===0?'60':i*5}</span>`).join('')}</div><div class="needle"><img src="${file('needle')}" alt=""></div><div class="subdial"><img src="${file('subdial')}" alt=""><strong class="lap-number">00</strong></div></div>
        <button class="pusher start" type="button" aria-label="Start timer" title="Start timer"></button><button class="pusher lap" type="button" aria-label="Record lap" title="Record lap"></button></div>
      </div>
      <div class="controls"><div class="display"><span>ELAPSED TIME</span><div class="readout" role="timer" aria-live="off">00:00.00</div><small class="status" aria-live="polite">Ready</small></div><div class="actions"><button type="button" class="toggle">Start</button><button type="button" class="capture">Lap</button><button type="button" class="reset">Reset</button></div></div>
      <div class="lap-sheet"><header><b>Lap record</b><span class="lap-count">0 / 20</span></header><ol class="list"></ol><p class="empty">No laps recorded.</p></div>
    </section>`;
    const s=this.shadowRoot;for(const name of ['.start','.toggle'])s.querySelector(name).addEventListener('click',()=>this.running?this.pause():this.start());
    for(const name of ['.lap','.capture'])s.querySelector(name).addEventListener('click',()=>this.lap());
    s.querySelector('.reset').addEventListener('click',()=>this.reset());
  }
  connectedCallback(){this.#paint(true);if(this.running)this.#loop()}
  disconnectedCallback(){this.#freeze();this.#paint(true)}
  attributeChangedCallback(name,old,value){if(name==='elapsed'){this.#freeze();this.#elapsed=normalize(value);this.#laps=[]}else if(this.#inactive())this.#freeze();this.#paint(true)}
  get running(){return this.#start!==null}
  get elapsed(){return normalize(this.#elapsed+(this.running?performance.now()-this.#start:0))}
  get value(){return {elapsed:this.elapsed,running:this.running,laps:this.#laps.map(x=>({...x}))}}
  set value(v){if(!v||typeof v!=='object')return;this.#freeze();this.#elapsed=normalize(v.elapsed);this.#laps=[];let last=0;for(const item of Array.isArray(v.laps)?v.laps.slice(0,20):[]){const total=normalize(item?.total);if(total<=last||total>this.#elapsed)continue;this.#laps.push({total,split:total-last});last=total}this.#paint(true)}
  get disabled(){return this.hasAttribute('disabled')}set disabled(v){this.toggleAttribute('disabled',Boolean(v))}
  formDisabledCallback(v){this.#formDisabled=v;if(v)this.#freeze();this.#paint(true)}
  formResetCallback(){this.value={elapsed:normalize(this.getAttribute('elapsed')),laps:[]}}
  formStateRestoreCallback(v){try{this.value=JSON.parse(v)}catch{}}
  #inactive(){return this.disabled||this.#formDisabled}
  start(){if(this.#inactive()||this.running||this.#elapsed>=35999990||!this.isConnected)return false;this.#start=performance.now();this.#paint(true);this.#loop();this.#emit();return true}
  pause(){if(this.#inactive()||!this.running)return false;this.#freeze();this.#paint(true);this.#emit();return true}
  lap(){if(this.#inactive()||!this.running||this.#laps.length>=20)return false;const total=this.elapsed,last=this.#laps.at(-1)?.total??0;if(total<=last)return false;this.#laps.push({total,split:total-last});this.#paint(true);this.#emit();return true}
  reset(){if(this.#inactive()||this.running)return false;if(!this.#elapsed&&!this.#laps.length)return false;this.#elapsed=0;this.#laps=[];this.#paint(true);this.#emit();return true}
  #freeze(){if(this.running){this.#elapsed=this.elapsed;this.#start=null}if(this.#raf){cancelAnimationFrame(this.#raf);this.#raf=0}}
  #loop(){if(this.#raf||!this.running||!this.isConnected)return;this.#raf=requestAnimationFrame(()=>{this.#raf=0;if(!this.running)return;if(this.elapsed>=35999990){this.#freeze();this.#paint(true);this.#emit();return}this.#paint(false);this.#loop()})}
  #emit(){for(const type of ['input','change'])this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail:this.value}))}
  #paint(full){const s=this.shadowRoot;if(!s)return;const elapsed=this.elapsed;s.querySelector('.readout').textContent=clock(elapsed);s.querySelector('.needle').style.setProperty('--turn',elapsed%60000/60000*360+'deg');this.#internals.setFormValue(JSON.stringify(this.value));
    if(!full)return;const off=this.#inactive(),running=this.running;
    s.querySelector('.status').textContent=running?'Timing':elapsed?'Paused':'Ready';s.querySelector('.toggle').textContent=running?'Pause':elapsed?'Resume':'Start';
    const start=s.querySelector('.start');start.disabled=off;start.setAttribute('aria-label',running?'Pause timer':'Start timer');start.title=running?'Pause timer':'Start timer';
    s.querySelector('.toggle').disabled=off;s.querySelector('.lap').disabled=off||!running||this.#laps.length>=20;s.querySelector('.capture').disabled=s.querySelector('.lap').disabled;s.querySelector('.reset').disabled=off||running||elapsed===0&&!this.#laps.length;
    s.querySelector('.lap-number').textContent=String(this.#laps.length).padStart(2,'0');s.querySelector('.lap-count').textContent=this.#laps.length+' / 20';s.querySelector('.empty').hidden=!!this.#laps.length;
    const list=s.querySelector('.list');list.replaceChildren(...this.#laps.map((x,i)=>{const li=document.createElement('li');const label=document.createElement('span'),total=document.createElement('span'),split=document.createElement('strong');label.textContent='L'+String(i+1).padStart(2,'0');total.textContent=clock(x.total);split.textContent='+'+clock(x.split);li.append(label,total,split);return li}));
  }
}
if(!customElements.get('cg-chronograph-station'))customElements.define('cg-chronograph-station',ChronographStation);
