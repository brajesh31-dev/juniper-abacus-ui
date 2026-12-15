const names=['Reporting','Production','Reserve'], min=[2,1,2];
export function allocate(v,from,to,q){
 if(!Array.isArray(v)||v.length!==3||[...v].some((n,i)=>!Number.isInteger(n)||n<min[i])||v.reduce((a,b)=>a+b,0)!==12)throw new RangeError('Use 12 pieces with floors 2, 1 and 2.');
 if(![from,to,q].every(Number.isInteger)||from<0||from>2||to<0||to>2||from===to||q<1||v[from]-q<min[from])return null;
 const w=[...v];w[from]-=q;w[to]+=q;return w;
}
const Base=globalThis.HTMLElement??class{};
class PieceLedger extends Base{
 #r;#v=[5,3,4];#draft=null;#raf;#media=matchMedia('(prefers-reduced-motion: reduce)');
 constructor(){
  super();this.#r=this.attachShadow({mode:'open'});this.#r.innerHTML=`<style>
  :host{display:block;background:linear-gradient(145deg,#493327,#251f18);color:#fff0c6;font:15px/1.45 system-ui;border:1px solid #9a7154;border-radius:23px;padding:clamp(.7rem,3vw,1.55rem);box-shadow:inset 0 0 0 4px #251b15}*{box-sizing:border-box}h2{font:600 2rem Georgia;margin:.16em 0}small{color:#debf85;letter-spacing:.22em}svg{width:100%;max-height:326px;display:block;touch-action:none;user-select:none}.bead{cursor:grab}.form{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));align-items:end;gap:.5rem;margin-top:1rem}label{display:grid}button,select,input{width:100%;min-height:44px;border:1px solid #9c8058;background:#282b1e;color:#fff1c9;font:inherit;border-radius:8px;padding:.42em}button{cursor:pointer}:focus-visible{outline:3px solid #e7ed99;outline-offset:2px}output{display:block;color:#ffe2a6;margin-top:.7em}</style>
  <small>JUNIPER DESK / TWELVE COUNTERS</small><h2>Piece ledger</h2><p>Share twelve editorial pieces among three desks while keeping each desk above its floor.</p>
  <svg viewBox="0 0 440 235" aria-hidden="true">
    <defs><linearGradient id="wood" x2=".38" y2="1"><stop stop-color="#b37851"/><stop offset=".52" stop-color="#744a35"/><stop offset="1" stop-color="#452e25"/></linearGradient><linearGradient id="felt" x2="0" y2="1"><stop stop-color="#152419"/><stop offset=".52" stop-color="#33452a"/><stop offset="1" stop-color="#142217"/></linearGradient><linearGradient id="bean" x2=".65" y2="1"><stop stop-color="#e6e798"/><stop offset=".48" stop-color="#8d9f57"/><stop offset="1" stop-color="#354a2f"/></linearGradient>
    <pattern id="grain" width="84" height="36" patternUnits="userSpaceOnUse"><path d="M-6 2q18 9 45 4t51-4M-4 7q17 10 41 5T88 7M-4 13q18 8 46 3t44-3M-4 21q25 6 49 3t44-5M-6 29q23 4 50 2t43-6" fill="none" stroke="#f9c687" opacity=".29" stroke-width=".65"/></pattern>
    <g id="counter"><ellipse rx="11.5" ry="15" fill="#1b2718"/><ellipse cy="-2" rx="10" ry="14" fill="url(#bean)" stroke="#d2dc92"/><path d="M-7-8q5-7 13-3M-7-5q5-6 12-4" fill="none" stroke="#fff2b0" opacity=".55"/><path d="M-4 8q6 4 11-2" fill="none" stroke="#322e1d" opacity=".55"/></g></defs>
    <rect x="1" y="1" width="438" height="233" rx="14" fill="url(#wood)" stroke="#eab482"/><rect x="3" y="3" width="434" height="229" rx="13" fill="url(#grain)"/>
    <path d="M13 14v207m414-207v207" stroke="#503422" stroke-width="3"/><path d="M18 14v207m404-207v207" stroke="#ce956a" opacity=".65"/>
    ${names.map((n,i)=>{const y=49+i*68;return `<g><rect x="122" y="${y-23}" width="293" height="46" rx="4" fill="url(#felt)" stroke="#d59d6e"/><path d="M129 ${y+4}H409" stroke="#100f0b" stroke-width="8"/><path d="M129 ${y}H409" stroke="#a69b77" stroke-width="4"/><path d="M129 ${y-1}H409" stroke="#e7d4a2"/><text x="27" y="${y-2}" fill="#fff0bc" font-family="Georgia" font-size="14">${n}</text><text x="27" y="${y+13}" fill="#ffdc9b" font-family="monospace" font-size="9">FLOOR ${min[i]}</text><rect class="target" x="123" y="${y-22}" width="291" height="44" fill="#dae991" opacity="0"/></g>`;}).join('')}
    <g class="pieces"></g><ellipse class="cast" rx="15" ry="6" fill="#0f100c" opacity="0"/><use class="mover" href="#counter" opacity="0"/></svg>
    <div class="form"><label>From<select>${names.map((n,i)=>`<option value="${i}">${n}</option>`).join('')}</select></label><label>To<select>${names.map((n,i)=>`<option value="${i}" ${i===1?'selected':''}>${n}</option>`).join('')}</select></label><label>Pieces<input type="number" required min="1" max="12" value="1" step="1"></label><button type="button">Transfer</button></div>
    <p>Drag a counter to a drawer or use Transfer for one or more. Escape cancels a drag.</p><output aria-live="polite"></output>`;
  const s=this.#r.querySelector('svg'),r=this.#r;
  r.querySelector('button').onclick=()=>{const [a,b]=r.querySelectorAll('select');this.#commit(+a.value,+b.value,r.querySelector('input').valueAsNumber);};
  s.onpointerdown=e=>{if(e.button!==0||this.#draft||!e.target.matches('.bead'))return;const from=+e.target.dataset.row;if(this.#v[from]<=min[from])return;this.#reset();this.#draft={from,id:e.pointerId};s.setPointerCapture(e.pointerId);this.#draw(from);const p=this.#coords(e);this.#bead(p.x,p.y-9,.95);};
  s.onpointermove=e=>{if(this.#draft?.id!==e.pointerId)return;const p=this.#coords(e);this.#lights(this.#near(p));this.#bead(p.x,p.y-9,.95);};
  s.onpointerup=e=>{if(this.#draft?.id!==e.pointerId)return;const p=this.#coords(e),{from}=this.#draft,to=this.#near(p);this.#reset();if(to!==null&&from!==to)this.#commit(from,to,1,p);else this.#summary('Transfer canceled');};
  s.onpointercancel=s.onlostpointercapture=e=>{if(this.#draft?.id===e.pointerId)this.#cancel();};
  this.#draw();this.#summary();
 }
 connectedCallback(){this.ownerDocument.addEventListener('keydown',this.#key);this.#media.addEventListener('change',this.#cancelMotion);}
 disconnectedCallback(){this.ownerDocument.removeEventListener('keydown',this.#key);this.#media.removeEventListener('change',this.#cancelMotion);this.#reset();}
 #cancelMotion=()=>this.#reset();
 #key=e=>{if(e.key==='Escape'&&this.#draft){e.preventDefault();this.#cancel();}};
 #cancel(){this.#reset();this.#summary('Transfer canceled');}
 #reset(){const id=this.#draft?.id,s=this.#r.querySelector('svg');this.#draft=null;if(id!==undefined&&s.hasPointerCapture(id))s.releasePointerCapture(id);cancelAnimationFrame(this.#raf);this.#draw();this.#lights(null);this.#bead(0,0,0);}
 #coords(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform(this.#r.querySelector('svg').getScreenCTM().inverse());}
 #near({x,y}){const row=Math.round((y-49)/68);return x>=122&&x<=415&&row>=0&&row<=2&&Math.abs(y-(49+68*row))<=23?row:null;}
 #lights(row){this.#r.querySelectorAll('.target').forEach((t,i)=>t.setAttribute('opacity',row===i&&row!==this.#draft?.from?'.25':'0'));}
 #bead(x,y,o){const m=this.#r.querySelector('.mover'),c=this.#r.querySelector('.cast');m.setAttribute('transform',`translate(${x} ${y})`);m.setAttribute('opacity',o);c.setAttribute('transform',`translate(${x+4} ${y+15})`);c.setAttribute('opacity',String(o*.62));}
 #draw(hide=-1){this.#r.querySelector('.pieces').innerHTML=this.#v.map((n,i)=>Array.from({length:n-(hide===i?1:0)},(_,k)=>`<use class="bead" data-row="${i}" href="#counter" transform="translate(${145+k*24} ${49+i*68})"/>`).join('')).join('');}
 #summary(prefix=''){this.#r.querySelector('output').textContent=(prefix?prefix+' · ':'')+this.#v.map((n,i)=>names[i]+' '+n).join(' · ')+' · 12 total';}
 #commit(a,b,q,p){const w=allocate(this.#v,a,b,q);if(!w){this.#summary('Choose different desks and preserve the source minimum');return;}
  const x=p?.x??145+24*(this.#v[a]-1),y=p?p.y-9:49+68*a,dx=145+24*(w[b]-1),dy=49+68*b;this.#reset();this.#v=w;this.#summary('Moved '+q+' to '+names[b]);
  if(this.#media.matches)this.#draw();else{this.#draw(b);this.#bead(x,y,.97);const start=performance.now();const run=now=>{const t=(now-start)/690;if(t>=1){this.#bead(0,0,0);this.#draw();return;}const u=Math.max(0,Math.min(1,(t-.16)/.61)),g=u*u*(3-2*u),k=Math.max(0,(t-.77)/.23);this.#bead(x+(dx-x)*g+Math.sin(k*2*Math.PI)*(1-k)*2,y+(dy-y)*g-(t<.16?12*t/.16:12+8*Math.sin(u*Math.PI))*(1-k),.97);this.#raf=requestAnimationFrame(run);};this.#raf=requestAnimationFrame(run);}
  this.dispatchEvent(new CustomEvent('juniper-change',{detail:this.value,bubbles:true,composed:true}));
 }
 get value(){return [...this.#v];}
 set value(v){allocate(v,0,1,1);this.#reset();this.#v=[...v];this.#draw();this.#summary();}
}
if(globalThis.customElements&&!customElements.get('juniper-piece-ledger'))customElements.define('juniper-piece-ledger',PieceLedger);
