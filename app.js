import {EMO} from './emojis.js';
import {initializeApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getAuth,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,updateProfile,signOut,sendPasswordResetEmail,reauthenticateWithCredential,EmailAuthProvider,updatePassword,verifyBeforeUpdateEmail} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {getDatabase,ref,push,set,get,update,onValue,onChildAdded,onChildChanged,onChildRemoved,query,limitToLast,orderByChild,equalTo,onDisconnect,remove,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js";

const FBCFG={
  apiKey:"AIzaSyBJsPaZOArWDvpzEz5sPCxBaJe_Yf7eoTg",
  authDomain:"concord-cdc9c.firebaseapp.com",
  databaseURL:"https://concord-cdc9c-default-rtdb.firebaseio.com",
  projectId:"concord-cdc9c",
  storageBucket:"concord-cdc9c.firebasestorage.app",
  messagingSenderId:"663376374883",
  appId:"1:663376374883:web:7f55fe6f4bec11bea09c56"
};
const app=initializeApp(FBCFG);
const auth=getAuth(app), db=getDatabase(app);
const $=id=>document.getElementById(id);
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const ICON={
  download:'<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4"/>',
  palette:'<path d="M12 3a9 9 0 1 0 0 18c2 0 2-1.500 1.500-3s0-3 2-3H18a3 3 0 0 0 3-3c0-5-4-9-9-9z"/><path d="M7.500 11h.01M10.500 7.500h.01M15 8h.01"/>',
  link:'<path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',
  doc:'<path d="M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h8"/>',
  head:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/>',
  headoff:'<path d="M4 15v-3a8 8 0 0 1 16 0v3M3 3l18 18"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/>',
  chevd:'<path d="M6 9l6 6 6-6"/>',
  minimize:'<path d="M4 14h6v6M10 14l-7 7M20 10h-6V4M14 10l7-7"/>',
  expand:'<path d="M14 3h7v7M21 3l-7 7M10 21H3v-7M3 21l7-7"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  micoff:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3M4 4l16 16"/>',
  chat:'<path d="M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z"/>',
  phone:'<path d="M22 17v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3l2 5-2 2a15 15 0 0 0 8 8l2-2z"/>',
  voice:'<path d="M11 5 6 9H3v6h3l5 4zM15 9a4 4 0 0 1 0 6M18 6a9 9 0 0 1 0 12"/>',
  lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  pencil:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',
  users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  upload:'<path d="M12 15V3M7 8l5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
  poll:'<path d="M4 6h10M4 12h16M4 18h7"/>',
  folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M12 10v5M9.5 12.5h5"/>',
  gif:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M10.5 10.5h-2A1.5 1.5 0 0 0 7 12a1.5 1.5 0 0 0 1.5 1.5h2V12.3h-1.2M13.5 10v4M16.5 14v-4h2.5M16.5 12h2"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>',
  trend:'<path d="m22 7-8.5 8.5-5-5L2 17M16 7h6v6"/>',
  chev:'<path d="m9 18 6-6-6-6"/>',
  mic:'<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v1a7 7 0 0 1-14 0v-1M12 18v4"/>',
  smile:'<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/>',
  trash:'<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"/>',
  send:'<path d="m22 2-7 20-4-9-9-4zM22 2 11 13"/>',
  play:'<path d="M6 4v16l14-8z"/>',
  pause:'<path d="M7 4v16M17 4v16"/>',
  leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  food:'<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  car:'<path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/>',
  ball:'<circle cx="12" cy="12" r="10"/><path d="M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20M2 12h20"/>',
  sticker:'<path d="M15 3H6a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3V9Z"/><path d="M15 3v4a2 2 0 0 0 2 2h4M8 14s1.5 2 4 2 4-2 4-2"/>',
  flag:'<path d="M5 21V4h12l-2 4 2 4H5"/>',
  shield:'<path d="M12 3l8 3v6c0 4.500-3.500 7.500-8 9-4.500-1.500-8-4.500-8-9V6Z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>',
  eyeoff:'<path d="M3 3l18 18M10 6a9 9 0 0 1 11 6 12 12 0 0 1-3 4M6 8a12 12 0 0 0-3 4c2 4 5 6 9 6a10 10 0 0 0 3-.5"/>',
  ban:'<circle cx="12" cy="12" r="9"/><path d="M6 6l12 12"/>',
  bulb:'<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4"/>',
  heart:'<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
  flag:'<path d="M4 22V4M4 4c3-2 5-2 8 0s5 2 8 0v10c-3 2-5 2-8 0s-5-2-8 0"/>',
  reply:'<path d="m9 17-5-5 5-5"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/>',
  logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  at:'<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>'
};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const ib=(c,n)=>Object.assign(document.createElement('button'),{className:c,innerHTML:ic(n)});
document.querySelectorAll('[data-ic]').forEach(b=>b.innerHTML=ic(b.dataset.ic));
const colorOf=s=>{let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))%360;return `hsl(${h} 60% 62%)`};
let photos={};
const SEM_FOTO='assets/avatar.png'; // a cor de fundo vem do id da conta, então é sempre a mesma
const applyPhoto=a=>{const p=photos[a.dataset.uid];a.style.backgroundImage=`url("${p||SEM_FOTO}")`;a.style.backgroundSize='cover';a.style.backgroundPosition='center';a.style.color='transparent'};
const avatar=(name,uid)=>{const a=el('div','av',(name||'?')[0].toUpperCase());a.dataset.uid=uid||name;a.style.background=colorOf(uid||name);applyPhoto(a);return a};
// reduz a imagem no navegador e devolve base64 (data URL JPEG)
// editor de imagem: arrastar, zoom e girar. round: true = foto, 'banner' = retângulo, false = emoji
function cropImage(file,round){
  return new Promise((ok,no)=>{
    const im=new Image(),url=URL.createObjectURL(file);
    im.onerror=()=>{URL.revokeObjectURL(url);no(new Error('img'))};
    im.onload=()=>{
      URL.revokeObjectURL(url);
      const ban=round==='banner',circ=round===true,F=ban?340:240,G=ban?120:240,W=360,H=ban?200:280;let z=1,x=0,y=0,rot=0,last=null;
      const draw=(g,cx,cy,k)=>{
        const s=(round?Math.max:Math.min)(F/im.width,G/im.height)*z;
        g.save();g.translate(cx+x*k,cy+y*k);g.rotate(rot*Math.PI/2);g.drawImage(im,-im.width*s*k/2,-im.height*s*k/2,im.width*s*k,im.height*s*k);g.restore();
      };
      const wrap=el('div','crop'),card=el('div','cpc'),cv=document.createElement('canvas');cv.width=W;cv.height=H;
      const g=cv.getContext('2d');
      const paint=()=>{
        if(round){ // não deixa sobrar buraco no círculo
          const s=Math.max(F/im.width,G/im.height)*z,mx=Math.max(0,((rot%2?im.height:im.width)*s-F)/2),my=Math.max(0,((rot%2?im.width:im.height)*s-G)/2);
          x=Math.max(-mx,Math.min(mx,x));y=Math.max(-my,Math.min(my,y));
        }
        g.clearRect(0,0,W,H);draw(g,W/2,H/2,1);
        const hole=()=>circ?g.arc(W/2,H/2,F/2,0,7):g.rect((W-F)/2,(H-G)/2,F,G);
        g.fillStyle='rgba(0,0,0,.6)';g.beginPath();g.rect(0,0,W,H);hole();g.fill('evenodd');
        g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();hole();g.stroke();
      };
      cv.onpointerdown=e=>{last=e;cv.setPointerCapture(e.pointerId)};
      cv.onpointermove=e=>{if(!last)return;const k=W/cv.clientWidth;x+=(e.clientX-last.clientX)*k;y+=(e.clientY-last.clientY)*k;last=e;paint()};
      cv.onpointerup=cv.onpointercancel=()=>last=null;
      const zoom=document.createElement('input');zoom.type='range';zoom.min=round?1:.5;zoom.max=5;zoom.step=.01;zoom.value=1;zoom.setAttribute('aria-label','Zoom');
      zoom.oninput=()=>{z=+zoom.value;paint()};
      const done=v=>{document.removeEventListener('keydown',esc,true);wrap.remove();ok(v)};
      const esc=e=>{if(e.key==='Escape'){e.stopPropagation();done(null)}};
      const apply=()=>{
        const N=ban?680:round==='sticker'?320:128,M=ban?240:N,c=document.createElement('canvas');c.width=N;c.height=M;const o=c.getContext('2d');
        if(round){o.fillStyle='#fff';o.fillRect(0,0,N,M)}
        draw(o,N/2,M/2,N/F);let out=round?c.toDataURL('image/jpeg',.85):c.toDataURL('image/png');
        if(out.length>380000)out=c.toDataURL(round==='sticker'?'image/webp':'image/jpeg',.6); // webp mantém o fundo transparente
        done(out);
      };
      const tools=el('div','cpt'),acts=el('div','cpa');
      tools.append(zoom,btn('↻',()=>{rot=(rot+1)%4;paint()},'b2 sec'));tools.lastChild.title='Girar';
      acts.append(btn('Redefinir',()=>{z=1;x=y=rot=0;zoom.value=1;paint()},'lnk'),btn('Cancelar',()=>done(null),'b2 sec'),btn('Aplicar',apply,'pri'));
      card.setAttribute('role','dialog');card.append(el('h2','','Editar imagem'),cv,tools,acts);wrap.append(card);document.body.append(wrap);
      document.addEventListener('keydown',esc,true);paint();
    };
    im.src=url;
  });
}
function shrink(file,max,q,square){
  return new Promise((ok,no)=>{
    const img=new Image(),url=URL.createObjectURL(file);
    img.onload=()=>{
      URL.revokeObjectURL(url);
      let w=img.width,h=img.height,sx=0,sy=0,sw=w,sh=h;
      if(square){const m=Math.min(w,h);sx=(w-m)/2;sy=(h-m)/2;sw=sh=m;w=h=Math.min(max,m)}
      else{const k=Math.min(1,max/Math.max(w,h));w=Math.round(w*k);h=Math.round(h*k)}
      const c=document.createElement('canvas');c.width=w;c.height=h;
      const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(img,sx,sy,sw,sh,0,0,w,h);
      ok({url:c.toDataURL('image/jpeg',q),w,h});
    };
    img.onerror=()=>{URL.revokeObjectURL(url);no(new Error('img'))};
    img.src=url;
  });
}

/* ---------- Login / registro ---------- */
let reg=false,entrouAgora=false; // true quando a pessoa acabou de entrar pelo formulário
const msgs={'auth/invalid-credential':'E-mail ou senha inválidos.','auth/email-already-in-use':'Esse e-mail já está em uso.','auth/weak-password':'A senha precisa ter pelo menos 6 caracteres.','auth/invalid-email':'E-mail inválido.','auth/too-many-requests':'Muitas tentativas. Tente de novo mais tarde.','auth/operation-not-allowed':'Ative o login por e-mail/senha no Firebase.'};
const fail=e=>$('aErr').textContent=msgs[e.code]||('Erro: '+e.code);
function mode(r){
  reg=r;$('aErr').textContent='';
  $('nameWrap').classList.toggle('hidden',!r);
  $('aTitle').textContent=r?'Crie uma conta':'Bem-vindo de volta!';
  $('aSub').textContent=r?'Entre para o Concord.':'Estamos muito animados em ver você de novo!';
  $('aBtn').textContent=r?'Continuar':'Entrar';
  $('aAsk').textContent=r?'Já tem uma conta?':'Precisa de uma conta?';
  $('aSwitch').textContent=r?'Entrar':'Registre-se';
  $('forgot').classList.toggle('hidden',r);
}
$('aSwitch').onclick=()=>mode(!reg);
$('forgot').onclick=async()=>{
  const e=$('aEmail').value.trim();
  if(!e){$('aErr').textContent='Digite seu e-mail primeiro.';return}
  try{await sendPasswordResetEmail(auth,e);$('aErr').style.color='#7fd33a';$('aErr').textContent='Enviamos um link de redefinição para o seu e-mail.'}catch(x){fail(x)}
};
$('authForm').onsubmit=async ev=>{
  ev.preventDefault();$('aErr').style.color='';$('aErr').textContent='';
  const em=$('aEmail').value.trim(),pw=$('aPass').value;
  try{
    if(reg){
      const name=$('aName').value.trim()||em.split('@')[0],handle=cleanUser($('aUser').value);
      if(!UN_RE.test(handle))return $('aErr').textContent='O @ deve ter de 2 a 20 caracteres: letras minúsculas, números, _ ou .';
      regBusy=true;
      const c=await createUserWithEmailAndPassword(auth,em,pw);
      await updateProfile(c.user,{displayName:name});
      await update(ref(db,'users/'+c.user.uid),{name});
      $('meName').textContent=name;$('meAv').replaceWith(Object.assign(avatar(name,c.user.uid),{id:'meAv'}));
      try{await claimUsername(handle)}catch{}
      regBusy=false;ensureUsername(); // se o @ já existir, pede outro
    }else{entrouAgora=true;await signInWithEmailAndPassword(auth,em,pw)}
  }catch(x){regBusy=false;fail(x)}
};
// desliga a presença e os bots enquanto ainda há login; depois de sair, o banco recusa
async function sair(){
  await leaveCall();
  stopBots();stop('conn');
  if(me){const pr=ref(db,'presence/'+me.uid);try{await onDisconnect(pr).cancel();await set(pr,'offline')}catch{}}
  await signOut(auth);
}
$('logout').onclick=sair;
$('meSt').onclick=e=>{e.stopPropagation();statusView()};
$('me').onclick=e=>{if(e.target.closest('#meAv,.nm')&&!e.target.closest('#meSt'))profileView(me.uid)};

/* ---------- Estado ---------- */
let inviteParam=new URLSearchParams(location.search).get('convite');
let me=null,cur={sid:null,cid:null},un={srv:null,ch:null,mem:null,msg:null},pres={},members={},last=null,msgList=[],replyTo=null,ownerUid=null,pendImg=null;
const stop=k=>{if(un[k]){un[k]();un[k]=null}};

const ST={online:['Online','Disponível'],idle:['Ausente','Você parece estar fora'],dnd:['Não perturbe','Sem notificações'],offline:['Offline','Você aparece offline para todos']};
const stOf=v=>v===true?'online':(ST[v]?v:'offline'),stCls=st=>st==='offline'?'off':st;
let myStatus='online';
const paintMe=()=>{document.body.dataset.st=myStatus;paintMyCs();if(me)watchCs(me.uid)};
async function setStatus(st){
  myStatus=st;paintMe();closeModal();
  try{await set(ref(db,'presence/'+me.uid),st);await update(ref(db,'users/'+me.uid),{status:st})}catch{}
}
function statusView(){
  setTimeout(()=>{const box=ov.querySelector('.stl');if(!box)return;const b=el('button','opt',' Definir status personalizado');b.insertAdjacentHTML('afterbegin',ic('chat'));b.onclick=customView;box.append(b)});
  const d=view('<div class="pad"><h2>Definir status</h2><p>Escolha como você aparece para os outros.</p><div class="stl"></div></div>');
  for(const k of Object.keys(ST)){
    const b=el('button','opt'+(k===myStatus?' on':''));
    b.innerHTML=`<span class="sdot ${stCls(k)}"></span><span class="stt">${ST[k][0]}<small>${ST[k][1]}</small></span>`;
    b.onclick=()=>setStatus(k);d.querySelector('.stl').append(b);
  }
  showModal(d);
}
const UN_RE=/^[a-z0-9_.]{2,20}$/,cleanUser=v=>v.trim().replace(/^@/,'').toLowerCase();
let regBusy=false,myUser='',friendList={},reqList={},dmList={};
async function claimUsername(h){
  const u=auth.currentUser;
  try{await set(ref(db,'usernames/'+h),u.uid)}catch{throw 'Esse @ já está em uso.'}
  await update(ref(db,'users/'+u.uid),{username:h});myUser=h;
}
async function ensureUsername(){
  let v;try{v=(await get(ref(db,'users/'+auth.currentUser.uid+'/username'))).val()}catch{return}
  if(v){myUser=v;return}
  const d=view(`<div class="pad"><h2>Escolha seu @</h2><p>Seu @ é único: é com ele que seus amigos te encontram. Use letras minúsculas, números, _ ou .</p>
    <label class="lb" for="mIn">Nome de usuário</label><div class="at"><b>@</b><input id="mIn" maxlength="20" autocomplete="off" autocapitalize="none"></div><div class="err"></div></div>
    <div class="foot2"><span></span><button class="b2 pri" id="mOk">Salvar</button></div>`);
  const inp=d.querySelector('#mIn');
  inp.value=(auth.currentUser.displayName||'').toLowerCase().replace(/[^a-z0-9_.]/g,'').slice(0,20);
  const go=async()=>{
    const h=cleanUser(inp.value);
    if(!UN_RE.test(h))return say(d,'Use de 2 a 20 caracteres: letras minúsculas, números, _ ou .');
    try{await claimUsername(h);closeModal()}catch(e){say(d,typeof e==='string'?e:'Não foi possível salvar.')}
  };
  d.querySelector('#mOk').onclick=go;enter(inp,go);
  showModal(d);lockModal=true;d.parentNode.querySelector('.x')?.remove();
}
/* tira a tela de carregamento quando o app já desenhou o lugar certo */
let carregou=false;
/* três notinhas subindo, geradas na hora (sem arquivo de áudio) */
function somEntrada(){
  try{
    const ac=new (window.AudioContext||window.webkitAudioContext)();
    // o navegador só libera som depois de um clique; sem isso, fica quieto
    if(ac.state!=='running'){ac.close();return}
    [523,659,784].forEach((f,i)=>{
      const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.09;
      o.frequency.value=f;g.gain.setValueAtTime(0,t);
      g.gain.linearRampToValueAtTime(.12,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.35);
      o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.36);
    });
    setTimeout(()=>ac.close(),800);
  }catch{}
}
function fimCarregar(){
  if(carregou)return;carregou=true;
  const t0=Date.now();
  (function espera(){
    const pronto=!me||cur.home||cur.cid||cur.dm;
    if(!pronto&&Date.now()-t0<4000)return setTimeout(espera,100);
    setTimeout(()=>{const s=$('splash');if(s){s.classList.add('sumir');if(me)somEntrada();setTimeout(()=>s.remove(),700)}},Math.max(250,1800-performance.now())); // a abertura dura pelo menos 1,8 s
  })();
}
onAuthStateChanged(auth,u=>{
  if(u&&!me&&carregou)somEntrada(); // entrou pela tela de login
  me=u;
  $('auth').classList.toggle('hidden',!!u);
  $('app').classList.toggle('hidden',!u);
  if(!u){stopBots();tagStop();['srv','ch','mem','msg','dm','fr','rq'].forEach(stop);friendList={};reqList={};myUser='';cur={sid:null,cid:null};fimCarregar();return}
  const name=u.displayName||u.email.split('@')[0];
  $('meName').textContent=name;
  $('meAv').replaceWith(Object.assign(avatar(name,u.uid),{id:'meAv'}));
  $('meAv').insertAdjacentHTML('beforeend','<span class="dot"></span>');
  update(ref(db,'users/'+u.uid),{name,createdAt:Date.parse(u.metadata.creationTime)||Date.now()}).catch(()=>{});
  if(!regBusy)ensureUsername();
  startBots();
  voltar=P.last?.[u.uid]||null;voltando=false;
  stop('fr');un.fr=onValue(ref(db,'friends/'+u.uid),s=>{friendList=s.val()||{};if(cur.home)drawDms()});
  stop('rq');un.rq=onValue(ref(db,'friendRequests/'+u.uid),s=>{reqList=s.val()||{};document.body.dataset.req=Object.keys(reqList).length;if(cur.home)drawDms()});
  // presença
  const pr=ref(db,'presence/'+u.uid);
  get(ref(db,'users/'+u.uid+'/status')).then(v=>v.val()).catch(()=>null).then(v=>{
    myStatus=ST[v]?v:'online';paintMe();
    stop('conn');un.conn=onValue(ref(db,'.info/connected'),s=>{if(s.val()&&me&&me.uid===u.uid){onDisconnect(pr).set('offline');set(pr,myStatus)}});
  });
  onValue(ref(db,'presence'),s=>{pres=s.val()||{};drawMembers();if(cur.home&&!document.activeElement?.classList.contains('dmfind'))drawDms()});
  onValue(ref(db,'avatars'),s=>{photos=s.val()||{};document.querySelectorAll('.av[data-uid]').forEach(applyPhoto)});
  // servidores
  stop('srv');
  un.srv=onValue(ref(db,'userServers/'+u.uid),s=>{
    const list=s.val()||{};srvList=list;syncSrv(list);drawServers(list);
    if(voltando)return;
    const padrao=l=>{if(!l[cur.sid]&&!cur.home){const first=Object.keys(l)[0];first?pickServer(first,l[first].name):goHome()}};
    if(voltar){
      const k=voltar;voltar=null;voltando=true;
      restaurar(k,list).then(ok=>{voltando=false;if(!ok&&me)padrao(srvList);fimCarregar()});
    }else{padrao(list);fimCarregar()}
  });
  if(inviteParam){const k=inviteParam;inviteParam=null;history.replaceState(null,'',location.pathname);inviteModal(k)}
});

/* ---------- Servidores ---------- */
let srvList={},srvMeta={},srvUn={},chMeta={},imgCache={};
const loadImg=async id=>{if(imgCache[id])return imgCache[id];const v=(await get(ref(db,'images/'+id))).val();if(v)imgCache[id]=v;return v};
// só o dono grava: resumo das permissões que as regras do Firebase conseguem conferir
function staffSync(sid){
  const m=srvMeta[sid];if(!m||!me||m.owner!==me.uid)return;
  const up={},K={server:'manage_server',channels:'manage_channels',roles:'manage_roles',messages:'manage_messages',slow:'ignore_slow',kick:'kick',ban:'ban',timeout:'timeout'};
  for(const u of new Set([...Object.keys(m.members||{}),...Object.keys(m.staff||{})])){
    const old=(m.staff||{})[u]||{};
    for(const [k,p] of Object.entries(K)){
      const v=!!(m.members||{})[u]&&permIn(sid,u,p);
      if(v!==!!old[k])up['servers/'+sid+'/staff/'+u+'/'+k]=v||null;
    }
  }
  if(Object.keys(up).length)update(ref(db),up).catch(()=>{});
}
function syncSrv(list){
  for(const id of Object.keys(srvUn))if(!list[id]){srvUn[id]();delete srvUn[id];delete srvMeta[id];delete chMeta[id]}
  for(const id of Object.keys(list))if(!srvUn[id]){const a=onValue(ref(db,'servers/'+id),sn=>{
    if(!sn.exists()){remove(ref(db,'userServers/'+me.uid+'/'+id)).catch(()=>{});return} // servidor excluído
    srvMeta[id]=sn.val();indexaImgs(id);staffSync(id);accSync(id);drawServers(srvList);if(cur.sid===id){srvHead();refreshChans()}
  });
    const b=onValue(ref(db,'channels/'+id),c=>{chMeta[id]=c.val()||{};accSync(id)},()=>{});
    srvUn[id]=()=>{a();b()};
  }
}
const srvRep=ib('hidden','flag');srvRep.id='srvRep';srvRep.title='Denunciar servidor';srvRep.setAttribute('aria-label','Denunciar servidor');
srvRep.onclick=()=>denunciar('servidor',cur.sid,srvMeta[cur.sid]?.name);$('sname').append(srvRep);
function srvHead(){const m=srvMeta[cur.sid];if(!m)return;$('sTitle').textContent=m.name;srvRep.classList.toggle('hidden',m.owner===me.uid);$('srvSet').classList.toggle('hidden',!(m.owner===me.uid||permIn(cur.sid,me.uid,'manage_server')||permIn(cur.sid,me.uid,'manage_roles')));$('invite').classList.toggle('hidden',!permIn(cur.sid,me.uid,'invite'));$('srvLeave').classList.toggle('hidden',m.owner===me.uid)}
function paintSrv(b,sid,nm){
  const m=srvMeta[sid]||{};b.textContent=nm.slice(0,2).toUpperCase();b.style.backgroundImage='';
  if(m.icon)loadImg(m.icon).then(u=>{if(u&&b.isConnected){b.style.backgroundImage='url("'+u+'")';b.textContent=''}}).catch(()=>{});
}
function drawServers(list){
  const nav=$('servers');nav.innerHTML='';
  const hb=el('button','sv home'+(cur.home?' on':''));hb.id='homeBtn';hb.title='Mensagens diretas';
  hb.onclick=()=>{if(!cur.home)goHome()};nav.append(hb,el('div','sep'));
  for(const [sid,s] of Object.entries(list)){
    const nm=(srvMeta[sid]||{}).name||s.name,b=el('button','sv'+(sid===cur.sid?' on':''));
    b.title=nm;b.onclick=()=>pickServer(sid,nm);paintSrv(b,sid,nm);nav.append(b);
  }
  nav.append(el('div','sep'));
  const add=ib('sv add','plus');add.title='Adicionar um servidor';add.onclick=chooseView;
  nav.append(add);
}
/* ---------- Janelas (modais) ---------- */
const myName=()=>me.displayName||me.email.split('@')[0];
const ov=$('ov');
function showModal(node){
  ov.innerHTML='';const m=el('div','md');
  const x=ib('x','x');x.setAttribute('aria-label','Fechar');x.onclick=closeModal;
  m.append(x,node);ov.append(m);ov.classList.remove('hidden');
  const i=m.querySelector('input');if(i){i.focus();i.select()}
}
let lockModal=false;
function closeModal(){lockModal=false;ov.classList.add('hidden');ov.innerHTML=''}
// confirmação que só libera depois de digitar o nome (ex.: excluir servidor)
function askType(title,msg,word,okLabel){
  return new Promise(res=>{
    const d=view(`<div class="pad"><h2></h2><p></p><label class="lb" for="aTy">Digite o nome para confirmar</label><input id="aTy" autocomplete="off" spellcheck="false"></div><div class="foot2"><button class="b2 lnk" id="aNo">Cancelar</button><button class="b2 pri" id="aOk" disabled></button></div>`);
    d.querySelector('h2').textContent=title;d.querySelector('p').textContent=msg;
    const inp=d.querySelector('#aTy'),ok=d.querySelector('#aOk');
    inp.placeholder=word;ok.textContent=okLabel||'Excluir';ok.style.background='var(--err)';ok.style.color='#fff';
    const match=()=>inp.value.trim()===word.trim();
    inp.oninput=()=>{ok.disabled=!match()};
    const go=()=>{if(!match())return;closeModal();res(true)};
    inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}};
    d.querySelector('#aNo').onclick=()=>{closeModal();res(false)};ok.onclick=go;showModal(d);
  });
}
// confirmação própria do app (substitui o confirm() do navegador)
function ask(msg,okLabel){
  return new Promise(res=>{
    const d=view(`<div class="pad"><h2>Confirmar</h2><p></p></div><div class="foot2"><button class="b2 lnk" id="aNo">Cancelar</button><button class="b2 pri" id="aOk"></button></div>`);
    d.querySelector('p').textContent=msg;
    const ok=d.querySelector('#aOk');ok.textContent=okLabel||'OK';ok.style.background='var(--err)';ok.style.color='#fff';
    d.querySelector('#aNo').onclick=()=>{closeModal();res(false)};
    ok.onclick=()=>{closeModal();res(true)};
    showModal(d);
  });
}
// ---------- CELULAR: menus laterais (servidores/canais e membros) ----------
const appEl=$('app'),isMob=()=>matchMedia('(max-width:700px)').matches,isTab=()=>matchMedia('(max-width:900px)').matches;
const setNav=o=>{appEl.classList.toggle('nav-open',o);if(o)appEl.classList.remove('mem-open')};
const setMem=o=>{appEl.classList.toggle('mem-open',o);if(o)appEl.classList.remove('nav-open')};
$('navBtn').onclick=()=>setNav(!appEl.classList.contains('nav-open'));
$('memBtn').onclick=()=>setMem(!appEl.classList.contains('mem-open'));
$('scrim').onclick=()=>{setNav(false);setMem(false)};
$('chans').addEventListener('click',e=>{if(isMob()&&e.target.closest('.ch'))setNav(false)});
if(isMob())setNav(true); // abre no menu de canais, como o Discord
let tx=0,ty=0;
document.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
document.addEventListener('touchend',e=>{
  if(!ov.classList.contains('hidden')||appEl.classList.contains('hidden'))return;
  const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;
  if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.5)return;
  const n=appEl.classList.contains('nav-open'),m=appEl.classList.contains('mem-open');
  if(dx>0){if(m)setMem(false);else if(isMob()&&!n)setNav(true)}
  else{if(n)setNav(false);else if(!m&&isTab())setMem(true)}
},{passive:true});
ov.onmousedown=e=>{if(e.target===ov&&!lockModal)closeModal()};
addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
const view=h=>{const d=el('div');d.innerHTML=h;return d};
const say=(d,t)=>d.querySelector('.err').textContent=t;
const enter=(inp,fn)=>inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();fn()}};

function chooseView(){
  const d=view(`<div class="pad"><h2>Criar seu servidor</h2><p>Seu servidor é onde você e seus amigos se reúnem. Crie o seu e comece a interagir.</p>
    <button class="opt" id="oCreate"><span class="ic">${ic('plus')}</span>Criar o meu<span class="arr">${ic('chev')}</span></button>
    <button class="opt" id="oJoin" style="margin-top:8px"><span class="ic">${ic('users')}</span>Tenho um convite<span class="arr">${ic('chev')}</span></button></div>`);
  d.querySelector('#oCreate').onclick=createView;d.querySelector('#oJoin').onclick=joinView;
  showModal(d);
}
// aceita o link inteiro (…?convite=código) ou só o código
function inviteCode(t){
  t=(t||'').trim();if(!t)return null;
  try{const k=new URL(t).searchParams.get('convite');if(k&&KEY.test(k))return k}catch{}
  const m=t.match(/[?&]convite=([-\w]{10,})/);if(m)return m[1];
  return KEY.test(t)?t:null;
}
function joinView(){
  const d=view(`<div class="pad"><h2>Entrar em um servidor</h2><p>Cole abaixo o link ou o código do convite que você recebeu.</p>
    <label class="lb" for="mIn">Link do convite</label><input id="mIn" autocomplete="off" spellcheck="false" placeholder="${location.origin+location.pathname}?convite=abc123xyz0"><div class="err"></div></div>
    <div class="foot2"><button class="b2 lnk" id="mBack">Voltar</button><button class="b2 pri" id="mOk">Entrar</button></div>`);
  const inp=d.querySelector('#mIn'),ok=d.querySelector('#mOk');
  const go=async()=>{
    const code=inviteCode(inp.value);if(!code)return say(d,'Cole um link ou código de convite válido.');
    ok.disabled=true;say(d,'');
    try{
      const inv=await resolveInvite(code),s=await get(ref(db,'servers/'+inv.sid));
      if(!s.exists()){ok.disabled=false;return say(d,'Este convite é inválido ou não existe mais.')}
      const v=s.val();
      if(v.members&&v.members[me.uid]){closeModal();return pickServer(inv.sid,v.name,inv.cid)}
      await joinServer(inv.sid,inv);
    }catch{ok.disabled=false;say(d,'Não foi possível entrar. Tente de novo.')}
  };
  d.querySelector('#mBack').onclick=chooseView;ok.onclick=go;enter(inp,go);
  showModal(d);setTimeout(()=>inp.focus(),0);
}
function createView(){
  const d=view(`<div class="pad"><h2>Personalize seu servidor</h2><p>Dê uma personalidade ao seu novo servidor escolhendo um nome.</p>
    <label class="lb" for="mIn">Nome do servidor</label><input id="mIn" maxlength="32"><div class="err"></div></div>
    <div class="foot2"><button class="b2 lnk" id="mBack">Voltar</button><button class="b2 pri" id="mOk">Criar</button></div>`);
  const inp=d.querySelector('#mIn');inp.value='Servidor de '+myName();
  const go=async()=>{
    const name=inp.value.trim();if(!name)return say(d,'Dê um nome ao servidor.');
    try{await createServer(name)}catch{say(d,'Não foi possível criar. Confira as regras do banco de dados.')}
  };
  d.querySelector('#mBack').onclick=chooseView;d.querySelector('#mOk').onclick=go;enter(inp,go);
  showModal(d);
}
/* ---------- Conexões: só links colados pela pessoa (não verificados) ---------- */
const ICONS={"YouTube": "data:image/png;base64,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", "Instagram": "data:image/png;base64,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", "TikTok": "data:image/png;base64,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", "GitHub": "data:image/png;base64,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", "Twitch": "data:image/png;base64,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", "Spotify": "data:image/png;base64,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", "Steam": "data:image/png;base64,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", "Roblox": "data:image/png;base64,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", "X": "data:image/png;base64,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"};
const SITES={'youtube.com':'YouTube','youtu.be':'YouTube','instagram.com':'Instagram','tiktok.com':'TikTok','github.com':'GitHub','twitch.tv':'Twitch','x.com':'X','twitter.com':'X','open.spotify.com':'Spotify','steamcommunity.com':'Steam','roblox.com':'Roblox'};
function safeLink(t){
  t=String(t||'').trim();if(!t||t.length>200)return null;
  try{const x=new URL(/^[a-z][a-z0-9+.-]*:/i.test(t)?t:'https://'+t);return x.protocol==='https:'&&x.hostname.includes('.')&&!x.username?x.href:null}catch{return null}
}
// nome de usuário: só o que vem do próprio link, pra ninguém inventar
function userOf(x){
  const dec=t=>{try{return decodeURIComponent(t)}catch{return t}};
  const host=x.hostname.replace(/^www\./,''),p=x.pathname.split('/').filter(Boolean),site=SITES[host];
  if(site==='Spotify'||site==='Roblox')return'';
  if(site==='Steam')return p[0]==='id'&&p[1]?dec(p[1]):'';
  if(site==='YouTube'&&p[0]==='channel')return'';
  const n=['c','user','in'].includes(p[0])?p[1]:p[0];
  return n?dec(n).replace(/^@/,''):'';
}
const ROBLOX_API='https://roblox-nome.reidodesenho382.workers.dev'; // Worker que devolve o nome do Roblox
const rbxNames={};
function robloxName(x,e){
  const id=x.pathname.match(/\/users\/(\d+)/)?.[1];if(!ROBLOX_API||!id)return;
  rbxNames[id]=rbxNames[id]||fetch(ROBLOX_API+'?id='+id).then(r=>r.ok?r.json():null).then(j=>j?.name||'').catch(()=>'');
  rbxNames[id].then(n=>{if(n)e.textContent=n;else delete rbxNames[id]});
}
function linkList(links){
  const box=el('div','plinks');
  for(const l of (Array.isArray(links)?links:[]).slice(0,9)){
    const href=safeLink(l);if(!href)continue;
    const x=new URL(href),host=x.hostname.replace(/^www\./,''),a=el('a','');
    // mostra o domínio de verdade, para ninguém disfarçar um link
    const ico=ICONS[SITES[host]];if(ico){const i=new Image();i.src=ico;i.alt='';i.className='cico';a.append(i)}
    a.append(el('b','',SITES[host]||host),el('small','',SITES[host]?userOf(x)||'Ver perfil':host+(x.pathname==='/'?'':x.pathname)));
    a.title=href.split('#nome=')[0];
    if(SITES[host]==='Roblox')robloxName(x,a.querySelector('small'));
    a.href=href.split('#nome=')[0];a.target='_blank';a.rel='noopener noreferrer';box.append(a);
  }
  if(!box.firstChild)return null;
  const w=el('div','');w.append(el('h4','','Conexões'),box);return w;
}
// "Selecione uma imagem": arquivo (com recorte) ou GIF do Klipy
function choosePhoto(done,canRemove){
  const wrap=el('div','crop'),card=el('div','cpc'),body=el('div','');
  const close=()=>{document.removeEventListener('keydown',esc,true);wrap.remove()};
  const esc=e=>{if(e.key==='Escape'&&!document.querySelector('.crop~.crop')){e.stopPropagation();close()}};
  const x=btn('✕',close,'b2 lnk'),head=el('div','selh');x.setAttribute('aria-label','Fechar');head.append(el('h2','','Selecione uma imagem'),x);
  const fi=document.createElement('input');fi.type='file';fi.accept='image/*';fi.hidden=true;
  fi.onchange=async()=>{const f=fi.files[0];fi.value='';if(!f)return;try{const v=await cropImage(f,true);if(v){done(v);close()}}catch{toast('Não foi possível ler essa imagem.')}};
  const grid=el('div','sel'),up=el('button','selc'),gf=el('button','selc'),mos=el('span','selm');up.type=gf.type='button';
  up.append(el('b','','🖼️'),el('span','','Enviar imagem'));up.onclick=()=>fi.click();
  gf.append(mos,el('b','selg','GIF'),el('span','','Escolher GIF'));
  klipy('',1,8).then(r=>r.items.slice(0,4).forEach(g=>{const i=new Image();i.src=g.p;i.alt='';mos.append(i)})).catch(()=>{});
  gf.onclick=()=>{
    const q=document.createElement('input'),list=el('div','selgifs');q.placeholder='Buscar no KLIPY';q.className='selq';q.setAttribute('aria-label','Buscar GIF');
    let n=0,t;
    const load=async()=>{
      const my=++n;list.textContent='Carregando…';
      try{
        const r=await klipy(q.value.trim(),1,24);if(my!==n)return;
        list.replaceChildren();if(!r.items.length)list.textContent='Nenhum GIF encontrado.';
        for(const g of r.items){
          const b=el('button',''),i=new Image();b.type='button';i.src=g.p;i.alt=g.t||'GIF';b.append(i);
          b.onclick=()=>{done(okKlipy(g.p)?g.p:g.u);close()};list.append(b);
        }
      }catch{if(my===n)list.textContent='Não foi possível carregar os GIFs.'}
    };
    q.oninput=()=>{clearTimeout(t);t=setTimeout(load,350)};
    body.replaceChildren(q,list);q.focus();load();
  };
  grid.append(up,gf);body.append(grid);
  if(canRemove)body.append(btn('Remover foto',()=>{done(null);close()},'b2 lnk'));
  card.setAttribute('role','dialog');card.append(head,body,fi);wrap.append(card);document.body.append(wrap);
  document.addEventListener('keydown',esc,true);
}
function paintBanner(node,color,id){
  if(!node)return;
  node.style.backgroundColor=/^#[0-9a-f]{6}$/i.test(color)?color:'';node.style.backgroundImage='';
  if(id)loadImg(id).then(v=>{if(v&&v.startsWith('data:image/'))node.style.backgroundImage=`url("${v}")`}).catch(()=>{});
}
async function profileView(uid){
  const isMe=uid===me.uid;let u={};
  try{u=(await get(ref(db,'users/'+uid))).val()||{};if(!u.name){const bt=(await get(ref(db,'bots/'+uid))).val();if(bt)u={...bt,bot:true}}}catch{}
  let name=isMe?myName():(u.name||'Usuário'),bio=u.bio||'',links=Array.isArray(u.links)?u.links:[],bColor=u.bannerColor||'',bImg=u.banner||'';
  const since=isMe&&me.metadata.creationTime?Date.parse(me.metadata.creationTime):u.createdAt;
  const d=view(`<div class="pbanner"></div><div class="pbody"><div class="pav"></div><div class="pname"></div><div class="puser"></div><div class="pst"></div><div class="pact"></div>
    <div class="pcard"><h4>Sobre mim</h4><div class="pbio"></div><h4>Membro desde</h4><div class="psince"></div></div><div class="phint"></div><div class="pfoot"></div></div>`);
  const av=avatar(name,uid);av.classList.add('big');d.querySelector('.pav').append(av);
  const bal=el('div','bubble');if(isMe){bal.dataset.add='1';bal.onclick=customView;bal.classList.add('lk')}
  d.querySelector('.pav').after(decoCs(bal,uid));
  const nm=deco(d.querySelector('.pname'),uid),bo=d.querySelector('.pbio'),act=d.querySelector('.pact'),hint=d.querySelector('.phint'),foot=d.querySelector('.pfoot');
  const dot=el('span','dot '+stCls(stOf(pres[uid])));av.append(dot); // bolinha de status no avatar
  d.querySelector('.psince').textContent=since?new Date(since).toLocaleDateString('pt-BR',{day:'numeric',month:'long',year:'numeric'}):'—';

  const show=()=>{ // modo visualização
    d.querySelector('.pside')?.remove();d.classList.remove('pedit');d.parentElement?.classList.remove('wide');
    paintBanner(d.querySelector('.pbanner'),bColor,bImg);
    d.querySelector('.ptags')?.remove();d.querySelector('.pconn')?.remove();d.querySelector('.avpen')?.remove();
    const lk=u.bot?null:linkList(links);if(lk){lk.className='pconn';d.querySelector('.pcard').append(lk)}
    nm.textContent=name;nm.append(u.bot?botTag():tagEl(uid));
    bo.textContent=bio||(isMe?'Você ainda não escreveu nada. Clique em Editar perfil.':'Nenhuma descrição.');
    bo.classList.toggle('nil',!bio);
    act.innerHTML='';foot.innerHTML='';hint.textContent='';applyPhoto(av);
    d.querySelector('.puser').textContent=(isMe?myUser:u.username)?'@'+(isMe?myUser:u.username):'';
    if(isMe){const b=el('button','b2 pri','Editar perfil');b.onclick=edit;act.append(b)}
    else if(relacao(uid)==='block'){hint.textContent='Você bloqueou esta pessoa.'}
    else if(u.bot){hint.textContent='Este é um bot.'}
    else if(friendList[uid]){const b=el('button','b2 pri','Enviar mensagem');b.onclick=()=>openDm({uid,name}).catch(()=>{});act.append(b)}
    else{const b=el('button','b2 pri','Adicionar amigo');b.onclick=async()=>{
      try{const r=await requestTo(uid);b.textContent=r==='accepted'?'Amigos':'Pedido enviado';b.disabled=true}catch(e){hint.textContent=typeof e==='string'?e:'Não foi possível enviar o pedido.'}};act.append(b)}
    d.querySelectorAll('.idbtn').forEach(x=>x.remove());
    const idb=el('button','idbtn','ID');idb.type='button';idb.title='Copiar ID';idb.setAttribute('aria-label','Copiar ID');
    idb.onclick=()=>navigator.clipboard.writeText(uid).then(()=>toast('ID copiado.')).catch(()=>prompt('Copie o ID:',uid));
    d.querySelector('.pbanner').append(idb);
    if(!isMe){
      const den=ib('idbtn den','flag');den.type='button';den.title='Denunciar perfil';den.setAttribute('aria-label','Denunciar perfil');
      den.onclick=()=>denunciar('perfil',uid,name);d.querySelector('.pbanner').append(den);
      botoesRelacao(d.querySelector('.pbanner'),uid,show);
    }

  };
  const edit=()=>{ // modo edição
    let photo; // undefined = sem mudança, null = remover, texto = nova foto
    const ni=document.createElement('input'),bi=document.createElement('textarea');
    ni.className=bi.className='ei';ni.maxLength=24;bi.maxLength=190;ni.value=name;bi.value=bio;
    ni.setAttribute('aria-label','Nome de exibição');bi.setAttribute('aria-label','Sobre mim');
    nm.textContent='';nm.append(ni);bo.textContent='';bo.classList.remove('nil');bo.append(bi);
    act.innerHTML='';foot.innerHTML='';hint.textContent='';
    const preview=url=>{av.style.backgroundImage=`url("${url||SEM_FOTO}")`;av.style.color='transparent'};
    const pen=el('button','avpen','✎');pen.type='button';pen.setAttribute('aria-label','Mudar foto');
    pen.onclick=()=>choosePhoto(v=>{photo=v;preview(v)},!!photos[uid]||!!photo);
    d.querySelector('.pav').append(pen);
    // painel lateral: cor da faixa e banner
    let color=bColor,banId=bImg,banData=null;
    const bn=d.querySelector('.pbanner'),side=el('div','pside'),cor=document.createElement('input');
    cor.type='color';cor.value=/^#[0-9a-f]{6}$/i.test(color)?color:'#5865f2';cor.setAttribute('aria-label','Cor da faixa');
    cor.oninput=()=>{color=cor.value;bn.style.backgroundColor=color};
    const up=el('button','b2 sec','Carregar banner'),del=el('button','b2 lnk','Remover banner'),bf=document.createElement('input');
    bf.type='file';bf.accept='image/*';bf.hidden=true;up.type=del.type='button';up.onclick=()=>bf.click();
    bf.onchange=async()=>{
      const f=bf.files[0];bf.value='';if(!f)return;
      try{const v=await cropImage(f,'banner');if(v){banData=v;bn.style.backgroundImage=`url("${v}")`}}catch{hint.textContent='Não foi possível ler essa imagem.'}
    };
    del.onclick=()=>{banData=null;banId='';bn.style.backgroundImage=''};
    side.append(el('h4','','Cor da faixa'),cor,el('h4','','Banner'),up,del,bf);
    let ns=null; // só é gravado ao clicar em Salvar
    if(isMe){
      const bt=el('button','nsbtn'),pv=el('span','nprev',name);bt.type='button';
      bt.append(el('b','','Estilo do nome exibido'),el('small','','Fonte, efeito e cor'),pv);
      styleEl(pv,nameStyles[uid]||{});
      bt.onclick=()=>styleMenu(name,ns||nameStyles[uid]||{},v=>{ns=v;styleEl(pv,v)});
      side.append(bt);
    }
    d.querySelector('.pside')?.remove();d.prepend(side);d.classList.add('pedit');d.parentElement?.classList.add('wide');
    // escolha da tag (só é gravada ao clicar em Salvar)
    let tagSid; // undefined = sem mudança
    d.querySelector('.ptags')?.remove();
    const tb=el('div','ptags'),tl=el('div','ptl');tb.append(el('h4','','Tag de servidor'),tl);act.after(tb);
    get(ref(db,'users/'+uid+'/tagSid')).then(v=>v.val()).catch(()=>null).then(atual=>{
      const head=el('button','pth'),list=el('div','ptlist');head.type='button';list.hidden=true;head.setAttribute('aria-expanded','false');
      const label=(box,g,nome)=>{const t=el('span','ptn');if(g){const ico=el('b','');ico.append(tagIco(g.e));t.append(ico,el('b','',g.t));t.append(el('small','',nome));tw(t)}else t.textContent='Nenhuma';box.replaceChildren(t)};
      const open=o=>{list.hidden=!o;head.setAttribute('aria-expanded',o);head.classList.toggle('on',o);if(o)list.scrollIntoView({block:'nearest'})};
      const opt=(sid,g,nome)=>{const b=el('button',(sid||null)===(atual||null)?'on':'');b.type='button';label(b,g,nome);
        if(b.className)label(head,g,nome);
        b.onclick=()=>{tagSid=sid;[...list.children].forEach(x=>x.classList.toggle('on',x===b));label(head,g,nome);open(false)};list.append(b)};
      opt(null);
      for(const sid of Object.keys(srvList)){const m=srvMeta[sid];if(m&&m.tag&&m.tag.t)opt(sid,m.tag,m.name)}
      if(!head.firstChild)label(head);
      head.onclick=()=>open(list.hidden);tl.append(head,list);
      if(list.children.length===1)tb.append(el('small','','Nenhum dos seus servidores tem tag. Crie uma nas configurações do servidor.'));
    });
    const cancel=el('button','b2 lnk','Cancelar'),save=el('button','b2 pri','Salvar');
    cancel.onclick=show;
    save.onclick=async()=>{
      const n=ni.value.trim(),b=bi.value.trim();
      if(!n){hint.textContent='O nome não pode ficar vazio.';return}
      save.disabled=true;
      try{
        await saveProfile(n,b);
        if(banData){const id=push(ref(db,'images')).key;await set(ref(db,'images/'+id),banData);imgCache[id]=banData;banId=id;banData=null}
        await update(ref(db,'users/'+uid),{bannerColor:color||null,banner:banId||null});bColor=color;bImg=banId;delete peerCache[uid];
        if(ns)await set(ref(db,'users/'+uid+'/nameStyle'),ns);
        if(tagSid!==undefined)await wearTag(tagSid);
        if(photo)await set(ref(db,'avatars/'+uid),photo);
        else if(photo===null)await remove(ref(db,'avatars/'+uid));
        if(photo)photos[uid]=photo;else if(photo===null)delete photos[uid];
        name=n;bio=b;show();
      }catch{save.disabled=false;hint.textContent='Não foi possível salvar. Tente de novo.'}
    };
    ni.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();save.click()}};
    bi.onkeydown=e=>{if(e.key==='Enter'&&e.ctrlKey){e.preventDefault();save.click()}};
    foot.append(cancel,save);ni.focus();ni.select();
  };
  show();showModal(d);
}
async function saveProfile(name,bio){
  const changed=name!==myName();
  if(changed)await updateProfile(me,{displayName:name});
  await update(ref(db,'users/'+me.uid),{name,bio});
  $('meName').textContent=name;
  $('meAv').replaceWith(Object.assign(avatar(name,me.uid),{id:'meAv'}));
  $('meAv').insertAdjacentHTML('beforeend','<span class="dot"></span>');
  if(!changed)return;
  try{ // atualiza o nome nas listas de membros e conversas
    const [sv,dm]=await Promise.all([get(ref(db,'userServers/'+me.uid)),get(ref(db,'userDms/'+me.uid))]);
    const up={};
    Object.keys(sv.val()||{}).forEach(id=>up['servers/'+id+'/members/'+me.uid+'/name']=name);
    Object.entries(dm.val()||{}).forEach(([id,x])=>{
      up['dms/'+id+'/members/'+me.uid+'/name']=name;
      if(!x.group&&x.peer)set(ref(db,'userDms/'+x.peer+'/'+id+'/name'),name).catch(()=>{});
    });
    Object.keys(friendList).forEach(f=>update(ref(db,'friends/'+f+'/'+me.uid),{name}).catch(()=>{}));
    await update(ref(db),up);
  }catch{}
}
const friendsArr=()=>Object.entries(friendList).map(([uid,v])=>({uid,name:v.name||'?'})).sort((a,b)=>a.name.localeCompare(b.name));
const loadUsers=async()=>friendsArr(); // grupos só com amigos
async function requestTo(uid){
  if(uid===me.uid)throw 'Você não pode adicionar a si mesmo.';
  if(friendList[uid])throw 'Vocês já são amigos.';
  if(reqList[uid]){await acceptRequest(uid);return 'accepted'}
  if((await get(ref(db,'users/'+uid+'/allowRequests'))).val()===false)throw 'Essa pessoa não aceita pedidos de amizade.';
  await set(ref(db,'friendRequests/'+uid+'/'+me.uid),{name:myName(),username:myUser,ts:nowTs()});
  return 'sent';
}
async function acceptRequest(uid){
  const r=reqList[uid]||{};
  await update(ref(db),{
    ['friends/'+me.uid+'/'+uid]:{name:r.name||'?',username:r.username||''},
    ['friends/'+uid+'/'+me.uid]:{name:myName(),username:myUser},
    ['friendRequests/'+me.uid+'/'+uid]:null
  });
}
function addFriendView(){
  const d=view(`<div class="pad"><h2>Adicionar amigo</h2><p>Digite o @ da pessoa para enviar um pedido de amizade.</p>
    <label class="lb" for="mIn">Nome de usuário</label><div class="at"><b>@</b><input id="mIn" maxlength="20" placeholder="usuario" autocomplete="off" autocapitalize="none"></div><div class="err"></div></div>
    <div class="foot2"><button class="b2 lnk" id="mBack">Cancelar</button><button class="b2 pri" id="mOk">Enviar pedido</button></div>`);
  const inp=d.querySelector('#mIn');
  const go=async()=>{
    const h=cleanUser(inp.value),err=d.querySelector('.err');err.classList.remove('ok2');
    if(!UN_RE.test(h))return say(d,'Digite um @ válido.');
    try{
      const uid=(await get(ref(db,'usernames/'+h))).val();
      if(!uid)return say(d,'Ninguém encontrado com esse @.');
      const r=await requestTo(uid);
      err.classList.add('ok2');say(d,r==='accepted'?'Vocês agora são amigos!':'Pedido enviado para @'+h+'.');inp.value='';
    }catch(e){say(d,typeof e==='string'?e:'Não foi possível enviar o pedido.')}
  };
  d.querySelector('#mBack').onclick=closeModal;d.querySelector('#mOk').onclick=go;enter(inp,go);
  showModal(d);
}
function groupView(){
  const d=view(`<div class="pad"><h2>Criar grupo</h2><p>Dê um nome ao grupo e escolha quem vai participar.</p>
    <label class="lb" for="gName">Nome do grupo</label><input id="gName" maxlength="32" autocomplete="off">
    <label class="lb" style="margin-top:16px">Participantes</label><div class="ulist"></div><div class="err"></div></div>
    <div class="foot2"><button class="b2 lnk" id="mBack">Voltar</button><button class="b2 pri" id="mOk">Criar grupo</button></div>`);
  const list=d.querySelector('.ulist'),sel=new Set();let all=[];
  d.querySelector('#gName').value='Grupo de '+myName();
  loadUsers().then(u=>{
    all=u;if(!u.length)list.append(el('div','uempty','Adicione amigos para criar um grupo.'));
    for(const x of u){
      const r=el('label','urow'),c=document.createElement('input');c.type='checkbox';
      c.onchange=()=>c.checked?sel.add(x.uid):sel.delete(x.uid);
      r.append(c,avatar(x.name,x.uid),el('span','',x.name));list.append(r);
    }
  }).catch(()=>say(d,'Não foi possível carregar as pessoas.'));
  d.querySelector('#mBack').onclick=closeModal;
  d.querySelector('#mOk').onclick=async()=>{
    const name=d.querySelector('#gName').value.trim();
    if(!name)return say(d,'Dê um nome ao grupo.');
    if(!sel.size)return say(d,'Escolha pelo menos uma pessoa.');
    try{await createGroup(name,all.filter(u=>sel.has(u.uid)))}catch{say(d,'Não foi possível criar o grupo.')}
  };
  showModal(d);
}
function channelView(cat){
  const d=view(`<div class="pad"><h2>Criar canal</h2><label class="lb" for="mType">Tipo de canal</label><select id="mType"><option value="text" selected>Canal de texto</option><option value="voice">Canal de voz</option></select>
    <label class="lb" for="mIn">Nome do canal</label><input id="mIn" maxlength="32" placeholder="novo-canal" autocomplete="off"><div class="err"></div></div>
    <div class="foot2"><button class="b2 lnk" id="mBack">Cancelar</button><button class="b2 pri" id="mOk">Criar canal</button></div>`);
  const inp=d.querySelector('#mIn');
  const go=async()=>{
    const name=inp.value.trim().toLowerCase().replace(/\s+/g,'-');if(!name)return say(d,'Dê um nome ao canal.');
    try{await set(push(ref(db,'channels/'+cur.sid)),{name,pos:9999,...(d.querySelector('#mType').value==='voice'?{type:'voice'}:{}),...(typeof cat==='string'&&cat?{cat}:{})});closeModal()}catch{say(d,'Não foi possível criar o canal.')}
  };
  d.querySelector('#mBack').onclick=closeModal;d.querySelector('#mOk').onclick=go;enter(inp,go);
  showModal(d);
}
async function inviteView(){
  const sid=cur.sid;
  if(!sid||!permIn(sid,me.uid,'invite'))return toast('Você não tem permissão para criar convites.');
  const m=srvMeta[sid]||{},R=rolesOf(sid);
  const canRole=m.owner===me.uid||permIn(sid,me.uid,'manage_roles');
  const chs=Object.entries(lastChs).filter(([id,c])=>permIn(sid,me.uid,'view',c)).sort(byPos);
  const d=view(`<div class="pad"><h2></h2><p>Escolha o canal de entrada${canRole?' e o cargo':''} e envie para seus amigos ou copie o link.</p>
    <div class="irow${canRole?'':' one'}"><div><label class="lb" for="ivCh">Canal de entrada</label><select id="ivCh"></select></div>
    <div id="ivRb"><label class="lb" for="ivRole">Cargo ao entrar</label><select id="ivRole"></select></div></div>
    <label class="lb" for="ivQ">Enviar para</label><input id="ivQ" placeholder="Buscar amigos e conversas" autocomplete="off">
    <div class="ulist ivl"></div>
    <label class="lb" for="mIn" style="margin-top:16px">Ou copie o link</label>
    <div class="copy"><input id="mIn" readonly placeholder="O link aparece aqui"><button class="b2 pri" id="mCp">Copiar link</button></div><div class="err"></div></div>`);
  d.querySelector('h2').textContent='Convidar para '+(m.name||'o servidor');
  const chSel=d.querySelector('#ivCh'),roleSel=d.querySelector('#ivRole'),inp=d.querySelector('#mIn'),cp=d.querySelector('#mCp'),list=d.querySelector('.ivl'),q=d.querySelector('#ivQ');
  const opt=(v,t)=>{const o=el('option','',t);o.value=v;return o};
  if(!chs.length)chSel.append(opt('','Primeiro canal disponível'));
  chs.forEach(([id,c])=>chSel.append(opt(id,'# '+c.name)));
  if(cur.cid&&chs.some(x=>x[0]===cur.cid))chSel.value=cur.cid;
  if(canRole){roleSel.append(opt('','Nenhum cargo'));rolePos(R).forEach(id=>roleSel.append(opt(id,R[id].name||'Cargo')))}
  else d.querySelector('#ivRb').remove();

  // o convite só é criado no banco quando a pessoa copia ou envia; mudar canal/cargo gera um convite novo
  let code=null,pending=null;
  const reset=()=>{code=null;inp.value='';cp.textContent='Copiar link'};
  chSel.onchange=reset;roleSel.onchange=reset;
  const getCode=()=>{
    if(code)return Promise.resolve(code);
    if(pending)return pending;
    const o={sid,by:me.uid,ts:nowTs()};
    if(chSel.value)o.cid=chSel.value;
    if(canRole&&roleSel.value)o.role=roleSel.value;
    const k=push(ref(db,'invites')).key;
    return pending=set(ref(db,'invites/'+k),o).then(()=>{code=k;return k}).finally(()=>{pending=null});
  };
  const noInvite=()=>say(d,'Não foi possível criar o convite. Confira as regras do banco de dados (nó "invites").');
  cp.onclick=async()=>{
    d.querySelector('.err').textContent='';
    let c;try{c=await getCode()}catch{return noInvite()}
    const link=linkOf(c);inp.value=link;
    try{await navigator.clipboard.writeText(link);cp.textContent='Copiado!'}
    catch{inp.select();say(d,'Selecione e copie o link manualmente.')}
  };

  const sendTo=async(t,b)=>{
    d.querySelector('.err').textContent='';b.disabled=true;b.textContent='Enviando…';
    let c;try{c=await getCode()}catch{b.disabled=false;b.textContent='Enviar';return noInvite()}
    try{
      const id=t.kind==='u'?(await ensureDm({uid:t.uid,name:t.name})).id:t.id;
      await set(push(ref(db,'dmMessages/'+id)),{uid:me.uid,name:myName(),text:linkOf(c),ts:nowTs()});
      b.textContent='Enviado';b.classList.add('done');
    }catch{b.disabled=false;b.textContent='Tentar de novo'}
  };

  let targets=[];
  const draw=()=>{
    list.innerHTML='';const f=q.value.trim().toLowerCase();
    const vis=targets.filter(t=>!f||t.name.toLowerCase().includes(f));
    if(!vis.length)return list.append(el('div','uempty',targets.length?'Ninguém encontrado.':'Adicione amigos ou crie um grupo para enviar convites.'));
    for(const t of vis){
      const r=el('div','urow'),inSrv=t.kind==='u'&&members&&members[t.uid];
      r.append(avatar(t.name,t.kind==='u'?t.uid:t.id),el('span','nm',t.name));
      if(inSrv)r.append(el('small','','Já está no servidor'));
      else{const b=el('button','b2 sec','Enviar');b.onclick=()=>sendTo(t,b);r.append(b)}
      list.append(r);
    }
  };
  q.oninput=draw;
  list.append(el('div','uempty','Carregando…'));
  showModal(d);
  let dms=dmList;try{dms=(await get(ref(db,'userDms/'+me.uid))).val()||dmList}catch{}
  const ts=id=>(dms[id]||{}).ts||0;
  targets=[
    ...friendsArr().map(f=>{const id=[me.uid,f.uid].sort().join('_');return{kind:'u',uid:f.uid,name:f.name,id,ts:ts(id)}}),
    ...Object.entries(dms).filter(([,x])=>x.group).map(([id,x])=>({kind:'g',id,name:x.name||'Grupo',ts:x.ts||0}))
  ].sort((a,b)=>b.ts-a.ts||a.name.localeCompare(b.name));
  draw();
}

/* ---------- Criar / entrar ---------- */
async function createServer(name){
  const sid=push(ref(db,'servers')).key,cid=push(ref(db,'channels/'+sid)).key;
  await update(ref(db),{
    ['servers/'+sid]:{name,owner:me.uid,members:{[me.uid]:{name:myName()}}},
    ['channels/'+sid+'/'+cid]:{name:'geral'},
    ['userServers/'+me.uid+'/'+sid]:{name}
  });
  closeModal();pickServer(sid,name);
}
async function joinServer(sid,inv={}){
  if(!inv.code){toast('Este link antigo não vale mais. Peça um convite novo.');throw 'inv'}
  const s=await get(ref(db,'servers/'+sid+'/name'));
  if(!s.exists())throw 'nf';
  if((await get(ref(db,'serverBans/'+sid+'/'+me.uid))).exists()){toast('Você foi banido deste servidor.');throw 'ban'}
  await update(ref(db),{['servers/'+sid+'/members/'+me.uid]:{name:myName(),inv:inv.code},['userServers/'+me.uid+'/'+sid]:{name:s.val()}});
  let roleFail=false;
  if(inv.role){ // o cargo do convite é aplicado depois da entrada; se falhar, a pessoa continua no servidor
    try{
      const r=await get(ref(db,'servers/'+sid+'/roles/'+inv.role+'/name')),rb=await get(ref(db,'servers/'+sid+'/roles/'+inv.role+'/bot'));
      if(r.exists()&&!rb.exists())await update(ref(db),{['servers/'+sid+'/members/'+me.uid+'/roles/'+inv.role]:true});
    }catch{roleFail=true}
  }
  closeModal();pickServer(sid,s.val(),inv.cid);
  if(roleFail)toast('Você entrou, mas o cargo do convite não pôde ser aplicado.');
}
$('invite').onclick=inviteView;
/* ---------- Mensagens diretas ---------- */
function goHome(){
  ['ch','mem','msg','dm'].forEach(stop);cur={sid:null,cid:null,dm:null,home:true};members={};lembrar('home');
  document.querySelectorAll('.sv').forEach(b=>b.classList.toggle('on',b.id==='homeBtn'));
  $('sTitle').textContent='Mensagens diretas';srvRep.classList.add('hidden');$('invite').classList.add('hidden');$('srvSet').classList.add('hidden');$('srvLeave').classList.add('hidden');
  $('chtitle').innerHTML='';$('members').innerHTML='';$('members').classList.remove('peer');
  $('msgs').innerHTML='';$('msgIn').disabled=true;$('msgIn').placeholder='Selecione uma conversa';
  $('main').classList.remove('nochan');$('main').classList.add('friends');drawFriends();
  un.dm=onValue(ref(db,'userDms/'+me.uid),s=>drawDms(s.val()||{}));
}
let frTab='online',dmBusca='';
const onFriends=()=>cur.home&&!cur.dm;
function drawDms(list){
  if(list)dmList=list;
  if(!cur.home)return;
  const box=$('chans');box.innerHTML='';
  const achar=el('button','qsbtn','Encontre ou comece uma conversa');achar.onclick=quickSearch;
  const am=el('button','ch dm amg'+(cur.dm?'':' on'));am.innerHTML=ic('users');am.append(el('span','t','Amigos'));
  const n=Object.keys(reqList).length;if(n)am.append(el('b','nreq',String(n)));
  am.onclick=()=>{goHome();setNav(false)};
  const h=el('div','chead'),add=ib('','plus'),lista=el('div','');add.title='Criar grupo';add.onclick=groupView;h.append(el('span','','Mensagens diretas'),add);
  const draw=()=>{
    lista.replaceChildren();
    const ids=Object.keys(dmList).sort((a,b)=>(dmList[b].ts||0)-(dmList[a].ts||0));
    if(!ids.length)lista.append(el('div','empty','Nenhuma conversa.'));
    for(const id of ids){
      const d=dmList[id],b=el('button','ch dm'+(id===cur.dm?' on':'')),av=avatar(d.name,d.group?id:d.peer);b.dataset.id=id;
      if(!d.group)av.append(el('span','dot '+stCls(stOf(pres[d.peer]))));
      b.append(av,el('span','t',d.name));b.onclick=()=>pickDm(id,d);lista.append(b);
    }
  };
  box.append(achar,am,h,lista);draw();
  if(onFriends())drawFriends();
}
/* ---------- Pesquisa rápida: canais, conversas, pessoas e servidores ---------- */
/* volta pro último lugar aberto (por conta, neste navegador) */
let voltar=null,voltando=false;
function lembrar(key){if(!me)return;P.last={...P.last,[me.uid]:key};saveP()}
async function restaurar(key,list){
  const [tipo,a,b]=key.split(':'),uid=me.uid;
  const livre=()=>me&&me.uid===uid&&!cur.sid&&!cur.home; // não atropela se a pessoa já clicou em algo
  try{
    if(tipo==='home'){goHome();return true}
    if(tipo==='d'){
      const d=(await get(ref(db,'userDms/'+uid+'/'+a))).val();
      if(!livre())return true;
      if(d){openDmView(a,d);return true}
    }
    if(tipo==='c'&&list[a]){
      const m=(await get(ref(db,'servers/'+a))).val();
      if(!livre())return true;
      if(m){srvMeta[a]=srvMeta[a]||m;pickServer(a,m.name,b);return true}
    }
  }catch(e){console.warn('não deu pra voltar ao último lugar',e)}
  return false;
}
function visit(key){
  lembrar(key); // guarda os últimos lugares abertos neste navegador
  P.recent=[key,...(P.recent||[]).filter(k=>k!==key)].slice(0,6);saveP();
}
async function quickSearch(){
  if(document.getElementById('qs'))return;
  const wrap=el('div',''),card=el('div',''),q=document.createElement('input'),list=el('div','qslist');
  wrap.id='qs';q.placeholder='Aonde você gostaria de ir?';q.autocomplete='off';q.setAttribute('aria-label',q.placeholder);
  card.append(q,list,el('small','qstip','Dica: comece com @ (pessoas), # (canais) ou * (servidores) pra filtrar.'));wrap.append(card);document.body.append(wrap);
  let itens=[],sel=0,vis=[],carregando=true;
  const close=()=>wrap.remove();
  const go=it=>{close();setNav(false);Promise.resolve(it.go()).catch(()=>toast('Não foi possível abrir.'))};
  const mark=()=>{list.querySelectorAll('button').forEach((b,i)=>b.classList.toggle('on',i===sel));list.querySelector('button.on')?.scrollIntoView({block:'nearest'})};
  const draw=()=>{
    let t=q.value.trim();const tipo={'@':'p','#':'c','*':'s'}[t[0]];if(tipo)t=t.slice(1);
    const n=norm(t);list.replaceChildren();vis=[];sel=0;
    const grupo=(titulo,l)=>{
      if(!l.length)return;list.append(el('h4','',titulo));
      for(const it of l){const b=el('button','');b.type='button';b.append(it.ico(),el('span','qsn',it.nome),el('small','',it.sub||''));b.onclick=()=>go(it);list.append(b);vis.push(it)}
    };
    if(!n&&!tipo){const r=(P.recent||[]).map(k=>itens.find(i=>i.key===k)).filter(Boolean);grupo('Abertos recentemente',r)}
    const achou=itens.filter(i=>(!tipo||i.tipo===tipo)&&norm(i.nome).includes(n));
    grupo('Conversas e pessoas',achou.filter(i=>i.tipo==='p').slice(0,30));
    grupo('Canais',achou.filter(i=>i.tipo==='c').slice(0,50));
    grupo('Servidores',achou.filter(i=>i.tipo==='s'));
    if(!vis.length)list.append(el('small','qsvazio',carregando?'Carregando…':'Nada encontrado.'));
    mark();
  };
  q.oninput=draw;
  wrap.onclick=e=>{if(e.target===wrap)close()};
  wrap.onkeydown=e=>{
    if(e.key==='Escape'){e.stopPropagation();close()}
    else if((e.key==='ArrowDown'||e.key==='ArrowUp')&&vis.length){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:vis.length-1))%vis.length;mark()}
    else if(e.key==='Enter'&&e.target===q&&vis[sel]){e.preventDefault();go(vis[sel])}
  };
  q.focus();
  const icone=n=>()=>{const i=el('i','qsi');i.innerHTML=ic(n);return i};
  const gente=new Set([me.uid]);
  for(const [id,d] of Object.entries(dmList)){
    if(!d.group)gente.add(d.peer);
    itens.push({key:'d:'+id,tipo:'p',nome:d.name||'?',sub:d.group?'Grupo':'Conversa',ico:()=>avatar(d.name,d.group?id:d.peer),go:()=>openDmView(id,d)});
  }
  for(const u of friendsArr())if(!gente.has(u.uid)){gente.add(u.uid);itens.push({key:'f:'+u.uid,tipo:'p',nome:u.name,sub:'Amigo',ico:()=>avatar(u.name,u.uid),go:()=>openDm(u)})}
  const sids=Object.keys(srvList);
  for(const sid of sids){
    const m=srvMeta[sid];if(!m)continue;
    itens.push({key:'s:'+sid,tipo:'s',nome:m.name,sub:'Servidor',ico:()=>{const x=el('span','qsi');x.append(srvIcon(sid));return x},go:()=>pickServer(sid,m.name)});
    for(const [uid,v] of Object.entries(m.members||{})){
      if(gente.has(uid)||uid.startsWith('-'))continue;gente.add(uid);
      // sem amizade não dá pra mandar DM: abre o perfil, que tem o botão de adicionar
      itens.push({key:'u:'+uid,tipo:'p',nome:v.name||'?',sub:m.name,ico:()=>avatar(v.name,uid),go:()=>profileView(uid)});
    }
  }
  draw();
  await Promise.all(sids.map(async sid=>{
    const m=srvMeta[sid];if(!m)return;
    try{
      const chs=(await get(ref(db,'channels/'+sid))).val()||{};
      let acc={};try{acc=(await get(ref(db,'access/'+sid))).val()||{}}catch{}
      for(const [cid,c] of Object.entries(chs)){
        if(c.priv===true&&m.owner!==me.uid&&acc[cid]?.[me.uid]!==true)continue;
        itens.push({key:'c:'+sid+':'+cid,tipo:'c',nome:c.name||'?',sub:m.name,ico:icone(c.type==='voice'?'voice':'chat'),go:()=>{
          voiceChat=null;
          if(cur.sid===sid&&un.ch)pickChannel(cid,c.name);else pickServer(sid,m.name,cid);
        }});
      }
    }catch{}
  }));
  carregando=false;if(wrap.isConnected)draw();
}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&me){e.preventDefault();quickSearch()}});
function drawFriends(){
  if(!onFriends())return;
  const t=$('chtitle'),box=$('msgs');
  t.innerHTML=ic('users');t.append(el('b','','Amigos'));
  for(const [k,nome] of [['online','Online'],['todos','Todos'],['pend','Pendente']]){
    const b=el('button','ftab'+(frTab===k?' on':''),nome);b.onclick=()=>{frTab=k;drawFriends()};
    const n=Object.keys(reqList).length;if(k==='pend'&&n)b.append(el('b','nreq',String(n)));t.append(b);
  }
  const add=el('button','ftab add','Adicionar amigo');add.onclick=addFriendView;t.append(add);
  box.replaceChildren();
  const vazio=txt=>box.append(el('div','frvazio',txt));
  const row=(uid,nome,sub,online)=>{
    const r=el('div','frow'),av=avatar(nome,uid),info=el('div','finfo');
    if(online!==undefined)av.append(el('span','dot '+stCls(stOf(pres[uid]))));
    info.append(el('b','',nome),el('small','',sub));r.append(av,info);box.append(r);return r;
  };
  if(frTab==='pend'){
    const rs=Object.entries(reqList);if(!rs.length)return vazio('Não há pedidos pendentes.');
    for(const [uid,r] of rs){
      const ok=ib('rqb ok','check'),no=ib('rqb','x');ok.title='Aceitar';no.title='Recusar';
      ok.onclick=()=>acceptRequest(uid).catch(()=>{});no.onclick=()=>remove(ref(db,'friendRequests/'+me.uid+'/'+uid)).catch(()=>{});
      row(uid,r.name,'@'+(r.username||'')).append(ok,no);
    }
    return;
  }
  const fs=friendsArr().filter(u=>frTab==='todos'||stOf(pres[u.uid])!=='offline');
  if(!fs.length)return vazio(frTab==='todos'?'Você ainda não tem amigos. Use "Adicionar amigo".':'Não há amigos online no momento. Volte mais tarde!');
  for(const u of fs){
    const r=row(u.uid,u.name,'@'+(friendList[u.uid]?.username||''),true),msg=ib('rqb','chat');msg.title='Conversar';
    r.onclick=()=>openDm(u).catch(()=>toast('Não foi possível abrir a conversa.'));r.append(msg);
  }
}
function pickDm(id,d){
  stop('msg');stop('mem');cur.dm=id;$('main').classList.remove('friends','nochan');visit('d:'+id);
  document.querySelector('.ch.amg')?.classList.remove('on');
  document.querySelectorAll('.ch.dm').forEach(b=>b.classList.toggle('on',b.dataset.id===id));
  un.mem=onValue(ref(db,'dms/'+id+'/members'),s=>{members=s.val()||{};drawMembers()});
  last=null;msgList=[];clearReply();clearPend();loadOwner();
  const t=$('chtitle');t.innerHTML='';t.append(Object.assign(el('i'),{innerHTML:ic(d.group?'users':'at')}),document.createTextNode(d.name));
  const box=$('msgs');box.innerHTML='';
  const e=el('div','empty');e.id='emptyMsg';
  e.append(el('h2','',d.group?'Bem-vindo ao grupo '+d.name:'Conversa com '+d.name),el('div','','Este é o começo da conversa. Mande a primeira mensagem!'));box.append(e);
  const inp=$('msgIn');inp.disabled=false;inp.placeholder=d.group?'Conversar em '+d.name:'Conversar com '+d.name;if(!matchMedia('(pointer:coarse)').matches)inp.focus();
  un.msg=listenMsgs(query(ref(db,'dmMessages/'+id),limitToLast(100)));
}
function openDmView(id,d){if(!cur.home)goHome();pickDm(id,d)}
async function ensureDm(u){
  const id=[me.uid,u.uid].sort().join('_'),ts=Date.now();
  let d=(await get(ref(db,'userDms/'+me.uid+'/'+id))).val();
  if(!d){
    d={group:false,name:u.name,peer:u.uid,ts};
    await update(ref(db),{
      ['dms/'+id]:{group:false,members:{[me.uid]:{name:myName()},[u.uid]:{name:u.name}}},
      ['userDms/'+me.uid+'/'+id]:d,
      ['userDms/'+u.uid+'/'+id]:{group:false,name:myName(),peer:me.uid,ts}
    });
  }
  return {id,d};
}
async function openDm(u){const {id,d}=await ensureDm(u);closeModal();openDmView(id,d)}
async function createGroup(name,people){
  const id=push(ref(db,'dms')).key,ts=Date.now(),mem={[me.uid]:{name:myName()}},up={};
  people.forEach(x=>mem[x.uid]={name:x.name});
  up['dms/'+id]={group:true,name,owner:me.uid,members:mem};
  Object.keys(mem).forEach(u=>up['userDms/'+u+'/'+id]={group:true,name,ts});
  await update(ref(db),up);
  closeModal();openDmView(id,{group:true,name,ts});
}
let pendCh=null;
function pickServer(sid,name,cid){$('main').classList.remove('friends');
  if(cur.sid===sid&&un.ch){if(cid&&lastChs[cid])pickChannel(cid,lastChs[cid].name);return}
  pendCh=cid||null;
  stop('ch');stop('mem');stop('msg');stop('dm');cur={sid,cid:null};lastChs={};
  $('main').classList.remove('nochan');$('msgs').innerHTML='';$('chtitle').innerHTML='';msgList=[];
  $('sTitle').textContent=name;$('invite').classList.remove('hidden');srvHead();
  document.querySelectorAll('.sv').forEach(b=>b.classList.toggle('on',b.title===name));
  un.ch=onValue(ref(db,'channels/'+sid),s=>{
    const chs=s.val()||{};drawChannels(chs);
    cur.loaded=true;
    if(pendCh){const k=pendCh;pendCh=null;if(canSee(k))return pickChannel(k,chs[k].name)}
    fixChan();
  });
  un.mem=onValue(ref(db,'servers/'+sid+'/members'),s=>{members=s.val()||{};drawMembers()});
}

/* ---------- Canais ---------- */
const canSee=id=>!!lastChs[id]&&(permIn(cur.sid,me.uid,'view',lastChs[id])||permIn(cur.sid,me.uid,'manage_channels'));
// canal apagado ou sem acesso: vai pra outro; se não sobrar nenhum, limpa a tela
function fixChan(){
  if(!cur.sid||cur.home||!cur.loaded||canSee(cur.cid))return;
  const f=Object.entries(lastChs).sort(byPos).find(([id])=>canSee(id));
  if(f)return pickChannel(f[0],f[1].name);
  stop('msg');cur.cid=null;last=null;msgList=[];clearReply();clearPend();
  $('chtitle').innerHTML='';$('main').classList.add('nochan');
  const e=el('div','nochanmsg');
  e.append(el('h2','','Sem canais de texto'),el('p','','Você se vê em um lugar estranho. Você não tem acesso a nenhum canal de texto, ou não há nenhum neste servidor.'));
  $('msgs').replaceChildren(e);paintCall();
}
function drawChannels(chs){
  lastChs=chs||{};const box=$('chans'),sid=cur.sid;box.innerHTML='';
  const ti=$('chtitle').querySelector('i');if(ti&&!cur.dm&&lastChs[cur.cid])ti.replaceWith(chIc(lastChs[cur.cid]));
  const cats=(srvMeta[sid]||{}).cats||{},mc=permIn(sid,me.uid,'manage_channels'),{L,order}=layoutOf(lastChs,cats);
  const h=el('div','chead');h.append(el('span','','Canais'));
  if(mc){const bt=el('div','cb'),ac=ib('','folder'),add=ib('','plus');ac.title='Criar categoria';ac.onclick=catView;add.title='Criar canal';add.onclick=()=>channelView('');bt.append(ac,add);h.append(bt)}
  box.append(h);
  const vis=id=>mc||permIn(sid,me.uid,'view',lastChs[id]);
  const cog=(kind,id)=>{const g=el('span','cog');g.innerHTML=ic('settings');g.title=kind==='cat'?'Editar categoria':'Editar canal';g.onclick=e=>{e.stopPropagation();kind==='cat'?permView(sid,kind,id):chanSettings(sid,id)};return g};
  const row=id=>{const c=lastChs[id],b=el('button','ch'+(id===cur.cid?' on':''));b.dataset.cid=id;b.append(chIc(c),document.createTextNode(c.name));if(mc)b.append(cog('ch',id));b.onclick=()=>{voiceChat=null;pickChannel(id,c.name)};if(c.type==='voice'){const q=el('span','vchat');q.innerHTML=ic('chat');q.title='Abrir chat';q.onclick=e=>{e.stopPropagation();voiceChat=id;pickChannel(id,c.name);setNav(false)};b.append(q)}return b};
  const g0=el('div','kg');g0.dataset.cat='';L[''].filter(vis).forEach(id=>g0.append(row(id)));box.append(g0);
  for(const k of order){
    const ids=L[k].filter(vis);if(!ids.length&&!mc)continue;
    const hd=el('div','kh'+(colCats.has(k)?' col':''));hd.dataset.cat=k;hd.append(el('i','','▾'),el('span','',cats[k].name||'Categoria'));
    if(mc){const a=ib('cadd','plus');a.title='Criar canal nesta categoria';a.onclick=e=>{e.stopPropagation();channelView(k)};hd.append(a,cog('cat',k))}
    hd.onclick=()=>{colCats.has(k)?colCats.delete(k):colCats.add(k);drawChannels(lastChs)};
    box.append(hd);
    if(!colCats.has(k)){const g=el('div','kg');g.dataset.cat=k;ids.forEach(id=>g.append(row(id)));box.append(g)}
  }
  tw(box);tw($('chtitle'));
}
function pickChannel(cid,name){$('main').classList.remove('friends','nochan');visit('c:'+cur.sid+':'+cid);
  stop('msg');cur.cid=cid;last=null;msgList=[];clearReply();clearPend();loadOwner();
  document.querySelectorAll('.ch').forEach(b=>b.classList.toggle('on',b.dataset.cid===cid));
  const t=$('chtitle');t.innerHTML='';t.append(chIc(lastChs[cid]),document.createTextNode(name));tw(t);
  const box=$('msgs');box.innerHTML='';
  const e=el('div','empty');e.id='emptyMsg';e.append(el('h2','','Bem-vindo ao #'+name),el('div','','Este é o começo do canal. Mande a primeira mensagem!'));box.append(e);tw(e);
  const inp=$('msgIn');slowUI();if(!inp.disabled&&!matchMedia('(pointer:coarse)').matches)inp.focus();
  const sid=cur.sid,pararMsgs=listenMsgs(query(ref(db,'messages/'+sid+'/'+cid),limitToLast(100)));
  efDb={};meuCastigo=0;let volta=null;
  const pararEf=onValue(query(ref(db,'ephemeral/'+me.uid+'/'+sid+'/'+cid),limitToLast(10)),v=>{efDb=v.val()||{};pintaEfemeras()},()=>{});
  const pararCast=onValue(ref(db,'serverTimeouts/'+sid+'/'+me.uid),v=>{meuCastigo=+v.val()||0;clearTimeout(volta);if(meuCastigo>nowTs())volta=setTimeout(applyChanPerm,Math.min(meuCastigo-nowTs()+500,2e9));slowUI()},()=>{});
  un.msg=()=>{pararMsgs();pararEf();pararCast();clearTimeout(volta);meuCastigo=0;efDb={}};
  paintCall();
}

/* ---------- Convite por link ---------- */
const KEY=/^[-\w]{10,}$/;
const linkOf=code=>location.origin+location.pathname+'?convite='+code;
// código novo (invites/<código>) ou link antigo (id do servidor)
async function resolveInvite(code){
  try{const s=await get(ref(db,'invites/'+code));if(s.exists()){const v=s.val();return{code,sid:v.sid,cid:v.cid||null,role:v.role||null}}}catch{}
  return{sid:code,cid:null,role:null};
}

// extrai {id,start,short} de links do YouTube (watch, youtu.be, shorts, embed, live)
function ytInfo(u){
  try{
    const x=new URL(u),h=x.hostname.replace(/^(www|m|music)\./,'');let id=null,short=false;
    if(h==='youtu.be')id=x.pathname.slice(1).split('/')[0];
    else if(h==='youtube.com'||h==='youtube-nocookie.com'){
      const m=x.pathname.match(/^\/(shorts|embed|live|v)\/([\w-]{11})/);
      if(m){id=m[2];short=m[1]==='shorts'}
      else if(x.pathname==='/watch')id=x.searchParams.get('v');
    }
    if(!id||!/^[\w-]{11}$/.test(id))return null;
    let start=0;const t=x.searchParams.get('t')||x.searchParams.get('start');
    if(t){const m=t.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);if(m)start=(+m[1]||0)*3600+(+m[2]||0)*60+(+m[3]||0)}
    return {id,start,short,url:'https://www.youtube.com/watch?v='+id+(start?'&t='+start+'s':'')};
  }catch{return null}
}
const ytMeta=new Map(); // id -> Promise<{title,author_name}|null>
function ytFetchMeta(v){
  if(!ytMeta.has(v.id)){
    const u=encodeURIComponent('https://www.youtube.com/watch?v='+v.id);
    const tryUrl=x=>fetch(x).then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{if(!j.title)throw 0;return j});
    ytMeta.set(v.id,tryUrl('https://www.youtube.com/oembed?format=json&url='+u).catch(()=>tryUrl('https://noembed.com/embed?url='+u)).catch(()=>null));
  }
  return ytMeta.get(v.id);
}
/* ---------- Incorporações de outros sites ---------- */
// só monta o player de sites conhecidos; o endereço do iframe é sempre construído aqui
function embInfo(link,host){
  let u;try{u=new URL(link)}catch{return null}
  if(u.protocol!=='https:')return null;
  const h=u.hostname.replace(/^(www|m)\./,''),p=u.pathname;let x;
  const f=(nome,src,alt,larg)=>({tipo:'iframe',nome,src,alt,larg});
  if(h==='open.spotify.com'&&(x=p.match(/^\/(?:intl-[a-z-]+\/)?(track|album|playlist|artist|episode|show)\/(\w+)/i)))return f('Spotify',`https://open.spotify.com/embed/${x[1]}/${x[2]}`,x[1]==='track'||x[1]==='episode'?152:352);
  if(h==='vimeo.com'&&(x=p.match(/^\/(\d+)\/?$/)))return f('Vimeo',`https://player.vimeo.com/video/${x[1]}`);
  if(h==='dailymotion.com'&&(x=p.match(/^\/video\/(\w+)/)))return f('Dailymotion',`https://geo.dailymotion.com/player.html?video=${x[1]}`);
  if(h==='streamable.com'&&(x=p.match(/^\/(\w+)\/?$/)))return f('Streamable',`https://streamable.com/e/${x[1]}`);
  if(h==='soundcloud.com'&&/^\/[\w-]+\/[\w-]+/.test(p))return f('SoundCloud',`https://w.soundcloud.com/player/?url=${encodeURIComponent('https://soundcloud.com'+p)}`,166);
  if(h==='clips.twitch.tv'&&(x=p.match(/^\/([\w-]+)/)))return f('Twitch',`https://clips.twitch.tv/embed?clip=${x[1]}&parent=${host}&autoplay=false`);
  if(h==='twitch.tv'){
    if(x=p.match(/^\/\w+\/clip\/([\w-]+)/))return f('Twitch',`https://clips.twitch.tv/embed?clip=${x[1]}&parent=${host}&autoplay=false`);
    if(x=p.match(/^\/videos\/(\d+)/))return f('Twitch',`https://player.twitch.tv/?video=${x[1]}&parent=${host}&autoplay=false`);
    if(x=p.match(/^\/(\w{3,25})\/?$/))return f('Twitch',`https://player.twitch.tv/?channel=${x[1]}&parent=${host}&autoplay=false`);
  }
  if(h==='tiktok.com'&&(x=p.match(/^\/@[\w.-]+\/video\/(\d+)/)))return f('TikTok',`https://www.tiktok.com/embed/v2/${x[1]}`,740,325);
  if(h==='instagram.com'&&(x=p.match(/^\/(p|reel|tv)\/([\w-]+)/)))return f('Instagram',`https://www.instagram.com/${x[1]}/${x[2]}/embed`,560,400);
  if((h==='x.com'||h==='twitter.com')&&(x=p.match(/^\/\w+\/status\/(\d+)/)))return f('X',`https://platform.twitter.com/embed/Tweet.html?id=${x[1]}&theme=dark`,500,400);
  if(h==='deezer.com'&&(x=p.match(/^\/(?:[a-z]{2}\/)?(track|album|playlist)\/(\d+)/)))return f('Deezer',`https://widget.deezer.com/widget/dark/${x[1]}/${x[2]}`,x[1]==='track'?150:300);
  if(h==='music.apple.com'&&p.length>4)return f('Apple Music',`https://embed.music.apple.com${p}${u.search}`,u.searchParams.has('i')?175:450);
  if(/\.(mp4|webm)$/i.test(p))return {tipo:'video',src:u.href};
  if(/\.(mp3|ogg|wav|m4a)$/i.test(p))return {tipo:'audio',src:u.href};
  if(/\.(png|jpe?g)$/i.test(p))return {tipo:'img',src:u.href};
  return null;
}
// qualquer outro site: título, descrição e imagem vêm do serviço Microlink (cota grátis diária por visitante)
const prevMem={};let prevPausa=false;
function prevDados(link){
  return prevMem[link]||=(async()=>{
    let guardado={};try{guardado=JSON.parse(localStorage.getItem('cc_links2')||'{}')}catch{}
    if(guardado[link])return guardado[link];
    if(prevPausa)return null;
    const r=await fetch('https://api.microlink.io/?url='+encodeURIComponent(link));
    if(r.status===429){prevPausa=true;return null}
    const j=await r.json();if(j.status!=='success')return null;
    const d=j.data||{},v={site:d.publisher||'',titulo:d.title||'',desc:d.description||'',img:d.image?.type==='svg'?'':d.image?.url||''}; // sem imagem de verdade, não usa logo nem desenho de "sem imagem"
    try{guardado=JSON.parse(localStorage.getItem('cc_links2')||'{}');guardado[link]=v;
      localStorage.setItem('cc_links2',JSON.stringify(Object.fromEntries(Object.entries(guardado).slice(-150))))}catch{}
    return v;
  })().catch(()=>null);
}
// endereços típicos do desenho que os sites devolvem quando não têm imagem
const semImagem=u=>!/^https:\/\//.test(u)||/\.svg(\?|$)|no[-_]?(image|img|photo|thumb|preview)|image[-_]?not[-_]?(found|available)|placeholder|missing[-_]?image|broken[-_]?image/i.test(u);
function linkCard(link){
  const box=el('div','extemb linkcard');box.hidden=true;
  prevDados(link).then(v=>{
    if(!v||!(v.titulo||(v.img&&!semImagem(v.img))))return;
    const a=el('a','lct',String(v.titulo||link).slice(0,200));a.href=link;a.target='_blank';a.rel='noopener noreferrer';
    box.append(el('div','lcs',String(v.site).slice(0,60)),a);
    if(v.desc)box.append(el('div','lcd',String(v.desc).slice(0,300)));
    if(!semImagem(v.img)){const i=new Image();i.alt='';i.referrerPolicy='no-referrer';i.onerror=()=>{i.remove();if(!v.titulo)box.hidden=true};i.onload=()=>{if(i.naturalWidth<32||i.naturalHeight<32)i.remove()};i.onclick=()=>lightbox(v.img);i.src=v.img;box.append(i)}
    box.hidden=false;
  });
  return box;
}
function embBoxes(text){
  // links dentro de spoiler não abrem sozinhos
  const links=new Set(text.replace(/\|\|[^\n]+?\|\|/g,'').match(/https:\/\/[^\s<>|*]+/g)||[]);
  // YouTube e convites já têm cartão próprio
  return [...links].filter(l=>!ytInfo(l)&&!/[?&]convite=/.test(l)).slice(0,3).map(l=>{
    const v=embInfo(l,location.hostname);
    if(!v)return linkCard(l);
    const box=el('div','extemb');
    if(v.tipo==='iframe'){
      const i=document.createElement('iframe');
      i.setAttribute('sandbox','allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation');
      i.src=v.src;i.title=v.nome;i.loading='lazy';i.allowFullscreen=true;i.allow='encrypted-media; fullscreen; picture-in-picture';
      i.referrerPolicy='strict-origin-when-cross-origin';
      if(v.alt)i.style.height=v.alt+'px';else i.style.aspectRatio='16/9';
      if(v.larg)box.style.maxWidth=v.larg+'px';
      box.append(i);
    }else{
      const i=document.createElement(v.tipo);
      if(v.tipo!=='img'){i.controls=true;i.preload='metadata'}else{i.alt='Imagem do link';i.loading='lazy';i.referrerPolicy='no-referrer';i.onclick=()=>lightbox(v.src)}
      if(v.tipo==='img'){box.hidden=semImagem(v.src);i.onerror=()=>box.remove()} // link de imagem que não carrega some
      i.src=v.src;box.append(i);
    }
    return box;
  });
}

function ytBox(v){
  const card=el('div','emb'+(v.short?' short':'')),ep=el('div','ep','YouTube'),ea=el('div','ea'),et=el('a','et');
  et.href=v.url;et.target='_blank';et.rel='noopener noreferrer';
  const b=el('div','yt'),f=document.createElement('iframe');
  f.src='https://www.youtube-nocookie.com/embed/'+v.id+(v.start?'?start='+v.start:'');
  f.title='Vídeo do YouTube';f.loading='lazy';f.allowFullscreen=true;
  f.allow='accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  f.referrerPolicy='strict-origin-when-cross-origin';
  b.append(f);card.append(ep,ea,et,b);
  ytFetchMeta(v).then(m=>{if(m){ea.textContent=m.author_name||'';et.textContent=m.title||''}});
  return card;
}
function richText(text){
  const d=el('div','tx');let inv=null,yt=null;
  // inline: links, **negrito** e ||spoiler|| (um dentro do outro também vale)
  const inline=(str,into)=>{
    const re=/(https?:\/\/[^\s<>|*]+)|\*\*([^\n]+?)\*\*|\|\|([^\n]+?)\|\|/g;let i=0,x;
    while((x=re.exec(str))){
      if(x.index>i)into.append(document.createTextNode(str.slice(i,x.index)));
      if(x[1]){
        const a=el('a','',x[1]);a.href=x[1];into.append(a);
        if(!inv){try{const k=new URL(x[1]).searchParams.get('convite');if(k&&KEY.test(k))inv=k}catch{}}
        if(!yt)yt=ytInfo(x[1]);
      }else if(x[2]!=null){const b=el('strong');inline(x[2],b);into.append(b)}
      else{const sp=el('span','spoil');inline(x[3],sp);sp.onclick=()=>sp.classList.add('show');into.append(sp)}
      i=re.lastIndex;
    }
    if(i<str.length)into.append(document.createTextNode(str.slice(i)));
  };
  // blocos por linha: # título, ## médio, ### pequeno e -# subtítulo
  let prevInline=false;
  for(const ln of text.split('\n')){
    const h=ln.match(/^(#{1,3}) +(\S.*)$/),sb=h?null:ln.match(/^-# +(\S.*)$/);
    if(h||sb){const b=el('div',h?'h'+h[1].length:'sub');inline(h?h[2]:sb[1],b);d.append(b);prevInline=false}
    else{if(prevInline)d.append(document.createTextNode('\n'));inline(ln,d);prevInline=true}
  }
  return [d,inv,yt];
}

function inviteCard(code,head=true){
  const c=el('div','inv');
  if(head)c.append(el('div','invh','Você foi convidado para entrar em um servidor'));
  const row=el('div','invr'),ic=el('div','invic','…'),info=el('div','invi'),nm=el('b','','Carregando…'),ct=el('small','','\u00a0');
  const btn=el('button','b2 pri','Entrar');btn.disabled=true;
  info.append(nm,ct);row.append(ic,info,btn);c.append(row);
  resolveInvite(code).then(async inv=>{
    const sid=inv.sid,s=await get(ref(db,'servers/'+sid));
    if(!s.exists()){ic.textContent='?';nm.textContent='Convite inválido';ct.textContent='Este convite não existe mais.';btn.textContent='Entrar';return}
    const v=s.val(),n=Object.keys(v.members||{}).length,joined=!!(v.members&&v.members[me.uid]);
    ic.textContent=v.name.slice(0,2).toUpperCase();nm.textContent=v.name;
    const bits=[n+(n===1?' membro':' membros')];
    if(inv.cid){try{const cn=(await get(ref(db,'channels/'+sid+'/'+inv.cid+'/name'))).val();if(cn)bits.push('#'+cn)}catch{}}
    const rn=inv.role&&v.roles&&v.roles[inv.role]&&v.roles[inv.role].name;if(rn)bits.push('Cargo: '+rn);
    ct.textContent=bits.join(' · ');
    btn.textContent=joined?'Ir para o servidor':'Entrar';btn.disabled=false;
    btn.onclick=async()=>{
      btn.disabled=true;
      try{if(joined){closeModal();pickServer(sid,v.name,inv.cid)}else await joinServer(sid,inv)}
      catch{btn.disabled=false;ct.textContent='Não foi possível entrar. Tente de novo.'}
    };
  }).catch(()=>{nm.textContent='Convite indisponível';ct.textContent='Não foi possível carregar.';ic.textContent='?'});
  return c;
}
function inviteModal(code){
  if(!KEY.test(code))return;
  const d=view(`<div class="pad"><h2>Convite recebido</h2><p>Alguém chamou você para um servidor no Concord.</p><div class="slot"></div></div>`);
  d.querySelector('.slot').append(inviteCard(code,false));
  showModal(d);
}

/* ---------- Ordem e horário das mensagens ---------- */
// O relógio do aparelho pode estar errado. Usamos o horário do servidor para gravar e,
// para exibir/agrupar, o horário embutido no ID da mensagem (o ID do Firebase já é gerado
// com hora do servidor), assim mensagens antigas com relógio errado também ficam certas.
let srvOff=0;
onValue(ref(db,'.info/serverTimeOffset'),s=>{srvOff=s.val()||0});
function nowTs(){return Date.now()+srvOff}
const PUSH_CHARS='-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz';
function keyTs(id){
  if(!id||id.length<20)return 0;
  let t=0;for(let i=0;i<8;i++){const k=PUSH_CHARS.indexOf(id[i]);if(k<0)return 0;t=t*64+k}
  return t>1.4e12&&t<4.1e12?t:0;
}
const msgTime=m=>keyTs(m.id)||m.ts||Date.now();
const byKey=(a,b)=>a.id<b.id?-1:a.id>b.id?1:0;

/* ---------- Mensagens ---------- */
/* ---------- Mensagens efêmeras (só uma pessoa vê) ---------- */
let efDb={},meuCastigo=0;const efLocal={};
const castigo=()=>cur.sid&&!cur.dm&&meuCastigo>nowTs()?meuCastigo:0;
const canalAtual=()=>cur.sid+'/'+cur.cid;
function linhaEfemera(m,apagar){
  const row=el('div','m first eph'),bd=el('div','bd'),h=el('div','hd'),tx=el('div','',m.text),pe=el('small','ephpe','Só você pode ver isto. '),x=el('button','link','Ignorar mensagem');
  h.append(el('b','',m.name),...(m.bot?[botTag()]:[]));x.type='button';x.onclick=apagar;pe.append(x);
  bd.append(h,tx,pe);row.append(avatar(m.name,m.bot||'sistema'),bd);tw(tx);return row;
}
function pintaEfemeras(){
  const box=$('msgs');box.querySelectorAll('.m.eph').forEach(e=>e.remove());
  if(!cur.sid||cur.dm||!cur.cid)return;
  const k=canalAtual(),base='ephemeral/'+me.uid+'/'+k+'/';
  const todas=[...Object.entries(efDb).map(([id,m])=>[m,()=>remove(ref(db,base+id)).catch(()=>{})]),
    ...(efLocal[k]||[]).map(m=>[m,()=>{efLocal[k]=efLocal[k].filter(v=>v!==m);pintaEfemeras()}])];
  if(!todas.length)return;
  $('emptyMsg')?.remove();
  todas.sort((a,b)=>a[0].ts-b[0].ts).forEach(([m,f])=>box.append(linhaEfemera(m,f)));
  box.scrollTop=box.scrollHeight;
}
const avisoLocal=(k,text)=>{(efLocal[k]=efLocal[k]||[]).push({name:'Concord',text,ts:nowTs()});if(k===canalAtual())pintaEfemeras()};

/* ---------- Comandos padrão do servidor ---------- */
const COMANDOS={
  kick:['kick','@usuario','Expulsar usuário'],
  ban:['ban','@usuario [apagar: 1h, 24h ou 7d]','Banir usuário'],
  timeout:['timeout','@usuario duração (ex.: 10m, 2h, 1d; 0 tira)','Usuário de castigo'],
  unban:['ban','@usuario','Desbanir usuário']
};
const TEMPO={s:1e3,m:6e4,h:36e5,d:864e5};
const lerTempo=t=>{const r=/^(\d+)([smhd])$/i.exec(t||'');return r?+r[1]*TEMPO[r[2].toLowerCase()]:t==='0'?0:null};
async function acharAlvo(sid,resto){
  const membros=(srvMeta[sid]||{}).members||{},baixo=resto.toLowerCase();
  // primeiro tenta o nome de exibição (pode ter espaços); depois o @usuario
  const porNome=Object.entries(membros).filter(([,v])=>v.name&&(baixo+' ').startsWith('@'+v.name.toLowerCase()+' ')).sort((a,b)=>b[1].name.length-a[1].name.length);
  const tok=resto.split(/\s+/)[0],h=cleanUser(tok);
  if(UN_RE.test(h)){const uid=(await get(ref(db,'usernames/'+h))).val();if(uid)return {uid,nome:membros[uid]?.name||'@'+h,sobra:resto.slice(tok.length).trim()}}
  if(porNome.length===1||(porNome.length>1&&porNome[0][1].name.length>porNome[1][1].name.length)){const [uid,v]=porNome[0];return {uid,nome:v.name,sobra:resto.slice(v.name.length+1).trim()}}
  return null;
}
async function apagarRecentes(sid,uid,janelaMs){
  const desde=nowTs()-janelaMs;let n=0;
  for(const cid of Object.keys(chMeta[sid]||{})){
    try{
      const v=(await get(query(ref(db,'messages/'+sid+'/'+cid),limitToLast(100)))).val()||{};
      for(const [id,m] of Object.entries(v))if(m.uid===uid&&!m.bot&&m.ts>=desde){await remove(ref(db,'messages/'+sid+'/'+cid+'/'+id));n++}
    }catch(e){console.warn(e)}
  }
  return n;
}
async function rodarComando(raw){
  const sid=cur.sid,k=canalAtual(),diz=t=>avisoLocal(k,t);
  const [,c,resto='']=/^\/(\w+)\s*([\s\S]*)$/.exec(raw),cmd=c.toLowerCase(),perm=COMANDOS[cmd][0];
  if(!permIn(sid,me.uid,perm))return diz('Você não tem permissão para usar /'+cmd+'.');
  if(!resto)return diz('Use: /'+cmd+' '+COMANDOS[cmd][1]);
  try{
    const alvo=await acharAlvo(sid,resto);if(!alvo)return diz('Não encontrei essa pessoa. Use o @usuario dela.');
    const {uid,nome}=alvo,[arg]=alvo.sobra.split(/\s+/),srv=srvMeta[sid];
    if(cmd==='unban'){await set(ref(db,'serverBans/'+sid+'/'+uid),null);return diz(nome+' foi desbanido.')}
    if(uid===me.uid)return diz('Você não pode usar isso em você mesmo.');
    if(uid===srv.owner)return diz('Ninguém pode punir o dono do servidor.');
    if(srv.owner!==me.uid&&['kick','ban','timeout','manage_server'].some(p=>permIn(sid,uid,p)))return diz('Só o dono pode punir outro moderador.');
    const membro=!!srv.members?.[uid];
    if(cmd!=='ban'&&!membro)return diz(nome+' não está no servidor.');
    if(cmd==='timeout'){
      const ms=lerTempo(arg);
      if(ms===null||ms>28*TEMPO.d)return diz('Duração inválida. Exemplos: 10m, 2h, 1d (máximo 28d) ou 0 para tirar.');
      await set(ref(db,'serverTimeouts/'+sid+'/'+uid),ms?nowTs()+ms:null);
      return diz(ms?nome+' está de castigo por '+arg+'.':'Castigo de '+nome+' removido.');
    }
    const up={};
    if(membro){up['servers/'+sid+'/members/'+uid]=null;if(!isBot(uid))up['userServers/'+uid+'/'+sid]=null}
    if(cmd==='ban')up['serverBans/'+sid+'/'+uid]={by:me.uid,ts:serverTimestamp()};
    const janela={'1h':TEMPO.h,'24h':TEMPO.d,'7d':7*TEMPO.d}[arg];
    await update(ref(db),up);
    const n=cmd==='ban'&&janela?await apagarRecentes(sid,uid,janela):0;
    diz(nome+(cmd==='ban'?' foi banido.':' foi expulso.')+(n?' Mensagens apagadas: '+n+'.':''));
  }catch(e){console.warn(e);diz('O banco recusou. Confira as regras e se o dono do servidor já abriu o app depois de dar o cargo.')}
}
// lista de comandos que aparece ao digitar "/"
const popCmd=el('div');popCmd.id='cmdpop';popCmd.hidden=true;$('form').append(popCmd);
let cmdVez=0,cmdSel=0;
const ARGS={kick:['usuario'],ban:['usuario','apagar'],timeout:['usuario','duração'],unban:['usuario']};
const usos=()=>{try{return JSON.parse(localStorage.getItem('cc_cmds'))||{}}catch(e){return {}}};
const usarCmd=n=>{const u=usos();u[n]=(u[n]||0)+1;try{localStorage.setItem('cc_cmds',JSON.stringify(u))}catch(e){}};
const linhasCmd=()=>[...popCmd.querySelectorAll('.cmdrow')];
function marcarCmd(i){
  const l=linhasCmd();if(!l.length)return;
  cmdSel=(i+l.length)%l.length;l.forEach((e,k)=>e.classList.toggle('on',k===cmdSel));l[cmdSel].scrollIntoView({block:'nearest'});
}
function linhaCmd(c){
  const b=el('button','cmdrow'),t=el('span','cmdtx'),l=el('span','cmdl');b.type='button';
  l.append(el('b','','/'+c.nome),...c.args.map(a=>el('span','cmdarg',a)));t.append(l,el('small','',c.desc));
  b.append(c.icone(),t,el('span','cmddono',c.dono));
  b.onclick=()=>{const i=$('msgIn');usarCmd(c.nome);i.value=c.preencher;i.focus();cmdPop()};
  return b;
}
async function cmdPop(){
  const vez=++cmdVez,q=/^\/(\w*)$/.exec($('msgIn').value),sid=cur.sid;
  popCmd.innerHTML='';popCmd.hidden=true;
  if(!q||!sid||cur.dm)return;
  const busca=q[1].toLowerCase(),grupos=[];
  const bots=Object.entries((srvMeta[sid]||{}).members||{}).filter(([,v])=>v.bot);
  const dados=await Promise.all(bots.map(([id])=>get(ref(db,'bots/'+id)).then(r=>[id,r.val()]).catch(()=>[id,null])));
  if(vez!==cmdVez)return; // a pessoa já digitou outra coisa
  for(const [id,bot] of dados){
    const nome=bot?.name||'Bot',icone=()=>avatar(nome,id);
    const itens=Object.keys(bot?.cmds||{}).filter(n=>n.startsWith(busca)&&!COMANDOS[n]).sort().map(n=>({nome:n,args:[],dono:nome,icone,preencher:'/'+n,
      desc:bot.cmds[n].desc||(bot.cmds[n].eph?'Só você vê a resposta':'Comando do bot')}));
    if(itens.length)grupos.push({nome,icone,itens});
  }
  const barra=()=>el('span','cmdic','/');
  const meus=Object.entries(COMANDOS).filter(([n,[perm]])=>n.startsWith(busca)&&permIn(sid,me.uid,perm))
    .map(([n,[,,desc]])=>({nome:n,args:ARGS[n],dono:'Concord',icone:barra,desc,preencher:'/'+n+' @'}));
  if(meus.length)grupos.push({nome:'Concord',icone:barra,itens:meus});
  const u=usos(),freq=grupos.flatMap(g=>g.itens).filter(c=>u[c.nome]).sort((a,b)=>u[b.nome]-u[a.nome]).slice(0,5);
  if(freq.length)grupos.unshift({nome:'Utilizados com frequência',icone:()=>el('span','cmdrel','🕘'),itens:freq});
  if(!grupos.length)return;
  const nav=el('div','cmdnav'),lista=el('div','cmdlist');
  for(const g of grupos){
    const sec=el('div'),h=el('h4'),ir=el('button');ir.type='button';ir.title=g.nome;ir.setAttribute('aria-label',g.nome);
    h.append(g.icone(),el('span','',g.nome));sec.append(h,...g.itens.map(linhaCmd));lista.append(sec);
    ir.append(g.icone());ir.onclick=()=>sec.scrollIntoView({block:'start'});nav.append(ir);
  }
  popCmd.append(nav,lista);popCmd.hidden=false;tw(popCmd);marcarCmd(0);
}
// setas escolhem, Tab ou Enter preenchem, Esc fecha
$('form').addEventListener('keydown',e=>{
  if(popCmd.hidden)return;
  const linha=linhasCmd()[cmdSel];
  if(e.key==='ArrowDown'||e.key==='ArrowUp')marcarCmd(cmdSel+(e.key==='ArrowDown'?1:-1));
  else if(e.key==='Escape'){popCmd.hidden=true;cmdVez++}
  else if((e.key==='Tab'||(e.key==='Enter'&&!e.shiftKey&&linha?.querySelector('b').textContent!==$('msgIn').value))&&linha)linha.click();
  else return;
  e.preventDefault();e.stopPropagation();
},true);
$('msgIn').addEventListener('input',cmdPop);

function addMsg(m,quiet){
  msgList.push(m);if(m.uid===me.uid&&!quiet&&!cur.dm&&slowLeft()>0)slowUI();
  const box=$('msgs'),em=$('emptyMsg');if(em)em.remove();
  const stick=box.scrollHeight-box.scrollTop-box.clientHeight<120;
  const d=new Date(msgTime(m)),hm=d.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'});
  const grouped=!m.rp&&last&&last.uid===m.uid&&msgTime(m)-msgTime(last)<300000;
  const row=el('div','m'+(grouped?'':' first'));row.dataset.id=m.id||'';row.dataset.uid=m.bot||m.uid;
  if(m.uid!==me.uid&&(m.ev==='everyone'||(m.ev==='here'&&myStatus!=='offline')||(m.mn&&m.mn[me.uid])||(m.mr&&cur.sid&&myRoles(cur.sid,me.uid).some(r=>m.mr[r]))))row.classList.add('ment');
  const open=()=>profileView(m.bot||m.uid);
  if(grouped){row.append(el('div','sp',hm))}else{const av=avatar(m.name,m.bot||m.uid);av.classList.add('lk');av.onclick=open;row.append(av)}
  const bd=el('div','bd');
  if(m.rp){const r=el('div','rp');r.append(el('b','','@'+String(m.rp.name||'?').slice(0,40)),el('span','',String(m.rp.t||'').replace(CE,':$1:').slice(0,100)));r.onclick=()=>jumpTo(m.rp.id);bd.append(r)}
  if(!grouped){const h=el('div','hd'),nb=el('b','lk',m.name);nb.onclick=open;deco(nb,m.bot||m.uid);h.append(nb,...(m.bot||isBot(m.uid)?[botTag()]:[tagEl(m.uid)]),el('span','',d.toLocaleDateString('pt-BR')+' '+hm));bd.append(h)}
  const [tx,inv,yt]=richText(m.text||'');if(m.text){mentify(tx,m);ce(tx);bd.append(tx);tw(tx);if(onlyEmoji(m.text.replace(CE,'😀')))tx.classList.add('jumbo')}if(inv)bd.append(inviteCard(inv));if(yt)bd.append(ytBox(yt));if(m.text)bd.append(...embBoxes(m.text));if(m.img)bd.append(picBox(m));if(m.stk)bd.append(stkImg(m.stk,m.sn));if(m.gif)bd.append(gifBox(m));if(m.poll)bd.append(pollBox(m));if(m.aud)bd.append(audBox(m));
  row.append(bd);ocultar(row);
  if(m.id){
    const tb=el('div','mt'),rb=ib('','reply');rb.title='Responder';rb.onclick=e=>{e.stopPropagation();setReply(m)};for(const e of [...QR,rxRand(m.id)]){const q=el('button','qr',e);q.type='button';q.title='Reagir com '+e;q.onclick=ev=>{ev.stopPropagation();toggleRx(m,e)};tb.append(q);tw(q)}
    const ab=ib('','smile');ab.title='Adicionar reação';ab.onclick=ev=>{ev.stopPropagation();rxPicker(ab,m)};tb.append(ab);
    tb.append(rb);
    const rx=el('div','rxs');bd.append(rx);
    const drawRx=mm=>{rx.innerHTML='';for(const [e,u] of Object.entries(mm.reactions||{})){const n=Object.keys(u||{}).length;if(!n)continue;const b=el('button',u[me.uid]?'on':'');b.type='button';b.append(document.createTextNode(e),el('b','',String(n)));b.onclick=ev=>{ev.stopPropagation();toggleRx(m,e)};rx.append(b)}tw(rx)};
    rxRefresh[m.id]=drawRx;drawRx(m);
    if(m.uid!==me.uid){const fl=ib('del','flag');fl.title='Denunciar';fl.onclick=e=>{e.stopPropagation();denunciarMsg(m)};tb.append(fl)}
    if(souAdm||m.uid===me.uid||(ownerUid&&ownerUid===me.uid)||(cur.sid&&permIn(cur.sid,me.uid,'manage_messages',lastChs[cur.cid]))){const db_=ib('del','trash');db_.title='Excluir';db_.onclick=e=>{e.stopPropagation();delMsg(m)};tb.append(db_)}
    row.append(tb);
    row.onclick=e=>{if(!matchMedia('(pointer:coarse)').matches||e.target.closest('a,button,.extemb,.pic,.stk,.gifmsg,.aud,.poll,.mention,.lk,.inv,.rp'))return;document.querySelectorAll('.m.sel').forEach(x=>x!==row&&x.classList.remove('sel'));row.classList.toggle('sel')};
  }
  box.append(row);
  last=m;if(stick||m.uid===me.uid)box.scrollTop=box.scrollHeight;
  if(!quiet&&m.uid!==me.uid&&!relacao(m.bot||m.uid)&&document.hidden&&P.notif&&myStatus!=='dnd'&&Date.now()-(m.ts||0)<8000&&'Notification' in window&&Notification.permission==='granted'){try{new Notification(m.name||'Concord',{body:m.text||(m.aud?'Áudio':m.gif?'GIF':m.stk?'Figurinha':m.poll?'Enquete':'Imagem')})}catch{}}
}
$('form').onsubmit=async ev=>{
  ev.preventDefault();
  const inp=$('msgIn'),text=encodeEmojis(inp.value.trim());if((!text&&!pendImg)||!(cur.cid||cur.dm))return;
  if(!pendImg&&cur.sid&&!cur.dm&&/^\/(kick|ban|unban|timeout)(\s|$)/i.test(text)){const raw=inp.value.trim();inp.value='';growIn();cmdPop();closeMen();return rodarComando(raw)}
  const wt=slowLeft();if(wt>0)return toast('Modo lento: espere '+fmtWait(wt)+' para enviar outra mensagem.');
  if(rapidNow())return rapidModal(); // o texto continua na caixa
  const att=pendImg?pendImg.file:null,ehAudio=pendImg?.audio;
  inp.value='';clearPend();growIn();
  closeMen();if(matchMedia('(pointer:coarse)').matches)inp.focus();
  if(att)return (ehAudio?sendAudio:sendImage)(att,text.slice(0,2000));
  if(okp('gifs')&&/^https:\/\/[^\s]+\.(?:gif|webp)(?:\?[^\s]*)?$/i.test(text))return post({gif:text}).catch(()=>toast('Não foi possível enviar o GIF.'));
  await post({text:text.slice(0,2000),...mentionData(text.slice(0,2000))});
};

/* ---------- Imagens (base64 no Realtime Database) ---------- */
const msgPath=()=>cur.dm?'dmMessages/'+cur.dm:'messages/'+cur.sid+'/'+cur.cid;
/* ---------- Modo lento ---------- */
const SLOW=[[0,'Desligado'],[5,'5s'],[10,'10s'],[15,'15s'],[30,'30s'],[60,'1m'],[120,'2m'],[300,'5m'],[600,'10m'],[900,'15m'],[1800,'30m'],[3600,'1h'],[7200,'2h'],[21600,'6h']];
const slowLabel=n=>(SLOW.find(x=>x[0]===n)||[0,n+'s'])[1];
const lastSent={};
/* ---------- Aviso de mensagens muito rápidas ---------- */
const RAPID_MAX=5,RAPID_MS=5000,sentTimes=[]; // mais de 5 envios em 5 segundos aciona o aviso
// o aviso só vale em DMs e em canais SEM modo lento (com modo lento quem manda é o intervalo do canal)
const rapidOn=()=>cur.dm||!(lastChs[cur.cid]&&+lastChs[cur.cid].slow>0);
const rapidNow=()=>{if(!rapidOn())return false;const t=Date.now();while(sentTimes.length&&t-sentTimes[0]>RAPID_MS)sentTimes.shift();return sentTimes.length>=RAPID_MAX};
function rapidModal(){
  if(ov.querySelector('#rapidOk'))return; // já está na tela
  const d=view(`<div class="pad"><h2 style="text-transform:uppercase;text-align:left;margin:8px 32px 8px 8px;font-size:20px">Eita! Peraí. Segura a onda</h2><p style="text-align:left;margin:0 8px 24px">Você está enviando mensagens muito depressa!</p><button class="b2 pri" id="rapidOk" style="width:100%;height:40px">Vou me acalmar</button></div>`);
  const done=()=>{closeModal();const i=$('msgIn');if(i&&!i.disabled&&!matchMedia('(pointer:coarse)').matches)i.focus()};
  d.querySelector('#rapidOk').onclick=done;showModal(d);
  const x=ov.querySelector('.x');if(x)x.onclick=done;
  d.querySelector('#rapidOk').focus();
}
const fmtWait=ms=>{const t=Math.ceil(ms/1000);return t>=3600?Math.floor(t/3600)+'h'+(t%3600?' '+Math.ceil((t%3600)/60)+'min':''):t>=60?Math.floor(t/60)+'min'+(t%60?' '+t%60+'s':''):t+'s'};
const slowSec=()=>{ // intervalo que vale pra mim neste canal (0 = sem limite)
  if(cur.dm||!cur.sid||!cur.cid)return 0;
  const c=lastChs[cur.cid],sec=c&&+c.slow||0;
  return sec>0&&!permIn(cur.sid,me.uid,'ignore_slow')?sec:0;
};
function slowLeft(){ // quanto falta (ms) para eu poder mandar outra mensagem neste canal
  const sec=slowSec();if(!sec)return 0;
  let t=lastSent[cur.sid+'/'+cur.cid]||0;
  for(const m of msgList)if(m.uid===me.uid&&(m.ts||0)>t)t=m.ts;
  return Math.max(0,t+sec*1000+600-nowTs()); // +600ms de folga: o banco confere pelo relógio dele
}
let slowTick=null;
function slowUI(){
  clearInterval(slowTick);slowTick=null;applyChanPerm();
  if(slowLeft()>0)slowTick=setInterval(()=>{if(slowLeft()<=0){clearInterval(slowTick);slowTick=null}applyChanPerm()},1000);
}
const post=o=>{if(castigo()){toast('Você está de castigo neste servidor.');return Promise.reject(new Error('castigo'))}
  if(!canPost()){toast('Você não tem permissão para enviar mensagens aqui.');return Promise.reject(new Error('perm'))}
  const w=slowLeft();if(w>0){toast('Modo lento: espere '+fmtWait(w)+' para enviar outra mensagem.');return Promise.reject(new Error('slow'))}
  if(rapidNow()){rapidModal();return Promise.reject(new Error('rapid'))}
  if(rapidOn())sentTimes.push(Date.now());
  const rp=replyTo;if(rp){replyTo=null;hideReply()}
  const k=cur.sid&&!cur.dm?cur.sid+'/'+cur.cid:null,slow=!!slowSec();if(k)lastSent[k]=nowTs();
  if(mutado()||pena.susp>nowTs()){toast('Você não pode enviar mensagens agora.');return Promise.reject(new Error('limitado'))}
  const body={uid:me.uid,name:myName(),text:'',ts:nowTs(),...(rp?{rp}:{}),...o},r=push(ref(db,msgPath()));
  // com modo lento, a mensagem e o carimbo de hora do servidor vão juntos numa escrita só; as regras do banco conferem o intervalo
  const req=slow?update(ref(db),{[msgPath()+'/'+r.key]:body,['slowLast/'+k+'/'+me.uid]:serverTimestamp()}):set(r,body);
  return req.then(()=>{if(k)lastSent[k]=nowTs()}).catch(e=>{if(k)delete lastSent[k];if(slow&&/permission/i.test((e&&(e.code||e.message))||''))toast('Modo lento: o servidor recusou. Espere um pouco e tente de novo.');throw e})};
async function sendImage(file,caption){
  if(!file||!file.type.startsWith('image/')||!(cur.cid||cur.dm))return;
  const btn=$('attach');btn.disabled=true;
  try{
    let r=await shrink(file,1000,.78,false);
    if(r.url.length>380000)r=await shrink(file,700,.65,false);
    const id=push(ref(db,'images')).key;
    await set(ref(db,'images/'+id),r.url);
    await post({...(caption?{text:caption,...mentionData(caption)}:{}),img:id,iw:r.w,ih:r.h});
  }catch{toast('Não foi possível enviar a imagem.')}
  btn.disabled=false;
}
function picBox(m){
  const w=m.iw||300,h=m.ih||200,b=el('div','pic'),i=new Image();
  b.style.aspectRatio=w+'/'+h;b.style.width=Math.min(w,400)+'px';i.alt='imagem';b.append(i);
  get(ref(db,'images/'+m.img)).then(s=>{if(s.exists()){i.src=s.val();b.onclick=()=>lightbox(s.val())}}).catch(()=>{});
  return b;
}
function lightbox(src){
  ov.innerHTML='';const i=new Image();i.src=src;i.className='lbimg';i.onclick=closeModal;
  ov.append(i);ov.classList.remove('hidden');
}
const pickImg=document.createElement('input');pickImg.type='file';pickImg.accept='image/*,audio/*,video/*';
pickImg.onchange=()=>{stageImage(pickImg.files[0]);pickImg.value=''};
// imagem ou áudio escolhido, colado ou arrastado fica numa prévia acima da caixa de texto até enviar
const AUDIO_MAX=2e6; // 2 MB
const AUDIO_EXT={mp3:'audio/mpeg',wav:'audio/wav',ogg:'audio/ogg',m4a:'audio/mp4',aac:'audio/aac',flac:'audio/flac',opus:'audio/ogg'};
function stageImage(f){
  if(!f||!(cur.cid||cur.dm))return;
  if($('msgIn').disabled)return toast('Você não pode enviar mensagens aqui.');
  const ext=(f.name.split('.').pop()||'').toLowerCase();
  const audio=f.type.startsWith('audio/')||(!f.type&&!!AUDIO_EXT[ext]);
  if(!audio&&(f.type.startsWith('video/')||/^(mp4|mov|avi|mkv|webm)$/.test(ext)))return toast('Não tem como enviar vídeo no Concord.');
  if(!audio&&!f.type.startsWith('image/'))return toast('Só dá para enviar imagem ou áudio.');
  if(!okp('attach'))return toast('Você não tem permissão para enviar arquivos aqui.');
  if(audio&&f.size>AUDIO_MAX)return toast('Áudio muito grande. O limite é 2 MB.');
  clearPend();pendImg={file:f,url:URL.createObjectURL(f),audio};
  const bar=$('attbar'),img=bar.querySelector('img'),nome=el('span','anome',audio?'🎵 '+f.name:'');
  img.hidden=audio;if(!audio)img.src=pendImg.url;
  bar.querySelector('.ai').append(nome);tw(nome);bar.classList.add('on');
  growIn();if(!matchMedia('(pointer:coarse)').matches)$('msgIn').focus();
}
async function sendAudio(f,text){
  const destino=msgPath();
  try{
    const ext=(f.name.split('.').pop()||'').toLowerCase(),tipo=f.type||AUDIO_EXT[ext]||'audio/mpeg';
    const url=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(new Blob([f],{type:tipo}))});
    const dur=await new Promise(ok=>{const a=new Audio(),local=URL.createObjectURL(f),fim=d=>{URL.revokeObjectURL(local);ok(isFinite(d)?Math.max(1,Math.round(d)):1)};
      a.onloadedmetadata=()=>fim(a.duration);a.onerror=()=>fim(1);a.src=local});
    const id=push(ref(db,'images')).key;await set(ref(db,'images/'+id),url);
    if(destino!==msgPath())return toast('Você mudou de conversa, o áudio não foi enviado.');
    const onda=await f.arrayBuffer().then(analisarAudio).catch(()=>null);
    await post({aud:id,adur:onda?.dur||dur,...(onda?.awv?{awv:onda.awv}:{}),an:f.name.slice(0,80),...(text?{text,...mentionData(text)}:{})});
  }catch(e){console.warn(e);toast('Não foi possível enviar o áudio. Confira se publicou as regras novas.')}
}
// arrastar arquivo para o chat
const temArquivo=e=>[...(e.dataTransfer?.types||[])].includes('Files');
// a tela toda escurece e o cartão aparece no meio; soltar com Shift envia direto
let arrasto=0,telaSoltar=null;
const podeSoltar=()=>!!(cur.cid||cur.dm)&&!$('msgIn').disabled&&!$('app').inert&&S.classList.contains('hidden')&&ov.classList.contains('hidden');
const soltouFora=()=>{arrasto=0;telaSoltar?.remove();telaSoltar=null};
function mostrarSoltar(){
  if(telaSoltar)return;
  const nome=cur.dm?'@'+$('chtitle').textContent.trim().replace(/^@/,''):'#'+(lastChs[cur.cid]?.name||'canal');
  const t=el('div','soltar'),c=el('div','soltar-card'),borda=el('div','soltar-borda'),ico=new Image();
  ico.src='assets/favicon.png?v=3';ico.alt='';
  borda.append(el('h2','','Enviar para '+nome),el('p','','Você pode adicionar um comentário antes de enviar.'),el('p','','Segure Shift ao soltar para enviar direto.'));
  c.append(ico,borda);t.append(c);document.body.append(t);telaSoltar=t;tw(t);
}
document.addEventListener('dragenter',e=>{if(!temArquivo(e))return;arrasto++;if(podeSoltar())mostrarSoltar()});
document.addEventListener('dragover',e=>{if(temArquivo(e))e.preventDefault()}); // sem isso o navegador abre o arquivo
document.addEventListener('dragleave',e=>{if(temArquivo(e)&&--arrasto<=0)soltouFora()});
document.addEventListener('dragend',soltouFora);
document.addEventListener('drop',e=>{
  if(!temArquivo(e))return;
  e.preventDefault();soltouFora();
  if(!podeSoltar())return;
  const f=e.dataTransfer.files;if(!f.length)return;
  if(f.length>1)toast('Envie um arquivo por vez.');
  clearPend();stageImage(f[0]);
  if(e.shiftKey&&pendImg)$('form').requestSubmit();
});
function clearPend(){
  if(pendImg){URL.revokeObjectURL(pendImg.url);pendImg=null}
  const bar=$('attbar');if(!bar)return;
  bar.classList.remove('on');bar.querySelector('img').removeAttribute('src');bar.querySelector('.anome')?.remove();
  $('form').classList.toggle('typing',!!$('msgIn').value.trim());
}
$('attX').onclick=clearPend;
$('msgIn').onpaste=e=>{
  const f=(e.clipboardData?.files||[])[0];
  if(f){e.preventDefault();stageImage(f)}
};
// menu do +: enviar arquivo / criar enquete
const plusMenu=$('plusMenu');
function closePlus(){plusMenu.classList.remove('on')}
$('attach').onclick=()=>{
  if(!(cur.cid||cur.dm))return;
  if(plusMenu.classList.contains('on'))return closePlus();
  closePick();closeMen();plusMenu.innerHTML='';
  const mk=(icon,label,fn)=>{const b=el('button');b.type='button';b.innerHTML=ic(icon);b.append(el('span','',label));b.onclick=()=>{closePlus();fn()};plusMenu.append(b)};
  if(okp('attach'))mk('upload','Enviar um arquivo',()=>pickImg.click());
  if(okp('polls'))mk('poll','Criar enquete',pollView);
  if(okp('gifs')&&matchMedia('(pointer:coarse)').matches)mk('gif','GIF',()=>openPick('gif'));
  if(!plusMenu.children.length)return toast('Você não tem permissão para enviar isso aqui.');
  plusMenu.classList.add('on');
};
document.addEventListener('mousedown',e=>{if(!e.target.closest('#plusMenu,#attach'))closePlus()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closePlus()});

/* ---------- Enquetes ---------- */
const pollRefresh={},rxRefresh={};
/* ---------- Reações ---------- */
const QR=['❤️','👍'];
const RQ=['😂','😮','😢','🔥','🎉','😍','🤔','👏','🙏','💀','🥳','😎'];
const rxRand=id=>{let h=0;for(const c of String(id))h=(h*31+c.charCodeAt(0))>>>0;return RQ[h%RQ.length]}; // 3ª sugestão varia por mensagem
function toggleRx(m,e){
  if(cur.sid&&!permIn(cur.sid,me.uid,'react',lastChs[cur.cid]))return toast('Você não tem permissão para reagir aqui.');
  const cm=msgList.find(x=>x.id===m.id)||m,on=!!((cm.reactions||{})[e]||{})[me.uid];
  set(ref(db,msgPath()+'/'+m.id+'/reactions/'+e+'/'+me.uid),on?null:true).catch(()=>toast('Não foi possível reagir.'));
}
const rxPop=document.createElement('div');rxPop.id='rxPop';document.body.append(rxPop);
let rxBuilt=false;
const closeRx=()=>rxPop.classList.remove('on');
function filterRx(v){
  rxPop.querySelectorAll('.rb button').forEach(b=>b.style.display=!v||b.dataset.k.includes(v)?'':'none');
  rxPop.querySelectorAll('h5').forEach(h=>{h.style.display=[...h.nextElementSibling.children].some(b=>b.style.display!=='none')?'':'none'});
}
function buildRx(){
  rxPop.innerHTML='<div class="rs"><input type="search" placeholder="Buscar emoji" autocomplete="off"></div><div class="rg"></div>';
  const g=rxPop.querySelector('.rg');
  EMO.forEach(([n,list])=>{const h=el('h5','',n),b=el('div','rb');list.forEach(([e,nm,kw])=>{const x=el('button','',e);x.type='button';x.dataset.e=e;x.dataset.k=norm(nm+' '+kw);b.append(x)});g.append(h,b)});
  tw(g);
  g.onclick=ev=>{const b=ev.target.closest('button');if(!b||!rxPop.msg)return;toggleRx(rxPop.msg,b.dataset.e);closeRx()};
  rxPop.querySelector('input').oninput=ev=>filterRx(norm(ev.target.value.trim()));
}
function rxPicker(anchor,m){
  if(rxPop.classList.contains('on')&&rxPop.msg&&rxPop.msg.id===m.id)return closeRx();
  if(!rxBuilt){buildRx();rxBuilt=true}
  rxPop.msg=m;const q=rxPop.querySelector('input');q.value='';filterRx('');
  const r=anchor.getBoundingClientRect(),w=Math.min(320,innerWidth-16);
  let top=r.bottom+6;if(top+340>innerHeight)top=Math.max(8,r.top-346);
  Object.assign(rxPop.style,{width:w+'px',left:Math.min(Math.max(8,r.right-w),innerWidth-w-8)+'px',top:top+'px'});
  rxPop.classList.add('on');rxPop.querySelector('.rg').scrollTop=0;if(!isMob())q.focus();
}
document.addEventListener('mousedown',e=>{if(!e.target.closest('#rxPop,.mt'))closeRx()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeRx()});
const fmtEnd=t=>{const d=t-Date.now();if(d<=0)return'';const m=Math.round(d/60000);if(m<60)return'em '+Math.max(m,1)+' min';const h=Math.round(m/60);return h<48?'em '+h+' h':'em '+Math.round(h/24)+' dias'};
function pollBox(m){
  const p=m.poll,box=el('div','poll'),sub=el('small'),list=el('div'),foot=el('div','pll');
  box.append(el('h5','',String(p.q||'').slice(0,300)),sub,list,foot);
  let state=m;
  const draw=mm=>{
    state=mm;const votes=mm.votes||{},opts=Array.isArray(p.opts)?p.opts:[],ended=Date.now()>=(p.end||0);
    box.classList.toggle('multi',!!p.multi);
    sub.textContent=ended?'Enquete encerrada':(p.multi?'Selecione uma ou mais respostas':'Selecione uma resposta');
    const counts=opts.map(()=>0);let voters=0;
    for(const v of Object.values(votes)){let any=false;for(const [k,on] of Object.entries(v||{})){const i=+String(k).slice(1);if(on&&i>=0&&i<counts.length){counts[i]++;any=true}}if(any)voters++}
    const mine=votes[me.uid]||{};
    list.innerHTML='';
    opts.forEach((t,i)=>{
      const b=el('button','po'+(mine['o'+i]?' on':''));b.type='button';b.disabled=ended;
      const pct=voters?Math.round(counts[i]*100/voters):0,f=el('span','po-f'),c=el('span','po-c');
      f.style.width=pct+'%';c.innerHTML=ic('check');
      b.append(f,c,el('span','po-t',String(t).slice(0,60)),el('span','po-n',counts[i]+(voters?' · '+pct+'%':'')));
      b.onclick=()=>vote(i);list.append(b);
    });
    foot.textContent=voters+(voters===1?' voto':' votos')+' · '+(ended?'encerrada':'termina '+fmtEnd(p.end||0));
  };
  const vote=async i=>{
    if(Date.now()>=(p.end||0))return draw(state);
    const mine={...((state.votes||{})[me.uid]||{})},k='o'+i,had=!!mine[k];
    if(!p.multi)for(const x of Object.keys(mine))delete mine[x];
    if(p.multi)had?delete mine[k]:mine[k]=true;else if(!had)mine[k]=true;
    const empty=!Object.keys(mine).length,nv={...(state.votes||{})};
    if(empty)delete nv[me.uid];else nv[me.uid]=mine;
    draw({...state,votes:nv});
    try{await set(ref(db,msgPath()+'/'+m.id+'/votes/'+me.uid),empty?null:mine)}
    catch{toast('Não foi possível registrar o voto.');draw(msgList.find(x=>x.id===m.id)||m)}
  };
  pollRefresh[m.id]=draw;draw(m);
  const left=(p.end||0)-Date.now();if(left>0&&left<2147483000)setTimeout(()=>draw(state),left+500);
  return box;
}
function pollView(){
  if(!(cur.cid||cur.dm)||!okp('polls'))return;
  const d=view(`<div class="pad"><h2>Criar enquete</h2>
    <label class="lb" for="pQ">Pergunta</label><input id="pQ" maxlength="300" autocomplete="off" placeholder="Qual é a sua pergunta?">
    <label class="lb" style="margin-top:16px">Respostas</label><div id="pOpts"></div>
    <button type="button" class="b2 sec" id="pAdd" style="margin-top:8px">Adicionar resposta</button>
    <label class="lb" for="pDur" style="margin-top:16px">Duração</label>
    <select id="pDur"><option value="1">1 hora</option><option value="4">4 horas</option><option value="8">8 horas</option><option value="24" selected>24 horas</option><option value="72">3 dias</option><option value="168">1 semana</option></select>
    <div class="prow"><span>Permitir várias respostas</span><span id="pMulti"></span></div>
    <div class="err"></div></div>
    <div class="foot2"><button class="b2 lnk" id="pBack">Cancelar</button><button class="b2 pri" id="pOk">Publicar</button></div>`);
  const box=d.querySelector('#pOpts'),add=d.querySelector('#pAdd');let multi=false;
  d.querySelector('#pMulti').append(sw(false,v=>multi=v));
  const rows=()=>[...box.querySelectorAll('.orow')];
  const fix=()=>{rows().forEach((r,i)=>{r.querySelector('input').placeholder='Resposta '+(i+1);r.querySelector('button').style.visibility=rows().length>2?'visible':'hidden'});add.style.display=rows().length>=10?'none':''};
  const addRow=()=>{
    const r=el('div','orow'),i=document.createElement('input'),x=ib('','x');
    i.maxLength=55;i.autocomplete='off';x.type='button';x.title='Remover';x.onclick=()=>{r.remove();fix()};
    r.append(i,x);box.append(r);fix();return i;
  };
  addRow();addRow();add.onclick=()=>addRow().focus();
  const go=async()=>{
    const q=d.querySelector('#pQ').value.trim();
    const opts=rows().map(r=>r.querySelector('input').value.trim()).filter(Boolean);
    if(!q)return say(d,'Escreva a pergunta da enquete.');
    if(opts.length<2)return say(d,'Adicione pelo menos 2 respostas.');
    const end=Date.now()+(+d.querySelector('#pDur').value)*3600000;
    try{await post({poll:{q:q.slice(0,300),opts:opts.slice(0,10).map(o=>o.slice(0,55)),multi,end}});closeModal()}
    catch{say(d,'Não foi possível criar a enquete.')}
  };
  d.querySelector('#pBack').onclick=closeModal;d.querySelector('#pOk').onclick=go;enter(d.querySelector('#pQ'),go);
  showModal(d);
}

/* ---------- Tags de servidor ---------- */
let userTag={},srvTag={},tagMem={},tagUn=[];
const tagWatch=(path,cb)=>tagUn.push(onValue(ref(db,path),s=>{cb(s.val());paintTags()},()=>{}));
function tagStop(){tagUn.forEach(f=>f());tagUn=[];userTag={};srvTag={};tagMem={}}
function fillTag(n){
  const uid=n.dataset.tagUid,sid=userTag[uid],g=sid&&srvTag[sid];
  n.innerHTML='';n.title='';n.onclick=null;n.style.cursor='';
  if(!g||!g.t||!tagMem[sid+'/'+uid])return;
  n.append(tagSym(g.e),el('span','',String(g.t).slice(0,4)));
  n.title=(srvMeta[sid]||{}).name||'Tag de servidor';tw(n);
  n.style.cursor='pointer';n.onclick=e=>{e.stopPropagation();srvCard(sid,n)};
}
function paintTags(){document.querySelectorAll('.stag[data-tag-uid]').forEach(fillTag)}
function loadTag(sid,uid){
  if(!(sid in srvTag)){srvTag[sid]=null;tagWatch('servers/'+sid+'/tag',v=>srvTag[sid]=v)}
  const k=sid+'/'+uid;
  if(!(k in tagMem)){tagMem[k]=false;tagWatch('servers/'+sid+'/members/'+uid+'/name',v=>tagMem[k]=v!==null)}
}
function tagEl(uid){
  const n=el('span','stag');n.dataset.tagUid=uid;
  if(!(uid in userTag)){userTag[uid]=null;tagWatch('users/'+uid+'/tagSid',v=>{userTag[uid]=v;if(v)loadTag(v,uid)})}
  fillTag(n);return n;
}
const wearTag=sid=>set(ref(db,'users/'+me.uid+'/tagSid'),sid);
async function tagChooser(){
  let atual=null;try{atual=(await get(ref(db,'users/'+me.uid+'/tagSid'))).val()}catch{}
  const d=view('<div class="pad"><h2>Tag de servidor</h2><p>Escolha qual tag aparece ao lado do seu nome.</p><div class="ulist"></div></div>'),l=d.querySelector('.ulist');
  const row=(sid,label,g)=>{const b=el('button','urow');b.type='button';
    if(g){const t=el('span','stag');t.append(tagSym(g.e),el('span','',g.t));b.append(t)}
    b.append(el('span','',label+(sid===atual?' ✓':'')));
    b.onclick=()=>wearTag(sid).then(closeModal).catch(()=>toast('Não foi possível salvar a tag.'));l.append(b)};
  row(null,'Nenhuma');
  for(const sid of Object.keys(srvList)){const m=srvMeta[sid];if(m&&m.tag&&m.tag.t)row(sid,m.name,m.tag)}
  showModal(d);
}
/* símbolos das tags (tags antigas com emoji mostram o primeiro até o dono escolher outro) */
const PX={px1:['Folha','data:image/png;base64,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'],px2:['Espada','data:image/png;base64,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'],px3:['Coração','data:image/png;base64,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'],px4:['Fogo','data:image/png;base64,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'],px5:['Gota','data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAAKaElEQVRYR8WYC3BU1RnH/+c+9u7e3bCPkIhAzAqSgPgcVERn7IxiNAXUzoiDBRnFjh3bWhWpFUVDQGQcGcRBnbHloVCtLY7PIIJvpI3ONIAiSjbJZhfzwDw2m8feu7v3cTrn3r0hELYk0mn/Mzv37n2c8zvf43z3HIIzEwfAlGV5RyaTuZVSqrOLhBBBkqQ3FEWZ7zzjvDBakcGzUWr+/Pl8NBr1jR8/XttVU/OqTuktACxAAIJAyNuVc+cubGtrEydNmjSwY8cOI3dvVBo1YDgcdsdiMb20dNLNumFsU5WU9rPKub6LLpjGG5rNJ4gCDn77vfFpzbsDXp9X5ARxcUs8+k44HBZisVg619SINGpAR6FQ0Y19vd27dMM01/35Fe6hXy0evMf07NZXsXTJItPj8XA+j6+yM9H5weDNUWhUgMyttbV1Nyv9SSL7/TPlYHCZrunGPX94VFhw263QdQOUAi6Jx+ZNW7Hqgd/oBX4/73HJ62Cmv3K5PHTWrCveGY27RwrInhNmzJght7d3JJPJBCZOmYrNr+9ASWEQ2zpEvJzwQuIAk1IWgFCPtaO1PQaxpRnmi/fDyKgI+AOYOGFcoK6uTsnFKx3sIY9GCjgon7cgOZDql4tKSknD4UOCv6AAa6LAinrAJTBAWFbkeMAVAvCvg1B/faluAjTkDyqJ3p7AYGMj0OkAc/fDktfbtUVRUvKc+bfPue7nc4SUyUG7bC4ge7EvAexLEri44yahhgHKA+hsB97cAGoaEI/U6np93U4quRU1NbAEQMZ5PHccptMBOnIDUNlJ9dPP4ImHl6GDApfvBY6mAJcIiCRPL1yukyBgPLYEmV1bAY6AmtQD4LQZnQ/QuS6xLgoKCmST0iZqmvLSFVX8w0uXkh9UikXfi4gqAM8B6f8U9roGBAWYa+6l6Q+3G+B4BQomA/0sFtkknteS+QCt2d/j8f0lk1F+IXs8eqQ5NsYny3ixTcCqqAtTxwDbLwRK3MDaZuDpKODNxaCjYb1pGeZ7QFWgLAz3kawquN3SW6qqLspXcYYBDq0QNTU1f6WU3kQIoWZaJXBJeO4o8MAh4PwA8OnlQLELWNUEVEUASTyeJDyxfyeI/WdxqWSg3OSlMAziEYR3Z1dW3p6v4gw2MaRC3KQb+nZVVbSrrr3Be+nF03mWkp5bHyRul4BPugk+6ATGuYE7xgNnuYBvB4CoaschMwFjiKdhuV+0ph6nF9YjBclqGPdiFeVMCqUrYqSbvkgJkiyKonBHSzz67tCKc/IYT6gQ6zdt4x68+w7ruvQRkM0CvAC4OUCnQIbRaMDss4Gbi4FMbuwsm3d3Azs7AA9/YieUWdYwceX+VrjlICK1LyHy+jJTFHguMCY0rOJY756qQhiabtz10HJh4YL5SGUNXHvAhZRhJaAFJxDALwBZE7g6CMz0A9mcpVwEqO0FvkjAmrz7dYCxs84cwAsONEIUZRz7+m20fvyC7hJdvCvbuw7p/q9ccoDOmjXDqjgWYEVFhfebbw4PJLo7UVI+DdvfeAvnFAax6ZiAV3p8Vic/qHbQs0hmnQUE4JZiG5K50TNkDmSNqiagmUCvDrzdASR12/VOFkgZDSYHFMfbMKGlC4oxgPrXfov0sQYEQkW4+KLpvj179qQswHnz5sm1tV+1dXV1yJOmX0z27tsnTAj4UNUErIrYFYJZjMlgrjWAkAu4pwQYK+ZcfQqxgXVpwJ9+ABJZQOJPTBxdBErjCZzXnEA/TaFu8y91teU7GiosVq6+aub49957T2GPk4qKCnn//oMd3d2d8rnnX0Q//ORTEh4bQHUjxZMxDj4BMEwb7lwPMNlrA1/osy3H+Ib0a8mxNrPkoQE7LJpSQLOag6SAIQAlsU6cG+9GykzhwNbFVGn9noRCRcplMy4p3rNnjwWI++67T3rttdcTDDA87UL6+d695JyxAaxsoKiOEguQZWKGAteHgDlFsOLRmlIcojxiHbC49fLAzk7gQxaXxEpmGzDehcnN3RigA6jbsoiqrUcswIULF4Q2btyYYe/LZWVlct+AEu9LJizAN9/fTUoK/XiyiWJtsw0owE6Ca0LAdSHbMiymRiIWs8zSHyeAvQk7iVh8MsCJR7sRPpqwLHjo5SVUbTtCAv6QUhj0lkYiEYVwHJcyTRPLq6rlFQ8vQ1yhuD0iI6oSy41p027wd6X2kY1o2AQ8QrEQYRZnA30+bh95NquDQkprmPJ1A3zUjeZ/vICm3RsUEA4MkDLAJ9asRfWjj1iAFfsJIqnjpYuBLQ3brmHxdjq35pPlblZ4KbA+ZgNaswIPuFUd0w/FUcB50fjZejS+/wwcQJMBrli9hlQ/thzNAybmfs2jUQHcvD1qBvhg2D7+VDhHDJKBPTsEkE03blXDtEMxFBAPmj5/Do271tETLLjyqbWoWv4IWhUD1+/nEVHsKvC/B5TR9PkGBjhoQQvw/sdX4Y9VjyOaNHDndzxi6v/LgicBghcoDB3Ft9yDs1a/BLVLR4chQKO2O5hLmWvvZy7O+egn5ogdHhTIAngur4vzAIo33Alj5VZwPTpEURiEcACXT7KPDNyBH41YO+xrh/0Y2NroKAE9lXeBr94CJHSY7JNliFgjVwbsTlglmSKPDtKBa1DsSsLe+zJ5vAKNCNBdeRe4lVuAHlbVTwRkYqWKfbnMLjxeSRj4SMRAnEryUbf9OebUdibTmmY0nP/NGQAyGOaSa4I2pGKODlDmbLi9PXaoON8XJDdRu9M6yg/HTwmo5QAFrmqzDSiIVq1krw7GYu6E1dWRlriTxUqe83XN2meWm9CSQDjWAU3gQbIZiG4/mj/bgMbd63ULkAgiZasuac7d4FdvAk0AJpuQc9lqQbJgzg3ZHu/I48+R887QAVufW7EEJje2Q3OJ4AQJorcQjbufQuPOtdbqn0iS/AZvqIJQfsVcbeqVvOAJYOw1SyC4fKDUAAGBSQh+PDsEk2P/zkwMlK1FxrUnrH9jehWEelLIEhMdTV/A1DNQGj4zOg/U1IB36YP9hfyhZKI3IXsKS8nMe98U3EIBTGqAowQGz+Gfs86DLhBwORfl1VDzOudDjixjBZ3iqtpG69NfZ/HCi8hoffjy+Xm61t1Cg2PGKD19fdYWCXtNZJtCLa0/JpPJbrjPnoLyBRvhkvygpg5CCUyBx5FLp8LkOcvdZyJKCDjDwNQDR8Cx3TBCwREe2Uwf6v/2e6TbG+APFmLi+GJrk8kaq7NoyipJAtk/M8N5l2mmyRYsPKUUvOjG9LtfIbxLBjWd/PtpIhwHI6vi8ObF1NDSbLuYGdYQOY6XzNQ6KL3DF01DVRQqurEn0blLt2eCwZlk9uoIRKkApnnCunrU4jgeWrofHz1RNniNJbcAcMFQ0amXnUxDt3bTGW2brmdYsRDZ8AgvEP8lt3kIL9rbBmciZjFDQ+/Bv6vU0CkjYBVUECTRLYmL4ydtFQ+zIHN3Op1mm0bIZDJEkiRaX18vRyKROJtvT0qD0cp5VykrKystLy9XnD7YTbfbncm79XEaSSAkAZD/EiBVQCnb3nR2tfLq37D3JVRyPNbGAAAAAElFTkSuQmCC'],px6:['Caveira','data:image/png;base64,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'],px7:['Lua','data:image/png;base64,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'],px8:['Raio','data:image/png;base64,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'],px9:['Estrela','data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACgAAAAoCAYAAACM/rhtAAALyElEQVRYR71ZC3AUVRY93T093fPJJCEZEkKCfCT4WSUQP5HV2gCKBaRWdEVBa/mKCK4g6u6WBYKobK3IoqiAqwiRLUogqLgbRIGQIBKCkAwBBAl/MpmQjzPJfPvfW+9lhg0qFOjCqeqapN97951373333Xebwa8DC8Cw2+0lsiw/bJqmRl4yDGOxWCwbZFkeneiTGHClYM7/dYUYPXo0d/LkSWdWVpa6ubR0jWaaowBQggAIwY3Dhw9/3Ofz8b179w6XlJTo8bYrwhUTLCwstFRUVGg5OT1H6bq2JhKJqr8bOsyZN+BWTpYkKtAiWLG7skrft7sybHPYeZ6zPF5ff3pjYux5YZeBKyZI5ieacrszH45EgiXRaNRYtGwl+/y0iYChEfsCDIcZL87DO39/xRDtDjbJkTS6peXchsTY85IuA7+YYNeu3f4QiYRKIpGwOuf1Jdanpj+N9rYAWIaB6HDi1ZfnYuWShYrD4eQdjqTRzc2Nn1wrgjZCMDOz+4PhaHidFI2oeWNn8b+ZvhCqRJTDwCJwqFnyLA6VvKuKdjvvtDkebWk591mcYOz8Ui8Dv0SDFF2Su9znb/dvAaCmDx3PD5hdDEPpaGOswJHXJ6Phq5Uqz4J3p2cN8zX7tna0XhkulyDtN3z4cKvHc6C4qcnH9+zdt/sjE6cUuFOcxmFrX7a+11BYYMI0AJZn0LTjU/zgKTNMKcQG9nxZJUeCDa7UVPW22wZM2Lx5c3wpMOO/F8WVEDQnTJggbtq0OdbS0oQ+N9yC7Tt2oEfXVKysM1F8koGdGDAxJQPwTqCtdj++nTkIihxDenpXFBWNsBUXF0sJmfHeF8XlECR9yCPm5uba24PhE6Fgm71n35uwZv0GS9/MZKw+zePfTXYIHCDpHSJNXQNn5xA8WI3qF+/XVCmGlJTkaFqqq09dXV0UACFJCF6S5OUQJBAEQfDqum4f/djjtveXvsscb2rHO74MnIxyGNdDxkNZMtoUFjMOOBHTGbB0WSaMqAzZ8z2sFhcOrX/GbD28JcZwXFSV5WwA8vkZLoJLEiwsLBSTknLZ6uoKu89X5yVEx4ybaH780UrmdJuKeYd4HGkHZvWVMDYnhqDC4o/7XB0EyQHHET0Z0I/4IFhTUbnsYTNw5Esyp5yVlZudn18YDYXqjIqKCqLNn0VngsSDKLKzs3mv16t265a1WtP0B1iW1UaOHJEE04TK8kyqOwNRjUHTHU8gmNwNQ1JVXO8CwhqDzxut0EwGaI/ADMtQg81o3L4ahqbDrZ9GtlMzDXD4+uudIcMwLRzHfd7U5BuXmDPBIRHQL6lBjuPX6rr6KM/zpqIotO+cOS9hwYLXaPug5R6k356HoB9QdVCz2onmLIBxxg/GG0Wo9TC+Xf4AdEXC3LkvYf78V+hYURRNWZYZnreuU1VlDH35M6CTkoO/qmpvkSzLdB+apmlRFEV3OMQXZFm+UxAEw+PxcMnJyXjl1dew6I03kJScil5TFkPI6QXBkQUhrTtIjNENgLGwkI4dg3LiDDSpCb6tf0M40IyZM5/Fi3/9C9qD7bjxxpv0WCzKOhxJe0yTWWS1spxhMDTSC4KgFRTcXkoSDEKQz8/Pt/t8TW2hUBvlzLIMFEXFvHlzUVRUBFUl40ySosDr9aK5uQVnz9Zj8ZK3EQ21o+d9M9Bj8DPQlQhdNWe1o/7rf+J0+XtIS0vHsiWLcF1ODgzTBMuy0HUNBw8eAsexWLduPcrKysBxHAyjY1O7XCnIzu6WUl1dHT1vYkGwtclyzB7f9vR9cXExN378eGI0VFZWQlVVWK1WuN1u7N5dhXHjx1Ot9Rr2HG4cMQ+qHKKjeVsSDpe+jNNb3yTbHwcOHERubl80NDTg1KlTlIwoirRt9uzZxsaNGxOpGJ3b5UqNBoOBFPKCEQT7Bl1XLBMnTioqLCzkwuEwTp48ifb2NnJyIC8vD7qug+d5uvpAIIBIJIKzZ8/igxUfQtdUtCoOtGpJYOMhjZg506kh181BEEU8PX0aMjIy0N7eDiKfYRgqk1ikoqICe/Z8S5Mgvz9Ater1NugnTpwq5ThOY1iWNQ3DwKpVqzBhwgQ6QV1dHaLRKNWYoih0xQUFBbTN5/PhzJkzkCSJCicTffnFJlR79tP2BH5fNAKL33obfr+f9iFzEGLk6QwimxANhULYvr0Mmqbjq6+2YN++vVQhDMMwqmmaWLp0qeXJJ5+kxI4dq4MkyXQgEUyEEE2SX0KQ+GEsFsPWrVuhaRq2b6+AZ7+HTs4yLHRDx8gRI+huJxonprwYEvLD4RC2bSMEibxy1NRUa/EFdRBctmyZZerUqZQg0SDRUOcVk9UkBJJ3ZMXEuYnA8vIK7K/1gIlHLSJvwICBGDp0CF3k4MGD4XQ6z49N9En8EoKd5ZWVbYfHU9NBkJiYdFqxYgUmTZpEBxw+fJhqiIAM6CyQECX+GAwGUV5eTs33n9JNOFB7oYlv7Z+HopEj6ORDhgyBy+WiLpOQQ4gTkP9/3sT7aDQhMWcDwFpGjRpV1K9fXy4Wk9DY2EgH3HVXATnuKElCjDxNTU1oaWlBMBiiJlYUGS7eirQuaTDi7sWagP8HP9oUie7WYfcPoxokuz8zM5MSPXr0KJV3/PhxHDnyPd3AiU3S0HBOP3XqeCnAaec91mazt8Vi0QvCzKhRo7gFCxawZKOQh2iupqaGPtFoDB+v/RjkojR72p/w2rJ3EqIo5jz9DBYsexeCzYbHxoyFzSZi4MCByM/Pp260fv16qrlduyqNqqrdFw8z/wvU59pIaOnwO2JaHUOGDMaYMWNpYO3evTuNgfs9++HZvx+GaaCyrBz+1lbMmjwFf571HCJSx5nvEEUsXPgG3vzwfaSkpeG3w+4Fz1vQPy8PAwcMoO7z6aefURMeOvQdNSdxhYsG6h8fdSxLjjpDN039hVgseqfFwhlTp07liJn27tmLb3buhDspGQvnz0ePm25Axg4PcrbWwLByNKPmLCxqvUHUHm5GwKniLev3CMgxDLr7btxx5x00Fq5aVaxrmsYKgnWPrl/6qLsoeN66VlWVRxmGMWfMmMEku1wo3/UNdm4vh2DlsauyEvn5t0FZ/BGsb64BkuwwDRMMa+J0EwOv344zFj8mm9sg6wbuGVyIwXffg/ZgEEuWLKHmvKxkIY6fpFsZGVmrdV1/ADC1HtnZSSbPIjOgM9edkiGmOTBzwiPIynDDqDsDcVct2eJxNwICEQPBMINWRsa/QvVQFB1neghoTONMRtFx1usNkbTiV6VbiYT16NEKe11dR8L6ENfHfNUsYCRRwS3dFPCMSg7yDnLxEEJBJHOAJjM4cJqBqAiYy1SZn2gnSIucm5ub3a/flSWsl4LAMazXZEx7Ed/H9pzan1F4GXf1tMJmZcEYRkeK3wl6nGtMMbG7XoVVEbCYrzVL1RMxxmSiumn8+pQ/DtKHPPTS1NYSOBEM+O1deBGLuEGW7ooLORk6erlZukHoABY41WKgvolDgzWIF/RKza9KcKV2iaa4U6/KpYn0o9fO0tIvYq0/NKOLRcR77O+QI6cgO1NFdleaeXV0ZgFvM+A9x6NeaMNTxg74NQnpaVfn2klA+9GL+z5PcWsgwKeLYvehRmaBqLDGve4u7Jj0bjQ2EpCEYW1rI7a1+A3JarBl7LmqVklqSE9NVQdcpYv7T9A1K+u+Zn/LFkiq+kTXPvwH3QZ2VLcIWAumNNZgRfMJFSLPd+3iHtbsu7qlj86gxSO3O/PBWCi4LibF1Gnpufw/3LdCjxPkWAuebzmA5a11qk208bYk1zUtHpF4Sctv4WBbSVSS1MliP+s05mZEOirAcDAWLDe/w4fSUcUuirzTlXJNy2+UIClghtsCJTFVNqbzN7PTjf4Imx1x1snwWMrWYrn6nWHjBdaZknrtCpidS8CqoqxRNFW9XhGcPWSRi3sgLGDgFSW9jpfCVgvP81brNS0BU3QuopeWbVljxuQLi+g2YePwocOufRH9R6CfGOyCUCIr6gWfIQQrvyH6f/gM8V9YjSAbh20H8wAAAABJRU5ErkJggg=='],px10:['Cogumelo','data:image/png;base64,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'],px11:['Coelho','data:image/png;base64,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'],px12:['Cachorro','data:image/png;base64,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'],px13:['Sapo','data:image/png;base64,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'],px14:['Cabra','data:image/png;base64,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'],px15:['Gato','data:image/png;base64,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'],px16:['Diamante','data:image/png;base64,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'],px17:['Coroa','data:image/png;base64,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'],px18:['Troféu','data:image/png;base64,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'],px19:['Ouro','data:image/png;base64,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'],px20:['Dinheiro','data:image/png;base64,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']};
// o valor salvo é "px3" (cores originais) ou "px3:ff6b1a" (uma cor só)
const PXC=['','f23f42','ff6b1a','ffd43b','74cc20','20c997','3bc9db','4c6ef5','9775fa','f783ac'];
const pxKey=e=>{const [k,c]=String(e||'').split(':');if(!Object.hasOwn(PX,k))return'px1';return /^[0-9a-f]{6}$/i.test(c||'')?k+':'+c:k};
const pxTint={};
// repinta numa cor só, mantendo o contorno escuro, as sombras e os brilhos
function tint(k,c){
  return pxTint[k+c]=pxTint[k+c]||new Promise((ok,no)=>{
    const im=new Image();im.onerror=no;
    im.onload=()=>{
      const cv=document.createElement('canvas');cv.width=im.width;cv.height=im.height;
      const g=cv.getContext('2d');g.drawImage(im,0,0);
      const d=g.getImageData(0,0,cv.width,cv.height),px=d.data,rgb=[0,2,4].map(i=>parseInt(c.substr(i,2),16));
      for(let i=0;i<px.length;i+=4){
        const l=(.299*px[i]+.587*px[i+1]+.114*px[i+2])/255;
        for(let j=0;j<3;j++)px[i+j]=l<.65?rgb[j]*(l/.65):rgb[j]+(255-rgb[j])*(l-.65)/.35;
      }
      g.putImageData(d,0,0);ok(cv.toDataURL());
    };
    im.src=PX[k][1];
  });
}
function tagIco(e){
  const [k,c]=pxKey(e).split(':'),i=new Image();i.src=PX[k][1];i.alt=PX[k][0];i.className='pxi';
  if(c)tint(k,c).then(u=>i.src=u).catch(()=>{});
  return i;
}
function tagSym(e){const x=el('span','');x.append(tagIco(e));return x}
/* ---------- Membros ---------- */
const peerCache={};
function peerPanel(box,uid,fallback){
  box.classList.add('peer');box.dataset.peer=uid;
  const c=peerCache[uid]||{};
  const name=c.name||fallback||'Usuário',st=stOf(pres[uid]);
  const wrap=el('div','pp');wrap.append(el('div','pbanner'));paintBanner(wrap.firstChild,c.bannerColor,c.banner);
  const body=el('div','pbody'),av=avatar(name,uid);av.classList.add('big');av.append(el('span','dot '+stCls(st)));
  const pav=el('div','pav');pav.append(av);
  const nm=deco(el('div','pname',name),uid),us=el('div','puser',c.username?'@'+c.username:''),stt=el('div','pst',st!=='offline'&&ST[st]?ST[st][0]:'');
  const card=el('div','pcard'),bio=el('div','pbio',c.bio||'Nenhuma descrição.');if(!c.bio)bio.classList.add('nil');
  const since=el('div','psince',c.createdAt?new Date(c.createdAt).toLocaleDateString('pt-BR',{day:'numeric',month:'long',year:'numeric'}):'—');
  card.append(el('h4','','Sobre mim'),bio,el('h4','','Membro desde'),since);
  const lk=linkList(c.links);if(lk)card.append(lk);
  body.append(pav,decoCs(el('div','bubble'),uid),nm,us,card);wrap.append(body);box.append(wrap);
  if(!peerCache[uid]||peerCache[uid].t<Date.now()-60000){
    get(ref(db,'users/'+uid)).then(sn=>{
      const u=sn.val()||{};peerCache[uid]={name:u.name,username:u.username,bio:u.bio,links:u.links,banner:u.banner,bannerColor:u.bannerColor,createdAt:u.createdAt,t:Date.now()};
      if(box.dataset.peer===uid&&box.classList.contains('peer')){box.innerHTML='';peerPanel(box,uid,fallback)}
    }).catch(()=>{});
  }
}
const FONTS={'':['Padrão',''],serif:['Clássica','Georgia,serif'],mono:['Máquina','"Courier New",monospace'],cursiva:['Cursiva','Pacifico,cursive'],hq:['Quadrinhos','Bangers,cursive'],pixel:['Pixel','"Press Start 2P",monospace'],futuro:['Futurista','Orbitron,sans-serif'],retro:['Retrô','Lobster,cursive'],bolha:['Bolha','Fredoka,sans-serif'],terror:['Terror','Creepster,cursive'],gotica:['Gótica','UnifrakturMaguntia,serif'],marcador:['Marcador','"Permanent Marker",cursive']};
const EFFECTS={'':'Sólido',neon:'Neon',desenho:'Desenho',pop:'Pop',gummy:'Gummy'};
const SWATCH=['','#f23f42','#ff6b1a','#ffa31a','#ffd43b','#74cc20','#20c997','#3bc9db','#4c6ef5','#9775fa','#f783ac','#ffffff'];
function styleEl(e,st){
  e.style.color=HEX.test(st.c)?st.c:'';e.style.fontFamily=(FONTS[st.f]||FONTS[''])[1];
  Object.keys(EFFECTS).forEach(k=>k&&e.classList.toggle('fx-'+k,st.x===k));
}
function styleMenu(name,atual,done){
  const v={c:atual.c||'',f:atual.f||'',x:atual.x||''};
  const wrap=el('div',''),card=el('div',''),pv=el('div','nsprev'),txt=el('span','',name);wrap.id='nsm';pv.append(txt);
  card.append(el('h2','','Alterar estilo do nome exibido'),pv);
  const marks=[];
  const paint=()=>{styleEl(txt,v);marks.forEach(f=>f())};
  const group=(title,cls,keys,prop,make)=>{
    const g=el('div',cls);card.append(el('h4','',title),g);
    keys.forEach(k=>{const b=el('button','');b.type='button';make(b,k);b.onclick=()=>{v[prop]=k;paint()};marks.push(()=>b.classList.toggle('on',v[prop]===k));g.append(b)});
    return g;
  };
  group('Escolha fonte','nsgrid',Object.keys(FONTS),'f',(b,k)=>{b.textContent='Gg';b.style.fontFamily=FONTS[k][1];b.title=FONTS[k][0]});
  group('Escolha efeito','nsgrid',Object.keys(EFFECTS),'x',(b,k)=>{const t=el('span',k?'fx-'+k:'',EFFECTS[k]);b.append(t);marks.push(()=>t.style.color=v.c)});
  const cg=group('Escolha cor','nscolors',SWATCH,'c',(b,k)=>{b.style.background=k||'transparent';b.title=k||'Sem cor';if(!k)b.textContent='✕'});
  const own=document.createElement('input');own.type='color';own.value=HEX.test(v.c)?v.c:'#f2f3f5';own.title='Outra cor';own.oninput=()=>{v.c=own.value;paint()};cg.append(own);
  card.append(el('small','','Em servidores, a cor do cargo tem prioridade.'));
  const acts=el('div','nsacts'),no=el('button','b2 lnk','Cancelar'),ok=el('button','b2 pri','Aplicar');
  no.onclick=()=>wrap.remove();ok.onclick=()=>{wrap.remove();done(v)};acts.append(no,ok);card.append(acts);
  wrap.onclick=e=>{if(e.target===wrap)wrap.remove()};
  wrap.append(card);document.body.append(wrap);paint();
}
const nameStyles={},HEX=/^#[0-9a-f]{6}$/i;
function paintName(e){
  const st=nameStyles[e.dataset.nu]||{};
  e.style.color=e.dataset.rc||(HEX.test(st.c)?st.c:''); // cargo com cor ganha da cor decorativa
  e.style.fontFamily=(FONTS[st.f]||FONTS[''])[1];
  Object.keys(EFFECTS).forEach(k=>k&&e.classList.toggle('fx-'+k,st.x===k));
}
function deco(e,uid){
  e.dataset.nu=uid;e.dataset.rc=cur.sid?roleColor(cur.sid,uid):'';
  if(!(uid in nameStyles)){
    nameStyles[uid]={};
    onValue(ref(db,'users/'+uid+'/nameStyle'),s=>{nameStyles[uid]=s.val()||{};document.querySelectorAll('[data-nu="'+CSS.escape(uid)+'"]').forEach(paintName)},()=>{delete nameStyles[uid]});
  }
  paintName(e);return e;
}
const customs={};
const csText=uid=>{const c=customs[uid];return c&&(!c.exp||c.exp>Date.now())?[c.e,c.t].filter(Boolean).join(' '):''};
function paintCs(e){
  const t=csText(e.dataset.cs),add=e.dataset.add;
  e.textContent=t||(add?'+ Adicionar status':'');e.hidden=!t&&!add;e.title=t;tw(e);
}
const paintAllCs=()=>{document.querySelectorAll('[data-cs]').forEach(paintCs);if(me)paintMyCs()};
function paintMyCs(){$('meSt').textContent=csText(me?.uid)||ST[myStatus][0];tw($('meSt'))}
function watchCs(uid){
  if(uid in customs)return;customs[uid]=null;
  onValue(ref(db,'users/'+uid+'/custom'),s=>{customs[uid]=s.val();paintAllCs()},()=>{delete customs[uid]});
}
function decoCs(e,uid){e.dataset.cs=uid;watchCs(uid);paintCs(e);return e}
setInterval(paintAllCs,30000); // some sozinho quando expira
function customView(){
  const c=csText(me.uid)?customs[me.uid]:{};
  const d=view('<div class="pad"><h2>Status personalizado</h2><label class="lb" for="mIn">Status</label><div class="csrow"><button type="button" id="csE" aria-label="Escolher emoji"></button><input id="mIn" maxlength="80" placeholder="O que você está fazendo?" autocomplete="off"></div><div class="cspick" hidden><input id="csQ" placeholder="Buscar emoji" autocomplete="off"><div class="csgrid"></div></div><label class="lb" for="csX">Limpar depois de</label><select id="csX"><option value="0">Não limpar</option><option value="30">30 minutos</option><option value="60">1 hora</option><option value="240">4 horas</option><option value="1440">24 horas</option></select><div class="err"></div></div><div class="foot2"><button class="b2 lnk" id="mClr">Limpar status</button><button class="b2 pri" id="mOk">Salvar</button></div>');
  const e=d.querySelector('#csE'),t=d.querySelector('#mIn');t.value=c?.t||'';
  let emo=c?.e||'';
  const pk=d.querySelector('.cspick'),q=d.querySelector('#csQ'),g=d.querySelector('.csgrid');
  const face=()=>{if(emo){e.textContent=emo;tw(e)}else e.innerHTML=ic('smile')};face();
  const fill=()=>{
    const n=norm(q.value.trim());g.innerHTML='';
    for(const [cat,list] of EMO){
      const l=n?list.filter(x=>norm(x[1]+' '+x[2]).includes(n)):list;if(!l.length)continue;
      g.append(el('h4','',cat));const box=el('div','eg');
      for(const x of l){const b=el('button','em',x[0]);b.type='button';b.title=x[1]||'';b.dataset.e=x[0];box.append(b)}
      g.append(box);
    }
    if(!g.firstChild)g.append(el('div','uempty','Nenhum emoji encontrado.'));tw(g);
  };
  e.onclick=()=>{pk.hidden=!pk.hidden;if(!pk.hidden){fill();q.focus()}};
  q.oninput=fill;
  g.onclick=ev=>{const b=ev.target.closest('button[data-e]');if(b){emo=b.dataset.e;face();pk.hidden=true;t.focus()}};
  const save=async v=>{try{await set(ref(db,'users/'+me.uid+'/custom'),v);closeModal()}catch{say(d,'Não foi possível salvar.')}};
  d.querySelector('#mClr').onclick=()=>save(null);
  const go=()=>{
    const v={t:t.value.trim(),e:emo},min=+d.querySelector('#csX').value;
    if(!v.t&&!v.e)return say(d,'Escreva algo ou escolha um emoji.');
    if(min)v.exp=Date.now()+min*60000;save(v);
  };
  d.querySelector('#mOk').onclick=go;enter(t,go);showModal(d);
}
function drawMembers(){
  const box=$('members');if(!me)return;fillUnames();box.innerHTML='';box.classList.remove('peer');delete box.dataset.peer;
  const dd=cur.dm&&dmList[cur.dm];
  if(dd&&!dd.group&&dd.peer)return peerPanel(box,dd.peer,dd.name);
  const arr=Object.entries(members).map(([uid,m])=>({uid,name:m.name,bot:!!m.bot,st:stOf(pres[uid])}));
  for(const [label,on] of [['Online',true],['Offline',false]]){
    const g=arr.filter(x=>(x.st!=='offline')===on).sort((a,b)=>a.name.localeCompare(b.name));
    if(!g.length)continue;
    box.append(el('h3','',label+' — '+g.length));
    for(const x of g){
      const r=el('div','mb'+(on?'':' off')),a=avatar(x.name,x.uid);a.append(el('span','dot '+stCls(x.st)));
      const col=el('div','mcol');col.append(deco(el('span','',x.name),x.uid),decoCs(el('small','mcs'),x.uid));r.append(a,col);r.append(x.bot?botTag():tagEl(x.uid));r.onclick=()=>profileView(x.uid);box.append(r);
    }
  }
}

/* ---------- Configurações ---------- */
let P={};try{P=JSON.parse(localStorage.getItem('cc_prefs')||'{}')}catch{}
const saveP=()=>{try{localStorage.setItem('cc_prefs',JSON.stringify(P))}catch{}};
const ACC=[['Verde','#74cc20'],['Azul','#3bc9db'],['Laranja','#ffa94d'],['Rosa','#f783ac'],['Lilás','#b197fc']];
const shade=(h,f)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.substr(i,2),16)*f).toString(16).padStart(2,'0')).join('');
const customOf=()=>({a:'#5b2a86',b:'#1d6fa5',grad:false,ang:135,...P.custom});
const mixHex=(x,y,f)=>'#'+[1,3,5].map(i=>Math.round(parseInt(x.substr(i,2),16)*(1-f)+parseInt(y.substr(i,2),16)*f).toString(16).padStart(2,'0')).join('');
// a cor escolhida é escurecida para o texto branco continuar legível
function fakeBan(){
  const w=el('div','fban'),card=el('div','fcard'),h=el('h2','','Sua conta foi banida permanentemente');
  const p=el('p','','Motivo: tentativa de usar o tema branco. Essa decisão é definitiva.');
  const b=btn('Recorrer',()=>{
    if(b.dataset.ok)return w.remove();
    b.dataset.ok='1';h.textContent='É brincadeira! 😄';p.textContent='Sua conta está normal. Quer o tema claro mesmo?';b.textContent='Não, voltar';
    card.append(btn('Ativar tema claro',()=>{P.theme='light';saveP();applyLook();w.remove();openSettings()},'pri wide'));b.className='b2 sec wide';
  },'pri wide');
  w.setAttribute('role','alertdialog');card.append(h,p,b);w.append(card);document.body.append(w);b.focus();
}
function paintTheme(){
  const st=document.body.style,keys=['--grad','--bg1','--bg2','--bg3','--hov','--inp'];
  if(P.theme!=='custom')return keys.forEach(k=>st.removeProperty(k));
  const c=customOf(),a=mixHex(c.a,'#000000',.55),b=c.grad?mixHex(c.b,'#000000',.55):a,m=mixHex(a,b,.5);
  const v=['linear-gradient('+c.ang+'deg,'+a+','+b+')',shade(m,.6),shade(m,.8),m,mixHex(m,'#ffffff',.08),shade(m,.6)];
  keys.forEach((k,i)=>st.setProperty(k,v[i]));
}
function customBox(){
  const box=el('div','tbox'),c=customOf(),slot=el('div'),row=el('div','crs');
  const put=o=>{P.custom={...customOf(),...o};saveP();applyLook()};
  const l=el('label'),ck=document.createElement('input');ck.type='checkbox';ck.checked=c.grad;
  ck.onchange=()=>{put({grad:ck.checked});openSettings()};l.append(ck,'Degradê (duas cores)');
  for(const [k,n] of c.grad?[['a','Cor 1'],['b','Cor 2']]:[['a','Escolher cor']]){
    const bt=btn('',()=>slot.replaceChildren(mkPicker(c[k],h=>{put({[k]:h});openSettings()}))),dot=el('i');
    dot.style.background=c[k];bt.append(dot,n);row.append(bt);
  }
  box.append(l,row,slot);
  if(c.grad){
    const an=el('label'),r=document.createElement('input');r.type='range';r.min=0;r.max=360;r.value=c.ang;
    r.oninput=()=>{P.custom={...customOf(),ang:+r.value};applyLook()};r.onchange=saveP;an.className='cang';an.append(el('span','','Direção'),r);box.append(an);
  }
  return box;
}
function applyLook(){
  const r=document.documentElement.style,c=P.accent||'#74cc20';
  r.setProperty('--brand',c);r.setProperty('--brand-h',shade(c,.85));
  document.body.dataset.theme=P.theme||'dark';document.body.style.fontSize=(P.font||16)+'px';
  paintTheme();
}
applyLook();
const authMsg=e=>({'auth/invalid-credential':'Senha atual incorreta.','auth/wrong-password':'Senha atual incorreta.','auth/weak-password':'A nova senha precisa ter pelo menos 6 caracteres.','auth/email-already-in-use':'Esse e-mail já está em uso.','auth/invalid-email':'E-mail inválido.','auth/too-many-requests':'Muitas tentativas. Tente de novo mais tarde.'}[e&&e.code]||'Não foi possível concluir.');
const reauth=pw=>reauthenticateWithCredential(me,EmailAuthProvider.credential(me.email,pw));
function formModal(title,desc,fields,ok,fn){
  const d=view(`<div class="pad"><h2>${title}</h2><p>${desc}</p>${fields.map(f=>`<label class="lb" for="f_${f.id}">${f.label}</label><input id="f_${f.id}" type="${f.type||'text'}" maxlength="${f.max||64}" autocomplete="off" style="margin-bottom:12px">`).join('')}<div class="err"></div></div><div class="foot2"><button class="b2 lnk" id="mBack">Cancelar</button><button class="b2 pri" id="mOk">${ok}</button></div>`);
  fields.forEach(f=>{if(f.value)d.querySelector('#f_'+f.id).value=f.value});
  const go=async()=>{
    const v={};fields.forEach(f=>v[f.id]=d.querySelector('#f_'+f.id).value);
    d.querySelector('.err').classList.remove('ok2');
    try{
      const msg=await fn(v);
      if(typeof msg==='string'){d.querySelector('.err').classList.add('ok2');say(d,msg);d.querySelector('#mOk').disabled=true;d.querySelector('#mBack').textContent='Fechar';return}
      closeModal();if(!S.classList.contains('hidden'))openSettings();
    }catch(e){say(d,typeof e==='string'?e:authMsg(e))}
  };
  d.querySelector('#mBack').onclick=closeModal;d.querySelector('#mOk').onclick=go;
  d.querySelectorAll('input').forEach(i=>enter(i,go));showModal(d);
}
const S=$('settings');let sTab='account';
// as configurações abrem numa janela flutuante; clicar no fundo escuro fecha
function janela(nav,sec,x){
  const w=el('div','cfg-janela'+(sec.querySelector('.cfg-topo')?' conta':''));
  w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.append(nav,sec,x);S.append(w);
}
let apertouFora=false;
S.addEventListener('pointerdown',e=>apertouFora=e.target===S);
S.addEventListener('click',e=>{if(apertouFora&&e.target===S)x_fechar()});
const x_fechar=()=>S.querySelector('.sx')?.click(); // usa o mesmo fechar do botão X
const btn=(t,fn,c='sec')=>{const b=el('button','b2 '+c,t);b.onclick=fn;return b};
const sw=(on,fn)=>{const l=el('label','sw'),i=document.createElement('input');i.type='checkbox';i.checked=on;i.onchange=()=>fn(i.checked);l.append(i,el('i'));return l};
const sRow=(label,desc,...right)=>{const r=el('div','sr'),l=el('div','lbl');l.append(el('b','',label));if(desc)l.append(el('small','',desc));r.append(l,...right);return r};
const PAGES={
  async account(c){
    let u={};try{u=(await get(ref(db,'users/'+me.uid))).val()||{}}catch{}
    const info=secao('Informações da conta');c.append(info);
    c.append(sRow('Tag de servidor','A tag que aparece ao lado do seu nome.',btn('Escolher',tagChooser)));
    c.append(sRow('Nome de exibição','O nome que as pessoas veem nas mensagens.',el('span','val',myName()),
      btn('Editar',()=>formModal('Nome de exibição','Pode ser diferente do seu @ e pode se repetir.',[{id:'n',label:'Nome',value:myName(),max:24}],'Salvar',async v=>{
        const n=v.n.trim();if(!n)throw 'Digite um nome.';await saveProfile(n,u.bio||'')}))));
    c.append(sRow('Nome de usuário','Seu @ único. Amigos usam ele para te encontrar.',el('span','val','@'+(myUser||'—')),
      btn('Editar',()=>formModal('Nome de usuário','Letras minúsculas, números, _ ou . (2 a 20 caracteres).',[{id:'h',label:'Novo @',value:myUser,max:20},{id:'p',label:'Senha atual',type:'password',max:100}],'Salvar',async v=>{
        const h=cleanUser(v.h);if(!UN_RE.test(h))throw 'Use de 2 a 20 caracteres: letras minúsculas, números, _ ou .';
        if(h===myUser)return;
        if(!v.p)throw 'Digite sua senha atual.';
        await reauth(v.p); // senha errada cai no aviso "Senha atual incorreta."
        const up={['usernames/'+h]:me.uid,['users/'+me.uid+'/username']:h};if(myUser)up['usernames/'+myUser]=null;
        try{await update(ref(db),up)}catch{throw 'Esse @ já está em uso.'}
        myUser=h;Object.keys(friendList).forEach(f=>update(ref(db,'friends/'+f+'/'+me.uid),{username:h}).catch(()=>{}));}))));
    const em=me.email||'',mask=em.replace(/^(.).*(@.*)$/,'$1•••••$2'),ev=el('span','val',mask);let shown=false;
    const show=el('button','link','Mostrar');show.onclick=()=>{shown=!shown;ev.textContent=shown?em:mask;show.textContent=shown?'Ocultar':'Mostrar'};
    c.append(sRow('E-mail',null,ev,show,btn('Editar',()=>formModal('Alterar e-mail','Enviaremos um link de confirmação para o novo endereço.',[{id:'e',label:'Novo e-mail',type:'email',max:100},{id:'p',label:'Senha atual',type:'password',max:100}],'Enviar link',async v=>{
      if(!v.e.trim())throw 'Digite o novo e-mail.';await reauth(v.p);await verifyBeforeUpdateEmail(me,v.e.trim());
      return 'Enviamos o link para o novo e-mail. Ele só muda depois que você confirmar.'}))));
    const seg=secao('Senha e segurança');c.append(seg);
    c.append(sRow('Senha',null,btn('Editar',()=>formModal('Alterar senha','Digite sua senha atual e a nova.',[{id:'a',label:'Senha atual',type:'password',max:100},{id:'n',label:'Nova senha',type:'password',max:100},{id:'c',label:'Confirmar nova senha',type:'password',max:100}],'Alterar',async v=>{
      if(v.n.length<6)throw 'A nova senha precisa ter pelo menos 6 caracteres.';if(v.n!==v.c)throw 'As senhas não conferem.';
      await reauth(v.a);await updatePassword(me,v.n);return 'Senha alterada!'}))));
    const st=secao('Status da conta');c.append(st,statusBox());
    const alvo={info,seg,status:st}[ancora];ancora='';
    if(alvo&&alvo!==info)alvo.scrollIntoView({block:'start'});
  },
  async privacy(c){
    let allow=true;try{allow=(await get(ref(db,'users/'+me.uid+'/allowRequests'))).val()!==false}catch{}
    c.append(el('h1','','Privacidade e permissões'));
    c.append(sRow('Pedidos de amizade','Permitir que qualquer pessoa com o seu @ envie pedidos.',sw(allow,v=>update(ref(db,'users/'+me.uid),{allowRequests:v}).catch(()=>{}))));
    c.append(sRow('Mensagens diretas','Só amigos podem conversar com você. Isso não pode ser desativado.'));
    c.append(sRow('Status','Escolha como você aparece para os outros.',btn('Mudar status',statusView)));
    c.append(el('h1','','Seus amigos'));
    const fs=friendsArr();
    if(!fs.length)c.append(el('div','uempty','Você ainda não tem amigos.'));
    for(const f of fs)c.append(sRow(f.name,friendList[f.uid].username?'@'+friendList[f.uid].username:'',btn('Remover',async()=>{
      if(!await ask('Remover '+f.name+' dos amigos?','Remover'))return;
      try{await update(ref(db),{['friends/'+me.uid+'/'+f.uid]:null,['friends/'+f.uid+'/'+me.uid]:null})}catch{}
      openSettings()},'lnk')));
  },
  async notif(c){
    c.append(el('h1','','Notificações'));
    const ok='Notification' in window;
    c.append(sRow('Notificações do navegador',ok?'Avisa de novas mensagens quando a aba está em segundo plano. Em "Não perturbe" elas ficam silenciadas.':'Seu navegador não oferece suporte a notificações.',
      ...(ok?[sw(!!P.notif&&Notification.permission==='granted',async on=>{
        P.notif=on&&(await Notification.requestPermission())==='granted';saveP();openSettings()})]:[])));
  },
  async look(c){
    c.append(el('h1','','Aparência'));
    const th=el('div','themes');
    for(const [k,n,cor] of [['dark','Cinza','#313338'],['darker','Cinza escuro','#1a1b1e'],['black','Preto','#000000'],['custom','Personalizado']]){
      const on=(P.theme||'dark')===k,bt=el('button','tema'+(on?' on':'')),dot=el('i');bt.type='button';bt.setAttribute('aria-pressed',on);
      if(cor)dot.style.background=cor;else dot.innerHTML=ic('pencil');
      bt.append(dot,el('span','',n));bt.onclick=()=>{P.theme=k;saveP();applyLook();openSettings()};th.append(bt);
    }
    { // pegadinha: primeiro o banimento de mentira, depois a opção de usar o tema claro
      const on=P.theme==='light',bt=el('button','tema'+(on?' on':'')),dot=el('i');bt.type='button';bt.setAttribute('aria-pressed',on);dot.style.background='#ffffff';
      bt.append(dot,el('span','','Branco'));bt.onclick=()=>{if(!on)fakeBan()};th.append(bt);
    }
    th.append(th.children[3]);th.style.flexWrap='wrap'; // Personalizado fica por último
    c.append(sRow('Tema'),th);
    if(P.theme==='custom')c.append(customBox());
    const sa=el('div','swatches');
    for(const [n,h] of ACC){const b=el('button','swt'+((P.accent||'#74cc20')===h?' on':''));b.style.background=h;b.title=n;b.setAttribute('aria-label',n);b.onclick=()=>{P.accent=h;saveP();applyLook();openSettings()};sa.append(b)}
    const atual=P.accent||'#74cc20',propria=!ACC.some(x=>x[1]===atual),lp=el('button','swt lapis'+(propria?' on':'')),ps=el('div');
    lp.type='button';lp.title='Cor personalizada';lp.setAttribute('aria-label','Cor personalizada');lp.innerHTML=ic('pencil');
    if(propria){lp.style.background=atual;lp.style.color='#fff'}
    lp.onclick=()=>ps.firstChild?ps.replaceChildren():ps.replaceChildren(mkPicker(atual,h=>{P.accent=h;saveP();applyLook();openSettings()}));
    sa.append(lp);
    c.append(sRow('Cor de destaque'),sa,ps);
    const rg=document.createElement('input');rg.type='range';rg.min=13;rg.max=20;rg.value=P.font||16;
    const lab=el('span','val',(P.font||16)+'px');
    rg.oninput=()=>{P.font=+rg.value;lab.textContent=rg.value+'px';applyLook()};rg.onchange=saveP;
    c.append(sRow('Tamanho da fonte',null,rg,lab));
  }
};
/* ---------- Bots: vivem dentro do app e respondem enquanto o seu Concord estiver aberto ---------- */
const isBot=uid=>!!(members[uid]&&members[uid].bot);
const botTag=()=>el('span','bot-tag','BOT');
const rnd=n=>{const a=new Uint8Array(n),k='abcdefghijkmnpqrstuvwxyz23456789';crypto.getRandomValues(a);return [...a].map(b=>k[b%32]).join('')};
const BOT_PERMS={view:true,send:true,attach:true,react:true};
const myTab=rnd(8),botSeen=new Set(),botSt={run:[],watch:new Set(),cfg:{},hb:null,on:false,t0:0};

async function createBot(name,bio){
  const id=push(ref(db,'bots')).key,code=rnd(12);
  await set(ref(db,'bots/'+id),{name,bio:bio||'',owner:me.uid,createdAt:Date.now(),prefix:'!'});
  await update(ref(db),{['userBots/'+me.uid+'/'+id]:{code},['botCodes/'+code]:id});
}
async function addBotToServer(sid,bid,name){ // o cargo do bot nasce com o nome dele e é exclusivo dele
  const rid=push(ref(db,'servers/'+sid+'/roles')).key;
  await update(ref(db),{
    ['servers/'+sid+'/roles/'+rid]:{name,color:'',perms:BOT_PERMS,bot:bid},
    ['servers/'+sid+'/members/'+bid]:{name,bot:true,roles:{[rid]:true}},
    ['botServers/'+bid+'/'+sid]:rid
  });
}
async function removeBotFrom(sid,bid){ // tirar o bot apaga o cargo dele junto
  const roles=(await get(ref(db,'servers/'+sid+'/roles'))).val()||{};
  const up={['servers/'+sid+'/members/'+bid]:null,['botServers/'+bid+'/'+sid]:null};
  for(const [rid,r] of Object.entries(roles))if(r&&r.bot===bid)up['servers/'+sid+'/roles/'+rid]=null;
  await update(ref(db),up);
}
async function saveBot(id,name,bio){
  const up={['bots/'+id+'/name']:name,['bots/'+id+'/bio']:bio};
  const sv=(await get(ref(db,'botServers/'+id))).val()||{};
  for(const [sid,rid] of Object.entries(sv)){up['servers/'+sid+'/members/'+id+'/name']=name;if(rid)up['servers/'+sid+'/roles/'+rid+'/name']=name}
  await update(ref(db),up);
}
async function deleteBot(id,code){
  const sv=(await get(ref(db,'botServers/'+id))).val()||{};
  for(const sid of Object.keys(sv))try{await removeBotFrom(sid,id)}catch{}
  await update(ref(db),{['bots/'+id]:null,['avatars/'+id]:null,['presence/'+id]:null,['botServers/'+id]:null,['userBots/'+me.uid+'/'+id]:null,['botCodes/'+code]:null});
}
async function newBotCode(id,old){
  const k=rnd(12);
  await update(ref(db),{['botCodes/'+old]:null,['botCodes/'+k]:id,['userBots/'+me.uid+'/'+id+'/code']:k});
  return k;
}

/* --- o "motor": roda no seu Concord enquanto ele estiver aberto (só uma aba por vez) --- */
function stopBots(){
  clearInterval(botSt.hb);botSt.hb=null;detachBots();
}
function detachBots(){
  botSt.run.forEach(f=>{try{f()}catch{}});botSt.run=[];botSt.watch=new Set();botSt.cfg={};botSt.on=false;
}
function startBots(){
  stopBots();botSt.t0=nowTs();
  const hostRef=ref(db,'botHost/'+me.uid);
  const beat=async()=>{
    if(!me)return;
    try{
      const h=(await get(hostRef)).val(),mine=!h||h.tab===myTab||Date.now()-(h.ts||0)>45000;
      if(mine){await set(hostRef,{tab:myTab,ts:Date.now()});if(!botSt.on){botSt.on=true;attachBots()}}
      else if(botSt.on)detachBots(); // outra aba sua assumiu os bots
    }catch{}
  };
  beat();botSt.hb=setInterval(beat,15000);
}
function attachBots(){
  botSt.run.push(onValue(ref(db,'userBots/'+me.uid),s=>{for(const id of Object.keys(s.val()||{}))watchBot(id)}));
}
function watchBot(id){
  if(botSt.watch.has(id))return;botSt.watch.add(id);
  const pr=ref(db,'presence/'+id);
  set(pr,true).catch(()=>{});onDisconnect(pr).remove().catch(()=>{});
  botSt.run.push(()=>{remove(pr).catch(()=>{})}); // desligar = bot offline
  botSt.run.push(onValue(ref(db,'bots/'+id),s=>{botSt.cfg[id]=s.val()||null}));
  botSt.run.push(onValue(ref(db,'botServers/'+id),s=>{for(const sid of Object.keys(s.val()||{}))watchBotServer(id,sid)}));
}
function watchBotServer(id,sid){
  const k=id+'/'+sid;if(botSt.watch.has(k))return;botSt.watch.add(k);
  botSt.run.push(onValue(ref(db,'channels/'+sid),s=>{for(const cid of Object.keys(s.val()||{}))watchBotChannel(id,sid,cid)}));
}
function watchBotChannel(id,sid,cid){
  const k=id+'/'+sid+'/'+cid;if(botSt.watch.has(k))return;botSt.watch.add(k);
  botSt.run.push(onChildAdded(query(ref(db,'messages/'+sid+'/'+cid),limitToLast(20)),s=>botOnMessage(id,sid,cid,s.key,s.val())));
}
async function botOnMessage(id,sid,cid,key,m){
  const sk=id+key;if(botSeen.has(sk))return;botSeen.add(sk);if(botSeen.size>5000)botSeen.clear();
  const b=botSt.cfg[id];if(!b||!m||m.bot||typeof m.text!=='string'||(m.ts||0)<botSt.t0)return;
  const pre=m.text.startsWith('/')?'/':b.prefix||'!';if(!m.text.startsWith(pre))return; // bots respondem ao prefixo e ao "/"
  const name=m.text.slice(pre.length).trim().split(/\s+/)[0].toLowerCase(),cmd=name&&(b.cmds||{})[name];
  if(!cmd||!cmd.reply)return;
  try{
    if(!(await get(ref(db,'servers/'+sid+'/members/'+id))).exists())return; // o bot já saiu do servidor
    const slow=+((await get(ref(db,'channels/'+sid+'/'+cid+'/slow'))).val()||0);
    const texto=String(cmd.reply).replace(/\{nome\}/g,m.name||'').slice(0,2000);
    if(cmd.eph){await set(push(ref(db,'ephemeral/'+m.uid+'/'+sid+'/'+cid)),{uid:me.uid,bot:id,name:b.name||'Bot',text:texto,ts:nowTs()});return}
    if(slow>0&&!permIn(sid,me.uid,'ignore_slow'))return; // em canal com modo lento o bot fica quieto
    await set(push(ref(db,'messages/'+sid+'/'+cid)),{uid:me.uid,bot:id,name:b.name||'Bot',text:texto,ts:nowTs()});
  }catch{}
}

/* --- telas --- */
function botPhoto(id){
  const fi=document.createElement('input');fi.type='file';fi.accept='image/*';
  fi.onchange=async()=>{const f=fi.files[0];if(!f)return;try{const url=await cropImage(f,true);if(!url)return;await set(ref(db,'avatars/'+id),url);toast('Foto salva.');openSettings()}catch{toast('Não foi possível salvar a foto.')}};
  fi.click();
}
function botCodeModal(id,code){
  const d=view(`<div class="pad"><h2>Código do bot</h2><p>Quem administra um servidor cola este código em Configurações do servidor › Bots para adicionar o bot. Só compartilhe com quem você confia.</p><input id="kd" readonly></div><div class="foot2"><button class="b2 lnk" id="kNew">Gerar novo</button><button class="b2 pri" id="kCopy">Copiar</button></div>`);
  const kd=d.querySelector('#kd');kd.value=code;
  d.querySelector('#kCopy').onclick=async()=>{try{await navigator.clipboard.writeText(kd.value);toast('Código copiado.')}catch{kd.select();toast('Selecione e copie o código.')}};
  d.querySelector('#kNew').onclick=async()=>{
    if(!await ask('Gerar um código novo? O código antigo deixa de funcionar (servidores onde o bot já está não são afetados).','Gerar'))return;
    try{kd.value=await newBotCode(id,kd.value);toast('Código novo gerado.');openSettings()}catch{toast('Não foi possível gerar.')}
  };
  showModal(d);
}
const CMD_NAME=/^[a-z0-9_-]{1,20}$/;
async function botCmdModal(id){
  let cfg={};try{cfg=(await get(ref(db,'bots/'+id))).val()||{}}catch{}
  let prefix=cfg.prefix||'!',cmds=cfg.cmds||{};
  const d=view(`<div class="pad"><h2>Comandos do bot</h2><p>Quem digitar o prefixo + o nome do comando recebe a resposta. Use {nome} na resposta para citar quem chamou.</p>
    <label class="lb" for="cp">Prefixo</label><input id="cp" maxlength="3" autocomplete="off" style="width:80px">
    <label class="lb" style="margin-top:16px">Comandos</label><div id="cl"></div>
    <label class="lb" style="margin-top:16px">Novo comando</label>
    <input id="cn" maxlength="20" autocomplete="off" placeholder="nome (ex: regras)"><input id="cr" maxlength="1000" autocomplete="off" placeholder="resposta" style="margin-top:8px"><input id="ds" maxlength="100" placeholder="descrição (aparece na lista do /)" style="margin-top:8px"><label style="display:flex;align-items:center;gap:8px;margin-top:8px"><input type="checkbox" id="ef" style="width:auto">Só quem usou o comando vê a resposta</label><div class="err"></div></div>
    <div class="foot2"><button class="b2 lnk" id="cX">Fechar</button><button class="b2 pri" id="cAdd">Adicionar</button></div>`);
  const cp=d.querySelector('#cp'),cl=d.querySelector('#cl'),cn=d.querySelector('#cn'),cr=d.querySelector('#cr'),ef=d.querySelector('#ef'),ds=d.querySelector('#ds');
  cp.value=prefix;
  cp.onchange=async()=>{
    const v=cp.value.trim();if(!v||/\s/.test(v)){cp.value=prefix;return say(d,'Prefixo de 1 a 3 caracteres, sem espaços.')}
    try{await set(ref(db,'bots/'+id+'/prefix'),v);prefix=v;say(d,'');draw()}catch{cp.value=prefix;say(d,'Não foi possível salvar o prefixo.')}
  };
  const draw=()=>{
    cl.innerHTML='';const ks=Object.keys(cmds).sort();
    if(!ks.length)cl.append(el('div','sub','Nenhum comando ainda.'));
    for(const k of ks){
      const row=el('div','bcmd'),t=el('span','',(cmds[k].eph?'(só quem usou) ':'')+prefix+k+'  →  '+String(cmds[k].reply||'').slice(0,60)),x=el('button','','×');x.title='Apagar comando';
      x.onclick=async()=>{try{await set(ref(db,'bots/'+id+'/cmds/'+k),null);delete cmds[k];draw()}catch{say(d,'Não foi possível apagar.')}};
      row.append(t,x);cl.append(row);
    }
  };
  const add=async()=>{
    const n=cn.value.trim().toLowerCase().replace(/^[^a-z0-9]+/,''),r=cr.value.trim();
    if(!CMD_NAME.test(n))return say(d,'Nome do comando: letras minúsculas, números, - e _ (até 20).');
    if(!r)return say(d,'Escreva a resposta do comando.');
    try{const novo={reply:r,...(ef.checked?{eph:true}:{}),...(ds.value.trim()?{desc:ds.value.trim()}:{})};await set(ref(db,'bots/'+id+'/cmds/'+n),novo);cmds[n]=novo;ef.checked=false;ds.value='';cn.value='';cr.value='';say(d,'');draw()}catch{say(d,'Não foi possível salvar o comando.')}
  };
  d.querySelector('#cAdd').onclick=add;d.querySelector('#cX').onclick=closeModal;enter(cr,add);
  draw();showModal(d);
}
async function srvBots(c,sid){
  c.append(el('h1','','Bots'));
  c.append(el('div','sub','Para adicionar um bot, peça o código ao dono dele (aba "Meus bots") e cole abaixo. O bot ganha um cargo só dele, que não pode ser dado a outras pessoas.'));
  const code=el('input','nm');code.placeholder='Código do bot';code.maxLength=20;code.autocomplete='off';code.style.margin='12px 0 8px';
  const add=btn('Adicionar bot',async()=>{
    const k=code.value.trim();if(!k)return toast('Cole o código do bot.');
    add.disabled=true;
    try{
      const bid=(await get(ref(db,'botCodes/'+k))).val(),b=bid&&(await get(ref(db,'bots/'+bid))).val();
      if(!b)return toast('Código inválido.');
      if(((srvMeta[sid]||{}).members||{})[bid])return toast('Este bot já está no servidor.');
      await addBotToServer(sid,bid,b.name||'Bot');toast('Bot adicionado.');openServerSettings(sid,'bots');
    }catch{toast('Não foi possível adicionar o bot.')}finally{add.disabled=false}
  });
  c.append(code,add);
  const bots=Object.entries((srvMeta[sid]||{}).members||{}).filter(([,u])=>u.bot);
  c.append(el('h3','pgh','Bots neste servidor ('+bots.length+')'));
  if(!bots.length)c.append(el('div','sub','Nenhum bot ainda.'));
  for(const [bid,u] of bots){
    const rm=btn('Remover',async()=>{
      if(!await ask('Tirar o bot "'+(u.name||'bot')+'" do servidor? O cargo dele também some.','Remover'))return;
      try{await removeBotFrom(sid,bid);openServerSettings(sid,'bots')}catch{toast('Não foi possível remover o bot.')}
    },'sec');rm.style.color='var(--err)';
    c.append(sRow(u.name||'Bot','',rm));
  }
}
const TABS=[['account','Minha conta'],['privacy','Privacidade e permissões'],['notif','Notificações'],['look','Aparência'],['conn','Conexões']];
const siteOf=u=>{const s=safeLink(u);return s?SITES[new URL(s).hostname.replace(/^www\./,'')]:null};
PAGES.conn=async c=>{
  c.append(el('h1','','Conexões'),el('p','cdesc','Escolha uma plataforma e cole o link da sua conta. Ele aparece no seu perfil.'));
  const grid=el('div','cgrid'),form=el('div','cform'),list=el('div','clist');c.append(grid,form,list);
  let links=[];
  try{const v=(await get(ref(db,'users/'+me.uid+'/links'))).val();links=Array.isArray(v)?v:[]}catch{return list.append(el('div','uempty','Não foi possível carregar.'))}
  const save=async nv=>{
    try{await set(ref(db,'users/'+me.uid+'/links'),nv.length?nv:null);links=nv;delete peerCache[me.uid];draw();return true}
    catch{toast('Não foi possível salvar.');return false}
  };
  const draw=()=>{
    list.replaceChildren();
    for(const l of links){
      const item=linkList([l]);if(!item)continue;
      const row=el('div','crow');row.append(item.lastChild,btn('Remover',()=>save(links.filter(x=>x!==l))));list.append(row);
    }
  };
  for(const [name,src] of Object.entries(ICONS)){
    const b=el('button','cxbtn'),i=new Image();b.type='button';b.title=name;b.setAttribute('aria-label','Adicionar '+name);i.src=src;i.alt='';b.append(i);
    b.onclick=()=>{
      const inp=document.createElement('input');inp.type='url';inp.placeholder='Cole o link do seu '+name;inp.setAttribute('aria-label','Link do '+name);
      const atual=links.find(l=>siteOf(l)===name)||'';inp.value=atual.split('#nome=')[0];
      const err=el('small','cerr');
      const ok=async()=>{
        const l=safeLink(inp.value)?.split('#nome=')[0];
        if(!l||siteOf(l)!==name){err.textContent='Esse não parece ser um link do '+name+'.';return}
        if(await save([...links.filter(x=>siteOf(x)!==name),l]))form.replaceChildren();
      };
      enter(inp,ok);form.replaceChildren(inp,btn('Salvar',ok,'pri'),err);inp.focus();
    };
    grid.append(b);
  }
  draw();
};
let ancora='';
const secao=t=>el('h1','cfg-sec',t);
const NAV=[
  ['',[['account','Conta','user'],['privacy','Dados e privacidade','shield'],['notif','Notificações','bell']]],
  ['Experiência',[['look','Aparência','palette'],['conn','Conexões','link']]],
  ['Concord',[['regras','Regras','flag'],['termos','Termos de uso','doc']]]
];
const SUBS=[['info','Informações da conta'],['seg','Senha e segurança'],['status','Status da conta']];
function openSettings(tab){
  if(tab==='status'){ancora='status';tab='account'}
  if(typeof tab==='string')sTab=tab;
  S.classList.remove('hidden');S.innerHTML='';
  const nav=el('nav'),sec=el('section'),c=el('div','sc'+(sTab==='look'?' flat':'')),x=ib('sx','x');x.setAttribute('aria-label','Fechar');x.onclick=closeSettings;
  const eu=el('button','cfg-eu'),txt=el('span'),ed=el('small','','Editar perfis ');eu.type='button';
  ed.insertAdjacentHTML('beforeend',ic('pencil'));txt.append(el('b','',myName()),ed);eu.append(avatar(myName(),me.uid),txt);eu.onclick=()=>profileView(me.uid);
  const busca=el('label','cfg-busca'),campo=el('input');campo.type='search';campo.placeholder='Buscar';campo.setAttribute('aria-label','Buscar nas configurações');
  busca.innerHTML=ic('search');busca.append(campo);
  nav.append(eu,busca);
  const filtros=[];let titulo='';
  for(const [grupo,itens] of NAV){
    const bloco=el('div','cfg-grupo');if(grupo)bloco.append(el('h3','',grupo));
    for(const [k,n,icone] of itens){
      const b=btn(n,()=>openSettings(k),'sn'+(k===sTab?' on':''));b.insertAdjacentHTML('afterbegin',ic(icone));
      const item=el('div','cfg-item');item.append(b);let palavras=n;
      if(k===sTab)titulo=n;
      if(k==='account'){
        const subs=el('div','cfg-subs');palavras+=' '+SUBS.map(v=>v[1]).join(' ')+' e-mail senha nome usuário';
        if(sTab==='account')for(const [a,r] of SUBS)subs.append(btn(r,()=>{ancora=a;openSettings('account')},'sn sub'));
        item.append(subs);
      }
      bloco.append(item);filtros.push([item,palavras.toLowerCase(),bloco]);
    }
    nav.append(bloco);
  }
  campo.oninput=()=>{
    const q=campo.value.trim().toLowerCase();
    for(const [item,palavras] of filtros)item.hidden=!palavras.includes(q);
    for(const [,,bloco] of filtros)bloco.hidden=filtros.every(f=>f[2]!==bloco||f[0].hidden);
  };
  const sair_=btn('Sair',()=>{closeSettings();sair()},'sn red');sair_.insertAdjacentHTML('afterbegin',ic('logout'));
  nav.append(sair_);
  sec.append(el('header','cfg-topo',titulo),c);janela(nav,sec,x);PAGES[sTab](c);
}
const closeSettings=()=>S.classList.add('hidden');
$('setBtn').onclick=()=>openSettings('account');
/* ---------- Configurações do servidor (só o dono) ---------- */
const BNR=[['#1e90d8','#8be9ff'],['#ff1493','#ff9ad5'],['#d81818','#ff6a6a'],['#e8661a','#ffb36b'],['#e0b81c','#fff08a'],['#6a2c91','#c78ae0'],['#0a8cf0','#7fd4ff'],['#3fd1c0','#c6fff4'],['#2f5a0a','#6fae2a'],['#1d1d1f','#6b6b70']];
const bnrBg=i=>{const g=BNR[i]||BNR[0];return 'linear-gradient(180deg,'+g[0]+','+g[1]+')'};
const PUSHC='-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz';
const sidTime=id=>{let t=0;for(const c of id.slice(0,8))t=t*64+PUSHC.indexOf(c);return t}; // o id do Firebase guarda a data de criação
$('srvSet').onclick=()=>openServerSettings(cur.sid);
async function leaveServer(sid){
  const m=srvMeta[sid];if(!m||m.owner===me.uid)return;
  if(!await ask('Sair do servidor "'+m.name+'"? Para voltar, você vai precisar de um novo convite.','Sair do servidor'))return;
  try{await update(ref(db),{['servers/'+sid+'/members/'+me.uid]:null,['userServers/'+me.uid+'/'+sid]:null});toast('Você saiu do servidor.')}
  catch(e){console.error('[leaveServer]',e);toast('Não foi possível sair do servidor.')}
}
$('srvLeave').onclick=()=>leaveServer(cur.sid);
// o app nunca deve rolar como página (evita ficar com o topo cortado)
addEventListener('scroll',()=>{if(scrollX||scrollY)scrollTo(0,0)},{passive:true});

/* ---------- Permissões ---------- */
const PERMS={view:'Ver canais',manage_server:'Gerenciar servidor',manage_channels:'Gerenciar canais',manage_roles:'Gerenciar cargos',invite:'Criar convites',
  send:'Enviar mensagens',attach:'Enviar imagens',gifs:'Enviar GIFs',polls:'Criar enquetes',audio:'Enviar mensagens de áudio',react:'Adicionar reações',manage_messages:'Gerenciar mensagens',ignore_slow:'Ignorar Modo Lento',kick:'Expulsar membros',ban:'Banir membros',timeout:'Castigar membros',
  administrator:'Administrador'};
const PDESC={kick:'Permite usar /kick.',ban:'Permite usar /ban e /unban.',timeout:'Permite usar /timeout.',view:'Permite ver os canais e ler as mensagens.',manage_server:'Permite editar nome, ícone, faixa e características do servidor.',manage_channels:'Permite criar, editar, excluir e reorganizar canais e categorias.',manage_roles:'Permite criar e editar cargos e dá-los aos membros.',invite:'Permite criar convites e enviá-los para amigos e grupos.',
  send:'Permite escrever mensagens nos canais.',attach:'Permite enviar imagens, inclusive coladas.',gifs:'Permite enviar GIFs e links de GIF.',polls:'Permite criar enquetes.',audio:'Permite gravar e enviar mensagens de áudio.',react:'Permite reagir às mensagens com emojis.',manage_messages:'Permite apagar mensagens de outros membros.',ignore_slow:'Permite enviar mensagens sem esperar o intervalo do Modo Lento.',
  administrator:'Concede todas as permissões e ignora as restrições de canal. Dê só a quem for de total confiança.'};
const PGROUPS=[['Geral do servidor',['view','manage_server','manage_channels','manage_roles','invite']],['Mensagens',['send','attach','gifs','polls','audio','react','manage_messages','ignore_slow']],['Moderação',['kick','ban','timeout']],['Avançado',['administrator']]];
const CH_PERMS=['view','send','attach','gifs','polls','audio','react','manage_messages'];
const DEF_EVERYONE={view:true,send:true,react:true,attach:true,gifs:true,polls:true,audio:true,invite:true}; // o que todo membro já podia fazer antes dos cargos
const okp=p=>!cur.sid||permIn(cur.sid,me.uid,p,lastChs[cur.cid]);
let lastChs={},colCats=new Set(),suppress=false,dnd=null,ghost=null;
const byPos=(a,b)=>((a[1].pos??1e9)-(b[1].pos??1e9))||(a[0]<b[0]?-1:1);
function layoutOf(chs,cats){
  const L={'':[]};for(const k in cats)L[k]=[];
  Object.entries(chs).sort(byPos).forEach(([id,c])=>L[c.cat&&cats[c.cat]?c.cat:''].push(id));
  return {L,order:Object.entries(cats).sort(byPos).map(x=>x[0])};
}
function rolesOf(sid){
  const raw=(srvMeta[sid]||{}).roles||{},r={...raw},ev=raw.everyone||{};
  r.everyone={name:'@everyone',color:'',perms:{...DEF_EVERYONE,...(ev.perms||{})}};return r;
}
const rolePos=R=>Object.keys(R).filter(k=>k!=='everyone').sort();
const myRoles=(sid,uid)=>Object.keys((((srvMeta[sid]||{}).members||{})[uid]||{}).roles||{});
const effOw=(sid,c)=>{if(!c)return{};const cats=(srvMeta[sid]||{}).cats||{};return (c.cat&&cats[c.cat]&&c.sync!==false)?(cats[c.cat].ow||{}):(c.ow||{})}; // canal sincronizado usa a categoria
function permIn(sid,uid,perm,c){
  const m=srvMeta[sid];if(!m)return perm==='view'||perm==='send'||perm==='react';
  if(m.owner===uid)return true;
  const R=rolesOf(sid),ids=['everyone',...myRoles(sid,uid)];let ok=false;
  for(const id of ids)if(R[id]&&R[id].perms&&R[id].perms.administrator)return true; // administrador ignora tudo
  for(const id of ids)if(R[id]&&R[id].perms&&R[id].perms[perm])ok=true;
  if(c&&CH_PERMS.includes(perm)){
    const ow=effOw(sid,c),ev=ow.everyone||{};
    if(ev.deny&&ev.deny[perm])ok=false;if(ev.allow&&ev.allow[perm])ok=true;
    let dn=false,al=false;
    for(const id of ids){if(id==='everyone')continue;const o=ow[id]||{};if(o.deny&&o.deny[perm])dn=true;if(o.allow&&o.allow[perm])al=true}
    if(dn)ok=false;if(al)ok=true;
  }
  return ok;
}
function roleColor(sid,uid){const R=rolesOf(sid),mine=myRoles(sid,uid);for(const id of rolePos(R))if(mine.includes(id)&&R[id].color)return R[id].color;return''}
const canPost=()=>!(cur.sid&&cur.cid&&!permIn(cur.sid,me.uid,'send',lastChs[cur.cid]));
function applyChanPerm(){
  if(!cur.sid||!cur.cid||cur.dm)return;const inp=$('msgIn'),c=lastChs[cur.cid];if(!c)return;
  const ok=permIn(cur.sid,me.uid,'send',c),w=ok?slowLeft():0;inp.disabled=!ok;
  const fim=castigo();if(fim){inp.disabled=!permIn(cur.sid,me.uid,'timeout')&&!permIn(cur.sid,me.uid,'kick');inp.placeholder='Você está de castigo até '+ate(fim);return}
  inp.placeholder=!ok?'Você não tem permissão para enviar mensagens neste canal':w>0?'Modo lento: espere '+fmtWait(w):'Conversar em #'+c.name+(+c.slow?' (modo lento: '+slowLabel(+c.slow)+')':'');
}
// as regras do banco não enxergam cargos; por isso quem tem "Ignorar Modo Lento" guarda um aviso no próprio cadastro de membro
function syncSlowFree(){
  const sid=cur.sid,m=srvMeta[sid];if(!m||m.owner===me.uid)return;
  const mem=(m.members||{})[me.uid];if(!mem)return;
  const want=permIn(sid,me.uid,'ignore_slow');
  if(!!mem.slowFree!==want)update(ref(db,'servers/'+sid+'/members/'+me.uid),{slowFree:want||null}).catch(()=>{});
}
function refreshChans(){if(cur.sid&&!cur.home){drawChannels(lastChs);fixChan();slowUI();syncSlowFree()}}

/* ---------- Arrastar canais e categorias (mouse e toque) ---------- */
const chansEl=$('chans');
const clearMark=()=>chansEl.querySelectorAll('.dt,.db,.di').forEach(x=>x.classList.remove('dt','db','di'));
function dndBegin(){
  dnd.on=true;dnd.t.classList.add('dragging');
  ghost=dnd.t.cloneNode(true);ghost.classList.add('ghost');ghost.style.width=dnd.t.offsetWidth+'px';
  document.body.append(ghost);document.body.classList.add('dnd');
}
function dndTarget(x,y){
  const e=document.elementFromPoint(x,y);if(!e)return null;
  const ch=e.closest('.ch[data-cid]'),hd=e.closest('.kh[data-cat]'),g=e.closest('.kg');
  const half=(el_)=>{const r=el_.getBoundingClientRect();return y<r.top+r.height/2?'before':'after'};
  if(dnd.t.classList.contains('kh')){
    const k=hd?hd.dataset.cat:ch?(lastChs[ch.dataset.cid]||{}).cat:(g&&g.dataset.cat);
    const t=k&&chansEl.querySelector('.kh[data-cat="'+k+'"]');
    return t&&t!==dnd.t?{el:t,pos:half(t),kind:'cat'}:null;
  }
  if(ch&&ch!==dnd.t)return {el:ch,pos:half(ch),kind:'ch'};
  if(hd)return {el:hd,pos:'into',kind:'into'};
  if(g)return {el:g,pos:'end',kind:'end'};
  return null;
}
function dndCommit(s){
  const sid=cur.sid,cats=(srvMeta[sid]||{}).cats||{},{L,order}=layoutOf(lastChs,cats),t=s.t,d=s.drop,up={};
  if(t.classList.contains('kh')){
    const id=t.dataset.cat;order.splice(order.indexOf(id),1);
    let j=order.indexOf(d.el.dataset.cat);if(d.pos==='after')j++;order.splice(j,0,id);
  }else{
    const id=t.dataset.cid,c=lastChs[id],old=c.cat&&cats[c.cat]?c.cat:'';
    for(const k in L)L[k]=L[k].filter(x=>x!==id);
    let key,idx;
    if(d.kind==='ch'){const rid=d.el.dataset.cid;key=Object.keys(L).find(k=>L[k].includes(rid));idx=L[key].indexOf(rid)+(d.pos==='after'?1:0)}
    else if(d.kind==='into'){key=d.el.dataset.cat;idx=0}
    else{key=d.el.dataset.cat;idx=L[key].length}
    L[key].splice(idx,0,id);
    if(key!==old)up['channels/'+sid+'/'+id+'/sync']=(c.ow&&Object.keys(c.ow).length)?false:null; // quem tinha permissões próprias não passa a herdar da nova categoria
  }
  for(const k in L)L[k].forEach((cid,i)=>{up['channels/'+sid+'/'+cid+'/pos']=i;up['channels/'+sid+'/'+cid+'/cat']=k||null});
  order.forEach((k,i)=>{up['servers/'+sid+'/cats/'+k+'/pos']=i});
  update(ref(db),up).catch(()=>toast('Não foi possível reorganizar os canais.'));
}
function dndEnd(commit){
  if(!dnd)return;clearTimeout(dnd.timer);const s=dnd;dnd=null;
  if(!s.on)return;
  if(ghost){ghost.remove();ghost=null}clearMark();s.t.classList.remove('dragging');document.body.classList.remove('dnd');
  suppress=true;setTimeout(()=>{suppress=false},150);
  if(commit&&s.drop)dndCommit(s);
}
chansEl.addEventListener('pointerdown',e=>{
  if(!permIn(cur.sid,me.uid,'manage_channels')||(e.pointerType==='mouse'&&e.button!==0))return;
  const t=e.target.closest('.ch[data-cid],.kh[data-cat]');if(!t||e.target.closest('.cadd,.cog'))return;
  dnd={t,x:e.clientX,y:e.clientY,on:false,touch:e.pointerType!=='mouse',drop:null};
  if(dnd.touch)dnd.timer=setTimeout(()=>{if(dnd&&!dnd.on){dndBegin();if(navigator.vibrate)navigator.vibrate(15)}},350); // segurar para arrastrar no celular
});
window.addEventListener('pointermove',e=>{
  if(!dnd)return;
  if(!dnd.on){
    const d=Math.hypot(e.clientX-dnd.x,e.clientY-dnd.y);
    if(dnd.touch){if(d>8){clearTimeout(dnd.timer);dnd=null}return}
    if(d>5)dndBegin();else return;
  }
  ghost.style.left=(e.clientX-20)+'px';ghost.style.top=(e.clientY-14)+'px';
  clearMark();dnd.drop=dndTarget(e.clientX,e.clientY);
  if(dnd.drop)dnd.drop.el.classList.add(dnd.drop.pos==='before'?'dt':dnd.drop.pos==='after'?'db':'di');
  const r=chansEl.getBoundingClientRect();if(e.clientY<r.top+30)chansEl.scrollTop-=8;else if(e.clientY>r.bottom-30)chansEl.scrollTop+=8;
});
window.addEventListener('pointerup',()=>dndEnd(true));
window.addEventListener('pointercancel',()=>dndEnd(false));
chansEl.addEventListener('touchmove',e=>{if(dnd&&dnd.on)e.preventDefault()},{passive:false});
chansEl.addEventListener('contextmenu',e=>{if(dnd)e.preventDefault()});
chansEl.addEventListener('click',e=>{if(suppress){e.stopPropagation();e.preventDefault()}},true);

/* ---------- Configurações do servidor: aba Convites ---------- */
async function srvInvites(c,sid){
  c.append(el('h1','','Convites'));
  const box=el('div');c.append(box);box.append(el('div','uempty','Carregando…'));
  let list;
  try{const sn=await get(query(ref(db,'invites'),orderByChild('sid'),equalTo(sid)));list=Object.entries(sn.val()||{})}
  catch{box.innerHTML='';return box.append(el('div','uempty','Não foi possível carregar os convites. Confira as regras do banco de dados (nó "invites").'))}
  box.innerHTML='';
  if(!list.length)return box.append(el('div','uempty','Nenhum convite criado ainda. Use o botão Convidar dentro do servidor.'));
  list.sort((a,b)=>(b[1].ts||0)-(a[1].ts||0));
  const m=srvMeta[sid]||{},R=rolesOf(sid),isOwner=m.owner===me.uid;
  for(const [code,v] of list){
    const link=linkOf(code),who=el('span','','…');
    const memName=m.members&&m.members[v.by]&&m.members[v.by].name;
    if(memName)who.textContent=memName;
    else get(ref(db,'users/'+v.by+'/name')).then(x=>who.textContent=x.val()||'Ex-membro').catch(()=>who.textContent='Ex-membro');
    const row=sRow(link,'\u00a0');const small=row.querySelector('small');small.textContent='';
    small.append('Criado por ',who,' · '+(v.ts?new Date(v.ts).toLocaleDateString('pt-BR'):'—'));
    const cn=v.cid&&cur.sid===sid&&lastChs[v.cid]?lastChs[v.cid].name:null;
    small.append(' · '+(cn?'#'+cn:'qualquer canal'));
    small.append(' · '+(v.role&&R[v.role]?'Cargo: '+(R[v.role].name||'Cargo'):'sem cargo'));
    row.append(btn('Copiar',()=>navigator.clipboard.writeText(link).then(()=>toast('Link copiado.')).catch(()=>toast('Copie manualmente: '+link)),'pri'));
    if(isOwner||v.by===me.uid)row.append(btn('Revogar',async()=>{
      if(!await ask('Revogar este convite? O link deixará de funcionar.','Revogar'))return;
      try{await remove(ref(db,'invites/'+code));row.remove();if(!box.children.length)box.append(el('div','uempty','Nenhum convite criado ainda.'))}
      catch{toast('Não foi possível revogar o convite.')}
    }));
    box.append(row);
  }
}
/* ---------- Configurações do servidor: abas ---------- */
function openServerSettings(sid,tab,sel,sub){
  const m=srvMeta[sid];if(!m)return;
  const own=m.owner===me.uid,ms=own||permIn(sid,me.uid,'manage_server'),mr=permIn(sid,me.uid,'manage_roles');
  if(!ms&&!mr)return;
  const tabs=[...(ms?[['perfil','Perfil do servidor'],['tag','Tag do servidor'],['convites','Convites'],['bots','Bots'],['emojis','Emojis'],['figurinhas','Figurinhas']]:[]),...(mr?[['cargos','Cargos']]:[])];
  if(!tabs.some(t=>t[0]===tab))tab=tabs[0][0];
  S.classList.remove('hidden');S.innerHTML='';
  const nav=el('nav'),sec=el('section'),c=el('div','sc wide'),x=ib('sx','x');x.setAttribute('aria-label','Fechar');x.onclick=closeSettings;
  nav.append(el('h3','',m.name));
  tabs.forEach(([k,n])=>nav.append(btn(n,()=>openServerSettings(sid,k),'sn'+(k===tab?' on':''))));
  if(own)nav.append(btn('Excluir servidor',()=>delServer(sid),'sn red'));
  sec.append(c);janela(nav,sec,x);
  if(tab==='convites')srvInvites(c,sid);
  else if(tab==='bots')srvBots(c,sid);
  else if(tab==='emojis')srvEmojis(c,sid);
  else if(tab==='figurinhas')srvStickers(c,sid);
  else if(tab==='cargos')srvRoles(c,sid,sel,sub);
  else srvProfile(c,sid,tab);
}
/* ---------- Emojis personalizados ---------- */
const CE=/<:([a-z0-9_]{2,20}):([-\w]{15,25})>/g;
// emojis de todos os meus servidores; nomes repetidos ganham ~2, ~3
function myEmojis(){
  const out=[],n={};
  for(const [sid,m] of Object.entries(srvMeta))for(const [name,id] of Object.entries((m&&m.emojis)||{})){
    n[name]=(n[name]||0)+1;out.push({sid,id,name,key:n[name]>1?name+'~'+n[name]:name});
  }
  return out;
}
const encodeEmojis=t=>{const all=myEmojis();return t.replace(/(<:[a-z0-9_]+:[-\w]+>)|:([a-z0-9_]{2,20}(?:~\d+)?):/g,(x,tok,k)=>{const e=!tok&&all.find(e=>e.key===k);return e?'<:'+e.name+':'+e.id+'>':x})};
const ceImg=(id,name)=>{const i=new Image();i.className='cemo';i.dataset.img=id;i.alt=i.title=':'+name+':';loadImg(id).then(v=>{if(v&&v.startsWith('data:image/'))i.src=v}).catch(()=>{});return i};
function ce(node){
  const w=document.createTreeWalker(node,NodeFilter.SHOW_TEXT),list=[];while(w.nextNode())list.push(w.currentNode);
  for(const t of list){
    const s=t.data.split(CE);if(s.length<2)continue;
    const f=document.createDocumentFragment();
    for(let i=0;i<s.length;i+=3){f.append(s[i]);if(i+2<s.length)f.append(ceImg(s[i+2],s[i+1]))}
    t.replaceWith(f);
  }
}
function srvEmojis(c,sid){
  c.append(el('h1','','Emojis'),el('p','cdesc','Carregue uma imagem, arraste para posicionar, ajuste o zoom e salve. Os membros podem usar em qualquer conversa.'));
  const file=document.createElement('input');file.type='file';file.accept='image/*';file.hidden=true;
  const ed=el('div','ced'),list=el('div','clist');c.append(btn('Carregar imagem',()=>file.click(),'pri'),file,ed,list);
  const draw=()=>{
    list.replaceChildren();
    for(const [name,id] of Object.entries(srvMeta[sid]?.emojis||{})){
      const row=el('div','crow');row.append(ceImg(id,name),el('span','',':'+name+':'),btn('Excluir',async()=>{
        try{await set(ref(db,'servers/'+sid+'/emojis/'+name),null);setTimeout(draw,200)}catch{toast('Não foi possível excluir.')}
      }));list.append(row);
    }
  };
  file.onchange=async()=>{
    const f=file.files[0];file.value='';if(!f)return;
    let data;try{data=await cropImage(f,false)}catch{return toast('Não consegui abrir essa imagem.')}
    if(!data)return;
    const pv=new Image();pv.src=data;pv.alt='Prévia do emoji';pv.width=pv.height=64;
    const nm=document.createElement('input');nm.maxLength=20;nm.placeholder='nome_do_emoji';nm.setAttribute('aria-label','Nome do emoji');
    const sv=btn('Salvar emoji',async()=>{
      const name=nm.value.trim().toLowerCase();
      if(!/^[a-z0-9_]{2,20}$/.test(name))return toast('Nome: 2 a 20 letras sem acento, números ou _.');
      if(srvMeta[sid]?.emojis?.[name])return toast('Já existe um emoji com esse nome.');
      sv.disabled=true;
      try{
        const id=push(ref(db,'images')).key;
        await set(ref(db,'images/'+id),data);await set(ref(db,'servers/'+sid+'/emojis/'+name),id);imgCache[id]=data;
        ed.replaceChildren();setTimeout(draw,200);
      }catch{sv.disabled=false;toast('Não foi possível salvar o emoji.')}
    },'pri');
    ed.replaceChildren(pv,nm,sv);nm.focus();
  };
  draw();
}
/* ---------- Figurinhas (como os emojis do servidor, só que grandes) ---------- */
function myStickers(){
  return Object.entries(srvMeta).flatMap(([sid,m])=>Object.entries((m&&m.stickers)||{}).map(([name,id])=>({sid,id,name})));
}
const stkImg=(id,name,cls='stk')=>{const i=new Image();i.className=cls;i.dataset.img=id;i.alt=i.title=String(name||'Figurinha').slice(0,20);loadImg(id).then(v=>{if(v&&v.startsWith('data:image/'))i.src=v}).catch(()=>{});return i};
function drawStickers(q){
  const bd=$('pbd');if(!bd)return;bd.replaceChildren();
  const all=myStickers().filter(e=>!q||e.name.includes(q.toLowerCase()));
  for(const sid of new Set(all.map(e=>e.sid))){
    const h=el('h4','cehd'),g=el('div','stkgrid');h.append(srvIcon(sid),el('span','',srvMeta[sid].name));
    for(const e of all.filter(x=>x.sid===sid)){
      const b=el('button','');b.type='button';b.append(stkImg(e.id,e.name,''));
      b.onclick=()=>post({stk:e.id,sn:e.name}).then(closePick).catch(()=>{});
      g.append(b);
    }
    bd.append(h,g);
  }
  if(!all.length)bd.append(el('div','uempty',q?'Nenhuma figurinha encontrada.':'Nenhuma figurinha ainda. Crie nas configurações do servidor.'));
}
function srvStickers(c,sid){
  c.append(el('h1','','Figurinhas'),el('p','cdesc','Carregue uma imagem, arraste para posicionar, ajuste o zoom e salve. Os membros podem usar em qualquer conversa.'));
  const file=document.createElement('input');file.type='file';file.accept='image/*';file.hidden=true;
  const ed=el('div','ced'),list=el('div','clist');c.append(btn('Carregar imagem',()=>file.click(),'pri'),file,ed,list);
  const draw=()=>{
    list.replaceChildren();
    for(const [name,id] of Object.entries(srvMeta[sid]?.stickers||{})){
      const row=el('div','crow');row.append(stkImg(id,name,'stkmini'),el('span','',name),btn('Excluir',async()=>{
        try{await set(ref(db,'servers/'+sid+'/stickers/'+name),null);setTimeout(draw,200)}catch{toast('Não foi possível excluir.')}
      }));list.append(row);
    }
  };
  file.onchange=async()=>{
    const f=file.files[0];file.value='';if(!f)return;
    let data;try{data=await cropImage(f,'sticker')}catch{return toast('Não consegui abrir essa imagem.')}
    if(!data)return;
    if(data.length>=420000)return toast('Imagem muito pesada. Tente uma mais simples.');
    const pv=new Image();pv.src=data;pv.alt='Prévia da figurinha';pv.width=pv.height=160;
    const nm=document.createElement('input');nm.maxLength=20;nm.placeholder='nome_da_figurinha';nm.setAttribute('aria-label','Nome da figurinha');
    const sv=btn('Salvar figurinha',async()=>{
      const name=nm.value.trim().toLowerCase();
      if(!/^[a-z0-9_]{2,20}$/.test(name))return toast('Nome: 2 a 20 letras sem acento, números ou _.');
      if(srvMeta[sid]?.stickers?.[name])return toast('Já existe uma figurinha com esse nome.');
      sv.disabled=true;
      try{
        const id=push(ref(db,'images')).key;
        await set(ref(db,'images/'+id),data);await set(ref(db,'servers/'+sid+'/stickers/'+name),id);imgCache[id]=data;
        ed.replaceChildren();setTimeout(draw,200);
      }catch{sv.disabled=false;toast('Não foi possível salvar a figurinha.')}
    },'pri');
    ed.replaceChildren(pv,nm,sv);nm.focus();
  };
  draw();
}
/* ---------- De que servidor é? (emoji, figurinha e tag) ---------- */
const indexado=new Set();
// quem administra o servidor grava de qual servidor é cada emoji/figurinha (inclusive os antigos)
function indexaImgs(sid){
  const m=srvMeta[sid];if(!m||!me||!(m.owner===me.uid||permIn(sid,me.uid,'manage_server')))return;
  for(const id of [...Object.values(m.emojis||{}),...Object.values(m.stickers||{})])
    if(!indexado.has(id)){indexado.add(id);set(ref(db,'imgSrv/'+id),sid).catch(()=>{})} // falha se já existe
}
async function srvDaImg(id){
  const meu=Object.entries(srvMeta).find(([,m])=>[...Object.values(m?.emojis||{}),...Object.values(m?.stickers||{})].includes(id));
  if(meu)return meu[0];
  return (await get(ref(db,'imgSrv/'+id))).val();
}
// m = null mostra o cartão de servidor privado
function cartaoSrv(sid,m){
  const c=el('div','scard'),ico=el('div','sci','?'),faixa=el('div','sfaixa'),corpo=el('div','scorpo'),h=el('h3','','Servidor privado');
  corpo.append(ico,h);
  if(!m){corpo.append(el('p','','O servidor limitou quem pode ver este Perfil.'));c.append(faixa,corpo);return c}
  faixa.style.background=bnrBg(m.banner||0);
  ico.textContent=(m.name||'?').slice(0,2).toUpperCase();
  if(m.icon)loadImg(m.icon).then(v=>{if(v){const i=new Image();i.src=v;i.alt='';ico.replaceChildren(i)}}).catch(()=>{});
  h.textContent=m.name||'Servidor';
  if(m.tag?.t){const t=el('span','stag');t.append(tagSym(m.tag.e),el('span','',String(m.tag.t).slice(0,4)));h.append(' ',t)}
  const mem=Object.keys(m.members||{}),on=mem.filter(u=>stOf(pres[u])!=='offline').length,stats=el('div','sstats');
  stats.append(el('span','son',on+' online'),el('span','stot',mem.length+(mem.length===1?' membro':' membros')));
  corpo.append(stats,el('p','','Desde '+new Date(sidTime(sid)).toLocaleDateString('pt-BR',{month:'short',year:'numeric'})));
  if(m.desc)corpo.append(el('p','sdesc',String(m.desc).slice(0,200)));
  const traits=(Array.isArray(m.traits)?m.traits:[]).filter(t=>t&&t.t);
  if(traits.length){const ch=el('div','chips');traits.slice(0,5).forEach(t=>ch.append(el('span','',(t.e||'😊')+' '+t.t)));corpo.append(ch)}
  c.append(faixa,corpo);return c;
}
// cartão flutuante que abre ao lado de uma tag, emoji ou figurinha
let popSrv=null,popVez=0;
function fecharPopSrv(){popVez++;popSrv?.remove();popSrv=null}
document.addEventListener('pointerdown',e=>{if(popSrv&&!popSrv.contains(e.target))fecharPopSrv()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&popSrv){e.stopPropagation();fecharPopSrv()}},true);
window.addEventListener('resize',fecharPopSrv);
async function srvCard(sid,alvo,img){
  fecharPopSrv();const vez=popVez,r=alvo.getBoundingClientRect();
  let m=null,convite=null;
  try{if(sid)m=(await get(ref(db,'servers/'+sid))).val()}catch{}
  const dentro=!!m?.members?.[me.uid],ver=m&&(dentro||m.public===true);
  if(ver&&!dentro&&m.pubInv){try{if((await get(ref(db,'invites/'+m.pubInv+'/sid'))).val()===sid)convite=m.pubInv}catch{}}
  if(vez!==popVez)return;
  const p=el('div','srvpop');p.setAttribute('role','dialog');
  const card=cartaoSrv(sid,ver?m:null),corpo=card.querySelector('.scorpo');p.append(card);
  if(img){
    const linha=el('div','simg'),i=img.cloneNode();i.removeAttribute('data-img');i.className='';
    linha.append(i,el('span','',(img.classList.contains('stk')?'Figurinha ':'Emoji ')+img.alt));corpo.append(linha);
  }
  if(dentro)corpo.append(btn('Ir para o servidor',()=>{fecharPopSrv();closeModal();pickServer(sid,m.name)},'b2 sjoin'));
  else if(convite){
    const b=btn('Juntar-se',async()=>{
      b.disabled=true;
      try{await joinServer(sid,{code:convite});fecharPopSrv();closeModal();pickServer(sid,m.name)}
      catch(e){console.warn(e);b.disabled=false;if(e!=='ban')toast('Não foi possível entrar no servidor.')}
    },'b2 sjoin');corpo.append(b);
  }else if(ver)corpo.append(el('p','','Para entrar, peça um convite.'));
  document.body.append(p);popSrv=p;tw(p);
  const posicionar=()=>{
    const w=p.offsetWidth,h=p.offsetHeight;
    let x=r.right+8;if(x+w>innerWidth-8)x=r.left-w-8;
    p.style.left=Math.max(8,Math.min(x,innerWidth-w-8))+'px';
    p.style.top=Math.max(8,Math.min(r.top-40,innerHeight-h-8))+'px';
  };
  posicionar();
}
// convite usado pelo botão "Juntar-se" dos servidores com perfil público
async function convitePublico(sid,publico){
  const atual=(await get(ref(db,'servers/'+sid+'/pubInv'))).val();
  if(!publico){
    if(atual){await set(ref(db,'servers/'+sid+'/pubInv'),null);await remove(ref(db,'invites/'+atual)).catch(()=>{})}
    return;
  }
  if(atual&&(await get(ref(db,'invites/'+atual+'/sid'))).val()===sid)return;
  const code=push(ref(db,'invites')).key;
  await set(ref(db,'invites/'+code),{sid,by:me.uid,ts:serverTimestamp()});
  await set(ref(db,'servers/'+sid+'/pubInv'),code);
}
document.addEventListener('click',e=>{
  const i=e.target.closest?.('.m .cemo[data-img], .m .stk[data-img]');if(!i)return;
  e.preventDefault();e.stopPropagation();
  srvDaImg(i.dataset.img).then(sid=>srvCard(sid,i,i)).catch(()=>srvCard(null,i,i));
},true);
/* ---------- "Fulano está digitando" ---------- */
let digPath=null,digUn=null,digQuem={},digMeu=null,digUlt=0;
const digAqui=()=>!me||cur.home?null:cur.dm?'typingDm/'+cur.dm:cur.sid&&cur.cid?'typing/'+cur.sid+'/'+cur.cid:null;
function digParar(){if(!digMeu)return;const r=ref(db,digMeu);digMeu=null;digUlt=0;remove(r).catch(()=>{})}
function digPinta(){
  const box=$('typingBar');if(!box)return;
  const nomes=Object.entries(digQuem).filter(([u,v])=>u!==me?.uid&&!relacao(u)&&v&&nowTs()-v.t<7000).map(([,v])=>String(v.n||'Alguém').slice(0,32));
  const chave=nomes.join('\n');if(box.dataset.k===chave)return;box.dataset.k=chave; // não reinicia a animação à toa
  box.hidden=!nomes.length;if(!nomes.length)return;
  const pts=el('span','pontos');pts.append(el('i'),el('i'),el('i'));
  const txt=el('span');
  if(nomes.length>3)txt.textContent='Várias pessoas estão digitando';
  else{
    nomes.forEach((n,i)=>{if(i)txt.append(i===nomes.length-1?' e ':', ');txt.append(el('b','',n))});
    txt.append(nomes.length>1?' estão digitando':' está digitando');
  }
  box.replaceChildren(pts,txt);tw(txt);
}
setInterval(()=>{ // acompanha a troca de canal e apaga avisos vencidos
  const p=digAqui();
  if(p!==digPath){
    digParar();if(digUn)digUn();digUn=null;digPath=p;digQuem={};
    if(p)digUn=onValue(ref(db,p),s=>{digQuem=s.val()||{};digPinta()},()=>{});
  }
  digPinta();
},500);
$('msgIn').addEventListener('input',()=>{
  const p=digAqui();if(!$('msgIn').value.trim()||!p||!canPost())return digParar();
  if(digMeu===p+'/'+me.uid&&Date.now()-digUlt<3000)return;
  digMeu=p+'/'+me.uid;digUlt=Date.now();
  const r=ref(db,digMeu);onDisconnect(r).remove();set(r,{n:myName(),t:serverTimestamp()}).catch(()=>{});
});
$('form').addEventListener('submit',digParar);
/* ---------- Conversa presa no final ---------- */
// links, players e imagens carregam depois e mudam a altura; se a pessoa estava no fim, continua no fim
{
  const box=$('msgs');let noFim=true;
  box.addEventListener('scroll',()=>{noFim=box.scrollHeight-box.scrollTop-box.clientHeight<80},{passive:true});
  const ro=new ResizeObserver(()=>{if(noFim)box.scrollTop=box.scrollHeight});
  ro.observe(box);
  new MutationObserver(ms=>{
    for(const m of ms){
      m.removedNodes.forEach(n=>n.nodeType===1&&ro.unobserve(n));
      m.addedNodes.forEach(n=>n.nodeType===1&&ro.observe(n));
    }
    if(!box.querySelector('.m'))noFim=true; // trocou de conversa
  }).observe(box,{childList:true});
}
/* ---------- Denúncias e painel do admin ---------- */
let souAdm=false,cargo='',admUn=[],denuncias={},banidos={},listaAdm=null,jaVi=null,admAba='den',banido=null;
const MOTIVOS=['Não gostei disso','Spam','Abuso ou assédio','Desinformação nociva ou glorificação da violência','Expondo informações pessoais de identificação','Outra coisa'];
// clicar no motivo já envia; msg (opcional) mostra a mensagem escolhida
function denunciar(tipo,alvo,nome,extra={},msg=null){
  const d=view('<div class="pad den"><h2></h2><p>Selecione a opção que melhor descreve o problema.</p><div class="den-l"></div></div>');
  d.querySelector('h2').textContent='Denunciar '+({perfil:'perfil',msg:'mensagem',servidor:'servidor'})[tipo];
  const lista=d.querySelector('.den-l');
  if(msg){
    const card=el('div','den-m'),col=el('div',''),topo=el('div','');
    topo.append(el('b','',msg.name||'?'),el('small','',new Date(msg.ts).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})));
    col.append(topo,el('div','den-t',msg.text||(msg.stk?'Figurinha':msg.gif?'GIF':msg.poll?'Enquete':msg.img?'Imagem':'Mensagem')));
    card.append(avatar(msg.name||'?',msg.uid),col);tw(col);
    lista.before(el('h4','','Mensagem selecionada'),card);
  }
  let enviando=false;
  for(const motivo of MOTIVOS){
    const b=el('button','den-o');b.type='button';b.append(el('span','',motivo),el('span','den-s','›'));
    b.onclick=async()=>{
      if(enviando)return;enviando=true;
      try{
        await set(push(ref(db,'reports')),{type:tipo,target:alvo,name:String(nome||'').slice(0,60),by:me.uid,byName:myName().slice(0,60),reason:motivo,ts:serverTimestamp(),...extra});
        denunciaEnviada(tipo,alvo,nome);
      }catch{enviando=false;toast('Não foi possível enviar a denúncia.')}
    };
    lista.append(b);
  }
  showModal(d);
}
function denunciaEnviada(tipo,alvo,nome){
  const d=view('<div class="pad den"><h2>Denúncia enviada</h2><div class="den-ok" aria-hidden="true">✓</div><p>Obrigado por ajudar a tornar o Concord mais seguro.</p></div>'),box=d.querySelector('.den');
  if(tipo!=='servidor'&&alvo!==me.uid){
    const lista=el('div','den-a');
    const acao=(rotulo,desc,rel,feito,cls)=>{
      const linha=el('div','den-r'),txt=el('div','');
      txt.append(el('b','',rotulo+' '+(nome||'esta pessoa')),el('small','',desc));tw(txt);
      const b=btn(rotulo,async()=>{
        b.disabled=true;
        try{await marcar(alvo,rel);blocos[alvo]=rel;b.textContent=feito;document.querySelectorAll('#msgs .m').forEach(ocultar)}
        catch{b.disabled=false;toast('Não foi possível. Confira as regras do Firebase.')}
      },cls);
      if(relacao(alvo)===rel){b.textContent=feito;b.disabled=true}
      linha.append(txt,b);lista.append(linha);
    };
    acao('Ignorar','Dê espaço a si sem que a pessoa saiba','ignore','Ignorado','sec');
    acao('Bloquear','Parar de ver as mensagens dela','block','Bloqueado','den-blq');
    box.append(el('h4','','Outras ações que você pode tomar'),lista);
  }
  box.append(btn('Pronto',closeModal,'pri den-pronto'));
  showModal(d);
}
function denunciarMsg(m){
  const extra={path:msgPath()+'/'+m.id};
  for(const k of ['text','img','stk','gif'])if(typeof m[k]==='string')extra[k]=m[k];
  denunciar('msg',m.uid,m.name,extra,m);
}
// botão de clicar duas vezes para confirmar
function perigo(rotulo,acao){
  let armado=false;
  const b=btn(rotulo,async()=>{
    if(!armado){armado=true;b.textContent='Confirmar?';setTimeout(()=>{armado=false;b.textContent=rotulo},3000);return}
    b.disabled=true;
    try{await acao();toast('Feito.')}catch(e){console.warn(e);b.disabled=false;toast('Sem permissão. Confira as regras do Firebase.')}
  },'adm-x');
  return b;
}
async function apagarServidor(sid){
  const s=(await get(ref(db,'servers/'+sid))).val();if(!s)return;
  const up={['servers/'+sid]:null,['channels/'+sid]:null,['messages/'+sid]:null,['access/'+sid]:null};
  for(const u of Object.keys(s.members||{}))up['userServers/'+u+'/'+sid]=null;
  await update(ref(db),up);
}
const banir=(uid,motivo='')=>uid===me.uid?Promise.reject(new Error('não dá pra banir a si mesmo')):set(ref(db,'banned/'+uid),{ts:serverTimestamp(),motivo}).catch(()=>set(ref(db,'banned/'+uid),{ts:serverTimestamp()}));
const DURACOES=[['10 minutos',6e5],['1 hora',36e5],['1 dia',864e5],['7 dias',6048e5],['30 dias',2592e6]];
let punidos={};
const ate=t=>new Date(t).toLocaleString('pt-BR');
const ehAdm=()=>cargo==='adm'||cargo==='dono';
function punir(uid){
  const box=el('div','adm-p'),tipo=el('select',''),dur=el('select',''),txt=el('input','');
  [['aviso','Enviar aviso'],['mute','Limitar (não envia mensagens)'],['susp','Suspender temporariamente'],['ban','Suspender permanentemente']].filter(([v])=>ehAdm()||v==='aviso'||v==='mute').forEach(([v,n])=>tipo.append(new Option(n,v)));
  DURACOES.forEach(([n,v])=>dur.append(new Option(n,v)));
  tipo.setAttribute('aria-label','Punição');dur.setAttribute('aria-label','Duração');
  txt.maxLength=200;txt.placeholder='Texto do aviso ou motivo';
  dur.hidden=true;tipo.onchange=()=>dur.hidden=tipo.value!=='mute'&&tipo.value!=='susp';
  box.append(tipo,dur,txt,perigo('Aplicar',async()=>{
    if(uid===me.uid)throw new Error('não dá pra punir a si mesmo');
    const t=tipo.value,motivo=txt.value.trim();
    if(t==='aviso'){
      await set(push(ref(db,'warnings/'+uid)),{text:motivo||'Siga as regras do Concord.',ts:serverTimestamp()});
      await update(ref(db,'sanctions/'+uid),{aviso:nowTs()+AVISO_DURA,avisoMotivo:motivo});
    }
    else if(t==='ban')await banir(uid,motivo);
    else await update(ref(db,'sanctions/'+uid),{[t]:nowTs()+Number(dur.value),[t+'Motivo']:motivo});
  }));
  return box;
}
function painel(){
  const p=$('admPanel');if(!p||p.querySelector('.adm-p input:focus,.adm-p select:focus'))return;
  const lista=p.querySelector('.adm-l');lista.replaceChildren();
  p.querySelectorAll('.adm-t button').forEach(b=>b.classList.toggle('on',b.dataset.a===admAba));
  p.querySelector('[data-a=adm]').hidden=cargo!=='dono';
  if(admAba==='adm'&&cargo==='dono'){abaAdmins(lista);return}
  if(admAba==='ban'){
    const itensP=Object.keys(banidos).map(uid=>[uid,'Suspenso permanentemente',()=>set(ref(db,'banned/'+uid),null)]);
    for(const [uid,v] of Object.entries(punidos))for(const [k,rot] of [['aviso','Com aviso'],['mute','Limitado'],['susp','Suspenso']])
      if(v[k]>nowTs())itensP.push([uid,rot+' até '+ate(v[k]),()=>update(ref(db,'sanctions/'+uid),{[k]:null,[k+'Motivo']:null})]);
    for(const [uid,desc,tirar] of itensP){
      const c=el('div','adm-c'),n=el('b','',uid);
      get(ref(db,'users/'+uid+'/name')).then(s=>{if(s.val())n.textContent=s.val()}).catch(()=>{});
      const a=el('div','adm-a');if(ehAdm()||/^(Com aviso|Limitado)/.test(desc))a.append(perigo('Remover punição',tirar));c.append(n,el('small','',desc),a);lista.append(c);
    }
    if(!itensP.length)lista.append(el('p','adm-v','Ninguém punido.'));
    return;
  }
  const itens=Object.entries(denuncias).sort((a,b)=>b[1].ts-a[1].ts);
  for(const [id,r] of itens){
    const c=el('div','adm-c'),a=el('div','adm-a');
    c.append(el('small','',({perfil:'Perfil',msg:'Mensagem',servidor:'Servidor'}[r.type]||r.type)+' · '+new Date(r.ts).toLocaleString('pt-BR')),
      el('b','',r.name||r.target),el('div','','Motivo: '+r.reason));
    if(r.obs)c.append(el('div','',r.obs));
    if(r.text)c.append(el('blockquote','',r.text));
    if(r.img||r.stk)c.append(stkImg(r.img||r.stk,'Imagem denunciada','adm-img'));
    if(r.gif&&/^https:\/\//.test(r.gif)){const l=el('a','','Abrir GIF');l.href=r.gif;l.target='_blank';l.rel='noopener noreferrer';c.append(l)}
    c.append(el('small','','Denunciado por '+(r.byName||r.by)));
    if(r.type==='msg')a.append(perigo('Apagar mensagem',()=>remove(ref(db,r.path))));
    if(r.type==='perfil'&&ehAdm())a.append(perigo('Limpar foto e bio',()=>update(ref(db),{['avatars/'+r.target]:null,['users/'+r.target+'/bio']:null})));
    if(r.type==='servidor'&&ehAdm())a.append(perigo('Apagar servidor',()=>apagarServidor(r.target)));
    a.append(perigo('Arquivar',()=>remove(ref(db,'reports/'+id))));
    c.append(a);
    if(r.type!=='servidor')c.append(punir(r.target));
    else get(ref(db,'servers/'+r.target+'/owner')).then(o=>{if(o.val())c.append(el('small','','Punir o dono do servidor:'),punir(o.val()))}).catch(()=>{});
    lista.append(c);
  }
  if(!itens.length)lista.append(el('p','adm-v','Nenhuma denúncia. Tudo em ordem.'));
}
const CARGOS={mod:'Moderador',adm:'Admin',dono:'Dono'};
async function addAdmin(arroba,novo){
  const h=cleanUser(arroba);
  if(!UN_RE.test(h))return toast('Digite um @ válido.');
  try{
    const uid=(await get(ref(db,'usernames/'+h))).val();
    if(!uid)return toast('Não achei ninguém com esse @.');
    await set(ref(db,'admins/'+uid),novo);toast('@'+h+' agora é '+CARGOS[novo]+'.');
  }catch(e){console.warn(e);toast('Sem permissão. Confira as regras do Firebase.')}
}
function abaAdmins(lista){
  const form=el('div','adm-p'),campo=el('input','');campo.placeholder='@usuario';campo.maxLength=21;campo.setAttribute('aria-label','@ da pessoa');
  const sel=el('select','');sel.setAttribute('aria-label','Cargo');sel.append(new Option('Moderador','mod'),new Option('Admin','adm'));
  let armado='';
  const b=btn('Dar cargo',async()=>{
    const v=campo.value.trim();if(!v)return toast('Digite o @ da pessoa.');
    if(armado!==v){armado=v;b.textContent='Confirmar?';return}
    armado='';b.disabled=true;await addAdmin(v,sel.value);b.disabled=false;b.textContent='Dar cargo';campo.value='';
  },'adm-x');
  campo.oninput=()=>{armado='';b.textContent='Dar cargo'};
  form.append(campo,sel,b);lista.append(form);
  if(!listaAdm){lista.append(el('p','adm-v','Para ver a lista de admins, publique a regra nova.'));return}
  for(const uid of Object.keys(listaAdm).filter(k=>listaAdm[k])){
    const c=el('div','adm-c'),n=el('b','',uid);
    get(ref(db,'users/'+uid)).then(r=>{const u=r.val();if(u?.name)n.textContent=u.name+(u.username?' (@'+u.username+')':'')}).catch(()=>{});
    c.append(n,el('small','',CARGOS[listaAdm[uid]===true?'adm':listaAdm[uid]]||''));
    if(uid!==me.uid&&listaAdm[uid]!=='dono'){const a=el('div','adm-a');a.append(perigo('Remover cargo',()=>set(ref(db,'admins/'+uid),null)));c.append(a)}
    lista.append(c);
  }
}
function abrirPainel(){
  if($('admPanel'))return;
  window.Notification?.permission==='default'&&Notification.requestPermission();
  const p=el('div','');p.id='admPanel';
  p.innerHTML='<div class="adm-box" role="dialog" aria-label="Painel do admin"><header><h2>Painel do admin</h2><button type="button" class="adm-f" aria-label="Fechar">×</button></header><div class="adm-t"><button type="button" data-a="den">Denúncias</button><button type="button" data-a="ban">Punições</button><button type="button" data-a="adm" hidden>Equipe</button></div><div class="adm-l"></div></div>';
  p.querySelector('.adm-f').onclick=()=>p.remove();p.onclick=e=>{if(e.target===p)p.remove()};
  p.querySelectorAll('.adm-t button').forEach(b=>b.onclick=()=>{admAba=b.dataset.a;painel()});
  document.body.append(p);painel();
}
function admSelo(){const b=$('admBtn');if(!b)return;const n=Object.keys(denuncias).length;b.dataset.n=n>99?'99+':n||'';b.title='Painel do admin'+(n?` (${n})`:'')}
function admIniciar(uid){
  admUn.forEach(f=>f());admUn=[];souAdm=false;cargo='';banido=null;denuncias={};banidos={};jaVi=null;$('admBtn')?.remove();$('admPanel')?.remove();
  if(!uid)return;
  admUn.push(onValue(ref(db,'banned/'+uid),s=>{banido=s.exists()?(s.val()||{}):null;penaTela()},()=>{}));
  admUn.push(onValue(ref(db,'admins/'+uid),s=>{
    const v=s.val(),novo=v===true?'adm':['mod','adm','dono'].includes(v)?v:'';
    if(souAdm){if(novo!==cargo)location.reload();return} // o cargo mudou
    if(!novo)return;
    cargo=novo;souAdm=true;
    const b=ib('','shield');b.id='admBtn';b.type='button';b.onclick=abrirPainel;
    // fica DENTRO da barra; a lista é redesenhada às vezes, então o botão volta sozinho
    const rail=$('servers'),repor=()=>{if(b.parentElement!==rail)rail.append(b);admSelo()};
    const obs=new MutationObserver(repor);obs.observe(rail,{childList:true});repor();admUn.push(()=>obs.disconnect());
    admUn.push(onValue(ref(db,'reports'),r=>{
      denuncias=r.val()||{};const ids=Object.keys(denuncias);
      const novas=ids.filter(i=>!jaVi?.has(i)).length;
      if(novas){
        const txt=jaVi?'Nova denúncia recebida.':novas===1?'Há 1 denúncia pendente.':`Há ${novas} denúncias pendentes.`;
        toast(txt);
        if(window.Notification?.permission==='granted')try{new Notification('Concord',{body:txt,icon:'assets/favicon.png'})}catch{}
      }
      jaVi=new Set(ids);admSelo();painel();
    },()=>toast('Não consegui ler as denúncias. Publique as regras novas.')));
    admUn.push(onValue(ref(db,'sanctions'),x=>{punidos=x.val()||{};painel()},()=>{}));
    admUn.push(onValue(ref(db,'banned'),x=>{banidos=x.val()||{};painel()},()=>{}));
    admUn.push(onValue(ref(db,'admins'),x=>{listaAdm=x.val()||{};painel()},()=>{listaAdm=null}));
  },()=>{}));
}
onAuthStateChanged(auth,u=>admIniciar(u?.uid));
let pena={},penaUn=[],avisos={};
const mutado=()=>pena.mute>nowTs();
let saindo=false;
function penaTela(){
  const nivel=nivelConta();let t=$('suspTela');
  // punição de "em risco" para cima derruba a sessão; ao entrar de novo aparece só o status
  if(nivel>=3&&!entrouAgora){
    if(!saindo){
      saindo=true;$('app').inert=$('settings').inert=true;closeSettings();closeModal();
      sair().then(()=>{$('aErr').textContent='Você foi desconectado por uma punição. Entre de novo para ver o status da conta.'}).finally(()=>saindo=false);
    }
    return;
  }
  if(nivel>=3){
    const chave=JSON.stringify([nivel,pena,banido]);
    if(!t){
      t=el('div','telapena bloqueio');t.id='suspTela';document.body.append(t);
      leaveCall();closeSettings();closeModal();
    }
    if(t.dataset.k!==chave){t.dataset.k=chave;telaBloqueio(t)}
  }else t?.remove();
  $('app').inert=$('settings').inert=nivel>=3;
  let m=$('muteBar');
  if(mutado()){
    if(!m){m=el('div','');m.id='muteBar';$('form').append(m)}
    m.textContent='Você não pode enviar mensagens até '+ate(pena.mute)+(pena.muteMotivo?' · '+pena.muteMotivo:'');
  }else m?.remove();
}
/* ---------- Status da conta, regras e termos ---------- */
const AVISO_DURA=2592e6; // um aviso deixa a conta "limitada" por 30 dias
const NIVEIS=[
  {curto:'Tudo certo',titulo:'Sua conta está em dia',cls:'ok',txt:'Obrigado por seguir as regras do Concord. Se algo mudar, aparece aqui.'},
  {curto:'Limitado',titulo:'Status limitado',cls:'aviso',txt:'Você recebeu um aviso. Se quebrar as regras de novo, pode perder o acesso a funções.'},
  {curto:'Muito limitado',titulo:'Status muito limitado',cls:'mute',txt:'Você não pode enviar mensagens. Uma nova violação pode suspender sua conta.'},
  {curto:'Em risco',titulo:'Conta em risco',cls:'risco',txt:'Sua conta está suspensa temporariamente. Uma nova violação pode suspendê-la para sempre.'},
  {curto:'Suspensa',titulo:'Conta suspensa permanentemente',cls:'ban',txt:'Por violações graves das regras, você não pode mais usar o Concord.'}
];
const nivelConta=()=>banido?4:pena.susp>nowTs()?3:mutado()?2:pena.aviso>nowTs()?1:0;
function violacoes(){
  const ativas=[],antigas=[];
  if(banido)ativas.push({nome:'Suspensão permanente',motivo:banido.motivo});
  for(const [k,nome] of [['susp','Suspensão temporária'],['mute','Limitação de mensagens'],['aviso','Aviso']]){
    const fim=pena[k];if(!fim)continue;
    (fim>nowTs()?ativas:antigas).push({nome,motivo:pena[k+'Motivo'],fim});
  }
  return {ativas,antigas};
}
function statusBox(){
  const n=nivelConta(),N=NIVEIS[n],box=el('div','st-box st-'+N.cls);
  const titulo=el('h2','',N.titulo),barra=el('ol','st-barra');
  if(me){const foto=avatar(myName(),me.uid);foto.classList.add('st-foto');box.append(foto)}
  NIVEIS.forEach((v,i)=>{const li=el('li',i===n?'on':'');li.append(el('i','',i===n?(n===0?'✓':n===4?'✕':'!'):''),el('span','',v.curto));barra.append(li)});
  box.append(titulo,el('p','st-txt',N.txt),barra);
  const {ativas,antigas}=violacoes();
  for(const [rot,lista,aberta] of [['Violações ativas',ativas,true],['Violações expiradas',antigas,false]]){
    const d=el('details','st-viol');d.open=aberta&&lista.length>0;
    d.append(el('summary','',rot+' ('+lista.length+')'));
    if(!lista.length)d.append(el('p','','Nenhuma.'));
    for(const v of lista){
      const item=el('div','st-item');item.append(el('b','',v.nome));
      if(v.motivo)item.append(el('span','','Motivo: '+v.motivo));
      if(v.fim)item.append(el('small','',(v.fim>nowTs()?'Expira em ':'Expirou em ')+ate(v.fim)));
      d.append(item);
    }
    box.append(d);
  }
  return box;
}
const REGRAS=[
  ['Respeite as pessoas','Não faça assédio, ameaças, discurso de ódio nem perseguição.'],
  ['Proteja menores','Qualquer conteúdo que sexualize ou coloque menores em risco leva a suspensão permanente.'],
  ['Sem conteúdo violento ou chocante','Não envie imagens de violência extrema, gore ou que incentivem alguém a se machucar.'],
  ['Privacidade','Não publique dados, fotos ou conversas de outra pessoa sem permissão.'],
  ['Sem spam e golpes','Não faça flood, links maliciosos, roubo de conta nem se passe por outra pessoa.'],
  ['Cumpra a lei','Não use o Concord para atividades ilegais.'],
  ['Não burle punições','Criar outra conta para fugir de uma punição também é violação.']
];
const TERMOS=[
  ['O que é o Concord','O Concord é uma paródia independente, sem ligação com o Discord.'],
  ['Sua conta','Você é responsável pela sua senha e pelo que for feito com a sua conta.'],
  ['Seu conteúdo','O que você envia fica guardado no banco de dados do app para funcionar. Envie apenas o que você tem direito de compartilhar.'],
  ['Moderação','A equipe pode apagar conteúdo, avisar, limitar, suspender ou banir contas que quebrem as regras.'],
  ['Denúncias','Mensagens, perfis e servidores denunciados podem ser analisados pelos administradores.'],
  ['Mudanças','O app é um projeto em desenvolvimento e pode mudar, ficar fora do ar ou perder dados.']
];
function textoBox(titulo,itens){
  const box=el('div','st-doc');box.append(el('h2','',titulo));
  for(const [h,t] of itens)box.append(el('h4','',h),el('p','',t));
  return box;
}
const DOCS={status:statusBox,regras:()=>textoBox('Regras da comunidade',REGRAS),termos:()=>textoBox('Termos de uso',TERMOS)};
function telaBloqueio(t){
  const c=el('div','penacard st-card');
  c.append(statusBox(),btn('Sair da conta',sair,'pri'));
  t.replaceChildren(c);
}
for(const k in DOCS)PAGES[k]=c=>c.append(DOCS[k]());

function avisoTela(){
  $('avisoTela')?.remove();
  const [id,a]=Object.entries(avisos)[0]||[];if(!id)return;
  const t=el('div','telapena'),c=el('div','penacard');t.id='avisoTela';
  c.append(el('h2','','Você recebeu um aviso'),el('p','',a.text),btn('Entendi',()=>remove(ref(db,'warnings/'+me.uid+'/'+id)).catch(()=>t.remove()),'pri'));
  t.append(c);document.body.append(t);
}
onAuthStateChanged(auth,u=>{
  penaUn.forEach(f=>f());penaUn=[];pena={};avisos={};$('suspTela')?.remove();$('avisoTela')?.remove();$('muteBar')?.remove();
  if(!u){entrouAgora=false;$('app').inert=$('settings').inert=false;return}
  penaUn.push(onValue(ref(db,'sanctions/'+u.uid),s=>{pena=s.val()||{};penaTela()},()=>{}));
  penaUn.push(onValue(ref(db,'warnings/'+u.uid),s=>{avisos=s.val()||{};avisoTela()},()=>{}));
  const rel=setInterval(penaTela,5000);penaUn.push(()=>clearInterval(rel)); // libera sozinho quando o prazo acaba
});

/* ---------- Bloquear e ignorar ---------- */
let blocos={},blocosUn=null;
const relacao=uid=>blocos[uid]||null; // 'block', 'ignore' ou null
onAuthStateChanged(auth,u=>{
  blocosUn?.();blocosUn=null;blocos={};
  if(u)blocosUn=onValue(ref(db,'blocks/'+u.uid),s=>{blocos=s.val()||{};document.querySelectorAll('#msgs .m').forEach(ocultar)},()=>{});
});
function ocultar(row){
  const r=relacao(row.dataset.uid),estado=r||'';
  if((row.dataset.rel||'')===estado)return;
  row.dataset.rel=estado;row.querySelector('.ocb')?.remove();row.classList.toggle('oculta',!!r);
  if(!r)return;
  const rot=r==='block'?'Mensagem de pessoa bloqueada':'Mensagem de pessoa ignorada';
  const b=el('button','ocb',rot+' · mostrar');b.type='button';
  b.onclick=e=>{e.stopPropagation();const esconde=row.classList.toggle('oculta');b.textContent=rot+(esconde?' · mostrar':' · esconder')};
  row.prepend(b);
}
async function marcar(uid,tipo){ // tipo: 'block', 'ignore' ou null
  const dm=[me.uid,uid].sort().join('_');
  await set(ref(db,'blocks/'+me.uid+'/'+uid),tipo);
  await set(ref(db,'dmBlocks/'+dm+'/'+me.uid),tipo==='block'?true:null).catch(()=>{});
  if(tipo==='block')for(const p of ['friends/'+me.uid+'/'+uid,'friends/'+uid+'/'+me.uid,'friendRequests/'+me.uid+'/'+uid,'friendRequests/'+uid+'/'+me.uid])
    await remove(ref(db,p)).catch(()=>{});
}
function botoesRelacao(banner,uid,depois){
  const r=relacao(uid);
  const mk=(cls,icone,rotulo,tipo,aviso)=>{
    const x=ib('idbtn ico '+cls+(tipo===null?' on':''),icone);x.type='button';x.title=rotulo;x.setAttribute('aria-label',rotulo);
    x.onclick=async()=>{
      try{await marcar(uid,tipo);blocos[uid]=tipo;toast(aviso);depois()}catch{toast('Não foi possível. Confira as regras do Firebase.')}
    };
    banner.append(x);
  };
  r==='ignore'?mk('ign','eyeoff','Deixar de ignorar',null,'Você não está mais ignorando.'):mk('ign','eyeoff','Ignorar','ignore','Pessoa ignorada.');
  r==='block'?mk('blq','ban','Desbloquear',null,'Pessoa desbloqueada.'):mk('blq','ban','Bloquear','block','Pessoa bloqueada.');
}
const PAL=['#1abc9c','#2ecc71','#3498db','#9b59b6','#e91e63','#f1c40f','#e67e22','#e74c3c','#95a5a6','#607d8b','#11806a','#1f8b4c','#206694','#71368a','#ad1457','#c27c0e','#a84300','#992d22','#979c9f','#546e7a'];
// seletor de cor próprio (sem a janela genérica do sistema)
const clamp01=x=>Math.min(1,Math.max(0,x));
function hsv2hex(h,s,v){const f=n=>{const k=(n+h/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};return '#'+[f(5),f(3),f(1)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('')}
function hex2hsv(hex){
  const n=parseInt(hex.slice(1),16),r=(n>>16)/255,g=((n>>8)&255)/255,b=(n&255)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;
  let h=0;if(d){h=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h=(h*60+360)%360}
  return [h,mx?d/mx:0,mx];
}
const ink=hex=>{const n=parseInt((hex||'#000000').slice(1),16);return (0.299*(n>>16)+0.587*((n>>8)&255)+0.114*(n&255))>150?'#111':'#fff'}; // texto legível sobre qualquer cor
function mkPicker(init,onApply){
  const w=el('div','cpop');let [h,s,v]=hex2hsv(/^#[0-9a-f]{6}$/i.test(init)?init:'#ff6a00');
  w.innerHTML='<div class="svb"><i></i></div><input type="range" class="hue" min="0" max="360" step="1"><div class="hx"><span class="pvw"></span><input class="hex" maxlength="7" autocomplete="off" spellcheck="false"></div><button type="button" class="b2 pri ap">Aplicar cor</button>';
  const sv=w.querySelector('.svb'),knob=sv.firstChild,hue=w.querySelector('.hue'),hex=w.querySelector('.hex'),pvw=w.querySelector('.pvw');
  const upd=(keepHex)=>{
    sv.style.background='linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,hsl('+h+',100%,50%))';
    knob.style.left=(s*100)+'%';knob.style.top=((1-v)*100)+'%';hue.value=h;
    const c=hsv2hex(h,s,v);pvw.style.background=c;if(!keepHex)hex.value=c;
  };
  const move=e=>{const r=sv.getBoundingClientRect();s=clamp01((e.clientX-r.left)/r.width);v=1-clamp01((e.clientY-r.top)/r.height);upd()};
  sv.onpointerdown=e=>{sv.setPointerCapture(e.pointerId);move(e);sv.onpointermove=move};
  sv.onpointerup=sv.onpointercancel=()=>{sv.onpointermove=null};
  hue.oninput=()=>{h=+hue.value;upd()};
  hex.oninput=()=>{let t=hex.value.trim();if(t&&t[0]!=='#')t='#'+t;if(/^#[0-9a-f]{6}$/i.test(t)){[h,s,v]=hex2hsv(t);upd(true)}};
  w.querySelector('.ap').onclick=()=>onApply(hsv2hex(h,s,v));
  upd();return w;
}
function addToRole(sid,rid,nome,list,done){
  const d=view('<div class="pad"><h2></h2><input id="mIn" placeholder="Buscar usuário" autocomplete="off"><div class="addl"></div><div class="err"></div></div><div class="foot2"><button class="b2 lnk" id="mBack">Cancelar</button><button class="b2 pri" id="mOk">Adicionar</button></div>');
  d.querySelector('h2').textContent='Adicionar a '+(nome||'cargo');
  const box=d.querySelector('.addl'),pick=new Set(),inp=d.querySelector('#mIn');
  list.forEach(([uid,u])=>{
    const l=el('label','addr'),c=document.createElement('input');c.type='checkbox';c.onchange=()=>c.checked?pick.add(uid):pick.delete(uid);
    l.append(c,avatar(u.name||'?',uid),el('span','',u.name||'?'));box.append(l);
  });
  if(!list.length)box.append(el('p','','Todos os membros já têm este cargo.'));
  inp.oninput=()=>box.querySelectorAll('.addr').forEach(l=>l.hidden=!l.textContent.toLowerCase().includes(inp.value.trim().toLowerCase()));
  d.querySelector('#mBack').onclick=()=>{closeModal();done()};
  d.querySelector('#mOk').onclick=async()=>{
    if(!pick.size)return say(d,'Marque pelo menos uma pessoa.');
    const up={};pick.forEach(u=>up['servers/'+sid+'/members/'+u+'/roles/'+rid]=true);
    try{await update(ref(db),up);closeModal();done()}catch{say(d,'Não foi possível adicionar.')}
  };
  showModal(d);
}
function srvRoles(c,sid,sel,sub){
  const R=rolesOf(sid),ids=[...rolePos(R),'everyone'];sel=R[sel]?sel:'everyone';
  const r=R[sel],base='servers/'+sid+'/roles/'+sel,ev=sel==='everyone';
  const members=Object.entries((srvMeta[sid]||{}).members||{}),count=members.filter(([,u])=>(u.roles||{})[sel]).length;
  const tabs=ev?[['perm','Permissões']]:[['exib','Exibição'],['perm','Permissões'],['mem','Gerenciar membros ('+count+')']];
  if(!tabs.some(t=>t[0]===sub))sub=tabs[0][0];
  const again=()=>openServerSettings(sid,'cargos',sel,sub),fail=()=>toast('Não foi possível salvar.');
  const wrap=el('div','rg2'),side=el('div','rls'),main=el('div');
  const hd=el('div','rlh'),add=ib('','plus');hd.append(el('b','','Cargos'));add.title='Criar cargo';
  add.onclick=async()=>{
    const k=push(ref(db,'servers/'+sid+'/roles')).key;
    try{await set(ref(db,'servers/'+sid+'/roles/'+k),{name:'Novo cargo',color:'',perms:{view:false}});openServerSettings(sid,'cargos',k,'exib')}catch{toast('Não foi possível criar o cargo.')}
  };
  hd.append(add);side.append(hd);
  ids.forEach(id=>{const b=el('button','rli'+(id===sel?' on':'')),dot=el('i');dot.style.background=R[id].color||'#99aab5';b.append(dot,el('span','',R[id].name||'cargo'));b.onclick=()=>openServerSettings(sid,'cargos',id,sub);side.append(b)});
  main.append(el('h2','','Editar cargo - '+(r.name||'cargo')));
  const bar=el('div','stabs');tabs.forEach(([k,n])=>{const b=el('button',k===sub?'on':'',n);b.type='button';b.onclick=()=>openServerSettings(sid,'cargos',sel,k);bar.append(b)});main.append(bar);
  if(sub==='exib'){
    main.append(el('h4','','Nome do cargo *'));
    const nm=el('input','nm');nm.maxLength=32;nm.value=r.name||'';
    nm.onchange=()=>{const v=nm.value.trim();if(v)set(ref(db,base+'/name'),v.slice(0,32)).then(again).catch(fail)};
    main.append(nm,el('h4','','Cor do cargo *'),el('div','sub','O nome do membro aparece com a cor do primeiro cargo colorido que ele tem.'));
    const row=el('div','cpick'),cur_=(r.color||'').toLowerCase(),custom=!!cur_&&!PAL.includes(cur_);
    const def=el('button','cbox'+(!cur_?' on':''),!cur_?'✓':'');def.type='button';def.title='Sem cor';def.style.background='#99aab5';def.style.color=ink('#99aab5');def.onclick=()=>set(ref(db,base+'/color'),'').then(again).catch(fail);
    const cb=el('button','cbox'+(custom?' on':''),custom?'✓ ✎':'✎'),pop=mkPicker(cur_,col=>set(ref(db,base+'/color'),col).then(again).catch(fail));
    cb.type='button';cb.title='Cor personalizada';const bg=custom?cur_:'#4e5058';cb.style.background=bg;cb.style.color=ink(bg);
    pop.hidden=true;cb.onclick=()=>{pop.hidden=!pop.hidden};
    const grid=el('div','pgrid');PAL.forEach(col=>{const b=el('button',col===cur_?'on':'');b.type='button';b.style.background=col;b.onclick=()=>set(ref(db,base+'/color'),col).then(again).catch(fail);grid.append(b)});
    row.append(def,cb,grid);main.append(row,pop);
    const del=r.bot?btn('Remover bot do servidor',async()=>{
      if(!await ask('Tirar o bot "'+r.name+'" do servidor? O cargo dele também some.','Remover'))return;
      try{await removeBotFrom(sid,r.bot);openServerSettings(sid,'cargos')}catch{toast('Não foi possível remover o bot.')}
    },'sec'):btn('Excluir cargo',async()=>{
      if(!await ask('Excluir o cargo "'+r.name+'"?','Excluir'))return;
      try{await update(ref(db),{[base]:null});openServerSettings(sid,'cargos')}catch{toast('Não foi possível excluir o cargo.')}
    },'sec');del.style.color='var(--err)';del.style.marginTop='32px';main.append(del);
  }else if(sub==='perm'){
    if(ev)main.append(el('div','sub','Permissões padrão de todos os membros do servidor.'));
    const perms={};Object.keys(PERMS).forEach(x=>{perms[x]=!!(r.perms||{})[x]});
    PGROUPS.forEach(([title,keys],gi)=>{
      main.append(el('h3','pgh'+(gi||ev?'':' first'),title));
      keys.forEach(k=>main.append(sRow(PERMS[k],PDESC[k],sw(perms[k],v=>{perms[k]=v;set(ref(db,base+'/perms'),{...perms}).catch(fail)}))));
    });
  }else if(r.bot){
    const u=((srvMeta[sid]||{}).members||{})[r.bot]||{},sx=sw(true,()=>{});sx.querySelector('input').disabled=true;
    main.append(el('div','sub','Este cargo é exclusivo do bot e não pode ser dado a outras pessoas. Para tirá-lo, remova o bot do servidor.'),sRow(u.name||r.name||'Bot','',sx));
  }else{
    members.sort((a,b)=>String(a[1].name).localeCompare(String(b[1].name)));
    const has=members.filter(([,u])=>(u.roles||{})[sel]),rest=members.filter(([,u])=>!(u.roles||{})[sel]);
    const plus=ib('b2 pri','plus');plus.append(' Adicionar membros');plus.type='button';
    plus.onclick=()=>addToRole(sid,sel,r.name,rest,again);main.append(plus);
    if(!has.length)main.append(el('div','sub','Ninguém tem este cargo ainda.'));
    has.forEach(([uid,u])=>{
      const x=ib('rmrole','x');x.title='Tirar do cargo';x.onclick=()=>set(ref(db,'servers/'+sid+'/members/'+uid+'/roles/'+sel),null).then(again).catch(fail);
      main.append(sRow(u.name||'?','',x));
    });
  }
  wrap.append(side,main);c.append(wrap);
}
async function delCat(sid,k){
  const cats=(srvMeta[sid]||{}).cats||{};if(!cats[k]||!await ask('Excluir a categoria "'+cats[k].name+'"? Os canais dela ficam sem categoria.','Excluir'))return;
  const up={['servers/'+sid+'/cats/'+k]:null};
  for(const [id,ch] of Object.entries(lastChs))if(ch.cat===k){up['channels/'+sid+'/'+id+'/cat']=null;up['channels/'+sid+'/'+id+'/sync']=null}
  try{await update(ref(db),up);closeModal()}catch{toast('Não foi possível excluir a categoria.')}
}
function catView(){
  const d=view(`<div class="pad"><h2>Criar categoria</h2><p>Categorias agrupam canais e dividem as permissões com eles.</p>
    <label class="lb" for="mIn">Nome da categoria</label><input id="mIn" maxlength="32" placeholder="Nova categoria" autocomplete="off"><div class="err"></div></div>
    <div class="foot2"><button class="b2 lnk" id="mBack">Cancelar</button><button class="b2 pri" id="mOk">Criar categoria</button></div>`);
  const inp=d.querySelector('#mIn');
  const go=async()=>{
    const name=inp.value.trim();if(!name)return say(d,'Dê um nome à categoria.');
    try{await set(push(ref(db,'servers/'+cur.sid+'/cats')),{name:name.slice(0,32),pos:Object.keys((srvMeta[cur.sid]||{}).cats||{}).length});closeModal()}
    catch{say(d,'Não foi possível criar a categoria.')}
  };
  d.querySelector('#mBack').onclick=closeModal;d.querySelector('#mOk').onclick=go;enter(inp,go);showModal(d);
}
const isPriv=(sid,c)=>!!((effOw(sid,c).everyone||{}).deny||{}).view;
function chIc(c){const i=el('i','','#');if(c&&c.type==='voice'){i.innerHTML=ic('voice');i.title='Canal de voz';return i}if(c&&isPriv(cur.sid,c)){i.innerHTML=ic('lock');i.title='Canal privado'}return i}
// grava quem pode ler cada canal privado (é o que as regras do banco conferem)
async function accSync(sid){
  const m=srvMeta[sid],chs=chMeta[sid];if(!m||!me||!chs)return;
  const canCh=permIn(sid,me.uid,'manage_channels');if(!canCh&&!permIn(sid,me.uid,'manage_roles'))return;
  try{
    const old=(await get(ref(db,'access/'+sid))).val()||{},up={},mem=m.members||{};
    for(const cid of new Set([...Object.keys(chs),...Object.keys(old)])){
      const c=chs[cid],priv=!!c&&isPriv(sid,c);
      if(c&&canCh&&!!c.priv!==priv)up['channels/'+sid+'/'+cid+'/priv']=priv||null;
      for(const u of new Set([...Object.keys(mem),...Object.keys(old[cid]||{})])){
        const v=priv&&!!mem[u]&&(permIn(sid,u,'view',c)||permIn(sid,u,'manage_channels'));
        if(v!==!!(old[cid]||{})[u])up['access/'+sid+'/'+cid+'/'+u]=v||null;
      }
    }
    if(Object.keys(up).length)await update(ref(db),up);
  }catch(e){console.warn('accSync',e)}
}
function privBox(sid,ow,locked,save){
  const box=el('div');if(!((ow.everyone||{}).deny||{}).view)return box;
  const h=el('h3','','Canal privado');h.style.cssText='display:flex;gap:8px;align-items:center;margin:20px 0 4px';h.insertAdjacentHTML('afterbegin',ic('lock'));
  box.append(h,el('div','sub',locked?'Desligue a sincronização para mudar os cargos.':'Escolha os cargos que poderão ver este canal.'));
  const R=rolesOf(sid);
  for(const r of rolePos(R)){
    const name=R[r].name||'cargo';
    if((R[r].perms||{}).administrator){box.append(sRow(name,'Administrador: sempre tem acesso',el('span','','Fixo')));continue}
    const t=sw(!!((ow[r]||{}).allow||{}).view,v=>{
      const o=JSON.parse(JSON.stringify(ow)),e=o[r]||{};e.allow=e.allow||{};e.deny=e.deny||{};
      delete e.deny.view;if(v)e.allow.view=true;else delete e.allow.view;
      o[r]=e;save(o);
    });
    if(locked){t.style.pointerEvents='none';t.style.opacity=.5}
    box.append(sRow(name,'',t));
  }
  return box;
}
function permView(sid,kind,id,roleSel){
  const cats=(srvMeta[sid]||{}).cats||{},obj=kind==='cat'?cats[id]:lastChs[id];if(!obj){closeModal();return}
  const R=rolesOf(sid),rids=['everyone',...rolePos(R)];roleSel=R[roleSel]?roleSel:'everyone';
  const path=kind==='cat'?'servers/'+sid+'/cats/'+id:'channels/'+sid+'/'+id;
  const hasCat=kind==='ch'&&obj.cat&&cats[obj.cat],synced=!!hasCat&&obj.sync!==false,ow=effOw(sid,obj);
  const d=view(`<div class="pad"><h2></h2><label class="lb" for="pvName">Nome</label><input id="pvName" maxlength="32" autocomplete="off"><h3 style="margin:20px 0 4px;font-size:14px">Permissões</h3><div id="pvSync"></div><label class="lb" for="pvRole">Cargo</label><select id="pvRole"></select><div id="pvRows"></div></div><div class="foot2"><button class="b2 lnk" id="pvDel" style="color:var(--err)">Excluir</button><button class="b2 pri" id="pvOk">Concluído</button></div>`);
  d.querySelector('h2').textContent=kind==='cat'?'Editar categoria':'Editar canal';
  const nmI=d.querySelector('#pvName');nmI.value=obj.name||'';
  nmI.onchange=async()=>{
    let v=nmI.value.trim();if(kind==='ch')v=v.toLowerCase().replace(/\s+/g,'-');if(!v){nmI.value=obj.name||'';return}
    try{await update(ref(db,path),{name:v.slice(0,32)});permView(sid,kind,id,roleSel)}catch{toast('Não foi possível renomear.')}
  };
  d.querySelector('#pvDel').onclick=async()=>{
    if(kind==='cat'){closeModal();return delCat(sid,id)}
    if(!await ask('Excluir #'+obj.name+'?','Excluir'))return;
    try{await set(ref(db,path),null);closeModal()}catch{toast('Não foi possível excluir o canal.')}
  };
  const sel=d.querySelector('#pvRole');
  rids.forEach(r=>{const o=document.createElement('option');o.value=r;o.textContent=R[r].name||'cargo';o.selected=r===roleSel;sel.append(o)});
  sel.onchange=()=>permView(sid,kind,id,sel.value);
  if(hasCat)d.querySelector('#pvSync').append(sRow('Sincronizar com a categoria','Usa as permissões de "'+cats[obj.cat].name+'".',sw(synced,async v=>{
    try{await update(ref(db,path),v?{sync:null,ow:null}:{sync:false,ow:Object.keys(ow).length?JSON.parse(JSON.stringify(ow)):null});permView(sid,kind,id,roleSel)}catch{toast('Não foi possível salvar.')}
  })));
  const setSt=async(p,st)=>{
    const o=JSON.parse(JSON.stringify(ow)),e=o[roleSel]||{};e.allow=e.allow||{};e.deny=e.deny||{};
    delete e.allow[p];delete e.deny[p];if(st==='allow')e.allow[p]=true;if(st==='deny')e.deny[p]=true;
    if(!Object.keys(e.allow).length)delete e.allow;if(!Object.keys(e.deny).length)delete e.deny;
    if(Object.keys(e).length)o[roleSel]=e;else delete o[roleSel];
    try{await update(ref(db,path),{ow:Object.keys(o).length?o:null});permView(sid,kind,id,roleSel)}catch{toast('Não foi possível salvar.')}
  };
  const rows=d.querySelector('#pvRows');
  rows.before(privBox(sid,ow,synced,async o=>{try{await update(ref(db,path),{ow:o});permView(sid,kind,id,roleSel)}catch{toast('Não foi possível salvar.')}}));
  for(const p of CH_PERMS){
    const cur_=((ow[roleSel]||{}).allow||{})[p]?'allow':((ow[roleSel]||{}).deny||{})[p]?'deny':'none';
    const tri=el('div','tri');
    [['deny','✕','Negar'],['none','⁄','Herdar'],['allow','✓','Permitir']].forEach(([st,sym,tt])=>{const b=el('button',st+(cur_===st?' on':''),sym);b.type='button';b.title=tt;b.disabled=synced;b.onclick=()=>setSt(p,st);tri.append(b)});
    rows.append(sRow(PERMS[p],'',tri));
  }
  d.querySelector('#pvOk').onclick=closeModal;showModal(d);
}

/* ---------- Configurações do canal (tela cheia) ---------- */
function chanSettings(sid,id,tab,roleSel){
  const obj=lastChs[id];if(!obj||!permIn(sid,me.uid,'manage_channels')){closeSettings();return}
  tab=tab==='perm'?'perm':'geral';
  const cats=(srvMeta[sid]||{}).cats||{},R=rolesOf(sid),rids=['everyone',...rolePos(R)];roleSel=R[roleSel]?roleSel:'everyone';
  const path='channels/'+sid+'/'+id,again=(t,r)=>chanSettings(sid,id,t||tab,r||roleSel);
  S.classList.remove('hidden');S.innerHTML='';
  const nav=el('nav'),sec=el('section'),c=el('div','sc'),x=ib('sx','x');x.setAttribute('aria-label','Fechar');x.onclick=closeSettings;
  nav.append(el('h3','','# '+obj.name));
  [['geral','Visão geral'],['perm','Permissões']].forEach(([k,n])=>nav.append(btn(n,()=>again(k),'sn'+(k===tab?' on':''))));
  nav.append(el('div','nsep'));
  nav.append(btn('Excluir canal',async()=>{
    if(!await ask('Excluir #'+obj.name+'?','Excluir'))return;
    try{await set(ref(db,path),null);closeSettings()}catch{toast('Não foi possível excluir o canal.')}
  },'sn red'));
  sec.append(c);janela(nav,sec,x);

  if(tab==='geral'){
    c.append(el('h1','','Visão geral'));
    c.append(el('label','lb2','Nome do canal'));
    const nm=el('input','nm2');nm.maxLength=32;nm.value=obj.name||'';nm.autocomplete='off';c.append(nm);
    nm.onchange=async()=>{
      const v=nm.value.trim().toLowerCase().replace(/\s+/g,'-');if(!v){nm.value=obj.name||'';return}
      try{await update(ref(db,path),{name:v.slice(0,32)});toast('Nome salvo.')}catch{toast('Não foi possível renomear.');nm.value=obj.name||''}
    };
    c.append(el('label','lb2','Modo Lento'));
    const sl=el('select','sel2');
    SLOW.forEach(([v,n])=>{const o=document.createElement('option');o.value=v;o.textContent=n;o.selected=v===(+obj.slow||0);sl.append(o)});
    sl.onchange=async()=>{
      const v=+sl.value;
      try{await update(ref(db,path),{slow:v||null});toast(v?'Modo lento: '+slowLabel(v)+'.':'Modo lento desligado.')}
      catch{toast('Não foi possível salvar.');sl.value=+obj.slow||0}
    };
    c.append(sl,el('div','hint2','Membros só poderão enviar uma mensagem a cada intervalo deste, a menos que tenham a permissão Ignorar Modo Lento.'));
    return;
  }

  // ---- Permissões
  const hasCat=obj.cat&&cats[obj.cat],synced=!!hasCat&&obj.sync!==false,ow=effOw(sid,obj);
  c.append(el('h1','','Permissões'));
  if(hasCat)c.append(sRow('Sincronizar com a categoria','Usa as permissões de "'+cats[obj.cat].name+'".',sw(synced,async v=>{
    try{await update(ref(db,path),v?{sync:null,ow:null}:{sync:false,ow:Object.keys(ow).length?JSON.parse(JSON.stringify(ow)):null});again()}catch{toast('Não foi possível salvar.')}
  })));
  c.append(el('label','lb2','Cargo'));
  const sel=el('select','sel2');
  rids.forEach(r=>{const o=document.createElement('option');o.value=r;o.textContent=R[r].name||'cargo';o.selected=r===roleSel;sel.append(o)});
  sel.onchange=()=>again(null,sel.value);c.append(sel);
  const setSt=async(p,st)=>{
    const o=JSON.parse(JSON.stringify(ow)),e=o[roleSel]||{};e.allow=e.allow||{};e.deny=e.deny||{};
    delete e.allow[p];delete e.deny[p];if(st==='allow')e.allow[p]=true;if(st==='deny')e.deny[p]=true;
    if(!Object.keys(e.allow).length)delete e.allow;if(!Object.keys(e.deny).length)delete e.deny;
    if(Object.keys(e).length)o[roleSel]=e;else delete o[roleSel];
    try{await update(ref(db,path),{ow:Object.keys(o).length?o:null});again()}catch{toast('Não foi possível salvar.')}
  };
  c.append(privBox(sid,ow,synced,async o=>{try{await update(ref(db,path),{ow:o});again()}catch{toast('Não foi possível salvar.')}}));
  for(const p of CH_PERMS){
    const cv=((ow[roleSel]||{}).allow||{})[p]?'allow':((ow[roleSel]||{}).deny||{})[p]?'deny':'none';
    const tri=el('div','tri');
    [['deny','✕','Negar'],['none','⁄','Herdar'],['allow','✓','Permitir']].forEach(([st,sym,tt])=>{const b=el('button',st+(cv===st?' on':''),sym);b.type='button';b.title=tt;b.disabled=synced;b.onclick=()=>setSt(p,st);tri.append(b)});
    c.append(sRow(PERMS[p],PDESC[p]||'',tri));
  }
}
async function delServer(sid){
  const m=srvMeta[sid];if(!m||m.owner!==me.uid)return;
  if(!await askType('Excluir servidor','O servidor "'+m.name+'" some para todos e isso não pode ser desfeito.',m.name,'Excluir servidor'))return;
  try{await update(ref(db),{['servers/'+sid]:null,['channels/'+sid]:null,['userServers/'+me.uid+'/'+sid]:null});closeSettings()}
  catch{toast('Não foi possível excluir o servidor.')}
}
function srvProfile(c,sid,aba){
  const m=srvMeta[sid];
  const saved={name:m.name,icon:m.icon||null,banner:m.banner||0,desc:m.desc||'',traits:(Array.isArray(m.traits)?m.traits:[]).filter(Boolean).slice(0,5).map(t=>({e:t.e||'😊',t:t.t||''})),tag:{t:(m.tag&&m.tag.t)||'',e:pxKey(m.tag&&m.tag.e)}};
  while(saved.traits.length<5)saved.traits.push({e:'😊',t:''});
  const d=JSON.parse(JSON.stringify(saved));let iconUrl=null,iconFile=null;
  const wrap=el('div','sp'),left=el('div'),pv=el('div','pv');
  left.innerHTML=`<h2>Perfil do servidor</h2><div class="sub">Personalize como seu servidor aparece em links de convite e para os membros.</div>
    <div class="blk"><h4>Nome</h4><input class="nm" maxlength="32" autocomplete="off"></div>
    <div class="blk"><h4>Descrição</h4><textarea class="ds" rows="3" maxlength="200" placeholder="Conte sobre o seu servidor" style="width:100%;resize:vertical"></textarea></div>
    <div class="blk"><h4>Ícone</h4><div class="sub" style="margin-bottom:12px">Recomendamos uma imagem de, pelo menos, 512x512.</div><div class="btns"></div></div>
    <div class="blk"><h4>Faixa</h4><div class="bnr"></div></div>
    <div class="blk"><h4>Características</h4><div class="sub" style="margin-bottom:12px">Adicione até 5 características para mostrar os interesses e a personalidade do seu servidor.</div><div class="trs"></div></div>
    <div class="blk"><h4>Tag do servidor</h4><div class="sub" style="margin-bottom:12px">Escolha um nome de até 4 letras ou números, uma insígnia e uma cor. Deixe o nome vazio para não ter tag.</div><div class="tgrow"></div><div class="btns" style="margin-top:12px"></div></div>`;
  if(aba!=='tag'){
    const blk=el('div','blk privrow'),txt=el('div','privtxt'),topo=el('label','privtopo'),ck=document.createElement('input');
    ck.type='checkbox';ck.className='chave';ck.setAttribute('role','switch');ck.checked=m.public!==true;
    topo.append(el('span','','Perfil privado'),ck);
    txt.append(topo,el('div','sub','Quando ativado, apenas membros do servidor podem ver o conteúdo do perfil. Não-membros não poderão ver esse conteúdo a menos que tenham um convite.'));
    const prev=el('div');
    prev.className='privprev';
    const pinta=()=>{prev.replaceChildren(cartaoSrv(sid,null));prev.classList.toggle('off',!ck.checked)}; // apagado quando o perfil não é privado
    pinta();blk.append(txt,prev);left.append(blk);
    if(m.public===true)convitePublico(sid,true).catch(e=>console.warn(e));
    ck.onchange=async()=>{
      pinta();
      try{await set(ref(db,'servers/'+sid+'/public'),!ck.checked);await convitePublico(sid,!ck.checked).catch(e=>{console.warn(e);toast('O botão Juntar-se precisa das regras novas no Firebase.')})}
      catch{ck.checked=!ck.checked;pinta();toast('Não foi possível mudar a privacidade.')}
    };
  }
  const bar=el('div','sbar'),dirty=()=>bar.classList.toggle('on',iconFile!==null||JSON.stringify(d)!==JSON.stringify(saved));
  const pvDraw=()=>{
    const mem=Object.keys((srvMeta[sid]||{}).members||{}),on=mem.filter(u=>stOf(pres[u])!=='offline').length;
    pv.innerHTML='<div class="bn"></div><div class="bd2"><div class="ic"></div><b></b><small class="cnt"></small><small class="since"></small><div class="chips"></div></div>';
    pv.querySelector('.bn').style.background=bnrBg(d.banner);
    const ic_=pv.querySelector('.ic'),u=iconUrl||(d.icon&&imgCache[d.icon]);
    if(u)ic_.style.backgroundImage='url("'+u+'")';else ic_.textContent=(d.name||'?').slice(0,2).toUpperCase();
    pv.querySelector('b').textContent=d.name||'Servidor';
    pv.querySelector('.cnt').textContent=on+' online · '+mem.length+(mem.length===1?' membro':' membros');
    pv.querySelector('.since').textContent='Desde '+new Date(sidTime(sid)).toLocaleDateString('pt-BR',{month:'short',year:'numeric'});
    const ch=pv.querySelector('.chips');d.traits.filter(t=>t.t.trim()).forEach(t=>ch.append(el('span','',t.e+' '+t.t.trim())));
  };
  const ds=left.querySelector('.ds');ds.value=d.desc;ds.oninput=()=>{d.desc=ds.value;dirty()};
  const nm=left.querySelector('.nm');nm.value=d.name;nm.oninput=()=>{d.name=nm.value;pvDraw();dirty()};
  const file=document.createElement('input');file.type='file';file.accept='image/*';
  file.onchange=()=>{const f=file.files[0];file.value='';if(!f||!f.type.startsWith('image/'))return;iconFile=f;iconUrl=URL.createObjectURL(f);pvDraw();dirty()};
  const rm=btn('Remover o ícone',()=>{iconFile=null;iconUrl=null;d.icon=null;pvDraw();dirty()},'sec');rm.style.color='var(--err)';
  left.querySelector('.btns').append(btn('Altere o ícone do servidor',()=>file.click(),'pri'),rm);
  const bn=left.querySelector('.bnr');
  BNR.forEach((_,i)=>{const b=el('button',i===d.banner?'on':'');b.type='button';b.style.background=bnrBg(i);
    b.onclick=()=>{d.banner=i;[...bn.children].forEach((x,j)=>x.classList.toggle('on',j===i));pvDraw();dirty()};bn.append(b)});
  const trs=left.querySelector('.trs');
  d.traits.forEach((t,i)=>{
    const r=el('div','tr'),e=el('button','te'),x=document.createElement('input');
    e.type='button';e.textContent=t.e;e.title='Escolher emoji';e.setAttribute('aria-label','Escolher emoji da característica '+(i+1));tw(e);x.className='tt';x.maxLength=24;x.value=t.t;x.placeholder='Característica '+(i+1);
    e.onclick=()=>escolherEmoji(e,c=>{t.e=c;e.textContent=c;tw(e);pvDraw();dirty()});x.oninput=()=>{t.t=x.value;pvDraw();dirty()};r.append(e,x);trs.append(r);
  });
  const tg=left.querySelector('.tgrow'),ti=document.createElement('input');
  ti.maxLength=4;ti.value=d.tag.t;ti.placeholder='TAG';
  ti.oninput=()=>{ti.value=d.tag.t=ti.value.replace(/[^\p{L}\p{N}]/gu,'').slice(0,4);paintT();dirty()};
  const field=(t,n)=>{const f=el('div','tgf',t);f.append(n);return f};
  const pn=el('div','tgpv'),pt=el('span','stag');pn.append(el('span','',myName()),pt);
  const paintT=()=>{pt.innerHTML='';if(d.tag.t){pt.append(tagSym(d.tag.e),el('span','',d.tag.t))}};
  ti.setAttribute('aria-label','Texto da tag');
  const pick=el('div','tagx'),ins=el('div','tagg'),cores=el('div','tagg'),mais=el('button','tagmais','Mostrar todas as insígnias');mais.type='button';
  let todas=false;
  const quadro=(v,nome,on,f)=>{const b=el('button',on?'on':'');b.type='button';b.title=nome;b.setAttribute('aria-label',nome);b.setAttribute('aria-pressed',on);b.append(tagIco(v));b.onclick=f;return b};
  const paintE=()=>{
    const [atual,cor='']=pxKey(d.tag.e).split(':'),escolhe=v=>{d.tag.e=v;paintE();paintT();dirty()};
    let keys=Object.keys(PX);if(!todas){const i=keys.indexOf(atual);keys=keys.slice(0,10);if(i>=10)keys[9]=atual}
    ins.replaceChildren(...keys.map(k=>{const v=cor?k+':'+cor:k;return quadro(v,PX[k][0],k===atual,()=>escolhe(v))}));
    // as cores são mostradas com a espada
    cores.replaceChildren(...PXC.map(c=>quadro(c?'px2:'+c:'px2',c?'Cor #'+c:'Cores originais',c===cor,()=>escolhe(c?atual+':'+c:atual))));
  };
  mais.onclick=()=>{todas=!todas;mais.textContent=todas?'Mostrar menos':'Mostrar todas as insígnias';paintE()};
  pick.append(el('h4','','Escolha uma insígnia'),ins,mais,el('h4','','Escolha cor'),cores);
  tg.append(field('NOME',ti),field('PRÉVIA',pn));tg.after(pick);paintE();paintT();
  tg.nextElementSibling.append(btn('Usar tag no meu nome',()=>{
    if(!saved.tag.t||JSON.stringify(d.tag)!==JSON.stringify(saved.tag))return toast('Salve a tag primeiro.');
    wearTag(sid).then(()=>toast('Tag aplicada.')).catch(()=>toast('Não foi possível aplicar a tag.'));
  },'pri'));
  const sv=btn('Salvar alterações',async()=>{
    const name=d.name.trim();if(!name)return toast('Dê um nome ao servidor.');
    sv.disabled=true;
    try{
      let icon=d.icon;
      if(iconFile){
        let r=await shrink(iconFile,512,.8,false);if(r.url.length>380000)r=await shrink(iconFile,320,.7,false);if(r.url.length>400000)r=await shrink(iconFile,192,.6,false);
        icon=push(ref(db,'images')).key;await set(ref(db,'images/'+icon),r.url);imgCache[icon]=r.url;
      }
      const traits=d.traits.filter(t=>t.t.trim()).map(t=>({e:(t.e||'😊').slice(0,16),t:t.t.trim().slice(0,24)}));
      await update(ref(db,'servers/'+sid),{name:name.slice(0,32),icon:icon||null,banner:d.banner,desc:d.desc.trim().slice(0,200)||null,traits:traits.length?traits:null,tag:d.tag.t?{t:d.tag.t,e:d.tag.e}:null});
      toast('Alterações salvas.');openServerSettings(sid,aba);
    }catch(e){console.error('[srvProfile] erro ao salvar:',e);
      const perm=e&&(e.code==='PERMISSION_DENIED'||/permission[_ ]denied/i.test(e.message||''));
      toast(perm?'Sem permissão no banco de dados. Publique as regras novas no Firebase.':'Não foi possível salvar: '+((e&&e.message)||e));sv.disabled=false}
  },'pri');
  bar.append(el('span','','Cuidado — você tem alterações não salvas!'),btn('Redefinir',()=>openServerSettings(sid,aba),'lnk'),sv);
  wrap.append(left,pv);c.append(wrap,bar);pvDraw();
  // as duas abas usam o mesmo formulário: cada uma mostra só a sua parte
  const blocos=[...left.querySelectorAll('.blk')],blocoTag=tg.closest('.blk');
  blocos.forEach(b=>b.hidden=(b===blocoTag)!==(aba==='tag'));
  if(aba==='tag'){
    pv.hidden=true;left.querySelector('h2').textContent='Tag do servidor';
    left.querySelector('.sub').textContent='Crie uma tag que os membros podem exibir ao lado do nome.';
    blocoTag.querySelector('h4').hidden=true;
  }
  if(d.icon&&!imgCache[d.icon])loadImg(d.icon).then(pvDraw).catch(()=>{});
}

document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!S.classList.contains('hidden')&&ov.classList.contains('hidden'))closeSettings()});

/* ---------- GIF (Klipy), emoji e áudio ---------- */
const KLIPY='qrlPfwRE31MVSnMANBZlYpoJIacmXpYr3jdcUlVYhSx4K6C8vgbquyhkiAtV0V6F';
// Twemoji: troca emoji por imagem (se alguma não carregar, volta para o emoji do sistema)
const tw=n=>{try{window.twemoji&&twemoji.parse(n,{folder:'svg',ext:'.svg',attributes:()=>({loading:'lazy',onerror:"this.replaceWith(document.createTextNode(this.alt))"})})}catch{}};
// mensagem só com emojis (até 10) -> emojis maiores
const onlyEmoji=t=>{
  const s=t.replace(/\s+/g,'');if(!s||!window.Intl||!Intl.Segmenter)return false;
  let n=0;
  for(const {segment} of new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(s)){
    if(!/^(\p{Emoji_Presentation}|\p{Extended_Pictographic}\uFE0F|\p{Regional_Indicator}|[0-9#*]\uFE0F?\u20E3)/u.test(segment))return false;
    if(++n>10)return false;
  }
  return n>0;
};
const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const canSend=()=>!!(cur.cid||cur.dm)&&canPost();
function toast(t){const e=el('div','toast',t);document.body.append(e);setTimeout(()=>e.remove(),3500)}
const pick=$('pick');let pickMode=null,gq='',gpage=1,gmore=false,gbusy=false,gtimer,gseq=0;
function closePick(){pickMode=null;pick.classList.remove('on');pick.innerHTML='';$('gifBtn').classList.remove('on');$('emoBtn').classList.remove('on');$('stkBtn').classList.remove('on')}
function openPick(mode){
  if(pickMode===mode)return closePick();
  if(!canSend())return;
  closePlus();closePick();pickMode=mode;pick.classList.add('on');$({gif:'gifBtn',emoji:'emoBtn',sticker:'stkBtn'}[mode]).classList.add('on');
  pick.innerHTML='<div class="phd"><button type="button" class="gback" id="gback" aria-label="Voltar">'+ic('chev')+'</button><div class="sbox">'+ic('search')+'<input id="pq" type="search" autocomplete="off"></div></div><div class="pbd" id="pbd"></div><div class="pft"></div>';
  const q=$('pq'),bd=$('pbd'),ft=pick.querySelector('.pft');
  q.placeholder={gif:'Pesquisar GIFs ou colar um link',emoji:'Buscar emoji',sticker:'Buscar figurinha'}[mode];
  if(mode==='gif'){
    gq='';ft.style.display='none';gifHome();
    q.oninput=()=>{clearTimeout(gtimer);gtimer=setTimeout(gifQuery,350)};
    enter(q,()=>{clearTimeout(gtimer);if(gView==='link'&&gLink)gifSend(gLink,'');else gifQuery()});
    $('gback').onclick=()=>{q.value='';gifHome()};
    bd.onscroll=()=>{if(gView==='res'&&gmore&&!gbusy&&bd.scrollTop+bd.clientHeight>bd.scrollHeight-240){gpage++;gbusy=true;gifMore(gseq)}};
  }else if(mode==='sticker'){
    ft.style.display='none';drawStickers('');q.oninput=()=>drawStickers(q.value.trim());
  }else{
    EMO.forEach(([n],i)=>{const b=ib('',['smile','leaf','food','car','ball','bulb','heart','flag'][i]);b.title=n;
      b.onclick=()=>{q.value='';drawEmoji('');const h=bd.querySelector('[data-cat="'+n+'"]');if(h)bd.scrollTop=h.offsetTop-bd.offsetTop};ft.append(b)});
    for(const sid of new Set(myEmojis().map(e=>e.sid))){const b=el('button','');b.type='button';b.title=srvMeta[sid].name;b.append(srvIcon(sid));
      b.onclick=()=>{q.value='';drawEmoji('');const h=bd.querySelector('[data-cat="s'+sid+'"]');if(h)bd.scrollTop=h.offsetTop-bd.offsetTop};ft.append(b)}
    drawEmoji('');q.oninput=()=>drawEmoji(q.value.trim());
    bd.onclick=e=>{const b=e.target.closest('.em');if(b)insertEmoji(b.dataset.e)};
  }
  if(!isMob())q.focus();
}
function customGrids(bd,q){
  const all=myEmojis().filter(e=>!q||e.name.includes(q.toLowerCase().replace(/:/g,'')));
  for(const sid of new Set(all.map(e=>e.sid))){
    const h=el('h4','cehd'),g=el('div','eg');h.dataset.cat='s'+sid;h.append(srvIcon(sid),el('span','',srvMeta[sid].name));
    for(const e of all.filter(x=>x.sid===sid)){const b=el('button','em');b.type='button';b.dataset.e=':'+e.key+':';b.title=':'+e.key+':';b.append(ceImg(e.id,e.name));g.append(b)}
    bd.append(h,g);
  }
  return all.length;
}
function srvIcon(sid){
  const m=srvMeta[sid],s=el('span','cesi',(m.name||'?').slice(0,2));
  if(m.icon)loadImg(m.icon).then(v=>{if(v){const i=new Image();i.src=v;i.alt='';s.replaceChildren(i)}}).catch(()=>{});
  return s;
}
function drawEmoji(q){
  const bd=$('pbd');if(!bd)return;bd.innerHTML='';bd.scrollTop=0;
  const custom=customGrids(bd,q);
  const grid=(title,list)=>{const h=el('h4','',title);h.dataset.cat=title;const g=el('div','eg');
    for(const e of list){const b=el('button','em',e[0]);b.dataset.e=e[0];b.title=e[1]||'';b.type='button';g.append(b)}bd.append(h,g)};
  if(q){
    const n=norm(q),r=[];
    for(const [,l] of EMO){for(const e of l){if(!e[3])e[3]=norm(e[1]+' '+e[2]);if(e[3].includes(n)){r.push(e);if(r.length>=300)break}}}
    if(r.length){grid('Resultados',r);tw(bd)}else if(!custom) bd.append(el('div','uempty','Nenhum emoji encontrado.'));return;
  }
  // emojis recentes têm lista própria; P.recent é das conversas abertas
  P.emos||=(P.recent||[]).filter(c=>!/^[cd]:/.test(c));
  if(P.emos.length)grid('Recentes',P.emos.map(c=>[c,'']));
  for(const [n,l] of EMO)grid(n,l);
  tw(bd);
}
// lista de emojis flutuante, para campos fora da caixa de mensagem
let popEmo=null;
const fecharPopEmo=()=>{popEmo?.remove();popEmo=null};
document.addEventListener('pointerdown',e=>{if(popEmo&&!popEmo.contains(e.target))fecharPopEmo()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&popEmo){e.stopPropagation();fecharPopEmo()}},true);
window.addEventListener('resize',()=>{if(!isMob())fecharPopEmo()});
function escolherEmoji(alvo,usar){
  fecharPopEmo();
  const p=el('div','emopop'),busca=el('input'),corpo=el('div','emolista'),abas=el('div','emoabas');
  busca.type='search';busca.placeholder='Buscar emoji';busca.setAttribute('aria-label','Buscar emoji');p.append(busca,corpo,abas);
  const grade=(titulo,lista)=>{
    const h=el('h4','',titulo),g=el('div','emograde');
    for(const e of lista){const b=el('button','',e[0]);b.type='button';b.title=e[1]||'';b.onclick=()=>{fecharPopEmo();usar(e[0])};g.append(b)}
    corpo.append(h,g);return h;
  };
  const desenhar=()=>{
    const q=norm(busca.value.trim());corpo.innerHTML='';corpo.scrollTop=0;abas.innerHTML='';
    if(q){
      const achados=EMO.flatMap(([,l])=>l).filter(e=>norm(e[1]+' '+e[2]).includes(q)).slice(0,200);
      if(achados.length)grade('Resultados',achados);else corpo.append(el('p','','Nenhum emoji encontrado.'));
    }else{
      const rec=(P.emos||[]).filter(c=>!/^[<:]/.test(c));
      if(rec.length)grade('Recentes',rec.map(c=>[c,'']));
      for(const [nome,lista] of EMO){
        const h=grade(nome,lista),a=el('button','',lista[0][0]);a.type='button';a.title=nome;
        a.onclick=()=>h.scrollIntoView({block:'start'});abas.append(a);
      }
    }
    tw(p);
  };
  busca.oninput=desenhar;document.body.append(p);popEmo=p;desenhar();
  const r=alvo.getBoundingClientRect(),w=p.offsetWidth,h=p.offsetHeight;
  p.style.left=Math.max(8,Math.min(r.left,innerWidth-w-8))+'px';
  p.style.top=Math.max(8,r.bottom+h+8<innerHeight?r.bottom+6:r.top-h-6)+'px';
  if(!isMob())busca.focus();
}
function insertEmoji(c){
  const i=$('msgIn');if(i.disabled)return;
  const a=i.selectionStart??i.value.length,b=i.selectionEnd??a;i.setRangeText(c,a,b,'end');growIn();
  if(!isMob())i.focus();
  if(c.length>2&&c[0]===':')return;
  P.emos=[c,...(P.emos||[]).filter(x=>x!==c&&!/^[cd]:/.test(x))].slice(0,24);saveP();
}
const gifPrev=g=>{for(const k of ['sm','xs','md','hd']){const u=g.file&&g.file[k]&&g.file[k].gif&&g.file[k].gif.url;if(u)return u}};
const gifFull=g=>{for(const k of ['md','hd','sm','xs']){const u=g.file&&g.file[k]&&g.file[k].gif&&g.file[k].gif.url;if(u)return u}};
const okKlipy=u=>/^https:\/\/([a-z0-9-]+\.)*klipy\.com\//i.test(u||'');
const okGif=u=>/^https:\/\/[^\s"'<>]+$/i.test(u||'');
// ---- GIFs: tela inicial com categorias (como no Discord), busca, favoritos e link direto
const GCATS=['hello','lol','love','happy birthday','sad','wow','thank you','omg','bye','dance'];
const gcat=(()=>{try{return JSON.parse(localStorage.getItem('cc_gcat')||'{}')}catch{return{}}})();
let gView='home',gLink=null;
const favs=()=>Array.isArray(P.favGifs)?P.favGifs:[];
const isFav=u=>favs().some(f=>f.u===u);
const toggleFav=g=>{P.favGifs=isFav(g.u)?favs().filter(f=>f.u!==g.u):[g,...favs()].slice(0,60);saveP()};
const gifSend=(u,t)=>post({gif:u,gt:(t||'').slice(0,80)}).then(closePick).catch(()=>toast('Não foi possível enviar o GIF.'));
async function klipy(q,page,per){
  const u=new URL('https://api.klipy.com/api/v1/'+KLIPY+'/gifs/'+(q?'search':'trending'));
  u.searchParams.set('page',page);u.searchParams.set('per_page',per);u.searchParams.set('format_filter','gif');u.searchParams.set('customer_id',me.uid);
  if(q)u.searchParams.set('q',q);
  const j=await (await fetch(u)).json();
  if(!j.result)throw 0;
  return {items:(j.data.data||[]).filter(g=>g.type!=='ad'&&gifPrev(g)&&okKlipy(gifFull(g))).map(g=>({u:gifFull(g),p:gifPrev(g),t:g.title||''})),more:!!j.data.has_next};
}
function gifCell(g){
  const w=el('div','gi'),i=new Image();i.src=g.p;i.alt=g.t||'GIF';i.loading='lazy';i.referrerPolicy='no-referrer';
  i.onclick=()=>gifSend(g.u,g.t);
  const s=ib('gs'+(isFav(g.u)?' on':''),'star');s.type='button';s.title='Favoritar';
  s.onclick=e=>{e.stopPropagation();toggleFav(g);s.classList.toggle('on',isFav(g.u));if(gView==='fav'&&!isFav(g.u))w.remove()};
  w.append(i,s);return w;
}
function gifHome(){
  const bd=$('pbd');if(!bd||pickMode!=='gif')return;
  gView='home';gseq++;gmore=false;gbusy=false;gq='';gLink=null;
  bd.innerHTML='';bd.scrollTop=0;$('gback').classList.remove('on');
  const g=el('div','gcats');
  const tile=(label,icon,img,fn,cls)=>{
    const b=el('button','gt'+(cls?' '+cls:''));b.type='button';
    if(img){const i=new Image();i.src=img;i.alt='';i.referrerPolicy='no-referrer';i.onerror=()=>i.remove();b.append(i)}
    const t=el('span');if(icon)t.innerHTML=ic(icon);t.append(document.createTextNode(label));b.append(t);b.onclick=fn;g.append(b);return b;
  };
  tile('Favoritos',null,(favs()[0]||{}).p,gifFavs,'fav');
  const tr=tile('GIFs em alta','trend',gcat.__trend,()=>gifResults('','GIFs em alta'));
  if(!gcat.__trend)gcatLoad('',tr,'__trend');
  for(const c of GCATS){const b=tile(c,null,gcat[c],()=>{$('pq').value=c;gifResults(c,c)});if(!gcat[c])gcatLoad(c,b,c)}
  bd.append(g);
}
async function gcatLoad(term,btn,key){
  try{
    const g=(await klipy(term,1,8)).items[0];if(!g)return;
    gcat[key]=g.p;try{localStorage.setItem('cc_gcat',JSON.stringify(gcat))}catch{}
    if(!btn.isConnected)return;
    const i=new Image();i.src=g.p;i.alt='';i.referrerPolicy='no-referrer';i.onerror=()=>i.remove();btn.prepend(i);
  }catch{}
}
function gifQuery(){
  const q=$('pq');if(!q||pickMode!=='gif')return;
  const v=q.value.trim();
  if(!v)return gifHome();
  if(/^https?:\/\//i.test(v))return gifLink(v);
  gifResults(v,v);
}
async function gifResults(q,label){
  const bd=$('pbd');if(!bd||pickMode!=='gif')return;
  gView='res';gq=q;gLink=null;$('gback').classList.add('on');
  const my=++gseq;gbusy=true;gpage=1;gmore=false;
  bd.innerHTML='';bd.scrollTop=0;bd.append(el('h4','',label),el('div','gg'));
  await gifMore(my);
}
async function gifMore(my){
  const bd=$('pbd');if(!bd)return;
  try{
    const r=await klipy(gq,gpage,24);
    if(my!==gseq)return;
    gmore=r.more;const box=bd.querySelector('.gg');
    for(const g of r.items)box.append(gifCell(g));
    if(!box.children.length)bd.append(el('div','uempty','Nenhum GIF encontrado.'));
  }catch{if(my===gseq)bd.append(el('div','uempty','Não foi possível carregar os GIFs.'))}
  if(my===gseq)gbusy=false;
}
function gifFavs(){
  const bd=$('pbd');if(!bd||pickMode!=='gif')return;
  gView='fav';gseq++;gmore=false;gLink=null;$('gback').classList.add('on');
  bd.innerHTML='';bd.scrollTop=0;bd.append(el('h4','','Favoritos'));
  const l=favs();
  if(!l.length)return bd.append(el('div','uempty','Nenhum favorito ainda. Toque na estrela de um GIF para salvá-lo aqui.'));
  const box=el('div','gg');l.forEach(g=>box.append(gifCell(g)));bd.append(box);
}
function gifLink(u){
  const bd=$('pbd');if(!bd||pickMode!=='gif')return;
  gView='link';gseq++;gmore=false;gLink=null;$('gback').classList.add('on');
  bd.innerHTML='';bd.scrollTop=0;
  if(!okGif(u))return bd.append(el('div','uempty','Cole um link https:// direto para o GIF (termina em .gif).'));
  const w=el('div','glink'),i=new Image(),b=el('button','b2 pri wide','Enviar GIF');
  b.type='button';b.disabled=true;i.alt='GIF';i.referrerPolicy='no-referrer';
  i.onload=()=>{b.disabled=false;gLink=u};
  i.onerror=()=>{gLink=null;w.replaceChildren(el('div','uempty','Não foi possível carregar esse link. Use o endereço direto da imagem (termina em .gif).'))};
  i.src=u;b.onclick=()=>gifSend(u,'');w.append(i,b);bd.append(w);
}
function gifBox(m){
  const i=new Image();i.className='gifmsg';i.alt=m.gt||'GIF';i.loading='lazy';i.referrerPolicy='no-referrer';
  if(okGif(m.gif)){i.src=m.gif;i.onclick=()=>lightbox(m.gif)}
  return i;
}
$('gifBtn').onclick=()=>okp('gifs')?openPick('gif'):toast('Você não tem permissão para enviar GIFs aqui.');
$('emoBtn').onclick=()=>openPick('emoji');
$('stkBtn').onclick=()=>openPick('sticker');
document.addEventListener('mousedown',e=>{if(pickMode&&!e.target.closest('#pick,#gifBtn,#emoBtn,#stkBtn,#plusMenu'))closePick()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&pickMode)closePick()});
// ---- áudio
let rec=null;const fmtT=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
async function startRec(){
  if(!canSend()||rec)return;
  if(!okp('audio'))return toast('Você não tem permissão para enviar áudio aqui.');
  if(!navigator.mediaDevices||!window.MediaRecorder)return toast('Seu navegador não suporta gravação de áudio.');
  let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch{return toast('Permita o uso do microfone para gravar.')}
  closePick();
  const mt=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported(t))||'';
  const mr=new MediaRecorder(stream,mt?{mimeType:mt,audioBitsPerSecond:32000}:{audioBitsPerSecond:32000});
  const r=rec={mr,stream,chunks:[],t0:Date.now(),send:false,lv:[]};
  // mede o volume do microfone para desenhar as ondas
  let an=null,buf=null;
  try{r.ctx=new (window.AudioContext||window.webkitAudioContext)();r.ctx.resume();an=r.ctx.createAnalyser();an.fftSize=512;r.ctx.createMediaStreamSource(stream).connect(an);buf=new Uint8Array(an.fftSize)}catch{an=null}
  mr.ondataavailable=e=>{if(e.data.size)r.chunks.push(e.data)};
  mr.onstop=async()=>{
    stream.getTracks().forEach(t=>t.stop());clearInterval(r.iv);if(r.ctx)r.ctx.close().catch(()=>{});rec=null;$('form').classList.remove('rec');
    if(!r.send||!r.chunks.length)return;
    const dur=Math.max(1,Math.round((Date.now()-r.t0)/1000));
    try{
      const url=await new Promise((ok,no)=>{const f=new FileReader();f.onload=()=>ok(f.result);f.onerror=no;f.readAsDataURL(new Blob(r.chunks,{type:mr.mimeType||mt}))});
      if(url.length>400000)return toast('Áudio muito longo. Grave até 1 minuto.');
      const id=push(ref(db,'images')).key;await set(ref(db,'images/'+id),url);
      await post({aud:id,adur:dur,awv:waveOf(r.lv)});
    }catch{toast('Não foi possível enviar o áudio.')}
  };
  mr.start();$('form').classList.add('rec');$('recT').textContent=$('recBig').textContent='0:00';$('recLive').replaceChildren();
  r.iv=setInterval(()=>{
    const sec=(Date.now()-r.t0)/1000;let v=0;
    if(an){an.getByteTimeDomainData(buf);let q=0;for(const x of buf)q+=((x-128)/128)**2;v=Math.min(1,Math.sqrt(q/buf.length)*4)}
    r.lv.push(v);
    const live=$('recLive'),i=el('i');i.style.height=Math.max(3,Math.round(v*48))+'px';live.append(i);
    if(live.children.length>150)live.firstChild.remove();
    $('recT').textContent=$('recBig').textContent=fmtT(sec);if(sec>=60)stopRec(true);
  },100);
}
// resume o volume gravado em 40 tracinhos (0 a 99)
const WN=40;
function waveOf(lv){
  if(!lv.length)return'';
  const out=Array.from({length:WN},(_,i)=>{const a=Math.floor(i*lv.length/WN),b=Math.max(a+1,Math.floor((i+1)*lv.length/WN));return Math.max(...lv.slice(a,b))});
  const top=Math.max(...out,.05);return out.map(v=>Math.round(v/top*99)).join(',');
}
function stopRec(send){if(!rec)return;rec.send=send;if(rec.mr.state!=='inactive')rec.mr.stop()}
$('micBtn').onclick=startRec;$('recX').onclick=()=>stopRec(false);$('recOk').onclick=()=>stopRec(true);
// número fixo de cada mensagem de voz neste aparelho: mensagem-de-voz-1, -2...
function numeroVoz(id){
  let m={};try{m=JSON.parse(localStorage.getItem('cc_voz'))||{}}catch(e){}
  if(!m[id]){m[id]=Object.keys(m).length+1;try{localStorage.setItem('cc_voz',JSON.stringify(m))}catch(e){}}
  return m[id];
}
async function baixarAudio(m){
  try{
    const url=(await get(ref(db,'images/'+m.aud))).val();if(!url)return toast('Este áudio não existe mais.');
    const tipo=/^data:audio\/([\w-]+)/.exec(url)?.[1]||'webm';
    const ext={mpeg:'mp3',mp4:'m4a','x-m4a':'m4a','x-wav':'wav'}[tipo]||tipo;
    const a=el('a');a.href=url;a.download=m.an?String(m.an).replace(/[\\/:*?"<>|]/g,'_'):'mensagem-de-voz-'+numeroVoz(m.aud)+'.'+ext;
    document.body.append(a);a.click();a.remove();
  }catch(e){console.warn(e);toast('Não foi possível baixar o áudio.')}
}
// lê o som do arquivo para desenhar os tracinhos (e saber a duração certa)
async function analisarAudio(buffer){
  const AC=window.AudioContext||window.webkitAudioContext,ctx=new AC();
  try{
    const som=await ctx.decodeAudioData(buffer),dados=som.getChannelData(0),passo=Math.max(1,Math.floor(dados.length/400)),niveis=[];
    for(let i=0;i<dados.length;i+=passo){
      let soma=0,n=0;for(let j=i;j<Math.min(i+passo,dados.length);j+=8){soma+=dados[j]*dados[j];n++}
      niveis.push(Math.sqrt(soma/(n||1)));
    }
    return {dur:Math.max(1,Math.round(som.duration)),awv:waveOf(niveis)};
  }finally{ctx.close().catch(()=>{})}
}
function audBox(m){
  const b=el('div','aud'),p=ib('ap','play'),bar=el('div','wv'),t=el('span','at2',fmtT(m.adur||0));
  const wv=String(m.awv||'').split(',').map(Number);
  for(let i=0;i<WN;i++){const x=el('i'),v=m.awv?Math.min(99,wv[i]||0):30;x.style.height=Math.max(10,v)+'%';bar.append(x)}
  const paint=f=>[...bar.children].forEach((x,i)=>x.classList.toggle('on',i<f*WN));
  const dl=ib('adl','download');dl.type='button';dl.title='Baixar áudio';dl.setAttribute('aria-label','Baixar áudio');dl.onclick=()=>baixarAudio(m);
  if(m.an){b.classList.add('arq');b.append(el('small','anome',String(m.an)))}
  b.append(p,bar,t,dl);let a=null;
  const total=()=>a&&isFinite(a.duration)?a.duration:(m.adur||1);
  const reset=()=>{p.innerHTML=ic('play');paint(0);t.textContent=fmtT(m.adur||0)};
  p.onclick=async()=>{
    try{
      if(!a){
        const s=await get(ref(db,'images/'+m.aud));if(!s.exists())return;
        a=new Audio(s.val());
        if(!m.awv)fetch(s.val()).then(r=>r.arrayBuffer()).then(analisarAudio).then(o=>{ // áudios enviados antes, sem onda salva
          m.awv=o.awv;m.adur=o.dur;o.awv.split(',').forEach((v,i)=>{if(bar.children[i])bar.children[i].style.height=Math.max(10,+v)+'%'});
        }).catch(()=>{});
        a.ontimeupdate=()=>{paint(a.currentTime/total());t.textContent=fmtT(a.currentTime)};
        a.onended=reset;a.onpause=()=>{if(!a.ended)p.innerHTML=ic('play')};
      }
      if(a.paused){document.querySelectorAll('audio').forEach(x=>x.pause());(window.__aud=window.__aud||new Set()).forEach(x=>x!==a&&x.pause());window.__aud.add(a);await a.play();p.innerHTML=ic('pause')}
      else a.pause();
    }catch{toast('Não foi possível tocar o áudio.')}
  };
  bar.onclick=e=>{if(a){const r=bar.getBoundingClientRect();a.currentTime=(e.clientX-r.left)/r.width*total()}};
  return b;
}

/* ---------- Menções (@everyone, @here e pessoas) ---------- */
const uname={};
function fillUnames(){
  if(me&&myUser)uname[me.uid]=myUser;
  for(const uid of Object.keys(members)){
    if(uname[uid]!==undefined)continue;uname[uid]='';
    get(ref(db,'users/'+uid+'/username')).then(s=>{uname[uid]=s.val()||''}).catch(()=>{});
  }
}
const menCtx=()=>!!(cur.sid&&cur.cid)||!!cur.dm; // servidores e todas as DMs (1:1 e grupos)
const menAll=()=>!!(cur.sid&&cur.cid)||!!(cur.dm&&dmList[cur.dm]&&dmList[cur.dm].group); // @everyone/@here só onde há mais de 2 pessoas
const MEN_RE=/(^|\s)@([\p{L}\p{N}_.]+)/gu,ALL=['everyone','here'];
// Cargos: @NomeDoCargo (espaços viram _). Só em servidores.
const rslug=n=>String(n||'').trim().toLowerCase().replace(/\s+/g,'_').replace(/[^\p{L}\p{N}_.]/gu,'');
const menRoles=()=>cur.sid?Object.entries(((srvMeta[cur.sid]||{}).roles)||{}).filter(([k,r])=>k!=='everyone'&&r&&r.name):[];
const okCol=c=>/^#[0-9a-f]{6}$/i.test(c||'');
// menção por ID: <@ID> (ou @ID colado direto)
const UID_RE=()=>/<@!?([A-Za-z0-9]{20,36})>|(?<![\w<])@([A-Za-z0-9]{28})(?![\w>])/g;
let fofCache=null,fofDono=null;
function amigosDeAmigos(){
  if(fofDono!==me.uid){fofDono=me.uid;fofCache=null}
  return fofCache||=Promise.all(Object.keys(friendList).map(f=>get(ref(db,'friends/'+f)).then(s=>Object.keys(s.val()||{})).catch(()=>[])))
    .then(l=>new Set(l.flat()));
}
// só mostra o nome de quem você "conhece": servidor em comum, amigo ou amigo de amigo
async function nomePorId(uid){
  if(uid===me.uid)return myName();
  const srv=Object.values(srvMeta).find(m=>m?.members?.[uid]);
  if(srv)return srv.members[uid].name;
  if(!friendList[uid]&&!(await amigosDeAmigos()).has(uid))return null;
  return (await get(ref(db,'users/'+uid+'/name'))).val();
}
function mentionarIds(tx){
  const nodes=[],w=document.createTreeWalker(tx,NodeFilter.SHOW_TEXT);
  for(let n;(n=w.nextNode());)if(!n.parentElement.closest('a,code,pre'))nodes.push(n);
  for(const node of nodes){
    const t=node.textContent;let i=0,frag=null;
    for(const x of t.matchAll(UID_RE())){
      const uid=x[1]||x[2],sp=el('span','mention','@desconhecido');
      nomePorId(uid).then(n=>{if(!n)return;sp.textContent='@'+n;sp.onclick=()=>profileView(uid)}).catch(()=>{});
      frag=frag||document.createDocumentFragment();
      frag.append(t.slice(i,x.index),sp);i=x.index+x[0].length;
    }
    if(frag){frag.append(t.slice(i));node.replaceWith(frag)}
  }
}
function mentionData(text){
  if(!menCtx())return{};
  const byU={};for(const uid of Object.keys(members))if(uname[uid])byU[uname[uid].toLowerCase()]=uid;
  const byR={};for(const [rid,r] of menRoles()){const sl=rslug(r.name);if(sl&&!byR[sl])byR[sl]=rid}
  const mn={},mr={};let ev='';
  for(const t of text.matchAll(MEN_RE)){
    let k=t[2].toLowerCase();if(!byU[k]&&!byR[k]&&!ALL.includes(k))k=k.replace(/\.+$/,'');
    if(ALL.includes(k)&&!menAll())continue;
    if(k==='everyone')ev='everyone';else if(k==='here'){if(!ev)ev='here'}else if(byU[k])mn[byU[k]]=uname[byU[k]];
    else if(byR[k])mr[byR[k]]=String(srvMeta[cur.sid].roles[byR[k]].name).slice(0,60);
  }
  for(const x of text.matchAll(UID_RE())){const u=x[1]||x[2];if(members[u])mn[u]=uname[u]||u} // notifica quem está aqui
  return {...(Object.keys(mn).length?{mn}:{}),...(Object.keys(mr).length?{mr}:{}),...(ev?{ev}:{})};
}
function mentify(tx,m){
  mentionarIds(tx);
  const mn=m.mn||{},byU={};
  for(const [uid,u] of Object.entries(mn))byU[u.toLowerCase()]=uid;
  const mr=m.mr||{},byR={};for(const [rid,n] of Object.entries(mr))byR[rslug(n)]=rid;
  const nodes=[],w=document.createTreeWalker(tx,NodeFilter.SHOW_TEXT);
  for(let n;(n=w.nextNode());)if(!n.parentElement.closest('a'))nodes.push(n);
  for(const node of nodes){
    const t=node.textContent,re=new RegExp(MEN_RE.source,'gu');let i=0,frag=null,x;
    while((x=re.exec(t))){
      let tok=x[2],k=tok.toLowerCase();
      if(!byU[k]&&!byR[k]&&!ALL.includes(k)){const k2=k.replace(/\.+$/,'');if(byU[k2]||byR[k2]||ALL.includes(k2)){tok=tok.slice(0,k2.length);k=k2}}
      const uid=byU[k],all=ALL.includes(k),rid=(!uid&&!all)?byR[k]:null;
      if(!uid&&!rid&&!(all&&m.ev))continue;
      frag=frag||document.createDocumentFragment();
      const start=x.index+x[1].length;
      frag.append(t.slice(i,start));
      const live=rid?(((srvMeta[cur.sid]||{}).roles||{})[rid]||null):null;
      const sp=el('span','mention','@'+(uid?((members[uid]&&members[uid].name)||mn[uid]):rid?((live&&live.name)||mr[rid]):k));
      if(uid)sp.onclick=()=>profileView(uid);
      if(rid&&live&&okCol(live.color)){sp.style.color=live.color;sp.style.background=live.color+'2e'}
      frag.append(sp);i=start+1+tok.length;
    }
    if(frag){frag.append(t.slice(i));node.replaceWith(frag)}
  }
}
const mpop=$('mpop'),men={open:false,list:[],i:0,q:'',from:0};
function closeMen(){men.open=false;mpop.classList.remove('on');mpop.innerHTML=''}
function menCandidates(q){
  const n=norm(q),out=[];
  if(menAll())for(const [k,d] of [['everyone','Notifica todos os membros'],['here','Notifica só quem está online']])if(k.startsWith(n))out.push({k,d});
  const sw=x=>norm(x.u).startsWith(n)||norm(x.name).startsWith(n);
  const mem=Object.entries(members).map(([uid,m])=>({uid,name:m.name||'?',u:uname[uid]||''}))
    .filter(x=>x.u&&(!n||norm(x.u).includes(n)||norm(x.name).includes(n)))
    .sort((a,b)=>sw(b)-sw(a)||a.name.localeCompare(b.name));
  const rl=[];
  for(const [rid,r] of menRoles()){const sl=rslug(r.name);if(sl&&(!n||norm(sl).includes(n)||norm(r.name).includes(n)))rl.push({r:rid,s:sl,name:r.name,color:r.color,d:'Cargo'})}
  return out.concat(rl.slice(0,5),mem.slice(0,8));
}
function drawMen(){
  mpop.innerHTML='';
  men.list.forEach((it,idx)=>{
    const r=el('div','mi'+(idx===men.i?' on':''));
    if(it.k){const ic_=el('span','mic');ic_.innerHTML=ic('users');r.append(ic_,Object.assign(el('b'),{textContent:'@'+it.k}),el('small','',it.d))}
    else if(it.r){const dot=el('span','');dot.style.cssText='width:14px;height:14px;border-radius:50%;flex:none;margin:0 6px;background:'+(okCol(it.color)?it.color:'var(--muted,#8a8f98)');r.append(dot,el('b','','@'+it.name),el('small','',it.d))}
    else r.append(avatar(it.name,it.uid),el('b','',it.name),el('small','','@'+it.u));
    r.onmousedown=e=>{e.preventDefault();pickMen(it)};
    mpop.append(r);
  });
  const on=mpop.querySelector('.on');if(on)on.scrollIntoView({block:'nearest'});
}
function updateMen(){
  const inp=$('msgIn');
  if(!menCtx()){return closeMen()}
  const c=inp.selectionStart??inp.value.length,m=/(^|\s)@([\p{L}\p{N}_.]*)$/u.exec(inp.value.slice(0,c));
  if(!m)return closeMen();
  fillUnames();
  men.q=m[2];men.from=c-m[2].length-1;men.list=menCandidates(m[2]);
  if(!men.list.length)return closeMen();
  men.open=true;men.i=Math.min(men.i,men.list.length-1);mpop.classList.add('on');closePick();drawMen();
}
function pickMen(it){
  const inp=$('msgIn'),c=inp.selectionStart??inp.value.length,ins='@'+(it.k||it.s||it.u)+' ';
  inp.setRangeText(ins,men.from,c,'end');growIn();inp.focus();closeMen();
}
function growIn(){const t=$('msgIn');t.style.height='auto';t.style.height=Math.min(t.scrollHeight,160)+'px';$('form').classList.toggle('typing',!!t.value.trim()||!!pendImg)}
$('msgIn').addEventListener('input',()=>{growIn();men.i=0;updateMen()});
$('msgIn').addEventListener('click',updateMen);
$('msgIn').addEventListener('blur',()=>setTimeout(closeMen,120));
$('msgIn').addEventListener('keydown',e=>{
  if(!men.open)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();men.i=(men.i+(e.key==='ArrowDown'?1:-1)+men.list.length)%men.list.length;drawMen()}
  else if(e.key==='Enter'||e.key==='Tab'){e.preventDefault();pickMen(men.list[men.i])}
  else if(e.key==='Escape'){e.preventDefault();closeMen()}
});
// Enter envia; Shift+Enter pula linha (no celular, Enter pula linha e o botão envia)
$('msgIn').addEventListener('keydown',e=>{
  if(e.key!=='Enter'||e.shiftKey||e.isComposing||e.defaultPrevented||men.open)return;
  if(matchMedia('(pointer:coarse)').matches)return;
  e.preventDefault();
  const f=$('form');f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event('submit',{cancelable:true}));
});

/* ---------- Responder e excluir mensagens ---------- */
function listenMsgs(q){
  const a=onChildAdded(q,s=>{
    const m={...s.val(),id:s.key};
    const lm=msgList[msgList.length-1];
    if(lm&&m.id<lm.id){msgList.push(m);msgList.sort(byKey);redraw()} // chegou fora de ordem: reordena pelo ID
    else addMsg(m);
  });
  const b=onChildRemoved(q,s=>{msgList=msgList.filter(x=>x.id!==s.key);redraw()});
  const c=onChildChanged(q,s=>{const m={...s.val(),id:s.key},i=msgList.findIndex(x=>x.id===m.id);if(i>=0){msgList[i]=m;if(pollRefresh[m.id])pollRefresh[m.id](m);if(rxRefresh[m.id])rxRefresh[m.id](m)}}); // votos em tempo real
  return()=>{a();b();c()};
}
function redraw(){
  const box=$('msgs'),st=box.scrollTop,list=msgList;
  msgList=[];last=null;box.innerHTML='';list.forEach(m=>addMsg(m,true));pintaEfemeras();box.scrollTop=st;
}
async function loadOwner(){
  ownerUid=null;const path=cur.dm?'dms/'+cur.dm+'/owner':(cur.sid?'servers/'+cur.sid+'/owner':null);if(!path)return;
  const key=cur.dm||cur.cid;
  try{const v=(await get(ref(db,path))).val();if(key!==(cur.dm||cur.cid))return;ownerUid=v;if(v===me.uid)redraw()}catch{}
}
const snip=m=>(m.text||(m.aud?'Áudio':m.gif?'GIF':m.stk?'Figurinha':m.poll?'Enquete':m.img?'Imagem':'')).replace(/\s+/g,' ').slice(0,100);
function setReply(m){
  replyTo={id:m.id,uid:m.uid,name:m.name||'?',t:snip(m)};
  const b=$('replybar');b.querySelector('b').textContent=replyTo.name;b.querySelector('small').textContent=replyTo.t;
  b.classList.add('on');$('msgIn').focus();
}
function hideReply(){$('replybar').classList.remove('on')}
function clearReply(){replyTo=null;hideReply()}
$('rpX').onclick=clearReply;
$('msgIn').addEventListener('keydown',e=>{if(e.key==='Escape'&&replyTo&&!men.open&&!pickMode)clearReply()});
function jumpTo(id){
  if(!id)return;
  const r=document.querySelector('#msgs .m[data-id="'+CSS.escape(id)+'"]');
  if(!r)return toast('A mensagem original não está mais aqui.');
  r.scrollIntoView({block:'center'});r.classList.add('flash');setTimeout(()=>r.classList.remove('flash'),1700);
}
function delMsg(m){
  formModal('Excluir mensagem','Tem certeza de que quer excluir esta mensagem? Isso não pode ser desfeito.',[],'Excluir',async()=>{
    await remove(ref(db,msgPath()+'/'+m.id));
  });
}
/* ---------- Calls de voz (WebRTC) ---------- */
let ringUn={},ringList=null,ringBox=null,ringSeen=new Set(),ringTone=null,ringAc=null;
function stopRing(){clearInterval(ringTone);ringAc?.close().catch(()=>{});ringAc=null;ringBox?.remove();ringBox=null}
function beep(){if(!ringAc)return;const o=ringAc.createOscillator(),g=ringAc.createGain();o.frequency.value=520;g.gain.value=.08;o.connect(g).connect(ringAc.destination);o.start();o.stop(ringAc.currentTime+.6)}
function incoming(id,d,from,p){
  if(ringBox||ringSeen.has(p.s)||call?.room==='dmCalls/'+id)return;
  ringBox=el('div','');ringBox.id='ring';ringBox.dataset.id=id;
  const card=el('div','');card.append(avatar(p.name,from),el('h3','',p.name),el('p','','está ligando para você'));
  const bt=(t,cls,f)=>{const b=el('button',cls,t);b.onclick=f;card.append(b)};
  bt('Atender','yes',async()=>{ringSeen.add(p.s);stopRing();
    if(!(await confirmLeave()))return push(ref(db,'dmSignals/'+id+'/'+from+'/'+me.uid),{s:'x',t:p.s,d:'{"no":1}'}).catch(console.error);
    openDmView(id,d);joinCall()});
  bt('Recusar','no',()=>{ringSeen.add(p.s);stopRing();push(ref(db,'dmSignals/'+id+'/'+from+'/'+me.uid),{s:'x',t:p.s,d:'{"no":1}'}).catch(console.error)});
  ringBox.append(card);document.body.append(ringBox);
  ringAc=new AudioContext();beep();ringTone=setInterval(beep,1500);
}
onAuthStateChanged(auth,u=>{
  ringList?.();ringList=null;Object.values(ringUn).forEach(f=>f());ringUn={};stopRing();
  if(!u)return;
  ringList=onValue(ref(db,'userDms/'+u.uid),snap=>{
    for(const [id,d] of Object.entries(snap.val()||{}))if(!ringUn[id])ringUn[id]=onValue(ref(db,'dmCalls/'+id),c=>{
      const e=Object.entries(c.val()||{}).find(([i,p])=>i!==u.uid&&p.ring);
      if(e)incoming(id,d,...e);else if(ringBox?.dataset.id===id)stopRing();
    },()=>{});
  });
});
let mini=false,voiceChat=null,call=null,callUn=null,callView=null,callSeen={};
const callBar=el('div','');callBar.id='callbar';$('top').after(callBar);
const float=el('div','');float.id='minicall';float.hidden=true;document.body.append(float);
const lobby=el('div','');lobby.id='lobby';lobby.hidden=true;callBar.after(lobby);
const callCtx=()=>cur.dm?{room:'dmCalls/'+cur.dm,sig:'dmSignals/'+cur.dm}:cur.sid&&cur.cid&&lastChs[cur.cid]?.type==='voice'?{room:'voice/'+cur.sid+'/'+cur.cid,sig:'voiceSignals/'+cur.sid+'/'+cur.cid}:null;
let sfxAc=null;
function sfx(...notes){
  sfxAc=sfxAc||new AudioContext();sfxAc.resume();
  notes.forEach((f,i)=>{const t=sfxAc.currentTime+i*.11,o=sfxAc.createOscillator(),g=sfxAc.createGain();
    o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.09,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.22);
    o.connect(g).connect(sfxAc.destination);o.start(t);o.stop(t+.24)});
}
// o navegador só libera áudio depois de um toque: destrava tudo em cada clique
function unlockAudio(){
  sfxAc=sfxAc||new AudioContext();sfxAc.resume();ringAc?.resume();
  if(call){call.ac?.resume();Object.values(call.peers).forEach(p=>{if(p.audio.srcObject)p.audio.play().catch(()=>{})})}
}
document.addEventListener('pointerdown',unlockAudio,true);
/* ---------- microfone, fone e dispositivos ---------- */
let selfMute=false,selfDeaf=false,devMenu=null;
const micOpt=()=>P.mic?{deviceId:{ideal:P.mic}}:true;
function tune(a){a.muted=selfDeaf;a.volume=P.vol??1;if(P.out&&a.setSinkId)a.setSinkId(P.out).catch(()=>{})}
function applyVoice(){
  if(call){call.muted=selfMute||selfDeaf;call.stream.getAudioTracks().forEach(t=>t.enabled=!call.muted);Object.values(call.peers).forEach(p=>tune(p.audio))}
  paintMeVoice();paintCall();
}
function setMuted(v){selfMute=v;if(!v)selfDeaf=false;v?sfx(420,300):sfx(300,420);applyVoice()}
function setDeaf(v){selfDeaf=v;v?sfx(360,240):sfx(240,360);applyVoice()}
const meMic=ib('mev','mic'),meMicD=ib('mevd','chevd'),meEar=ib('mev','head'),meEarD=ib('mevd','chevd');
meMicD.title='Dispositivo de entrada';meEarD.title='Dispositivo de saída';
$('setBtn').before(meMic,meMicD,meEar,meEarD);
function paintMeVoice(){
  const m=selfMute||selfDeaf;
  meMic.innerHTML=ic(m?'micoff':'mic');meMic.title=m?'Desmutar':'Mutar';meMic.classList.toggle('off',m);
  meEar.innerHTML=ic(selfDeaf?'headoff':'head');meEar.title=selfDeaf?'Ativar o som':'Desativar o som';meEar.classList.toggle('off',selfDeaf);
}
meMic.onclick=()=>setMuted(!(selfMute||selfDeaf));meEar.onclick=()=>setDeaf(!selfDeaf);
async function switchMic(id){
  P.mic=id;saveP();const k=call;if(!k)return;
  try{
    const st=await navigator.mediaDevices.getUserMedia({audio:micOpt()});
    if(call!==k)return st.getTracks().forEach(t=>t.stop());
    const tr=st.getAudioTracks()[0];tr.enabled=!k.muted;
    for(const p of Object.values(k.peers))await p.pc.getSenders().find(x=>x.track?.kind==='audio')?.replaceTrack(tr);
    k.stream.getTracks().forEach(t=>t.stop());k.stream=st;meter(k,k.uid,st);
  }catch{toast('Não consegui trocar o microfone.')}
}
const closeDev=()=>{devMenu?.remove();devMenu=null};
async function devices(kind,anchor){
  const again=devMenu?.dataset.kind===kind;closeDev();if(again)return;
  const box=devMenu=el('div','');box.id='devmenu';box.dataset.kind=kind;document.body.append(box);
  const input=kind==='audioinput';
  box.append(el('h4','',input?'Dispositivo de entrada':'Dispositivo de saída'));
  const place=()=>{const r=anchor.getBoundingClientRect();box.style.left=Math.max(8,Math.min(r.left-100,innerWidth-268))+'px';box.style.bottom=(innerHeight-r.top+8)+'px'};place();
  let list=[];
  try{
    list=await navigator.mediaDevices.enumerateDevices();
    if(!list.some(d=>d.label)){(await navigator.mediaDevices.getUserMedia({audio:true})).getTracks().forEach(t=>t.stop());list=await navigator.mediaDevices.enumerateDevices()}
  }catch{}
  if(devMenu!==box)return;
  const mine=list.filter(d=>d.kind===kind&&d.deviceId),sel=input?P.mic:P.out;
  if(!input&&!('setSinkId' in HTMLMediaElement.prototype))box.append(el('small','','Este navegador não deixa escolher a saída.'));
  else if(!mine.length)box.append(el('small','','Nenhum dispositivo encontrado. Confira a permissão do microfone.'));
  else mine.forEach((d,i)=>{
    const b=el('button',d.deviceId===sel||(!sel&&!i)?'on':'',d.label||'Dispositivo '+(i+1));
    b.onclick=()=>{closeDev();if(input)switchMic(d.deviceId);else{P.out=d.deviceId;saveP();applyVoice()}};box.append(b);
  });
  if(!input){
    const v=document.createElement('input');v.type='range';v.min=0;v.max=1;v.step=.01;v.value=P.vol??1;
    v.oninput=()=>{P.vol=+v.value;saveP();if(call)Object.values(call.peers).forEach(p=>tune(p.audio))};
    box.append(el('h4','','Volume de saída'),v);
  }
  place();
}
meMicD.onclick=e=>{e.stopPropagation();devices('audioinput',meMicD)};
meEarD.onclick=e=>{e.stopPropagation();devices('audiooutput',meEarD)};
document.addEventListener('pointerdown',e=>{if(devMenu&&!devMenu.contains(e.target)&&e.target.closest('.mevd')===null)closeDev()});
paintMeVoice();
function meter(k,id,stream){
  const a=k.ac.createAnalyser();a.fftSize=512;k.ac.createMediaStreamSource(stream).connect(a);k.meters[id]=a;
}
function listen(k){
  const buf=new Uint8Array(512);
  k.vu=setInterval(()=>{for(const [id,a] of Object.entries(k.meters)){
    a.getByteTimeDomainData(buf);
    const v=Math.sqrt(buf.reduce((t,x)=>t+(x-128)**2,0)/buf.length),on=v>4&&!(id===k.uid&&k.muted);
    document.querySelectorAll('[data-u="'+CSS.escape(id)+'"]').forEach(e=>e.classList.toggle('talk',on));
  }},100);
}
async function expandCall(){
  const k=call;if(!k)return;mini=false;voiceChat=null;
  const [type,a,b]=k.room.split('/');
  if(type==='dmCalls'){const d=(await get(ref(db,'userDms/'+me.uid+'/'+a))).val();if(d)openDmView(a,d)}
  else{if(cur.sid===a&&un.ch)pickChannel(b,lastChs[b]?.name||'');else pickServer(a,(srvMeta[a]||srvList[a]||{}).name||'',b)}
  paintCall();
}
function minimizable(){
  const c=controls(),m=ib('cbtn','minimize');m.title='Deixar em segundo plano';
  m.onclick=()=>{if(cur.dm)mini=true;else voiceChat=cur.cid;paintCall()};c.prepend(m);return c;
}
function paintMini(on){
  float.hidden=!on;float.innerHTML='';
  if(!on)return;
  const c=controls(),x=ib('cbtn','expand');x.title='Voltar pra chamada';x.onclick=expandCall;c.prepend(x);
  float.append(people(false),c);
}
function controls(){
  const box=el('div','ctrls');
  const m=ib('cbtn'+(call.muted?' off':''),call.muted?'micoff':'mic');m.title=call.muted?'Desmutar':'Mutar';
  m.onclick=()=>setMuted(!call.muted);
  const h=ib('cbtn hang','phone');h.title='Desligar';h.onclick=leaveCall;
  box.append(m,h);return box;
}
function people(tiles){
  const box=el('div',tiles?'tiles':'circles');
  for(const [id,p] of Object.entries(call.people)){
    const a=avatar(p.name,id);a.title=p.name;const novo=!call.shown.has(id);call.shown.add(id);
    if(!tiles){a.dataset.u=id;if(novo)a.classList.add('enter');box.append(a);continue}
    const t=el('div','tile');t.dataset.u=id;if(novo)t.classList.add('enter');t.style.background='color-mix(in srgb,'+colorOf(id)+' 30%,#222)';t.append(a,el('span','',p.name));box.append(t);
  }
  return box;
}
function paintLobby(){
  const c=!cur.dm&&cur.sid&&lastChs[cur.cid],show=!!c&&c.type==='voice'&&voiceChat!==cur.cid;
  $('main').classList.toggle('lobby',show);lobby.hidden=!show;lobby.innerHTML='';lobby.classList.remove('stage');
  if(!show)return false;
  const here=call?.room==='voice/'+cur.sid+'/'+cur.cid;
  lobby.classList.toggle('stage',here);
  if(here){
    const g=people(true);
    if(Object.keys(call.people).length<2){const t=el('div','tile invite'),b=el('button','','Convidar para voz');b.onclick=inviteView;t.append(b);g.append(t)}
    lobby.append(g,minimizable());return true;
  }
  const n=Object.keys((here?call.people:callSeen)||{}).length;
  lobby.append(el('h2','',c.name),el('p','',n===1?'1 pessoa na sala':n+' pessoas na sala'));tw(lobby);
  {const b=el('button','','Entrar na sala de voz');b.onclick=joinCall;lobby.append(b)}
  return true;
}
function paintCall(){
  callBar.innerHTML='';callBar.classList.remove('dmstage');
  if(!call)paintMini(false);
  if(paintLobby()&&(!call||lobby.classList.contains('stage'))){callBar.hidden=true;return}
  const c=callCtx(),here=call&&c&&call.room===c.room;
  const list=Object.values((call?call.people:callSeen)||{}).map(p=>p.name).join(', ');
  if(call){
    const small=!here||(cur.dm?mini:!lobby.classList.contains('stage'));
    paintMini(small);
    if(small){callBar.hidden=true;return}
  }
  if(!call&&(!c||(cur.dm&&!list))){callBar.hidden=true;return}
  callBar.hidden=false;
  if(here&&cur.dm){callBar.classList.add('dmstage');callBar.append(people(false),minimizable());return}
  callBar.append(el('span','',call?(here?'Em chamada: ':'Chamada em outro chat: ')+list:list?'Na chamada: '+list:''));
  const bt=(t,f)=>{const b=el('button','',t);b.onclick=f;callBar.append(b)};
  if(!call)bt('Entrar',joinCall);
  else{callBar.append(controls())}
}
function watchCall(){
  const c=callCtx(),key=c?c.room:null;
  const t=$('chtitle');
  if(cur.dm&&t.firstChild&&!t.querySelector('.callbtn')){const b=ib('callbtn','phone');b.title='Ligar';b.setAttribute('aria-label','Ligar');b.onclick=joinCall;t.append(b)}
  if(key===callView)return;
  if(callUn)callUn();callUn=null;callView=key;callSeen={};
  if(c)callUn=onValue(ref(db,c.room),s=>{callSeen=s.val()||{};paintCall()},()=>{});
  paintCall();
}
new MutationObserver(watchCall).observe($('chtitle'),{childList:true});
let joining=false;
async function confirmLeave(){
  if(!call)return true;
  if(!(await ask(call.dm?'Você quer sair da ligação?':'Você quer sair do canal de voz?','Sair')))return false;
  await leaveCall();return true;
}
async function joinCall(){
  const c=callCtx();if(!c||joining||call?.room===c.room)return;
  if(!(await confirmLeave()))return;
  joining=true;let stream;
  try{stream=await navigator.mediaDevices.getUserMedia({audio:micOpt()})}
  catch(e){joining=false;return toast('Não consegui acessar o microfone.')}
  const uid=me.uid,s=Math.random().toString(36).slice(2),mine=ref(db,c.room+'/'+uid),inbox=ref(db,c.sig+'/'+uid);
  mini=false;
  const k=call={...c,uid,s,stream,mine,inbox,peers:{},people:{},un:[],done:new Set(),shown:new Set(),q:Promise.resolve(),muted:selfMute||selfDeaf};
  stream.getAudioTracks().forEach(t=>t.enabled=!k.muted);
  const fail=()=>{leaveCall();toast('Erro na call. Confira as regras do Firebase.')};
  try{
    await remove(inbox);
    await onDisconnect(mine).remove();
    await onDisconnect(inbox).remove();
    const dm=c.room.startsWith('dmCalls/'),ring=dm&&!Object.keys((await get(ref(db,c.room))).val()||{}).some(i=>i!==uid);
    k.dm=dm;k.one=dm&&!c.room.slice(8).startsWith('-');k.ring=ring;
    k.ac=new AudioContext();k.meters={};meter(k,uid,stream);listen(k);
    await set(mine,{name:myName(),s,...(ring?{ring:true}:{})});
    if(call===k)sfx(440,587,880);
    if(ring)k.back=setInterval(()=>{if(!k.answered)sfx(480,480)},2500);
    if(ring)k.timer=setTimeout(()=>{if(call===k&&!k.answered){leaveCall();toast('Ninguém atendeu.')}},30000);
    if(call!==k)return;
    k.un.push(onValue(ref(db,c.room),snap=>{
      if(call!==k)return;
      const old=k.loaded?Object.keys(k.people):null;
      k.people=snap.val()||{};k.loaded=true;
      if(old){
        if(Object.keys(k.people).some(i=>i!==uid&&!old.includes(i)))sfx(587,880);
        else if(old.some(i=>i!==uid&&!k.people[i]))sfx(587,392);
      }
      k.shown.forEach(i=>{if(!k.people[i])k.shown.delete(i)});
      for(const id in k.peers)if(!k.people[id]||k.people[id].s!==k.peers[id].s)dropPeer(k,id);
      for(const id in k.people)if(id!==uid&&!k.peers[id]){
        const p=makePeer(k,id,k.people[id].s);
        if(uid<id)p.pc.createOffer().then(o=>p.pc.setLocalDescription(o)).then(()=>sendSig(k,id,{sdp:p.pc.localDescription.toJSON()})).catch(console.error);
      }
      const others=Object.keys(k.people).some(i=>i!==uid);
      if(others){if(!k.answered){k.answered=true;clearTimeout(k.timer);if(k.ring)set(mine,{name:myName(),s}).catch(()=>{})}}
      else if(k.one&&k.answered){leaveCall();toast('Chamada encerrada.');return}
      paintCall();
    },fail));
    k.un.push(onValue(inbox,snap=>{
      for(const [from,msgs] of Object.entries(snap.val()||{}))for(const [key,m] of Object.entries(msgs)){
        if(k.done.has(key)||m.t!==s)continue;
        k.done.add(key);
        k.q=k.q.then(()=>onSig(k,from,m)).catch(console.error);
      }
    },fail));
  }catch(e){fail()}
  finally{joining=false}
}
const sendSig=(k,to,data)=>{const p=k.peers[to];if(p&&call===k)push(ref(db,k.sig+'/'+to+'/'+k.uid),{s:k.s,t:p.s,d:JSON.stringify(data)}).catch(console.error)};
function makePeer(k,id,s){
  const pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]}),audio=new Audio();
  audio.autoplay=true;audio.playsInline=true;tune(audio);document.body.append(audio);
  const p=k.peers[id]={pc,audio,s,ice:[]};
  k.stream.getTracks().forEach(t=>pc.addTrack(t,k.stream));
  pc.ontrack=e=>{audio.srcObject=e.streams[0];audio.play().catch(()=>toast('Toque na tela pra liberar o som.'));meter(k,id,e.streams[0])};
  pc.onicecandidate=e=>{if(e.candidate&&k.peers[id]===p)sendSig(k,id,{ice:e.candidate.toJSON()})};
  pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed')toast('Não deu pra conectar com alguém da call.')};
  return p;
}
function dropPeer(k,id){const p=k.peers[id];p.pc.close();p.audio.srcObject=null;p.audio.remove();delete k.peers[id];delete k.meters?.[id]}
async function onSig(k,from,m){
  if(call!==k)return;
  let p=k.peers[from];
  if(p&&p.s!==m.s){if(k.people[from]?.s!==m.s)return;dropPeer(k,from);p=null}
  p=p||makePeer(k,from,m.s);
  const d=JSON.parse(m.d);
  if(d.no){dropPeer(k,from);if(k.one){leaveCall();toast('Chamada recusada.')}return}
  if(d.sdp){
    await p.pc.setRemoteDescription(d.sdp);
    if(d.sdp.type==='offer'){await p.pc.setLocalDescription(await p.pc.createAnswer());sendSig(k,from,{sdp:p.pc.localDescription.toJSON()})}
    for(const i of p.ice.splice(0))await p.pc.addIceCandidate(i);
  }else if(p.pc.remoteDescription)await p.pc.addIceCandidate(d.ice);
  else p.ice.push(d.ice);
}
async function leaveCall(){
  const k=call;if(!k)return;
  call=null;clearTimeout(k.timer);clearInterval(k.back);sfx(660,440,294);clearInterval(k.vu);k.ac?.close().catch(()=>{});k.un.forEach(f=>f());
  Object.keys(k.peers).forEach(id=>dropPeer(k,id));
  k.stream.getTracks().forEach(t=>t.stop());
  callView=null;watchCall();paintCall();
  try{await remove(k.inbox);await remove(k.mine)}catch(e){}
}
watchCall();

mode(false);
