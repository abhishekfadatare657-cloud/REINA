
(()=>{'use strict';
const STORE='reina_mechanical_lock_v1';
const $=s=>document.querySelector(s);
const hash=async s=>{const b=new TextEncoder().encode(s);const d=await crypto.subtle.digest('SHA-256',b);return [...new Uint8Array(d)].map(x=>x.toString(16).padStart(2,'0')).join('')};
let selected=[],digit=0,dragging=false,lastAngle=0,mode='unlock',confirmFirst='';
const read=()=>{try{return JSON.parse(localStorage.getItem(STORE)||'{}')}catch{return {}}};
const save=o=>localStorage.setItem(STORE,JSON.stringify(o));
const state=read();if(typeof state.enabled!=='boolean')state.enabled=true;
function build(){
 const lock=$('#lockScreen');if(!lock)return;
 const ui=document.createElement('div');ui.id='reinaLockUI';ui.innerHTML=`<div class="reina-lock-card"><div class="reina-lock-kicker">REINA • PRIVATE ACCESS</div><div class="reina-lock-title">Imperial Combination</div><p class="reina-lock-sub" id="reinaLockSub">Hold the dial and drag to choose each number</p><div class="reina-dial" id="reinaDial" aria-label="Rotating combination dial"><div class="reina-dial-arrow"></div><div class="reina-dial-ring" id="reinaDialRing"></div><div class="reina-dial-hub">HOLD<br> & DRAG</div></div><div class="reina-digits" id="reinaDigits"></div><div class="reina-number-entry"><label for="reinaPinInput">OR TYPE YOUR 4-DIGIT PIN</label><div class="reina-number-entry-row"><input id="reinaPinInput" type="password" inputmode="numeric" pattern="[0-9]*" maxlength="4" autocomplete="off" placeholder="Enter 4 numbers" aria-label="Type four digit PIN"><button type="button" id="reinaUseTypedPin">Use PIN</button></div><small>Use the dial above or type the numbers directly.</small></div><div class="reina-lock-actions"><button id="reinaUndo">Undo</button><button id="reinaClear">Clear</button><button class="primary" id="reinaSubmit">Unlock</button></div><p id="reinaLockMessage">Drag around the dial, or type your PIN below.</p></div>`;
 lock.appendChild(ui);
 const ring=$('#reinaDialRing');
 for(let n=0;n<10;n++){const a=n*36*Math.PI/180;const el=document.createElement('span');el.className='reina-dial-number';el.textContent=n;el.style.left=(50+40*Math.sin(a))+'%';el.style.top=(50-40*Math.cos(a))+'%';ring.appendChild(el)}
 $('#reinaDial').addEventListener('pointerdown',e=>{dragging=true;$('#reinaDial').setPointerCapture(e.pointerId);updateFromPointer(e)});
 $('#reinaDial').addEventListener('pointermove',e=>{if(dragging)updateFromPointer(e)});
 $('#reinaDial').addEventListener('pointerup',()=>{if(!dragging)return;dragging=false;if(selected.length<4){selected.push(digit);renderDigits();msg('Selected '+digit+'. Choose the next digit.')}});
 $('#reinaDial').addEventListener('pointercancel',()=>dragging=false);
 $('#reinaUndo').onclick=()=>{selected.pop();$('#reinaPinInput').value='';renderDigits()};
 $('#reinaClear').onclick=()=>{selected=[];$('#reinaPinInput').value='';renderDigits();msg('Selection cleared.')};
 $('#reinaUseTypedPin').onclick=()=>{const v=$('#reinaPinInput').value.replace(/\D/g,'').slice(0,4);if(v.length!==4)return msg('Enter all four numbers first.');selected=v.split('').map(Number);renderDigits(false);submit()};
 $('#reinaPinInput').addEventListener('input',e=>{e.target.value=e.target.value.replace(/\D/g,'').slice(0,4);selected=e.target.value.split('').map(Number);renderDigits(false)});
 $('#reinaSubmit').onclick=submit;
}
function updateFromPointer(e){const r=$('#reinaDial').getBoundingClientRect(),x=e.clientX-(r.left+r.width/2),y=e.clientY-(r.top+r.height/2);let a=Math.atan2(x,-y)*180/Math.PI;if(a<0)a+=360;digit=Math.round(a/36)%10;$('#reinaDialRing').style.transform=`rotate(${-digit*36}deg)`;msg('Number under the arrow: '+digit)}
function renderDigits(syncInput=true){const el=$('#reinaDigits');el.innerHTML='';for(let i=0;i<4;i++){const d=document.createElement('span');d.className='reina-digit';d.textContent=selected[i]===undefined?'•':'•';el.appendChild(d)}if(syncInput){const input=$('#reinaPinInput');if(input)input.value=''}$('#reinaSubmit').textContent=mode==='setup'?'Save PIN':mode==='confirm'?'Confirm PIN':'Unlock';}
function msg(t){$('#reinaLockMessage').textContent=t}
function setMode(m){mode=m;selected=[];renderDigits();$('#reinaLockSub').textContent=m==='setup'?'Create a four-digit combination':m==='confirm'?'Enter the same combination again':'Hold the dial and drag to choose each number, or type it below';$('#reinaSubmit').textContent=m==='setup'?'Save PIN':m==='confirm'?'Confirm PIN':'Unlock';$('#reinaUseTypedPin').textContent=m==='setup'?'Use PIN':m==='confirm'?'Confirm PIN':'Unlock'}
async function submit(){const typed=$('#reinaPinInput')?.value.replace(/\D/g,'').slice(0,4)||'';if(typed.length===4)selected=typed.split('').map(Number);if(selected.length!==4)return msg('Enter or select all four digits first.');const pin=selected.join('');const s=read();if(mode==='setup'){confirmFirst=pin;setMode('confirm');return msg('PIN saved temporarily. Enter it again to confirm.')}if(mode==='confirm'){if(pin!==confirmFirst){confirmFirst='';setMode('setup');return msg('PINs did not match. Create your PIN again.')}s.pinHash=await hash(pin);s.enabled=true;save(s);unlock();return}if(await hash(pin)===s.pinHash){unlock()}else{selected=[];renderDigits();msg('Incorrect combination. Try again.')}}
function unlock(){const lock=$('#lockScreen'),shell=$('#appShell');lock.classList.add('hidden');shell?.classList.remove('hidden');selected=[];renderDigits()}
function lockNow(){if(!read().enabled){$('#lockScreen').classList.add('hidden');$('#appShell')?.classList.remove('hidden');return}$('#appShell')?.classList.add('hidden');$('#lockScreen').classList.remove('hidden');selected=[];renderDigits();setMode(read().pinHash?'unlock':'setup')}
function init(){build();const s=read();if(!s.pinHash)setMode('setup');else setMode('unlock');if(s.enabled===false){$('#lockScreen').classList.add('hidden');$('#appShell')?.classList.remove('hidden')}else{$('#lockScreen').classList.remove('hidden');$('#appShell')?.classList.add('hidden')}
 const toggle=$('#reinaLockToggle');if(toggle){toggle.checked=s.enabled!==false;toggle.addEventListener('change',()=>{const q=read();q.enabled=toggle.checked;save(q);if(toggle.checked)lockNow();else{$('#lockScreen').classList.add('hidden');$('#appShell')?.classList.remove('hidden')}})}
 $('#lockNow')?.addEventListener('click',e=>{e.preventDefault();lockNow()});
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&read().enabled!==false&&document.hidden===false&&window.__reinaWasBackgrounded){lockNow()}if(document.visibilityState==='hidden')window.__reinaWasBackgrounded=true;else window.__reinaWasBackgrounded=false});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
