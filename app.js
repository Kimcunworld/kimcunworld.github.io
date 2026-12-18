/* Kim Cun world · học tiếng Anh, tiếng Trung và tiếng Hàn mỗi ngày */
(function(){
"use strict";

const PASS = 0.8;
const MODES = {
  en:{key:"en", name:"English", vn:"Tiếng Anh", badge:"EN", mascot:"tem", pet:"Tem", lessons:window.EN_LESSONS||[], plan:window.EN_PLAN||[], tts:"en-GB", mins:20, sub:"Nền tảng lên IELTS 7.5"},
  zh:{key:"zh", name:"中文", vn:"Tiếng Trung", badge:"中", mascot:"bap", pet:"Bắp", lessons:window.ZH_LESSONS||[], plan:window.ZH_PLAN||[], tts:"zh-CN", mins:15, sub:"HSK1 · Giao tiếp và thư pháp"},
  ko:{key:"ko", name:"한국어", vn:"Tiếng Hàn", badge:"한", mascot:"coko", pet:"Cỏ", lessons:window.KO_LESSONS||[], plan:window.KO_PLAN||[], tts:"ko-KR", mins:15, sub:"Sơ cấp 1 · Hangul và giao tiếp"}
};
const LK=Object.keys(MODES);
const TTS={en:"en-GB",zh:"zh-CN",ko:"ko-KR"};
const LANGS = MODES;
const MOCKS = window.MOCKS||[];
const M = window.MASCOT||{};
const INTERVAL = {1:1,2:3,3:7,4:14,5:30};
const STORE_BASE = "kc-hoc-di-v3", OLD = "kc-hoc-di-v2";
const SYNC_BASE = "kc-hoc-di-sync";
const GIST_FILE = "kimcun-world-v3.json";
const app = document.getElementById("app"), tabbar = document.getElementById("tabbar");

/* ---------- Tiện ích ---------- */
const pad=n=>String(n).padStart(2,"0");
const fmt=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const today=()=>fmt(new Date());
function addDays(s,n){const [y,m,d]=s.split("-").map(Number);const t=new Date(y,m-1,d);t.setDate(t.getDate()+n);return fmt(t);}
const WD=["CN","T2","T3","T4","T5","T6","T7"];
function wd(s){const [y,m,d]=s.split("-").map(Number);return WD[new Date(y,m-1,d).getDay()];}
function weekStart(){const d=new Date();const k=(d.getDay()+6)%7;d.setDate(d.getDate()-k);return fmt(d);}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const pick=(a,n)=>shuffle(a).slice(0,n);
const enc=s=>encodeURIComponent(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const dmy=s=>s.split("-").reverse().join("/");
function toast(m){const t=document.getElementById("toast");t.textContent=m;t.classList.add("show");clearTimeout(toast._t);toast._t=setTimeout(()=>t.classList.remove("show"),2400);}
const I_SAY='<svg viewBox="0 0 24 24"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/></svg>';
const I_BACK='<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>';
const I_MIC='<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
function sayBtn(text,lang,sm,label){return `<button class="say${sm?" sm":""}${label?" lbl":""}" type="button" data-say="${enc(text)}" data-lang="${lang}" aria-label="Nghe">${I_SAY}${label?`<span>${label}</span>`:""}</button>`;}
const mascot=(name,cls)=>`<div class="mascot ${cls||""}">${M[name]||""}</div>`;

/* ---------- Thay tên KC bằng tên người học ---------- */
function nameFix(){if(NAME!=="KC"){
  const fix=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))if(n.nodeValue.includes("KC"))n.nodeValue=n.nodeValue.replace(/KC/g,NAME);};
  new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(x=>{if(x.nodeType===1)fix(x);else if(x.nodeType===3&&x.nodeValue.includes("KC"))x.nodeValue=x.nodeValue.replace(/KC/g,NAME);}))).observe(document.body,{childList:true,subtree:true,characterData:false});
}}

/* ---------- Đọc to ---------- */
let speakRate=1;
function speak(text,lang,onend,pitch){
  if(!("speechSynthesis" in window)){toast("Thiết bị này chưa hỗ trợ đọc to");return;}
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(text);
  u.lang=lang; u.rate=(lang.startsWith("zh")?0.8:lang.startsWith("ko")?0.85:0.92)*speakRate; if(pitch)u.pitch=pitch;
  const vs=speechSynthesis.getVoices();
  const v=vs.find(v=>v.lang.replace("_","-")===lang)||vs.find(v=>v.lang.replace("_","-").startsWith(lang.slice(0,2)));
  if(v)u.voice=v; if(onend)u.onend=onend;
  speechSynthesis.speak(u);
}
function speakLines(lines,lang){let i=0;const next=()=>{if(i>=lines.length)return;const l=lines[i++];speak(l.t,lang,()=>setTimeout(next,450),l.who==="W"?1.25:l.who==="M"?0.85:1);};next();}
if("speechSynthesis" in window)speechSynthesis.getVoices();

/* ---------- Hồ sơ người học ---------- */
const PROFILES="kc-world-profiles",CURP="kc-world-current";
const LEVELS={en:["4.5","5.5","6.5","7.5","8.0"],zh:["HSK1","HSK2","HSK3","HSK4","HSK5"],ko:["Sơ cấp 1","Sơ cấp 2","Trung cấp 1","Trung cấp 2","Cao cấp"]};
function loadProfiles(){let l=null;try{l=JSON.parse(localStorage.getItem(PROFILES));}catch(e){}if(!Array.isArray(l)||!l.length)l=[{id:"KC",name:"KC",pin:"",lv:{en:1,zh:1},owner:true}];l.forEach(p=>{p.lv=p.lv||{};if(p.owner&&!p.lv2){p.lv={en:1,zh:1};p.lv2=1;}if(p.owner&&!p.lv.ko)p.lv.ko=1;});return l;}
let PROFS=loadProfiles();
let P=PROFS.find(x=>x.id===(localStorage.getItem(CURP)||"KC"))||PROFS[0];
const NAME=P.name;
function saveProfiles(){try{localStorage.setItem(PROFILES,JSON.stringify(PROFS));localStorage.setItem(CURP,P.id);}catch(e){}}
saveProfiles();nameFix();
const pkey=k=>P.owner?k:k+":"+P.id;
const initial=n=>(String(n||"K").trim().charAt(0)||"K").toUpperCase();
/* Bài kiểm tra đầu vào: hồ sơ chưa làm bài của môn nào thì phải làm trước khi học môn đó. Hồ sơ chủ đã chốt cấp nên bỏ qua. */
const needTest=m=>!P.owner&&!((P.test||{})[m]);

/* ---------- Lưu trữ ---------- */
const CUR=2;
const perLang=()=>Object.fromEntries(LK.map(l=>[l,{}]));
function fillLang(x){x.done=x.done||{};x.checked=x.checked||{};LK.forEach(l=>{x.done[l]=x.done[l]||{};x.checked[l]=x.checked[l]||{};});return x;}
function resetCur(x){x.done=perLang();x.checked=perLang();x.srs={};x.score={};x.mist={};x.hzOk={};x.cur=CUR;return x;}
function blank(){return {v:3,cur:CUR,done:perLang(),checked:perLang(),srs:{},best:{},mock:{},score:{},log:[],mist:{},seen:{},hzBad:{},updated:0};}
const STORE=pkey(STORE_BASE),SYNC=pkey(SYNC_BASE);
function load(){
  try{const s=JSON.parse(localStorage.getItem(STORE));if(s&&s.done){const n=fillLang(Object.assign(blank(),s));if(s.cur!==CUR)resetCur(n);return n;}}catch(e){}
  if(P.owner)try{const o=JSON.parse(localStorage.getItem(OLD));if(o&&o.done){const n=Object.assign(blank(),o);n.v=3;
    Object.entries(o.done).forEach(([l,days])=>Object.entries(days).forEach(([d,dt])=>n.log.push({at:Date.parse(dt)+Number(d),date:dt,mode:l,kind:"lesson",skill:"lesson",score:(o.score||{})[l+":"+d]||100,xp:60})));return resetCur(n);}}catch(e){}
  return blank();
}
let S=load();
function save(silent){S.updated=Date.now();try{localStorage.setItem(STORE,JSON.stringify(S));}catch(e){}if(!silent)Sync.schedule();}
function syncCfg(){try{return JSON.parse(localStorage.getItem(SYNC))||{};}catch(e){return {};}}
function setSyncCfg(c){try{localStorage.setItem(SYNC,JSON.stringify(c));}catch(e){}}

/* ---------- Nhật ký, điểm, chuỗi ---------- */
function logAct(mode,kind,skill,score,xp){
  S.log.push({at:Date.now(),date:today(),mode,kind,skill,score:Math.round(score),xp:Math.round(xp)});
  if(S.log.length>3000)S.log=S.log.slice(-3000);
  save(); checkBadges();
}
const xpOf=m=>S.log.filter(x=>!m||x.mode===m).reduce((a,b)=>a+(b.xp||0),0);
function streakOf(m){
  const days=new Set(S.log.filter(x=>x.mode===m&&x.kind!=="game"&&x.kind!=="wtest").map(x=>x.date));
  let cur=today(),s=0; if(!days.has(cur))cur=addDays(cur,-1);
  while(days.has(cur)){s++;cur=addDays(cur,-1);}
  let best=0,run=0,prev=null;[...days].sort().forEach(d=>{run=(prev&&addDays(prev,1)===d)?run+1:1;best=Math.max(best,run);prev=d;});
  return {cur:s,best,today:days.has(today())};
}
const learnedVocab=m=>MODES[m].lessons.filter(l=>S.done[m][l.day]).flatMap(l=>(l.vocab||[]).map(v=>Object.assign({lesson:l.day},v)));
const knownCount=()=>Object.values(S.srs).filter(v=>v.box>=3).length;
function weekly(){
  const ws=weekStart(),L=S.log.filter(x=>x.date>=ws);
  const prac=L.filter(x=>x.kind==="practice"||x.kind==="mock").length;
  const hz=L.filter(x=>x.mode==="zh").reduce((a,b)=>a+(b.hz||0),0)+L.filter(x=>x.mode==="zh"&&x.kind!=="game").length*3;
  const days=[...new Set(L.map(x=>x.date))].filter(d=>LK.filter(m=>L.some(x=>x.date===d&&x.mode===m&&x.kind!=="game")).length>=2).length;
  const g=[{label:"bài luyện",v:prac,t:8},{label:"lượt luyện chữ Hán",v:hz,t:50},{label:"ngày học từ hai thứ tiếng",v:days,t:5}];
  const pct=Math.round(g.reduce((a,x)=>a+Math.min(1,x.v/x.t),0)/g.length*100);
  return {g,pct};
}

/* ---------- Huy hiệu ---------- */
const BADGES=[
  {id:"first",ic:"🌱",name:"Ngày đầu",ok:()=>S.log.some(x=>x.kind!=="game")},
  {id:"s3",ic:"🔥",name:"Chuỗi 3",ok:()=>Math.max(...LK.map(m=>streakOf(m).best))>=3},
  {id:"s7",ic:"🏅",name:"Chuỗi 7",ok:()=>Math.max(...LK.map(m=>streakOf(m).best))>=7},
  {id:"s30",ic:"👑",name:"Chuỗi 30",ok:()=>Math.max(...LK.map(m=>streakOf(m).best))>=30},
  {id:"hz50",ic:"✍️",name:"50 chữ Hán",ok:()=>Object.keys(S.hzOk||{}).length>=50},
  {id:"w100",ic:"📚",name:"100 từ thuộc",ok:()=>knownCount()>=100},
  {id:"mock80",ic:"💯",name:"Đề 80%",ok:()=>S.log.some(x=>x.kind==="mock"&&x.score>=80)},
  {id:"game10",ic:"🎮",name:"10 ván game",ok:()=>S.log.filter(x=>x.kind==="game").length>=10},
  {id:"xp1000",ic:"⭐",name:"1000 điểm",ok:()=>xpOf()>=1000}
];
function checkBadges(){
  const fresh=BADGES.filter(b=>!S.seen[b.id]&&b.ok());
  if(!fresh.length)return;
  fresh.forEach(b=>S.seen[b.id]=today()); save(true);
  setTimeout(()=>celebrate(fresh[0].ic+" "+fresh[0].name,"KC vừa nhận huy hiệu mới!","co"),400);
}
function celebrate(title,sub,who){
  const o=document.createElement("div");o.className="celebrate";
  o.innerHTML=`<div class="cbox">${mascot(who||"co","jump")}<h2>${title}</h2><p>${sub}</p><button class="btn block" data-close="1">Tuyệt vời!</button></div>${Array.from({length:24},(_,i)=>`<i style="left:${Math.random()*100}%;animation-delay:${Math.random()*0.6}s;background:${["#f2a65a","#4f8fc9","#8573cf","#6cc3b0","#f2a7c0"][i%5]}"></i>`).join("")}`;
  document.body.appendChild(o);
  o.addEventListener("click",e=>{if(e.target.closest("[data-close]")||e.target===o)o.remove();});
}

/* ---------- Chuẩn hóa đáp án ---------- */
const NUM={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,fifteen:15,twenty:20,fifty:50,hundred:100};
function normEn(s){
  s=String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[’‘`´]/g,"'");
  s=s.replace(/can't/g,"cannot").replace(/won't/g,"will not").replace(/n't/g," not").replace(/'ve/g," have").replace(/'re/g," are").replace(/'ll/g," will").replace(/'m/g," am").replace(/'d/g," would").replace(/'s been/g," has been");
  s=s.replace(/[.,!?;:"“”()$]/g," ").replace(/\s+/g," ").trim();
  s=s.split(" ").map(w=>NUM[w]!==undefined?String(NUM[w]):w).join(" ");
  return s.replace(/\b(\d+)(st|nd|rd|th)\b/g,"$1").replace(/\bforty 5\b/g,"45").replace(/\b9 100\b/g,"900");
}
const normZh=s=>String(s).replace(/[\s.,!?;:"“”。，！？；：、…]/g,"");
const normPy=s=>String(s).toLowerCase().replace(/ü|u:/g,"v").replace(/[\s'’]/g,"").replace(/5/g,"");
function isRight(it,val){
  if(it.type==="pinyin"){const v=normPy(val);if(it.ans.some(a=>normPy(a)===v))return true;return it.show&&String(val).replace(/\s/g,"").toLowerCase()===it.show.replace(/\s/g,"").toLowerCase();}
  if(it.zh)return it.ans.some(a=>normZh(a)===normZh(val));
  return it.ans.some(a=>normEn(a)===normEn(val));
}

/* ---------- Từ vựng và kho ôn ---------- */
const WORDS={};
LK.forEach(l=>MODES[l].lessons.forEach(ls=>(ls.vocab||[]).forEach(v=>{WORDS[l+":"+v.id]={lang:l,day:ls.day,v};})));
function koAll(){return (window.KO_POOL||[]).concat(MODES.ko.lessons.flatMap(l=>l.vocab||[]));}
function recallItems(lang,vocab){
  if(lang==="ko"){const all=koAll();return vocab.map((v,i)=>{const others=pick(all.filter(x=>x.w!==v.w&&x.vi!==v.vi),3);
    return i%2?{type:"mcq",q:`Nghe và chọn nghĩa đúng`,say:v.w,o:[v.vi].concat(others.map(x=>x.vi)),a:0,why:`${v.w} (${v.ipa}): ${v.vi}`,key:"ko:"+v.id}
      :{type:"mcq",q:`Từ nào nghĩa là <b>${esc(v.vi)}</b>?`,o:[v.w].concat(others.map(x=>x.w)).map(x=>`<span class='ko'>${x}</span>`),a:0,why:`${v.w} (${v.ipa}): ${v.vi}`,key:"ko:"+v.id};}).concat(vocab.length?(()=>{const v=pick(vocab,1)[0],c=[...v.w][0];return [{type:"kowrite",q:`Viết chữ <b class="ko">${c}</b> trong từ ${v.w} (${v.vi}), không có chữ mờ`,chars:c,outline:false,why:`${v.w} (${v.ipa}): ${v.vi}`}];})():[]);}
  return vocab.map(v=>lang==="en"
    ?{type:"type",q:`Gõ từ tiếng Anh nghĩa là <b>${esc(v.vi)}</b><br><span class="hintx">Gợi ý: ${v.w[0]}${"_".repeat(Math.max(1,v.w.length-1))} (${v.w.length} chữ cái)</span>`,ans:[v.w],why:`${v.w} ${v.ipa}: ${v.vi}`,key:"en:"+v.id}
    :{type:"hanzi",q:`Viết chữ Hán của: <b>${esc(v.vi)}</b> <span class="hintx">(${v.py})</span>`,chars:v.h,key:"zh:"+v.id,why:`${v.h} ${v.py}: ${v.vi}`});
}
const dueKeys=m=>{const t=today();return Object.keys(S.srs).filter(k=>WORDS[k]&&(!m||WORDS[k].lang===m)&&S.srs[k].due<=t);};
function gamePool(m){
  const mp=v=>m==="zh"?{a:v.h,b:v.vi,p:v.py}:{a:v.w,b:v.vi,p:v.ipa};
  const learned=learnedVocab(m).map(mp);
  const want=P.lv[m]||3;const base=(({en:window.EN_POOL,zh:window.ZH_POOL,ko:window.KO_POOL})[m]||[]).filter(v=>Math.abs((v.lv||3)-want)<=1).map(mp);
  const seen=new Set();return learned.concat(base).filter(x=>!seen.has(x.a)&&seen.add(x.a));
}

/* ---------- Cấp độ ---------- */
function lvPick(arr,m){
  const want=P.lv[m]||3;const lvOf=x=>x.lv||3;
  let best=null;arr.forEach(x=>{const d=Math.abs(lvOf(x)-want);if(best===null||d<best)best=d;});
  const items=arr.filter(x=>Math.abs(lvOf(x)-want)===best);
  return {items,exact:best===0,lv:items.length?lvOf(items[0]):want};
}
const lvName=(m,lv)=>LEVELS[m][(lv||3)-1];

/* ---------- Đồng bộ Gist ---------- */
const Sync={
  timer:null,busy:false,last:"",
  on(){const c=syncCfg();return !!(c.token&&c.gistId);},
  api(path,opt){const c=syncCfg();return fetch("https://api.github.com"+path,Object.assign({headers:{"Authorization":"Bearer "+c.token,"Accept":"application/vnd.github+json","Content-Type":"application/json"}},opt||{})).then(r=>{if(!r.ok)throw new Error("GitHub trả lỗi "+r.status);return r.json();});},
  merge(a,b){
    const r=fillLang(JSON.parse(JSON.stringify(a)));r.cur=CUR;
    if(b.cur!==CUR)b=Object.assign({},b,{done:{},checked:{},srs:{},score:{},mist:{},hzOk:{}});
    LK.forEach(l=>{
      Object.entries((b.done||{})[l]||{}).forEach(([d,dt])=>{if(!r.done[l][d]||dt<r.done[l][d])r.done[l][d]=dt;});
      Object.entries((b.checked||{})[l]||{}).forEach(([d,v])=>{if(v)r.checked[l][d]=true;});
    });
    Object.entries(b.srs||{}).forEach(([k,v])=>{if(!r.srs[k]||(v.t||0)>(r.srs[k].t||0))r.srs[k]=v;});
    Object.entries(b.best||{}).forEach(([k,v])=>{if(r.best[k]===undefined)r.best[k]=v;else r.best[k]=k.startsWith("t:")?Math.min(r.best[k],v):Math.max(r.best[k],v);});
    Object.entries(b.score||{}).forEach(([k,v])=>{if(r.score[k]===undefined||v>r.score[k])r.score[k]=v;});
    Object.entries(b.mist||{}).forEach(([k,v])=>{if(!r.mist[k]||(v.at||0)>(r.mist[k].at||0))r.mist[k]=v;});
    Object.assign(r.seen,b.seen||{});r.hzOk=Object.assign({},b.hzOk||{},r.hzOk||{});
    const have=new Set(r.log.map(x=>x.at+x.kind));(b.log||[]).forEach(x=>{if(!have.has(x.at+x.kind))r.log.push(x);});r.log.sort((x,y)=>x.at-y.at);
    if(b.vo){const ids=new Set((r.vo||[]).map(x=>x.id));r.vo=(r.vo||[]).concat(b.vo.filter(x=>!ids.has(x.id))).sort((x,y)=>x.at-y.at);}
    if(b.trSaved){const ids=new Set((r.trSaved||[]).map(x=>x.at));r.trSaved=(r.trSaved||[]).concat(b.trSaved.filter(x=>!ids.has(x.at))).sort((x,y)=>x.at-y.at).slice(-200);}
    r.updated=Math.max(a.updated||0,b.updated||0);return r;
  },
  async pull(){const c=syncCfg(),g=await this.api("/gists/"+c.gistId);const f=g.files&&g.files[GIST_FILE];if(!f)return null;let t=f.content;if(f.truncated)t=await fetch(f.raw_url).then(r=>r.text());try{return JSON.parse(t);}catch(e){return null;}},
  async push(){const c=syncCfg();await this.api("/gists/"+c.gistId,{method:"PATCH",body:JSON.stringify({files:{[GIST_FILE]:{content:JSON.stringify(S)}}})});},
  async run(){
    if(!this.on()||this.busy)return;this.busy=true;
    try{const rm=await this.pull();if(rm&&rm.done){S=this.merge(S,rm);save(true);}await this.push();this.last="Đã đồng bộ lúc "+new Date().toLocaleTimeString("vi-VN",{hour:"2-digit",minute:"2-digit"});const c=syncCfg();c.lastOk=Date.now();setSyncCfg(c);}
    catch(e){this.last="Chưa đồng bộ được: "+e.message;}
    this.busy=false;if(!L&&!G)route(true);
  },
  schedule(){if(!this.on())return;clearTimeout(this.timer);this.timer=setTimeout(()=>this.run(),1500);},
  async connect(token){
    setSyncCfg({token});
    const list=await this.api("/gists?per_page=100");
    const f=list.find(g=>g.files&&g.files[GIST_FILE]);let id;
    if(f)id=f.id;else{const g=await this.api("/gists",{method:"POST",body:JSON.stringify({description:"Tiến độ học của Kim Cun",public:false,files:{[GIST_FILE]:{content:JSON.stringify(S)}}})});id=g.id;}
    setSyncCfg({token,gistId:id});await this.run();
  }
};
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible"&&!L&&!G)Sync.run();});

/* ---------- Router ---------- */
let L=null,G=null,MODE=null;
function route(soft){
  if(!soft)stopAll();
  const p=(location.hash.replace(/^#\/?/,"")||"").split("/");
  document.body.classList.remove("lesson-mode");
  L=null; if(G&&G.stop)G.stop(); G=null;
  if(!soft)window.scrollTo(0,0);
  if(MODES[p[0]]){
    MODE=p[0];document.body.dataset.mode=MODE;
    const sec=p[1]||"home";
    if(needTest(MODE))return renderTestGate(MODE);
    if(sec==="learn")return openLesson(MODE,p[2]);
    if(sec==="mock")return openMock(p[2]);
    if(sec==="review")return openReview(MODE);
    if(sec==="mistakes")return openMistakes(MODE);
    if(sec==="weektest")return openWeekTest(MODE);
    if(sec==="drill")return openPractice(MODE,p[2],p[3]);
    if(sec==="vietbai"&&MODE!=="ko")return openVietBai(MODE);
    if(sec==="vo"&&MODE!=="ko")return renderVo(MODE,p[2]);
    if(sec==="play")return openGame(MODE,p[2]);
    drawTabbar(sec);
    if(sec==="practice")return renderPractice(MODE);
    if(sec==="game")return renderGames(MODE);
    if(sec==="notes")return renderNotes(MODE);
    if(sec==="progress")return renderProgress(MODE);
    if(sec==="roadmap")return renderRoadmap(MODE);
    return renderModeHome(MODE);
  }
  MODE=null;delete document.body.dataset.mode;
  if(p[0]==="settings"){drawTabbar(null);return renderSettings();}
  if(p[0]==="dich"){drawTabbar(null);return renderTranslate();}
  if(p[0]==="profiles"){drawTabbar(null);return renderProfiles(p[1]);}
  drawTabbar(null);renderLanding();
}
window.addEventListener("hashchange",()=>route());
function stopAll(){try{speechSynthesis.cancel();}catch(e){}if(L&&L.timer)clearInterval(L.timer);if(L&&L.rec&&L.rec.state==="recording")L.rec.stop();}
function drawTabbar(sec){
  if(!MODE){tabbar.innerHTML="";tabbar.style.display="none";return;}
  tabbar.style.display="";
  const items=[["home","🏠","Hôm nay"],["practice","🎯","Luyện tập"],["game","🎮","Game"],["notes","📒","Sổ tay"],["progress","📈","Tiến độ"]];
  tabbar.innerHTML=items.map(([k,ic,t])=>`<a href="#/${MODE}${k==="home"?"":"/"+k}" class="${sec===k?"on":""}"><span class="ti">${ic}</span><span>${t}</span></a>`).join("");
}
function modeHeader(m,title){
  return `<div class="mhead"><a class="back" href="#/" aria-label="Trang chào">${I_BACK}</a><div class="mtitle"><span class="mb">${MODES[m].badge}</span>${title}</div><div class="sw">${LK.map(k=>`<a href="#/${k}" class="${m===k?"on":""} ${k}">${k==="en"?"EN":MODES[k].badge}</a>`).join("")}</div></div>`;
}

/* ---------- Trang chào ---------- */
function greeting(){const h=new Date().getHours();return h<11?"Chào buổi sáng":h<14?"Chào buổi trưa":h<18?"Chào buổi chiều":"Chào buổi tối";}
function renderLanding(){
  const w=weekly();
  const card=m=>{const s=streakOf(m),Md=MODES[m],st=status(m);
    return `<a class="modecard ${m}" href="#/${m}">${mascot(Md.mascot,"mc")}<div class="mi"><div class="mt">${Md.name}</div><div class="ms">${P.owner?Md.sub:P.lv[m]?(m==="ko"?"":"Cấp ")+lvName(m,P.lv[m]):"Chưa làm bài kiểm tra"} · ${st.state==="doneToday"?"Đã học hôm nay":"Ngày "+st.day}</div></div><div class="mf">🔥 ${s.cur}<small>ngày</small></div></a>`;};
  app.innerHTML=`<header class="hero land"><div class="wrap">
    <div class="landtop"><div><div class="logo"><span>${esc(initial(P.name))}</span>Kim Cun world <a class="pchip" href="#/profiles">👤 ${esc(P.name)} · Đổi</a></div><h1>${greeting()}, ${esc(P.name)}</h1><p class="hello">Hôm nay học gì nào?</p></div>${mascot("co","wave big")}</div>
    <div class="stats"><div class="stc"><b>${xpOf().toLocaleString("vi-VN")}</b><span>Tổng điểm</span></div><div class="stc"><b>${knownCount()}</b><span>Từ đã thuộc</span></div><div class="stc"><b>${Object.keys(S.seen).length}</b><span>Huy hiệu</span></div></div>
  </div></header>
  <main class="wrap">
    ${LK.map(card).join("")}
    <a class="card prow trcard" href="#/dich"><span class="pic">🌐</span><div class="meta"><b>Phiên dịch</b><div class="small">Dịch câu Việt, Anh, Trung · Tra nhanh từ đã học</div></div><span class="pill">Mở</span></a>
    <div class="card goal"><div class="donut" style="--p:${w.pct}"><span>${w.pct}%</span></div><div><b>Mục tiêu tuần</b>${w.g.map(x=>`<div class="small">${Math.min(x.v,x.t)}/${x.t} ${x.label}</div>`).join("")}</div></div>
    <div class="sec">Huy hiệu</div>
    <div class="badges">${BADGES.map(b=>`<div class="bd ${S.seen[b.id]?"":"off"}" title="${b.name}"><b>${b.ic}</b>${b.name}</div>`).join("")}</div>
    ${Sync.on()||!P.owner?"":`<div class="banner"><span>Bật đồng bộ để học liền mạch trên điện thoại, iPad và máy tính.</span><a href="#/settings">Thiết lập</a></div>`}
    <p style="text-align:center;margin-top:18px"><a href="#/settings">Cài đặt</a></p>
  </main>`;
}

/* ---------- Trang chủ của mode ---------- */
function status(l){
  const m=Object.keys(S.done[l]).reduce((a,d)=>Math.max(a,+d),0),t=today();
  if(m>0&&S.done[l][m]===t)return {day:m,state:"doneToday"};
  const day=m+1;if(!MODES[l].lessons.find(x=>x.day===day))return {day,state:"soon"};
  return {day,state:"open"};
}
function renderModeHome(m){
  const Md=MODES[m],st=status(m),s=streakOf(m);
  const ls=Md.lessons.find(x=>x.day===st.day);
  const today_=st.state==="open"?`<a class="today" href="#/${m}/learn"><div class="k">Bài hôm nay · Ngày ${st.day} · ${ls.book} · ${Md.mins} phút</div><div class="t">${ls.title}</div><span class="go">Bắt đầu học</span></a>`
    :st.state==="doneToday"?`<div class="today done"><div class="k">Bài hôm nay · Ngày ${st.day}</div><div class="t">Xong rồi! Mai học ngày ${st.day+1}</div><a class="go" href="#/${m}/learn/${st.day}">Xem lại bài</a></div>`
    :`<div class="today done"><div class="k">Bài ngày ${st.day}</div><div class="t">Bài đang được soạn</div><a class="go" href="#/${m}/practice">Vào luyện tập</a></div>`;
  const due=dueKeys(m).length,mist=Object.values(S.mist).filter(x=>x.mode===m&&!x.fixed).length;
  app.innerHTML=`<div class="wrap">${modeHeader(m,Md.name)}
    <div class="greet">${mascot(Md.mascot,s.today?"jump":"idle")}<div class="bubble">${s.today?`Hôm nay mình học rồi, chuỗi ${s.cur} ngày! Luyện thêm chút nữa không KC?`:s.cur?`Giữ chuỗi ${s.cur} ngày nào KC ơi!`:`${Md.pet} đợi KC học cùng nè!`}</div></div>
    ${today_}
    ${vbCard(m)}
    <div class="sec">Nhanh</div>
    <div class="grid2">
      <a class="tile2" href="#/${m}/review"><span class="ic">🔁</span><b>Ôn tập</b><span class="small">${due?due+" từ đến hạn":"Chưa có từ đến hạn"}</span></a>
      <a class="tile2" href="#/${m}/mistakes"><span class="ic">🩹</span><b>Ôn lỗi sai</b><span class="small">${mist} câu cần làm lại</span></a>
      <a class="tile2" href="#/${m}/practice"><span class="ic">🎯</span><b>Luyện tập</b><span class="small">${m==="en"?"Nghe, Đọc, Viết, Nói":m==="ko"?"Chữ Hangul, nghe, từ vựng":"Mặt chữ, viết, ghép câu"}</span></a>
      <a class="tile2" href="#/${m}/game"><span class="ic">🎮</span><b>Game</b><span class="small">Chơi cho vui</span></a>
    </div>
    ${weekTestCard(m)}
    <p style="text-align:center;margin-top:18px"><a href="#/${m}/roadmap">Xem lộ trình giáo trình</a></p></div>`;
}

/* ---------- Luyện tập ---------- */
const PRACTICE={
  en:[
    {sec:"Nghe 🎧"},
    {id:"chinh-ta",ic:"🎧",t:"Chép chính tả",d:"Nghe câu, viết lại từng từ",ready:true,skill:"listening"},
    {id:"toc-ky",ic:"📝",t:"Nghe tốc ký",d:"Ghi chú bằng ký hiệu rồi trả lời",ready:true,skill:"listening"},
    {sec:"Đọc 📖"},
    {id:"xe-cau",ic:"✂️",t:"Đọc xé câu",d:"Chia cụm, gắn nhãn S, V, O, trạng ngữ",ready:true,skill:"reading"},
    {id:"doc-dang",ic:"📖",t:"Đọc theo dạng câu hỏi",d:"TRUE FALSE NOT GIVEN, tiêu đề, điền từ, ý ở đoạn nào",ready:true,skill:"reading"},
    {sec:"Viết ✍️"},
    {id:"viet-khoi",ic:"✍️",t:"Viết theo khối",d:"Mở bài, tổng quan, thân bài, kết bài",ready:true,skill:"writing"},
    {id:"svo",ic:"🔤",t:"Dịch SVO",d:"Tách S, V, O rồi dịch, nâng cấp từ vựng",ready:true,skill:"writing"},
    {sec:"Nói 🎙️"},
    {id:"shadow",ic:"🗣️",t:"Shadowing",d:"Nghe từng câu, nói đuổi theo, ghi âm so sánh",ready:true,skill:"speaking"},
    {id:"noi-5",ic:"🎙️",t:"Nói 5 phút mỗi ngày",d:"Part 1, 2, 3 có ghi âm",ready:true,skill:"speaking"},
    {sec:"Nền tảng ⚡"},
    {id:"tu-vung",ic:"📚",t:"Từ vựng",d:"Nhớ lại và gõ từ đã học",ready:true,skill:"vocab"},
    {id:"phan-xa",ic:"⚡",t:"Phản xạ ngữ pháp 60 giây",d:"Chọn đáp án đúng nhanh nhất có thể",ready:true,skill:"grammar"}
  ],
  zh:[
    {sec:"Mặt chữ 字"},
    {id:"mat-chu",ic:"字",t:"Ôn mặt chữ",d:"Từ, cụm, câu lặp lại nhiều dạng",ready:true,skill:"hanzi"},
    {id:"luyen-viet",ic:"✍️",t:"Luyện viết",d:"Viết tay, ưu tiên chữ hay sai",ready:true,skill:"hanzi"},
    {sec:"Câu 句"},
    {id:"ghep-cau",ic:"🧩",t:"Ghép câu",d:"Xếp từ, điền từ, dịch",ready:true,skill:"grammar"},
    {id:"xe-cau",ic:"✂️",t:"Xé câu tiếng Trung",d:"Chủ ngữ, trạng ngữ, động từ, bổ ngữ",ready:true,skill:"reading"},
    {id:"svo",ic:"🔤",t:"Dịch SVO",d:"Luyện trật tự câu tiếng Trung",ready:true,skill:"writing"},
    {sec:"Nghe nói 听说"},
    {id:"shadow",ic:"🗣️",t:"Shadowing",d:"Nghe từng câu, nói đuổi theo, ghi âm so sánh",ready:true,skill:"speaking"},
    {id:"thanh-dieu",ic:"🎵",t:"Thanh điệu",d:"Nghe phân biệt thanh, biến điệu",ready:true,skill:"speaking"}
  ],
  ko:[
    {sec:"Chữ Hangul 한글"},
    {id:"chu-cai",ic:"한",t:"Ôn chữ cái",d:"Nhìn chữ chọn âm, nghe chọn chữ",ready:true,skill:"hangul"},
    {id:"ghep-am",ic:"🧩",t:"Ghép âm tiết",d:"Phụ âm + nguyên âm (+ patchim) thành khối chữ",ready:true,skill:"hangul"},
    {id:"luyen-viet",ic:"✍️",t:"Luyện viết",d:"Tô chữ mờ rồi tự viết bằng bút",ready:true,skill:"hangul"},
    {sec:"Nghe nói 듣기 말하기"},
    {id:"nghe-am",ic:"🎧",t:"Thường, bật hơi, căng",d:"Nghe phân biệt 가, 카, 까",ready:true,skill:"listening"},
    {id:"shadow",ic:"🗣️",t:"Shadowing",d:"Nghe từng câu, nói đuổi theo, ghi âm so sánh",ready:true,skill:"speaking"},
    {sec:"Từ vựng 단어"},
    {id:"tu-vung",ic:"📚",t:"Từ vựng",d:"Nhớ lại từ đã học và từ cùng cấp",ready:true,skill:"vocab"}
  ]
};
function renderPractice(m){
  const mocks=MOCKS.filter(x=>x.lang===m);
  const lastScore=id=>{const l=S.log.filter(x=>x.mode===m&&x.skill===id).slice(-1)[0];return l?l.score:null;};
  app.innerHTML=`<div class="wrap">${modeHeader(m,"Luyện tập")}
  <div class="lvbar"><span>Cấp độ</span>${LEVELS[m].map((t,i)=>`<button class="lvc ${P.lv[m]===i+1?"on":""}" data-lv="${i+1}">${t}</button>`).join("")}</div>
  <p class="small">Bài luyện lọc theo cấp đã chọn. Mỗi lượt luyện giữ chuỗi ngày và cộng điểm theo % đúng. Dưới 50% sẽ vào danh sách cần làm lại.</p>
  ${vbCard(m)?`<div class="sec">Luyện viết hằng ngày 📓</div>${vbCard(m)}<a class="card prow" href="#/${m}/vo"><span class="pic">📖</span><div class="meta"><b>Cuốn vở</b><div class="small">${vbList(m).length} trang đã viết · lật xem lại bài cũ</div></div><span class="pill">Mở</span></a>`:""}
  ${PRACTICE[m].map(p=>p.sec?`<div class="sec">${p.sec}</div>`:p.ready
    ?`<a class="card prow" href="#/${m}/drill/${p.id}"><span class="pic ${m==="zh"&&p.ic==="字"?"zh":m==="ko"&&p.ic==="한"?"ko":""}">${p.ic}</span><div class="meta"><b>${p.t}</b><div class="small">${p.d}</div></div><span class="pill">Luyện</span></a>`
    :`<div class="card prow soon"><span class="pic">${p.ic}</span><div class="meta"><b>${p.t}</b><div class="small">${p.d}</div></div><span class="pill lock">Sắp có</span></div>`).join("")}
  ${mocks.length?`<div class="sec">Đề rút gọn 📋</div>`:""}
  ${mocks.map(x=>{const lock=Object.keys(S.done[m]).length<x.need,h=S.mock[x.id]||[];return `<${lock?"div":"a"} class="card prow ${lock?"soon":""}" ${lock?"":`href="#/${m}/mock/${x.id}"`}><span class="pic">📋</span><div class="meta"><b>${x.title}</b><div class="small">${x.desc} · ${x.minutes} phút</div></div><span class="pill ${lock?"lock":""}">${lock?"Mở sau ngày "+x.need:h.length?"Đã làm "+h.length+" lần":"Làm đề"}</span></${lock?"div":"a"}>`;}).join("")}
  </div>`;
}
/* ---------- Luyện viết hằng ngày và Cuốn vở ---------- */
const VB_MODES={nhin:"Nhìn rồi chép",nghe:"Nghe rồi chép",dich:"Dịch Việt sang Anh"};
const vbList=m=>(S.vo||[]).filter(x=>x.lang===m);
const vbDoneToday=m=>vbList(m).some(x=>x.date===today());
function vbModeOf(m){if(m==="zh")return "nhin";const days=[...new Set(vbList("en").map(x=>x.date))].filter(d=>d!==today()).length;return ["nhin","nghe","dich"][days%3];}
const vbRuby=s=>{const ch=[...s.z],py=(s.p||"").split(" ");if(py.length!==ch.length)return `<span class="zh">${esc(s.z)}</span><div class="ipa">${esc(s.p||"")}</div>`;
  return `<span class="zh vbruby">${ch.map((c,i)=>/[\u4e00-\u9fff]/.test(c)?`<ruby>${esc(c)}<rt>${esc(py[i])}</rt></ruby>`:esc(c)).join("")}</span>`;};
const vbText=(m,s)=>m==="zh"?s.z:s;
async function vbGemini(m){
  const used=vbList(m).map(x=>x.title).slice(-15).join("; ");
  const prompt=m==="en"?`Write a short English text for a Vietnamese adult learner at intermediate level (B1 to B2) who works in food and beverage (restaurant, bar, cafe) and marketing.
Topic: everyday life or food and beverage. About 100 words, 6 to 9 sentences, natural and useful vocabulary. Avoid these topics already used: ${used||"none"}.
Return only JSON: {"t": short English title, "s": [array of the sentences in order, each ending with . ! or ?], "vi": a natural Vietnamese translation of the whole text}. Do not use dash characters anywhere.`
  :`为越南成年学习者写一段简体中文短文，水平HSK2到HSK3，主题是日常生活或餐饮（饭馆、酒吧、咖啡店）。大约90到100个汉字，5到7句。避免这些已经写过的题目：${used||"无"}。
Return only JSON: {"t": Chinese title, "s": [{"z": one sentence in Chinese with punctuation, "p": pinyin with tone marks, exactly one syllable per character separated by single spaces, and every punctuation mark copied as its own token in the same position}], "vi": natural Vietnamese translation of the whole text}. Do not use dash characters.`;
  const raw=await gemini(prompt);const o=JSON.parse(raw.replace(/^```json|```$/g,"").trim());
  if(!o||!Array.isArray(o.s)||!o.s.length)throw new Error("Bài tạo ra chưa đúng dạng");
  if(m==="zh")o.s=o.s.filter(x=>x&&x.z).map(x=>({z:String(x.z).trim(),p:String(x.p||"").trim().replace(/\s+/g," ")}));else o.s=o.s.map(x=>String(x).trim()).filter(Boolean);
  return {id:"g"+Date.now(),t:String(o.t||"Bài mới"),s:o.s,vi:String(o.vi||""),gen:true};
}
async function vbPick(m,forceNew){
  const bank=(window.VB_BANK||{})[m]||[],usedIds=new Set(vbList(m).map(x=>x.pid)),fresh=bank.filter(x=>!usedIds.has(x.id));
  const wantGem=forceNew||(vbList(m).length%2===1)||!fresh.length;
  if(wantGem&&gemKey()){try{return await vbGemini(m);}catch(e){toast("Chưa tạo được bài mới, dùng bài soạn sẵn");}}
  if(fresh.length)return fresh[0];
  const cnt={};vbList(m).forEach(x=>cnt[x.pid]=(cnt[x.pid]||0)+1);return bank.slice().sort((a,b)=>(cnt[a.id]||0)-(cnt[b.id]||0))[0];
}
const VBK=m=>"kc-vb-draft:"+P.id+":"+m;
function vbDraft(m){try{return JSON.parse(localStorage.getItem(VBK(m))||"null");}catch(e){return null;}}
function vbSaveDraft(m,d){try{localStorage.setItem(VBK(m),JSON.stringify(d));}catch(e){}}
async function openVietBai(m,again){
  drawTabbar(null);
  let d=vbDraft(m);
  if(d&&d.date!==today()&&!d.started)d=null;
  if(!d||again){
    if(vbDoneToday(m)&&!again){return renderVbDone(m);}
    app.innerHTML=`<div class="wrap">${modeHeader(m,"Luyện viết")}<p class="lead">⏳ Đang chuẩn bị bài viết…</p></div>`;
    const ps=await vbPick(m,again==="new");if(!ps){app.innerHTML=`<div class="wrap">${modeHeader(m,"Luyện viết")}<p>Chưa có bài.</p></div>`;return;}
    d={date:today(),mode:vbModeOf(m),ps,ans:{},started:false};vbSaveDraft(m,d);
  }
  renderVietBai(m,d);
}
function renderVbDone(m){
  const last=vbList(m).slice(-1)[0];
  app.innerHTML=`<div class="wrap">${modeHeader(m,"Luyện viết")}
    <div class="today done"><div class="k">Luyện viết hôm nay</div><div class="t">Xong rồi! ${last&&last.score!=null?last.score+" điểm":""}</div><a class="go" href="#/${m}/vo/${last?last.id:""}">Xem trang vở</a></div>
    <div class="btns"><button class="btn ghost" data-vb="again">Viết thêm một bài</button><a class="btn ghost" href="#/${m}/vo">📓 Mở cuốn vở</a></div></div>`;
}
function renderVietBai(m,d){
  const ps=d.ps,mode=d.mode,tts=m==="zh"?"zh-CN":"en-GB";
  const intro=mode==="nhin"?(m==="zh"?"Nhìn chữ Hán và pinyin, đọc to theo rồi chép lại từng câu vào ô bên dưới. Trên iPad viết bằng bút vào ô, chữ tự đổi thành chữ in.":"Đọc từng câu rồi chép lại vào ô bên dưới, đúng chính tả và dấu câu.")
    :mode==="nghe"?"Bấm nghe từng câu, có thể nghe chậm và nghe nhiều lần, rồi chép lại vào ô. Câu gốc được ẩn đến khi nộp bài.":"Đọc đoạn tiếng Việt và viết bản dịch tiếng Anh của KC. Gemini sẽ chấm, sửa câu và gợi ý cách viết tự nhiên hơn.";
  const rows=mode==="dich"?`<div class="card vbsrc"><div class="small">Đoạn tiếng Việt</div><p>${esc(ps.vi)}</p></div>
      <textarea class="field vbta big" data-vbi="all" rows="10" placeholder="Viết bản dịch tiếng Anh ở đây" autocapitalize="sentences" spellcheck="false">${esc(d.ans.all||"")}</textarea>`
    :ps.s.map((s,i)=>`<div class="card vbrow"><div class="vbq">${mode==="nghe"?`<span class="small">Câu ${i+1}</span> ${sayBtn(vbText(m,s),tts,true)}<button class="say sm" type="button" data-slow="${enc(vbText(m,s))}" data-vbslow="${tts}" aria-label="Nghe chậm">🐢</button>`:m==="zh"?vbRuby(s):`<span class="vbs">${esc(s)}</span>${sayBtn(s,tts,true)}`}${mode==="nhin"&&m==="zh"?sayBtn(s.z,tts,true):""}</div>
      <textarea class="field vbta ${m==="zh"?"zh":""}" data-vbi="${i}" rows="2" placeholder="${m==="zh"?"Chép câu chữ Hán":"Chép lại câu"}" autocapitalize="sentences" autocorrect="off" spellcheck="false">${esc(d.ans[i]||"")}</textarea></div>`).join("");
  app.innerHTML=`<div class="wrap">${modeHeader(m,"Luyện viết")}
    <div class="vbhead"><span class="pill">${VB_MODES[mode]}</span>${ps.gen?`<span class="pill sm">✨ Gemini</span>`:""}<h2 class="${m==="zh"?"zh":""}">${esc(ps.t)}</h2></div>
    <p class="small">${intro}</p>
    ${mode==="nghe"?`<div class="btns left">${sayBtn(ps.s.join(" "),tts,false,"Nghe cả đoạn")}</div>`:""}
    ${rows}
    <button class="btn block" data-vb="submit">Nộp bài</button>
    <div class="btns"><button class="btn ghost sm" data-vb="swap">Đổi bài khác</button><a class="btn ghost sm" href="#/${m}/vo">📓 Cuốn vở</a></div>
    <div id="vbres"></div></div>`;
}
/* chấm chép: so khớp dãy dài nhất */
function lcsMark(a,b,eq){const n=a.length,k=b.length,t=Array.from({length:n+1},()=>new Array(k+1).fill(0));
  for(let i=n-1;i>=0;i--)for(let j=k-1;j>=0;j--)t[i][j]=eq(a[i],b[j])?t[i+1][j+1]+1:Math.max(t[i+1][j],t[i][j+1]);
  const okA=new Array(n).fill(false),okB=new Array(k).fill(false);let i=0,j=0;
  while(i<n&&j<k){if(eq(a[i],b[j])){okA[i]=okB[j]=true;i++;j++;}else if(t[i+1][j]>=t[i][j+1])i++;else j++;}
  return {okA,okB,hit:t[0][0]};}
const enTok=s=>String(s).replace(/[’‘`´]/g,"'").split(/\s+/).filter(Boolean),enKey=w=>w.toLowerCase().replace(/[^a-z0-9']/g,"");
function vbGradeCopy(m,d){
  let tot=0,hit=0;const res=[],miss=new Set();
  d.ps.s.forEach((s,i)=>{const src=vbText(m,s),ans=d.ans[i]||"";
    if(m==="zh"){const A=[...src].filter(c=>/[\u4e00-\u9fff]/.test(c)),B=[...ans].filter(c=>/[\u4e00-\u9fff]/.test(c)),r=lcsMark(A,B,(x,y)=>x===y);
      tot+=A.length;hit+=r.hit;if(B.length)A.forEach((c,k)=>{if(!r.okA[k])miss.add(c);});res.push({a:A.map((c,k)=>r.okA[k]?1:0),b:B.map((c,k)=>r.okB[k]?1:0)});}
    else{const A=enTok(src),B=enTok(ans),r=lcsMark(A,B,(x,y)=>enKey(x)===enKey(y));
      tot+=A.length;hit+=r.hit;if(B.length)A.forEach((w,k)=>{if(!r.okA[k]&&enKey(w))miss.add(enKey(w));});res.push({a:r.okA.map(x=>x?1:0),b:r.okB.map(x=>x?1:0)});}});
  return {score:tot?Math.round(hit/tot*100):0,res,miss:[...miss]};
}
async function vbGradeDich(d){
  const prompt=`You are a kind but precise English teacher for a Vietnamese adult learner (intermediate level).
Vietnamese source: ${JSON.stringify(d.ps.vi)}
Reference English: ${JSON.stringify(d.ps.s.join(" "))}
Student's translation: ${JSON.stringify(d.ans.all||"")}
Grade the student's translation for meaning, grammar and natural word choice. Different wording from the reference is fine if correct.
Return only JSON: {"score": integer 0 to 100, "fixed": the student's text with the smallest corrections needed to be correct, "errors": [up to 8 items {"wrong": exact short phrase from the student's text, "right": corrected phrase, "why": short explanation in Vietnamese}], "better": a more natural version of the whole translation, "comment": 1 or 2 sentences of feedback in Vietnamese}. Do not use dash characters anywhere.`;
  const raw=await gemini(prompt);const o=JSON.parse(raw.replace(/^```json|```$/g,"").trim());
  return {score:Math.max(0,Math.min(100,Math.round(+o.score||0))),fixed:String(o.fixed||""),errors:(o.errors||[]).filter(x=>x&&x.wrong&&x.right).slice(0,8),better:String(o.better||""),comment:String(o.comment||"")};
}
async function vbSubmit(m){
  const d=vbDraft(m);if(!d)return;
  document.querySelectorAll("[data-vbi]").forEach(t=>{d.ans[t.dataset.vbi]=t.value;});
  const filled=Object.values(d.ans).join("").trim();if(!filled){toast("KC chưa viết gì nè");return;}
  const btn=document.querySelector('[data-vb="submit"]');btn.disabled=true;btn.textContent="Đang chấm…";
  const e={id:"vo"+Date.now(),at:Date.now(),date:today(),lang:m,mode:d.mode,pid:d.ps.id,title:d.ps.t,gen:!!d.ps.gen,s:d.ps.s,vi:d.ps.vi,ans:d.ans};
  if(d.mode==="dich"){
    if(gemKey()){try{e.g=await vbGradeDich(d);e.score=e.g.score;}catch(err){toast("Gemini chưa chấm được: "+err.message+". Bài vẫn được lưu, có bài mẫu để so.");e.score=null;}}else e.score=null;
    (e.g&&e.g.errors||[]).forEach(x=>{const it={type:"correct",q:`Sửa lại cho đúng: <b>${esc(x.wrong)}</b><div class="small">${esc(x.why||"")}</div>`,ans:[x.right],why:x.right};const k="en:"+itemKey(it);if(!S.mist[k]||S.mist[k].fixed)S.mist[k]={mode:"en",item:it,at:Date.now(),fixed:false};});
  }else{
    const g=vbGradeCopy(m,d);e.marks=g.res;e.score=g.score;e.miss=g.miss;
    if(m==="zh")g.miss.slice(0,12).forEach(c=>addWriteMist("zh",c));
    else g.miss.slice(0,12).forEach(w=>{const sent=d.ps.s.find(s=>enTok(s).some(x=>enKey(x)===w))||"";const it={type:"dictation",q:"Nghe và viết lại từ:",say:w,ans:[w],why:esc(sent)};const k="en:"+itemKey(it);if(!S.mist[k]||S.mist[k].fixed)S.mist[k]={mode:"en",item:it,at:Date.now(),fixed:false};});
  }
  S.vo=(S.vo||[]).concat([e]);save();
  logAct(m,"practice","viet-bai",e.score==null?70:e.score,20+Math.round((e.score==null?70:e.score)/5));
  try{localStorage.removeItem(VBK(m));}catch(err){}
  location.hash="#/"+m+"/vo/"+e.id;
}
/* Cuốn vở */
function vbPageHtml(m,e){
  const copy=e.mode!=="dich";
  let body="";
  if(copy){body=e.s.map((s,i)=>{const mk=(e.marks||[])[i]||{a:[],b:[]},ans=e.ans[i]||"";
      let src,mine;
      if(m==="zh"){let k=0;src=`<div class="zh vbline">${[...s.z].map(c=>/[\u4e00-\u9fff]/.test(c)?`<span class="${mk.a[k++]?"":"vbbad"}">${esc(c)}</span>`:esc(c)).join("")}</div><div class="ipa">${esc(s.p||"")}</div>`;
        let j=0;mine=[...ans].map(c=>/[\u4e00-\u9fff]/.test(c)?`<span class="${mk.b[j++]?"":"vbx"}">${esc(c)}</span>`:esc(c)).join("");}
      else{src=enTok(s).map((w,k)=>`<span class="${mk.a[k]?"":"vbbad"}">${esc(w)}</span>`).join(" ");mine=enTok(ans).map((w,k)=>`<span class="${mk.b[k]?"":"vbx"}">${esc(w)}</span>`).join(" ");}
      return `<div class="vbpair"><div class="vbsrcl">${src}</div><div class="vbmine ${m==="zh"?"zh":""}">✍️ ${mine||'<span class="small">(bỏ trống)</span>'}</div></div>`;}).join("");
    body+=e.miss&&e.miss.length?`<div class="vbnote">🩹 ${m==="zh"?"Chữ":"Từ"} cần ôn (đã vào sổ lỗi sai): <b class="${m==="zh"?"zh":""}">${e.miss.slice(0,12).map(esc).join(m==="zh"?" ":", ")}</b></div>`:`<div class="vbnote">🌟 Không sai chữ nào!</div>`;}
  else{const g=e.g;
    body=`<div class="vbblock"><div class="small">Đề tiếng Việt</div><p>${esc(e.vi)}</p></div>
      <div class="vbblock"><div class="small">Bài của KC</div><p class="vbmine">${esc(e.ans.all||"")}</p></div>
      ${g?`${g.comment?`<div class="vbnote">💬 ${esc(g.comment)}</div>`:""}
      ${g.errors.length?`<div class="vbblock"><div class="small">Lỗi cần sửa (đã vào sổ lỗi sai)</div>${g.errors.map(x=>`<div class="vberr"><s>${esc(x.wrong)}</s> → <b>${esc(x.right)}</b><div class="small">${esc(x.why||"")}</div></div>`).join("")}</div>`:""}
      <div class="vbblock"><div class="small">Bài đã sửa</div><p>${esc(g.fixed)}</p></div>
      <div class="vbblock"><div class="small">Cách viết tự nhiên hơn</div><p>${esc(g.better)} ${sayBtn(g.better,"en-GB",true)}</p></div>`:`<div class="vbnote">Bài này chưa được Gemini chấm.</div>`}
      <div class="vbblock"><div class="small">Bài mẫu</div><p>${esc(e.s.join(" "))} ${sayBtn(e.s.join(" "),"en-GB",true)}</p></div>`;}
  return `<div class="vbpage"><div class="vbtop"><span>${e.date.split("-").reverse().join("/")}</span><span class="pill sm">${VB_MODES[e.mode]}</span>${e.score!=null?`<b class="vbscore ${e.score>=80?"ok":e.score>=50?"mid":"low"}">${e.score}</b>`:""}</div>
    <h2 class="${m==="zh"?"zh":""}">${esc(e.title)}</h2>${body}</div>`;
}
function renderVo(m,id){
  drawTabbar(null);const list=vbList(m);
  if(id){const i=list.findIndex(x=>x.id===id);if(i<0){location.hash="#/"+m+"/vo";return;}const e=list[i],prev=list[i-1],next=list[i+1];
    app.innerHTML=`<div class="wrap">${modeHeader(m,"📓 Cuốn vở")}
      <div class="vbnav">${prev?`<a class="btn ghost sm" href="#/${m}/vo/${prev.id}">‹ Trang trước</a>`:"<span></span>"}<span class="small">Trang ${i+1}/${list.length}</span>${next?`<a class="btn ghost sm" href="#/${m}/vo/${next.id}">Trang sau ›</a>`:"<span></span>"}</div>
      ${vbPageHtml(m,e)}
      <div class="btns"><a class="btn ghost" href="#/${m}/vo">Mục lục</a><a class="btn" href="#/${m}/practice">Về Luyện tập</a></div></div>`;return;}
  const avg=list.filter(x=>x.score!=null),a=avg.length?Math.round(avg.reduce((s,x)=>s+x.score,0)/avg.length):0;
  app.innerHTML=`<div class="wrap">${modeHeader(m,"📓 Cuốn vở")}
    <div class="vbcover"><div class="vbct">Cuốn vở ${m==="zh"?"tiếng Trung":"tiếng Anh"} của ${esc(P.name)}</div><div class="small">${list.length} trang · điểm trung bình ${a}</div></div>
    ${vbDoneToday(m)?"":`<a class="card prow" href="#/${m}/vietbai"><span class="pic">✍️</span><div class="meta"><b>Viết bài hôm nay</b><div class="small">${VB_MODES[vbModeOf(m)]}</div></div><span class="pill">Viết</span></a>`}
    <div class="sec">Mục lục</div>
    ${list.length?list.slice().reverse().map((e,k)=>`<a class="card prow" href="#/${m}/vo/${e.id}"><span class="pic">${list.length-k}</span><div class="meta"><b class="${m==="zh"?"zh":""}">${esc(e.title)}</b><div class="small">${e.date.split("-").reverse().join("/")} · ${VB_MODES[e.mode]}</div></div><span class="pill">${e.score!=null?e.score+" điểm":"Xem"}</span></a>`).join(""):`<p class="small">Chưa có trang nào. Viết bài đầu tiên nhé!</p>`}
  </div>`;
}
function vbCard(m){if(!P.owner||m==="ko")return "";const done=vbDoneToday(m);
  return `<a class="card prow vbcard" href="#/${m}/${done?"vo":"vietbai"}"><span class="pic">📓</span><div class="meta"><b>Luyện viết hôm nay</b><div class="small">${done?"Đã viết xong · mở cuốn vở":VB_MODES[vbModeOf(m)]+" · khoảng 100 "+(m==="zh"?"chữ":"từ")}</div></div><span class="pill">${done?"✓ Xong":"Viết"}</span></a>`;}
function startPractice(m,p,steps,extra){
  L=Object.assign({kind:"practice",lang:m,pid:p.id,skill:p.skill,title:p.t,data:{steps:[]},steps:steps.concat([{type:"finish",name:"Xong"}]).map(s=>Object.assign({},s,{st:s.st||initStep(s)})),idx:0,mode:"practice"},extra||{});
  render();
}
function lvNote(m,r){return r.exact?"":`<div class="banner"><span>Cấp ${lvName(m,P.lv[m])} đang được soạn, tạm dùng bài cấp ${lvName(m,r.lv)}.</span></div>`;}
function chooser(m,p,list,sub){
  drawTabbar(null);
  app.innerHTML=`<div class="wrap">${modeHeader(m,p.t)}<p class="small">${p.d}</p>${list.map(x=>`<a class="card prow" href="#/${m}/drill/${p.id}/${x.id}"><span class="pic">${p.ic}</span><div class="meta"><b>${x.t}</b><div class="small">${x.lv?"Cấp "+lvName(m,x.lv):""}${x.formula?x.formula.slice(0,70)+"…":""}</div></div><span class="pill">Làm</span></a>`).join("")}</div>`;
}
function openPractice(m,id,sub){
  const p=PRACTICE[m].find(x=>x.id===id);if(!p||!p.ready){location.hash="#/"+m+"/practice";return;}
  if(id==="toc-ky"){const r=lvPick(window.EN_TOCKY,m),set=pick(r.items,1)[0];
    return startPractice(m,p,[{type:"drill",name:"Nghe tốc ký",intro:"Chỉ được nghe 2 lần. Vừa nghe vừa ghi chú bằng ký hiệu vào ô ghi chú, rồi trả lời dựa trên ghi chú.",head:{audio:set.audio,max:2,notes:true,title:set.title},items:set.items}]);}
  if(id==="xe-cau"){const all=[].concat(m==="en"?window.EN_XECAU:window.ZH_XECAU),d=pick(lvPick(all,m).items,1)[0];const steps=[{type:"xecau",name:"Xé câu",data:d}];
    if(d.items)steps.push({type:"drill",name:"Câu hỏi đọc hiểu",intro:"Trả lời dựa trên đoạn vừa xé.",head:{title:d.title,minutes:5,passage:[d.sents.map(x=>x.c.map(c=>c[0]).join(" ")).join(" ")]},items:d.items});
    return startPractice(m,p,steps);}
  if(id==="doc-dang"){const list=window.EN_DOCDANG;if(!sub)return chooser(m,p,list);const d=list.find(x=>x.id===sub);if(!d)return chooser(m,p,list);
    return startPractice(m,p,[{type:"explain",name:"Mẹo làm bài",title:d.t,blocks:[{h:"Mẹo làm bài",p:d.tips}]},{type:"drill",name:"Đọc · "+d.t,head:{title:d.title,minutes:d.minutes,passage:d.passage},items:d.items}],{title:d.t});}
  if(id==="viet-khoi"){const list=window.EN_VIETKHOI;if(!sub)return chooser(m,p,list);const d=list.find(x=>x.id===sub);if(!d)return chooser(m,p,list);
    return startPractice(m,p,[{type:"explain",name:"Công thức",title:d.t,blocks:[{h:"Công thức",p:[d.formula]},{h:"Mẹo",p:d.tips}]},{type:"write",name:"Viết",title:d.t,prompt:d.prompt,min:d.min,table:d.table,checklist:d.checklist,model:d.model,bank:((window.WRITE_HELP||{})[d.id]||{}).bank,frames:((window.WRITE_HELP||{})[d.id]||{}).frames}],{title:d.t});}
  if(id==="svo"){const r=lvPick(m==="en"?window.EN_SVO:window.ZH_SVO,m);
    return startPractice(m,p,[{type:"svo",name:"Dịch SVO",items:pick(r.items,Math.min(4,r.items.length)),note:lvNote(m,r)}]);}
  if(id==="noi-5"){const S_=window.EN_SPEAK,beg=(P.lv.en||3)<=1;const items=beg?pick(S_.p1.filter(x=>x.lv===1),5):pick(S_.p1.filter(x=>x.lv!==1),3).concat(pick(S_.p2,1),pick(S_.p3,1));
    return startPractice(m,p,[{type:"speak",name:"Nói 5 phút",intro:beg?"5 câu hỏi cơ bản. Nghe mẫu, nói đuổi theo, ghi âm từng câu rồi nghe lại so với mẫu.":"3 câu Part 1, 1 bài Part 2 có 1 phút chuẩn bị, 1 câu Part 3. Ghi âm từng câu, nghe lại, rồi mở câu mẫu để so sánh.",items}]);}
  if(id==="phan-xa")return openReflex(m,p);
  if(m==="ko"&&id==="luyen-viet"){const J=window.KO_JAMO||[],seen=koSeenDay();const pool=J.filter(x=>x.d<=Math.max(1,seen));
    const words=learnedVocab("ko").filter(v=>v.w.length<=2);
    const letters=pick(pool,5).map(x=>({c:x.j,name:x.s,sound:x.vi,say:x.s,strokes:"Xem thứ tự nét, tô theo, rồi Kiểm tra."})).concat(pick(words,2).flatMap(v=>[...v.w].map(c=>({c,name:v.w+" ("+v.ipa+")",sound:v.vi,say:v.w,strokes:"Khối chữ viết từ trên xuống dưới, trái sang phải; phụ âm cuối nằm dưới cùng."}))));
    return startPractice(m,p,[{type:"hangul",name:"Luyện viết",intro:"Luyện viết các chữ đã học. Chữ nào sai sẽ vào sổ lỗi sai để ôn lại.",letters}]);}
  if(id==="ghep-cau"){const sents=pick(window.ZH_SENT,8),words=window.ZH_SENT.flatMap(x=>x.w);
    const items=sents.slice(0,5).map(x=>({type:"order",q:`Sắp xếp thành câu: <i>${x.vi}</i>`,words:x.w,ans:[x.w.join("")],zh:true,why:x.w.join(""),say:x.w.join("")}))
      .concat(sents.slice(5,7).map(x=>{const k=Math.floor(Math.random()*x.w.length),right=x.w[k];const opts=[right].concat(pick(words.filter(w=>w!==right),3));return {type:"mcq",q:`Điền từ còn thiếu: <span class="zh big2">${x.w.map((w,i)=>i===k?"___":w).join("")}</span><br><i>${x.vi}</i>`,o:opts.map(o=>`<span class='zh'>${o}</span>`),a:0,why:x.w.join("")};}))
      .concat(sents.slice(7).map(x=>({type:"type",q:`Dịch sang tiếng Trung: <b>${x.vi}</b>`,ans:[x.w.join("")],zh:true,why:x.w.join("")})));
    return startPractice(m,p,[{type:"drill",name:"Ghép câu",intro:"Xếp từ, điền từ và dịch. Viết chữ Hán bằng Scribble hoặc bàn phím.",items}]);}
  if(id==="thanh-dieu"){const marks=["ā","á","ǎ","à"];
    const items=pick(window.ZH_TONES,6).map(x=>({type:"mcq",q:"Nghe và chọn thanh điệu",say:x.h,o:marks.map((mk,i)=>mk+" Thanh "+(i+1)),a:x.t-1,why:`${x.h} ${x.py}: thanh ${x.t}`})).concat(pick(window.ZH_SANDHI,4).map(x=>Object.assign({type:"mcq"},x)));
    return startPractice(m,p,[{type:"drill",name:"Thanh điệu",intro:"Nghe kỹ, có thể bấm nghe nhiều lần.",items}]);}
  if(id==="shadow"){const sents=shadowSents(m);const step={type:"shadow",name:p.t,items:sents};
    L={kind:"practice",lang:m,pid:id,skill:p.skill,title:p.t,data:{steps:[]},steps:[Object.assign({},step,{st:{rec:{},hide:false}}),{type:"finish",name:"Xong",st:{}}],idx:0,mode:"practice"};render();return;}
  const items=genPractice(m,id);
  if(!items.length){app.innerHTML=`<div class="wrap">${modeHeader(m,p.t)}<div class="card"><p>Chưa đủ dữ liệu để luyện, KC học bài hôm nay trước nhé.</p></div></div>`;return;}
  const step={type:"drill",name:p.t,intro:p.d,items};
  L={kind:"practice",lang:m,pid:id,skill:p.skill,title:p.t,data:{steps:[]},steps:[Object.assign({},step,{st:initStep(step)}),{type:"finish",name:"Xong",st:{}}],idx:0,mode:"practice"};
  render();
}
/* ---------- Thi vượt tuần ---------- */
const weekDays=w=>[1,2,3,4,5,6,7].map(i=>(w-1)*7+i);
const isSkip=v=>typeof v==="string"&&v.startsWith("v:");
function skipWeekInfo(m){
  const st=status(m);if(st.state==="soon")return null;
  const d=st.state==="doneToday"?st.day+1:st.day,w=Math.ceil(d/7),days=weekDays(w),Md=MODES[m];
  if(!days.every(x=>Md.lessons.find(l=>l.day===x)))return null;
  const left=days.filter(x=>!S.done[m][x]);if(!left.length)return null;
  return {w,days,left,tried:(S.wt||{})[m+":"+w]===today()};
}
function weekTestCard(m){const i=skipWeekInfo(m);if(!i)return "";
  return `<a class="card prow" href="#/${m}/weektest"><span class="pic">🚀</span><div class="meta"><b>Thi vượt tuần ${i.w}</b><div class="small">${i.tried?"Hôm nay đã thi, mai thi lại được.":`Thấy tuần ${i.w} dễ? Đạt 80% là mở luôn tuần ${i.w+1}. Khoảng 10 phút.`}</div></div><span class="pill">${i.tried?"Mai":"Thi"}</span></a>`;}
function openWeekTest(m){
  const info=skipWeekInfo(m);
  if(!info){app.innerHTML=`<div class="wrap">${modeHeader(m,"Thi vượt tuần")}<div class="card"><p>Tuần này chưa có đủ bài để thi vượt.</p></div></div>`;drawTabbar(null);return;}
  if(info.tried){app.innerHTML=`<div class="wrap">${modeHeader(m,"Thi vượt tuần")}<div class="card"><p>Hôm nay đã thi tuần ${info.w} rồi. Mỗi tuần thi tối đa 1 lần mỗi ngày, mai thi lại nhé.</p><a class="btn block" href="#/${m}/learn">Học bài hôm nay</a></div></div>`;drawTabbar(null);return;}
  const Md=MODES[m],ls=info.days.map(d=>Md.lessons.find(l=>l.day===d)),vocab=ls.flatMap(l=>l.vocab||[]);
  let items=shuffle(recallItems(m,pick(vocab,8))).filter(it=>it.type!=="hanzi"&&it.type!=="kowrite").slice(0,6);
  const pool=ls.flatMap(l=>l.steps.filter(x=>x.type==="drill"&&!(x.head&&x.head.audio)).flatMap(x=>x.items)).filter(it=>["mcq","type","order","correct","pinyin"].includes(it.type));
  items=items.concat(pick(pool,8));
  if(m==="zh"){const chars=[...new Set(vocab.map(v=>v.h||"").join(""))].filter(c=>/\p{Script=Han}/u.test(c));
    pick(chars,3).forEach(c=>items.push({type:"hanzi",q:`Viết chữ <span class="zh">${c}</span>, không có chữ mờ`,chars:c,outline:false}));}
  if(m==="ko"){const ch=[...new Set(ls.flatMap(l=>l.steps.filter(x=>x.type==="hangul").flatMap(x=>x.letters.map(y=>[...y.c][0]))))].filter(c=>window.koStrokesOf&&koStrokesOf(c));
    pick(ch,3).forEach(c=>items.push({type:"kowrite",q:`Viết chữ <span class="ko">${c}</span>, không có chữ mờ`,chars:c,outline:false}));}
  S.wt=S.wt||{};S.wt[m+":"+info.w]=today();save(true);
  const step={type:"drill",name:`Thi vượt tuần ${info.w}`,intro:`Đạt từ 80% là mở luôn tuần ${info.w+1}. Câu sai sẽ quay lại cuối bài và được ghi vào sổ lỗi sai.`,items};
  L={kind:"wtest",lang:m,week:info.w,days:info.left,vocab,title:`Thi vượt tuần ${info.w}`,data:{steps:[]},steps:[Object.assign({},step,{st:initStep(step)}),{type:"finish",name:"Kết quả",st:{}}],idx:0,mode:"wtest"};
  render();
}
function shadowSents(m){
  const out=[];
  MODES[m].lessons.filter(l=>S.done[m][l.day]||l.day===1).forEach(l=>l.steps.forEach(st=>{
    (st.blocks||[]).forEach(b=>(b.ex||[]).forEach(e=>out.push({t:e.t,py:e.py,vi:e.vi})));
    (st.items||[]).forEach(q=>{if(q.model)(q.model.match(m==="zh"?/[^。！？]+[。！？]?/g:/[^.!?]+[.!?]?/g)||[]).forEach(x=>{x=x.trim();if(x.length>8)out.push({t:x});});});
    if(st.head&&st.head.audio)st.head.audio.forEach(a=>out.push({t:a.t,py:a.py}));
  }));
  const extra=m==="ko"?[{t:"안녕하세요.",py:"annyeonghaseyo",vi:"Xin chào."},{t:"감사합니다.",py:"gamsahamnida",vi:"Cảm ơn."},{t:"우유 주세요.",py:"uyu juseyo",vi:"Cho tôi sữa."},{t:"아이가 좋아요.",py:"aiga joayo",vi:"Tôi thích trẻ con."}]:m==="en"?["I've been working in hospitality for several years.","To be honest, it depends on the situation.","What I enjoy most is meeting new people.","The number of visitors has increased significantly."].map(t=>({t}))
    :[{t:"你好，很高兴认识你。",py:"Nǐ hǎo, hěn gāoxìng rènshi nǐ.",vi:"Xin chào, rất vui được làm quen."},{t:"请问，这个多少钱？",py:"Qǐngwèn, zhège duōshao qián?",vi:"Xin hỏi, cái này bao nhiêu tiền?"},{t:"我们店晚上很忙。",py:"Wǒmen diàn wǎnshang hěn máng.",vi:"Quán chúng tôi buổi tối rất bận."}];
  const seen=new Set();return pick(out.concat(extra).filter(x=>!seen.has(x.t)&&seen.add(x.t)),6);
}
function koSeenDay(){return Object.keys(S.done.ko||{}).reduce((a,d)=>Math.max(a,+d),0)+1;}
function genPractice(m,id){
  const vocab=learnedVocab(m);
  if(m==="ko"){
    const J=window.KO_JAMO||[],day=koSeenDay(),pool=J.filter(x=>x.d<=Math.max(1,day)),kw=x=>`<span class='ko big'>${x}</span>`,ko=x=>`<span class='ko'>${x}</span>`;
    if(id==="chu-cai"){const items=[];pick(pool,8).forEach((x,i)=>{const others=pick(pool.filter(y=>y.vi!==x.vi),3);
      items.push(i%2?{type:"mcq",q:"Nghe và chọn chữ đúng",say:x.s,o:[x.s].concat(others.map(y=>y.s)).map(ko),a:0,why:`${x.s}: ${x.vi}`}
        :{type:"mcq",q:`${kw(x.j)} đọc gần như:`,o:[x.vi].concat(others.map(y=>y.vi)),a:0,why:`${x.j} (${x.s}): ${x.vi}`});});return items;}
    if(id==="ghep-am"){const C=pool.filter(x=>x.t==="c"&&x.d<=5),V=pool.filter(x=>x.t==="v"&&["ㅏ","ㅓ","ㅗ","ㅜ","ㅡ","ㅣ","ㅑ","ㅕ","ㅛ","ㅠ"].includes(x.j));
      if(!C.length)return [];const CI="ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ",VI="ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
      const syl=(c,v)=>String.fromCharCode(0xAC00+(CI.indexOf(c)*21+VI.indexOf(v))*28);
      return Array.from({length:8},()=>{const c=pick(C,1)[0],v=pick(V,1)[0],ans=syl(c.j,v.j);const wrong=new Set();
        while(wrong.size<3){const c2=Math.random()<.5?c:pick(C,1)[0],v2=Math.random()<.5?v:pick(V,1)[0],w=syl(c2.j,v2.j);if(w!==ans)wrong.add(w);if(C.length*V.length<5)break;}
        return {type:"mcq",q:`${kw(c.j+" + "+v.j)} = ?`,o:[ans].concat([...wrong]).map(ko),a:0,why:`${c.j} + ${v.j} = ${ans}`,say:undefined};});}
    if(id==="nghe-am"){return pick(window.KO_TRIO||[],8).map(t=>{const k=Math.floor(Math.random()*3);return {type:"mcq",q:"Nghe và chọn âm đúng (thường, bật hơi, căng)",say:t[k],o:t.map(ko),a:k,why:`${t[k]}: ${["thường","bật hơi","căng"][k]}`};});}
    if(id==="tu-vung"){const base=pick(lvPick(window.KO_POOL||[],"ko").items.filter(x=>!vocab.some(v=>v.w===x.w)),Math.max(4,8-vocab.length));
      return shuffle(recallItems("ko",pick(vocab,4).concat(base)));}
    return [];
  }
  if(id==="tu-vung"){
    const base=pick(lvPick(window.EN_POOL,"en").items,8-Math.min(4,vocab.length));
    const pool=window.EN_POOL.concat(vocab);
    return shuffle(recallItems("en",pick(vocab,4)).concat(base.map(v=>({type:"mcq",q:`<b>${v.w}</b> <span class="hintx">${v.ipa}</span> nghĩa là gì?`,say:v.w,o:[v.vi].concat(pick(pool.filter(x=>x.vi!==v.vi),3).map(x=>x.vi)),a:0,why:`${v.w}: ${v.vi}`}))));
  }
  if(id==="chinh-ta"){
    const sents=[];MODES.en.lessons.filter(l=>S.done.en[l.day]).forEach(l=>{(l.vocab||[]).forEach(v=>sents.push(v.ex));l.steps.forEach(s=>(s.blocks||[]).forEach(b=>(b.ex||[]).forEach(e=>sents.push(e.t))));});
    const extra=["The figure has almost tripled since 2018.","Customer complaints have fallen significantly.","Prices have been rising steadily this year.","A growing proportion of people work from home."];
    return pick(sents.concat(extra),6).map(t=>({type:"dictation",q:"Nghe và chép lại câu:",say:t,ans:[t],why:t}));
  }
  if(id==="mat-chu"){
    const words=pick(vocab,3).concat(pick(lvPick(window.ZH_POOL,"zh").items.filter(x=>!vocab.some(v=>v.h===x.h)),Math.max(3,6-vocab.length)));
    const all=window.ZH_POOL.concat(vocab);
    const rounds=[];
    words.forEach((w,i)=>{
      const others=n=>pick(all.filter(x=>x.h!==w.h),n);
      const set=[
        {type:"mcq",q:`Chữ này nghĩa là gì?<br><span class="zh big">${w.h}</span>`,o:[w.vi].concat(others(3).map(x=>x.vi)),a:0,why:`${w.h} ${w.py}: ${w.vi}`},
        {type:"mcq",q:"Nghe và chọn chữ đúng",say:w.h,o:[w.h].concat(others(3).map(x=>x.h)).map(x=>`<span class='zh'>${x}</span>`),a:0,why:`${w.h} ${w.py}`},
        {type:"mcq",q:`Chọn pinyin đúng của <span class="zh big">${w.h}</span>`,o:[w.py].concat(others(3).map(x=>x.py)),a:0,why:`${w.h}: ${w.py}`},
        {type:"mcq",q:`Chữ nào nghĩa là “${esc(w.vi)}”?`,o:[w.h].concat(others(3).map(x=>x.h)).map(x=>`<span class='zh'>${x}</span>`),a:0,why:`${w.h} ${w.py}: ${w.vi}`}
      ];
      if(w.ex)set.push({type:"mcq",q:"Nghe câu và chọn nghĩa đúng",say:w.ex,o:[w.exVi].concat(pick(vocab.filter(x=>x.ex&&x.h!==w.h),3).map(x=>x.exVi).concat(["Tôi không biết","Hôm nay trời đẹp","Bạn đi đâu vậy"]).slice(0,3)),a:0,why:`${w.ex} ${w.exPy}`});
      if(w.id)set.push(recallItems("zh",[w])[0]);
      set.forEach((it,k)=>rounds.push({k,i,it}));
    });
    rounds.sort((a,b)=>a.k-b.k||a.i-b.i);
    return rounds.map(r=>r.it).slice(0,18);
  }
  if(id==="luyen-viet"){
    const chars=new Set();
    Object.entries(S.hzBad||{}).sort((a,b)=>b[1]-a[1]).forEach(([c])=>chars.add(c));
    vocab.forEach(v=>[...v.h].forEach(c=>chars.add(c)));
    pick(lvPick(window.ZH_POOL,"zh").items,6).forEach(v=>[...v.h].forEach(c=>chars.add(c)));
    const all=window.ZH_POOL.concat(vocab);
    return [...chars].slice(0,8).map(c=>{const w=all.find(x=>x.h.includes(c));return {type:"hanzi",q:`Viết chữ <b>${c}</b> trong từ <span class="zh">${w?w.h:c}</span> ${w?`(${w.vi})`:""}`,chars:c,outline:false};});
  }
  return [];
}

/* ---------- Bộ máy bài học ---------- */
function prepSteps(lang,data,extra){
  const steps=[];(extra||[]).forEach(s=>steps.push(s));
  data.steps.forEach(s=>{if(s.type==="book")return;if(s.type==="drill"&&s.auto==="vocab")steps.push(Object.assign({},s,{items:recallItems(lang,data.vocab||[])}));else steps.push(s);});
  steps.push({type:"finish",name:"Hoàn thành"});
  return steps.map(s=>Object.assign({},s,{st:initStep(s)}));
}
function initStep(s){
  if(s.type==="drill"){
    const items=s.items.map(it=>it.type==="mcq"?shuffleMcq(it):it.type==="order"?Object.assign({},it,{tiles:shuffle(it.words.map((w,i)=>({w,i})))}):it);
    return {items,queue:items.map((_,i)=>i),first:{},cur:null,fb:null,round:1,passed:false,score:null,plays:0,sel:[],hz:null};
  }
  if(s.type==="write")return {text:"",score:null,peek:false};
  if(s.type==="xecau")return {i:0,rng:[],pend:null,sel:null,checked:false,scores:[],done:false,score:null};
  if(s.type==="svo")return {i:0,lab:{},sel:null,phase:1,labScore:0,shown:false,scores:[],done:false,score:null,osel:[],tiles:null};
  if(s.type==="book")return {ok:false};
  if(s.type==="game")return {done:false};
  return {};
}
function shuffleMcq(it){const ord=shuffle(it.o.map((_,i)=>i));return Object.assign({},it,{o:ord.map(i=>it.o[i]),a:ord.indexOf(it.a)});}
function openLesson(lang,dayParam){
  const Md=MODES[lang],s=status(lang);let day,mode;
  if(dayParam){day=+dayParam;if(S.done[lang][day])mode="replay";else if(s.state==="open"&&day===s.day)mode="normal";else{location.hash="#/"+lang;return;}}
  else{if(s.state!=="open"){location.hash="#/"+lang;return;}day=s.day;mode="normal";}
  const data=Md.lessons.find(x=>x.day===day),extra=[],prev=Md.lessons.find(x=>x.day===day-1);
  if(mode==="normal"&&prev&&S.done[lang][day-1]&&!S.checked[lang][day-1]&&prev.vocab&&prev.vocab.length)
    extra.push({type:"drill",name:"Kiểm tra bài hôm qua",intro:`Nhớ lại từ của ngày ${day-1} mà không nhìn lại. Câu sai sẽ được ôn lại sớm.`,items:recallItems(lang,prev.vocab),isCheck:true,checkDay:day-1});
  if(mode==="normal"&&data.review)extra.push({type:"drill",name:"Ôn ngữ pháp bài trước",intro:"3 câu nhanh để nối mạch với bài hôm qua.",items:data.review});
  L={kind:"lesson",lang,day,mode,data,steps:prepSteps(lang,data,extra),idx:0};
  render();
}
function openMock(id){
  const m=MOCKS.find(x=>x.id===id);if(!m){location.hash="#/"+MODE+"/practice";return;}
  L={kind:"mock",lang:m.lang,mock:m,data:{steps:m.steps,vocab:[]},steps:prepSteps(m.lang,{steps:m.steps},[]),idx:0,mode:"mock"};
  render();
}
function openReview(m){
  const keys=shuffle(dueKeys(m));
  if(!keys.length){drawTabbar(null);
    const nx=Object.entries(S.srs).filter(([k])=>WORDS[k]&&WORDS[k].lang===m).map(([,v])=>v.due).filter(d=>d>today()).sort();
    app.innerHTML=`<div class="wrap">${modeHeader(m,"Ôn tập")}<div class="greet">${mascot(MODES[m].mascot,"idle")}<div class="bubble">Hôm nay chưa có từ nào đến hạn ôn.${nx.length?" Lần ôn tiếp theo: "+dmy(nx[0])+".":""}</div></div><p class="small">Từ mới vào kho sau buổi kiểm tra hôm sau. Nhớ thì giãn dần 3, 7, 14, 30 ngày; quên thì quay lại ngày mai.</p><a class="btn block" href="#/${m}/practice">Vào Luyện tập</a></div>`;return;}
  const items=keys.map(k=>{const w=WORDS[k];return recallItems(w.lang,[w.v])[0];});
  const step={type:"drill",name:"Ôn tập",intro:"Tự nhớ lại, không đoán. Kết quả lần đầu quyết định lịch ôn tiếp theo.",items,isReview:true};
  L={kind:"practice",skill:"review",title:"Ôn tập",lang:m,data:{steps:[]},steps:[Object.assign({},step,{st:initStep(step)}),{type:"finish",name:"Xong",st:{}}],idx:0,mode:"practice"};
  render();
}
function openMistakes(m){
  const list=Object.entries(S.mist).filter(([,v])=>v.mode===m&&!v.fixed).slice(-15);
  if(!list.length){drawTabbar(null);app.innerHTML=`<div class="wrap">${modeHeader(m,"Ôn lỗi sai")}<div class="greet">${mascot(MODES[m].mascot,"jump")}<div class="bubble">Sổ lỗi sai đang trống, KC giỏi quá!</div></div></div>`;return;}
  const items=list.map(([k,v])=>Object.assign({},v.item,{mkey:k}));
  const step={type:"drill",name:"Ôn lỗi sai",intro:"Các câu KC từng làm sai. Làm đúng ở lần đầu thì câu đó được gạch khỏi sổ.",items,isMist:true};
  L={kind:"practice",skill:"mistakes",title:"Ôn lỗi sai",lang:m,data:{steps:[]},steps:[Object.assign({},step,{st:initStep(step)}),{type:"finish",name:"Xong",st:{}}],idx:0,mode:"practice"};
  render();
}

/* ---------- Hiển thị một bước ---------- */
function render(){
  document.body.classList.add("lesson-mode");drawTabbar(null);tabbar.style.display="none";
  const step=L.steps[L.idx],n=L.steps.length-1,i=Math.min(L.idx,n);
  if(step.type==="finish")finish();
  const label=L.kind==="mock"?L.mock.title:(L.kind==="practice"||L.kind==="wtest")?L.title:`${MODES[L.lang].badge} · Ngày ${L.day}`;
  const foot=step.type==="finish"?"":`<div class="footer-act"><button class="btn block" id="next" ${stepReady(step)?"":"disabled"}>${L.idx===n-1?"Hoàn thành":"Tiếp tục"}</button></div>`;
  app.innerHTML=`<div class="topbar"><div class="wrap row"><a class="back" href="#/${L.lang}" aria-label="Thoát">${I_BACK}</a><div class="bar"><i style="width:${(i/n)*100}%"></i></div><span class="step-label">${label}</span><div class="mini-m" id="mm">${M[MODES[L.lang].mascot]||""}</div></div></div>
  <main class="wrap step"><div class="stepname">${step.name}</div>${stepHtml(step)}${foot}</main>`;
  mount(step);
}
function mood(c){const el=document.getElementById("mm");if(!el)return;el.className="mini-m "+c;clearTimeout(mood._t);mood._t=setTimeout(()=>{el.className="mini-m";},900);}
function stepReady(s){
  if(s.type==="drill")return s.st.passed||((L.kind==="practice"||L.kind==="wtest")&&s.st.queue.length===0&&s.st.cur===null);
  if(s.type==="write")return wordCount(s.st.text,L.lang)>=s.min||!!s.st.peek;
  if(s.type==="book")return s.st.ok;
  if(s.type==="game")return s.st.done;
  if(s.type==="xecau"||s.type==="svo")return s.st.done;
  if(s.type==="hangul")return s.letters.every((_,i)=>s.st.ok&&s.st.ok[i]);
  if(s.type==="callig")return !!s.st.ok;
  return true;
}
function refreshNext(){const b=document.getElementById("next");if(b)b.disabled=!stepReady(L.steps[L.idx]);}
function wordCount(t,lang){t=t.trim();if(!t)return 0;return lang==="zh"?t.replace(/[\s\p{P}]/gu,"").length:t.split(/\s+/).length;}
function gridSvg(){return `<svg class="gl" viewBox="0 0 100 100" preserveAspectRatio="none"><g stroke="var(--blue-line)" stroke-width=".6" stroke-dasharray="2 2"><line x1="0" y1="0" x2="100" y2="100"/><line x1="100" y1="0" x2="0" y2="100"/><line x1="50" y1="0" x2="50" y2="100"/><line x1="0" y1="50" x2="100" y2="50"/></g></svg>`;}
function tableHtml(t){return `<div class="card tbl"><table><thead><tr>${t.head.map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${t.rows.map(r=>`<tr>${r.map(c=>`<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;}

function stepHtml(s){
  const lang=L.lang,tts=MODES[lang].tts;
  if(s.type==="explain"){
    return `<h2>${s.title}</h2>`+s.blocks.map(bl=>{
      if(bl.h)return `<div class="card prose"><h3>${bl.h}</h3>${bl.p.map(p=>`<p>${p}</p>`).join("")}</div>`;
      if(bl.table)return tableHtml(bl.table);
      if(bl.ex)return `<div class="sec">Ví dụ</div><div class="ex-list">${bl.ex.map(e=>`<div class="ex-item"><div class="txt"><div class="${lang==="zh"?"zh":"en"}">${e.t}</div>${e.py?`<div class="py">${e.py}</div>`:""}<div class="vi">${e.vi}</div></div>${sayBtn(e.t,tts,true)}</div>`).join("")}</div>`;
      if(bl.trap)return `<div class="sec">Lỗi hay gặp</div>${bl.trap.map(t=>`<div class="card trap"><div class="bad-l"><b>Sai:</b> <span class="${lang==="zh"?"zh":""}">${t[0]}</span></div><div class="good-l"><b>Đúng:</b> <span class="${lang==="zh"?"zh":""}">${t[1]}</span></div><div class="small">${t[2]}</div></div>`).join("")}`;
      if(bl.tip)return `<div class="banner tipb"><span>${bl.tip}</span></div>`;
      if(bl.book)return `<div class="bookref">${bl.book}</div>`;
      return "";}).join("");
  }
  if(s.type==="vocab")return `<p class="lead">${s.intro}</p>`+L.data.vocab.map(v=>`<div class="card word"><div class="body"><div class="w">${v.w}</div><div class="ipa">${v.ipa}</div><div class="vi">${v.vi}</div><div class="ex">${v.ex}${v.exRom?`<div class="ipa">${v.exRom}</div>`:""}<div class="exv">${v.exVi}</div></div></div><div class="col">${sayBtn(v.w,tts)}${sayBtn(v.ex,tts,true)}</div></div>`).join("");
  if(s.type==="hanzi")return `<p class="lead">${s.intro}</p>`+L.data.vocab.map((v,vi)=>`<div class="card word zhw"><div class="body">
      <div class="row-c"><div class="w zh">${v.h}</div>${sayBtn(v.h,tts)}</div><div class="ipa">${v.py}</div><div class="vi">${v.vi}</div>
      <div class="chars">${[...v.h].map((c,ci)=>`<button class="mini" data-anim="${vi}-${ci}" data-c="${c}"><span class="zh">${c}</span></button>`).join("")}</div>
      <div class="mini-box" id="mb-${vi}"></div>
      ${(v.parts||[]).map(p=>`<div class="part"><span class="zh pc">${p.c}</span><span>${p.m}</span></div>`).join("")}
      <div class="ex"><span class="zh" style="font-size:18px">${v.ex}</span> ${sayBtn(v.ex,tts,true)}<div class="ipa">${v.exPy}</div><div class="exv">${v.exVi}</div></div></div></div>`).join("");
  if(s.type==="drill")return drillHtml(s);
  if(s.type==="hangul"){s.st.ok=s.st.ok||{};return `<p class="lead">${s.intro}</p><p class="small">Mỗi chữ: <b>Xem thứ tự nét</b>, <b>Tô theo</b> 1 đến 2 lượt, rồi bấm <b>Kiểm tra</b> để tự viết không có chữ mờ. Sai không quá 1 nét là đạt.</p>`+s.letters.map((x,i)=>`<div class="card hgcard"><div class="hghead"><div class="hgc ko">${x.c}</div><div class="meta"><b class="ko">${x.name}</b> · ${x.sound}<div class="small">${x.strokes}</div></div>${sayBtn(x.say,tts)}</div>
      <div class="kwq" id="hgb-${i}"></div><p class="small hgmsg" id="hgm-${i}">${s.st.ok[i]?s.st.ok[i]:"Chưa kiểm tra."}</p>
      <div class="btns"><button class="btn ghost sm" data-hg="anim:${i}">Xem thứ tự nét</button><button class="btn ghost sm" data-hg="trace:${i}">Tô theo</button><button class="btn sm" data-hg="check:${i}">Kiểm tra</button></div></div>`).join("");}
  if(s.type==="write"){
    const st=s.st,wc=wordCount(st.text,lang),ok=wc>=s.min;
    const bank=s.bank||[],frames=s.frames||[];
    const help=bank.length||frames.length?`<details class="card hint" open><summary>💡 Gợi ý từ vựng và khung câu</summary>
      ${bank.length?`<div class="wchips">${bank.map(b=>`<button class="wchip" data-ins="${enc(b[0].includes("...")?b[0].replace(/\.\.\./g,"___"):b[0])}"><b>${b[0]}</b><span>${b[1]}</span></button>`).join("")}</div>`:""}
      ${frames.length?`<div class="small" style="margin:10px 0 6px">Khung câu, chạm để chèn rồi điền vào chỗ ___</div>${frames.map(f=>`<button class="frame" data-ins="${enc(f)}">${f}</button>`).join("")}`:""}</details>`:"";
    return `<h2>${s.title}</h2><div class="card prose"><p>${s.prompt}</p></div>${s.table?tableHtml(s.table):""}${help}
      <textarea class="field area" id="wr" placeholder="Viết bài ở đây (gõ hoặc viết tay bằng bút)">${esc(st.text)}</textarea>
      <div class="wc"><span id="wcn">${wc}</span> / ${s.min} ${lang==="zh"?"chữ":"từ"}</div>
      <div class="btns left">${lang==="en"?`<button class="btn sm" data-wcheck="1">✨ Chấm nhanh</button>`:""}${ok||st.peek?"":`<button class="btn ghost sm" data-wpeek="1">Bí quá? Xem bài mẫu để học</button>`}</div>
      <div id="wfb">${st.fb||""}</div>
      <div id="wr-after" style="${ok||st.peek?"":"display:none"}"><div class="sec">Tự chấm</div><div class="card" id="wchk">${s.checklist.map(c=>`<label class="chk"><input type="checkbox"><span>${c}</span></label>`).join("")}</div>
      <div class="sec">Bài mẫu</div><div class="ex-item"><div class="txt">${s.model}</div>${sayBtn(s.model,tts,true)}</div>
      <button class="btn ghost block" data-copy="1" style="margin-top:12px">Gửi Claude sửa chi tiết (tùy chọn)</button></div>`;
  }
  if(s.type==="speak"){
    const zh=s.lang==="zh",sl=TTS[s.lang]||"en-GB";
    return `<p class="lead">${s.intro}</p>`+s.items.map((q,qi)=>{
      const sents=(q.model.match(zh?/[^。！？]+[。！？]?/g:/[^.!?]+[.!?]?/g)||[q.model]).map(x=>x.trim()).filter(Boolean);
      return `<div class="card sp"><p class="spq ${zh?"zh":s.lang==="ko"?"ko":""}">${q.q}</p>
        ${q.prep?`<button class="btn ghost" data-prep="${qi}" data-sec="${q.prep}">Bắt đầu ${q.prep} giây chuẩn bị</button> <span class="cd" id="cd-${qi}"></span>`:""}
        <div class="rec"><button class="btn" data-rec="${qi}">${I_MIC}<span>Ghi âm</span></button><audio id="au-${qi}" controls style="display:none"></audio></div>
        <details><summary>Câu trả lời mẫu và nói đuổi</summary><div class="shadow">${sents.map(x=>`<div class="sh"><span class="${zh?"zh":s.lang==="ko"?"ko":""}">${x}</span>${sayBtn(x,sl,true)}</div>`).join("")}</div>${sayBtn(q.model,sl,false,"Nghe cả bài")}</details></div>`;
    }).join("");
  }
  if(s.type==="shadow"){const zh=lang==="zh";
    return `<p class="lead">Mỗi câu: nghe mẫu, nói đuổi theo 3 lần (lần đầu nhìn chữ, lần sau ẩn chữ), rồi ghi âm và nghe lại để so với giọng mẫu.</p>
    <label class="chk"><input type="checkbox" id="shide" ${s.st.hide?"checked":""}><span>Ẩn chữ, chỉ nghe (khó hơn)</span></label>
    ${s.items.map((x,i)=>`<div class="card sp shd ${s.st.hide?"hid":""}"><div class="shn">${i+1}</div><p class="sht ${zh?"zh":""}">${x.t}</p>${x.py?`<p class="py">${x.py}</p>`:""}${x.vi?`<p class="small">${x.vi}</p>`:""}
      <div class="btns left">${sayBtn(x.t,tts,false,"Nghe")}<button class="btn ghost sm" data-slow="${enc(x.t)}">🐢 Chậm</button><button class="btn sm ${s.st.rec[i]?"done":""}" data-rec="${i}">${I_MIC}<span>${s.st.rec[i]?"Ghi âm lại":"Ghi âm"}</span></button></div><audio id="au-${i}" controls style="display:none"></audio></div>`).join("")}`;}
  if(s.type==="xecau")return xecauHtml(s);
  if(s.type==="svo")return svoHtml(s);
  if(s.type==="callig")return `<h2>Chữ hôm nay: <span class="zh">${s.char}</span> ${s.py}</h2><p class="lead">Nghĩa: ${s.vi}</p><div class="card prose"><p>${s.note}</p></div>
      <div class="writer-box"><div class="grid-bg big">${gridSvg()}<div class="hw" id="hwc"></div></div>
      <div class="btns"><button class="btn" data-cg="anim">Xem thứ tự nét</button><button class="btn ghost" data-cg="quiz">Tô theo</button><button class="btn" data-cg="free">Kiểm tra</button></div><p class="small">Bấm <b>Kiểm tra</b> để tự viết không có chữ mờ. Sai không quá 1 nét là đạt, xong mới sang bước tiếp.</p>
      <p class="small" id="cg-msg" style="text-align:center">Xem 2 lần, viết theo 1 lần, rồi viết không chữ mờ 2 lần.</p></div><div class="bookref">${s.paper}</div>`;
  if(s.type==="book")return `<h2>Làm trong sách</h2><div class="card prose"><p>${s.text}</p></div><label class="chk big"><input type="checkbox" id="bk" ${s.st.ok?"checked":""}><span>Đã làm xong phần trong sách</span></label>`;
  if(s.type==="game"){const best=S.best["t:lesson:"+L.lang+":"+L.day];return `<p class="lead">${s.intro} ${best?`Kỷ lục: <b>${(best/1000).toFixed(1)} giây</b>.`:""}</p><div class="game-top"><span id="gtime">0.0 giây</span><button class="btn ghost sm" data-lgame="1">Chơi lại</button></div><div class="game" id="game"></div>`;}
  if(s.type==="finish")return finishHtml();
  return "";
}

/* ---------- Drill ---------- */
function drillHtml(s){
  const st=s.st;let head="";
  if(s.head&&s.head.audio){
    const left=Math.max(0,(s.head.max||3)-st.plays);
    head=`<div class="card audio"><button class="btn" data-play="1" ${left?"":"disabled"}>${I_SAY}<span>Nghe đoạn ${left?`(còn ${left} lượt)`:"(hết lượt)"}</span></button>
      ${st.passed?`<details open><summary>Lời bài nghe</summary>${s.head.audio.map(l=>`<p class="${s.head.lang==="zh"?"zh":""}">${l.who?`<b>${l.who==="W"?"Woman":"Man"}:</b> `:""}${l.t}${l.py?`<br><span class="py">${l.py}</span>`:""}</p>`).join("")}</details>`:""}</div>`;
  }
  if(s.head&&s.head.notes)head+=`<details class="card legend"><summary>Bảng ký hiệu tốc ký</summary><div class="lg">${(window.TOCKY_LEGEND||[]).map(x=>`<span><b>${x[0]}</b> ${x[1]}</span>`).join("")}</div></details><textarea class="field area notes" id="notes" placeholder="Ghi chú tốc ký ở đây (viết bằng bút hoặc gõ)">${esc(st.notes||"")}</textarea>`;
  if(s.head&&s.head.passage)head=`<div class="card passage"><div class="ph"><b>${s.head.title}</b><span class="timer" id="timer"></span></div>${s.head.passage.map((p,i)=>`<p><span class="pn">${i+1}</span>${p}</p>`).join("")}</div>`;
  if(st.cur===null&&st.queue.length){st.cur=st.queue.shift();st.fb=null;st.sel=[];st.hz=null;}
  const total=st.items.length,firstDone=Object.keys(st.first).length,firstOk=Object.values(st.first).filter(Boolean).length;
  if(st.queue.length===0&&st.cur===null){
    const pct=Math.round(firstOk/total*100),prac=L.kind==="practice";
    return `${head}<div class="card result ${st.passed||prac&&pct>=50?"ok":"no"}">${mascot(MODES[L.lang].mascot,pct>=80?"jump":"idle")}<div class="big">${pct}%</div><p>${st.passed?"Đạt chuẩn, sang phần tiếp theo nhé.":prac?(pct>=50?"Chưa tới 80%, luyện lại lần nữa sẽ chắc hơn.":"Dưới 50%, phần này đã vào danh sách cần làm lại."):"Chưa đạt 80%. Làm lại cả phần này để nhớ chắc hơn."}</p>${st.passed?"":`<button class="btn ${prac?"ghost":""} block" data-redo="1">Làm lại phần này</button>`}</div>`;
  }
  const it=st.items[st.cur];
  const prog=`<div class="dprog"><span>Câu ${Math.min(firstDone+(st.first[st.cur]===undefined?1:0),total)}/${total}${st.round>1?` · Lượt ${st.round}`:""}</span><span>${firstDone?Math.round(firstOk/firstDone*100):0}% đúng</span></div>`;
  return `${s.intro&&firstDone===0&&!st.fb?`<p class="lead">${s.intro}</p>`:""}${head}${prog}<div class="card q" id="qcard">${itemHtml(it,st)}</div>`;
}
function itemHtml(it,st){
  const lang=L.lang,zh=it.zh||lang==="zh",fb=st.fb;
  const say=it.say?`<div class="sayrow">${sayBtn(it.say,zh?"zh-CN":TTS[lang]||"en-GB",false,"Nghe")}</div>`:"";
  let body="";
  if(it.type==="mcq")body=`<div class="opts">${it.o.map((o,i)=>{let c="";if(fb){if(i===it.a)c="right";else if(i===fb.val)c="wrong";}return `<button class="opt ${c}" data-mcq="${i}" ${fb?"disabled":""}>${o}</button>`;}).join("")}</div>`;
  else if(it.type==="order"){const used=new Set(st.sel);
    body=`<div class="order-ans">${st.sel.map((ti,k)=>`<button class="tile on ${it.zh?"zh":""}" data-unsel="${k}" ${fb?"disabled":""}>${it.tiles[ti].w}</button>`).join("")||'<span class="small">Chạm các ô bên dưới theo đúng thứ tự</span>'}</div>
      <div class="tiles">${it.tiles.map((t,ti)=>used.has(ti)?"":`<button class="tile ${it.zh?"zh":""}" data-sel="${ti}" ${fb?"disabled":""}>${t.w}</button>`).join("")}</div>
      ${fb?"":`<button class="btn block" data-check="order" ${st.sel.length===it.tiles.length?"":"disabled"}>Kiểm tra</button>`}`;}
  else if(it.type==="kowrite")body=`<div class="writer-box"><div class="hz-prog" id="hzp"></div><div class="kwq" id="kwq"></div><p class="small" id="hz-msg" style="text-align:center">Viết từng nét theo đúng thứ tự.</p></div>`;
  else if(it.type==="hanzi")body=`<div class="writer-box"><div class="hz-prog" id="hzp"></div><div class="grid-bg">${gridSvg()}<div class="hw" id="hwq"></div></div><p class="small" id="hz-msg" style="text-align:center">Viết từng chữ theo đúng thứ tự nét.</p>${fb?"":`<button class="btn ghost sm" data-hzhint="1">Xem gợi ý chữ này</button>`}</div>`;
  else{const ph=it.type==="pinyin"?"ví dụ: ni3hao3":it.zh?"Viết chữ Hán":it.type==="correct"?"Viết lại cả câu đúng":"Câu trả lời";
    body=`<input class="field ans ${it.zh?"zh":""}" id="ans" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${ph}" value="${fb?esc(fb.val):""}" ${fb?"disabled":""}>
      ${it.type==="pinyin"&&!fb?`<div class="tones">${[1,2,3,4].map(n=>`<button class="tone" data-tone="${n}">${n}</button>`).join("")}<span class="small">chạm để thêm số thanh</span></div>`:""}
      ${fb?"":`<button class="btn block" data-check="text">Kiểm tra</button>`}`;}
  const q=it.type==="correct"?`<p class="prompt"><span class="tagc">Sửa lỗi sai</span><br>${it.q}</p>`:`<p class="prompt">${it.q}</p>`;
  let fbh="";
  if(fb){const right=it.ans?it.ans[0]:it.type==="mcq"?it.o[it.a]:it.chars||"";
    fbh=`<div class="fb ${fb.ok?"ok":"no"}"><b>${fb.ok?"Chính xác!":"Chưa đúng."}</b>${!fb.ok&&it.type!=="mcq"?` Đáp án: <span class="${zh||it.type==="hanzi"?"zh":it.type==="kowrite"?"ko":""}">${it.type==="pinyin"?(it.show||right):right}</span>`:""}${it.why?`<div>${it.why}</div>`:""}${!fb.ok?`<div class="small">Câu này sẽ quay lại cuối phần và được ghi vào sổ lỗi sai.</div>`:""}</div><button class="btn block" data-nextq="1">Câu tiếp</button>`;}
  return q+say+body+fbh;
}
function itemKey(it){return (it.q||"")+"|"+(it.chars||"")+"|"+(it.say||"");}
/* Viết tay: sai không quá 1 nét là đạt; sai nhiều hơn thì viết lại ngay 1 lần; vẫn sai thì vào sổ lỗi sai */
const WRITE_MAX_MISS=1;
function addWriteMist(lang,ch){const it={type:lang==="zh"?"hanzi":"kowrite",q:`Viết lại chữ <span class="${lang}">${ch}</span>`,chars:ch,outline:false};const k=lang+":"+itemKey(it);
  if(!S.mist[k]||S.mist[k].fixed)S.mist[k]={mode:lang,item:it,at:Date.now(),fixed:false};
  if(lang==="zh")S.hzBad[ch]=(S.hzBad[ch]||0)+1;save(true);}
function answer(ok,val){
  const s=L.steps[L.idx],st=s.st,it=st.items[st.cur];
  const firstTime=st.first[st.cur]===undefined;
  if(firstTime){
    st.first[st.cur]=ok;
    if(!ok&&!s.isMist){const k=L.lang+":"+itemKey(it);S.mist[k]={mode:L.lang,item:Object.assign({},it,{tiles:undefined}),at:Date.now(),fixed:false};save(true);}
    if(it.type==="hanzi"){[...it.chars].forEach(c=>{if(ok){S.hzOk=S.hzOk||{};S.hzOk[c]=1;if(S.hzBad[c])S.hzBad[c]=Math.max(0,S.hzBad[c]-1);}else S.hzBad[c]=(S.hzBad[c]||0)+1;});}
  }
  st.fb={ok,val};if(!ok)st.queue.push(st.cur);
  mood(ok?"happy":"sad");
  rerenderDrill();
}
function nextQ(){
  const s=L.steps[L.idx],st=s.st;st.cur=null;st.fb=null;
  if(st.queue.length===0){
    const total=st.items.length,ok=Object.values(st.first).filter(Boolean).length;
    st.score=ok/total;st.passed=st.score>=PASS;
    if(s.isCheck||s.isReview)applySrs(s);
    if(s.isMist){st.items.forEach((it,i)=>{if(st.first[i]&&S.mist[it.mkey]){S.mist[it.mkey].fixed=true;S.mist[it.mkey].at=Date.now();}});save(true);}
    if(L.kind==="mock"){L.scores=L.scores||{};L.scores[s.name]=Math.round(st.score*100);}
  }
  rerenderDrill();
}
function redo(){const s=L.steps[L.idx],st=s.st;s.st=Object.assign(initStep(s),{plays:st.plays,round:st.round+1});rerenderDrill();}
function rerenderDrill(){const s=L.steps[L.idx],m=document.querySelector("main.step");m.innerHTML=`<div class="stepname">${s.name}</div>${stepHtml(s)}<div class="footer-act"><button class="btn block" id="next" ${stepReady(s)?"":"disabled"}>${L.idx===L.steps.length-2?"Hoàn thành":"Tiếp tục"}</button></div>`;mount(s);}
function applySrs(s){
  const t=today(),st=s.st;
  st.items.forEach((it,i)=>{if(!it.key)return;const ok=st.first[i]===true,cur=S.srs[it.key];
    const box=s.isReview?(ok?Math.min(5,((cur&&cur.box)||1)+1):1):(ok?2:1);
    S.srs[it.key]={box,due:addDays(t,INTERVAL[box]),t:Date.now()};});
  if(s.isCheck)S.checked[L.lang][s.checkDay]=true;
  save();
}

/* ---------- Gắn hành vi ---------- */
let writer=null;
function hwOpts(size,outline){
  const c=getComputedStyle(document.documentElement).getPropertyValue("--blue-strong").trim()||"#4f8fc9";
  return {width:size,height:size,padding:14,showOutline:outline,showCharacter:false,strokeColor:c,drawingColor:c,outlineColor:"rgba(120,150,190,.25)",highlightColor:"#f2a65a",strokeAnimationSpeed:0.9,delayBetweenStrokes:250,showHintAfterMisses:2,drawingWidth:Math.round(size/14)};
}
const boxSize=()=>Math.min(280,window.innerWidth-80);
function mount(s){
  if(s.type==="drill"){
    const st=s.st;
    if(s.head&&s.head.passage&&!st.passed){
      if(!st.tStart)st.tStart=Date.now();
      const lim=s.head.minutes*60000;if(L.timer)clearInterval(L.timer);
      const tick=()=>{const e=document.getElementById("timer");if(!e)return;const left=lim-(Date.now()-st.tStart);if(left<=0){e.textContent="Hết giờ";e.classList.add("over");}else e.textContent=Math.floor(left/60000)+":"+pad(Math.floor(left%60000/1000));};
      tick();L.timer=setInterval(tick,1000);
    }
    const it=st.cur!==null?st.items[st.cur]:null;
    if(it&&it.type==="hanzi"&&!st.fb)startHanzi(it,st);
    if(it&&it.type==="kowrite"&&!st.fb)startKo(it,st);
    const nt=document.getElementById("notes");if(nt)nt.addEventListener("input",()=>{st.notes=nt.value;});
    const inp=document.getElementById("ans");if(inp)inp.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();checkText();}});
  }
  if(s.type==="write"){const wc=document.getElementById("wchk");if(wc)wc.addEventListener("change",()=>{const a=wc.querySelectorAll("input"),n=[...a].filter(x=>x.checked).length;s.st.score=n/a.length;});const ta=document.getElementById("wr");ta.addEventListener("input",()=>{s.st.text=ta.value;const wc=wordCount(ta.value,L.lang);document.getElementById("wcn").textContent=wc;document.getElementById("wr-after").style.display=wc>=s.min?"":"none";refreshNext();});}
  if(s.type==="callig"&&window.HanziWriter)writer=HanziWriter.create(document.getElementById("hwc"),s.char,Object.assign(hwOpts(boxSize(),true),{showCharacter:true}));
  if(s.type==="book")document.getElementById("bk").addEventListener("change",e=>{s.st.ok=e.target.checked;refreshNext();});
  if(s.type==="game")lessonMatch(s);
  if(s.type==="hangul"){L.kw={};s.letters.forEach((x,i)=>{const b=document.getElementById("hgb-"+i);if(b)L.kw[i]=new KoWriter(b,[...x.c][0],{size:Math.min(240,window.innerWidth-80)});});}
}
function calligCheck(s,msg){
  writer.hideOutline();writer.hideCharacter();msg.textContent=s.st.retry?"Viết lại một lần nữa, không có chữ mờ.":"Tự viết không có chữ mờ. Sai không quá 1 nét là đạt.";
  writer.quiz({onMistake:()=>mood("sad"),onComplete:d=>{
    if(d.totalMistakes<=WRITE_MAX_MISS){s.st.ok=1;msg.textContent="✅ Đạt! Chữ đẹp lắm.";mood("happy");}
    else if(!s.st.retry){s.st.retry=1;msg.textContent=`Sai ${d.totalMistakes} nét, chưa đạt. Viết lại một lần nữa.`;mood("sad");setTimeout(()=>calligCheck(s,msg),900);return;}
    else{addWriteMist("zh",s.char);s.st.ok=1;msg.textContent="📒 Chưa đạt, đã ghi vào sổ lỗi sai để ôn lại.";mood("sad");}
    refreshNext();}});
}
function hangulAction(act,i){
  const s=L.steps[L.idx],w=L.kw&&L.kw[i],msg=document.getElementById("hgm-"+i),x=s.letters[i],ch=[...x.c][0];if(!w)return;
  if(act==="anim"){w.cancel();w.showOutline();w.animate();msg.textContent="Quan sát thứ tự và hướng đi của từng nét.";return;}
  if(act==="trace"){w.showOutline();w.quiz({onMistake:()=>{msg.textContent="Chưa đúng nét, thử lại theo chữ mờ.";},onComplete:d=>{msg.textContent=d.totalMistakes?`Tô xong, sai ${d.totalMistakes} nét. Tô thêm 1 lượt hoặc bấm Kiểm tra.`:"Tô đúng hết. Bấm Kiểm tra để tự viết.";}});msg.textContent="Tô theo chữ mờ, từng nét một.";return;}
  const st=s.st;st.retry=st.retry||{};w.hideOutline();
  w.quiz({onMistake:n=>{msg.textContent=`Sai nét (${n}). Viết lại nét đó. Sai 2 lần sẽ có gợi ý.`;mood("sad");},onComplete:d=>{
    if(d.totalMistakes<=WRITE_MAX_MISS){st.ok[i]="✅ Đạt"+(d.totalMistakes?" (sai 1 nét)":", không sai nét nào");msg.textContent=st.ok[i];mood("happy");}
    else if(!st.retry[i]){st.retry[i]=1;msg.textContent=`Sai ${d.totalMistakes} nét, chưa đạt. Viết lại chữ này một lần nữa.`;mood("sad");setTimeout(()=>hangulAction("check",i),900);return;}
    else{addWriteMist("ko",ch);st.ok[i]="📒 Chưa đạt, đã ghi vào sổ lỗi sai để ôn lại";msg.textContent=st.ok[i];mood("sad");}
    refreshNext();}});
  msg.textContent=st.retry[i]?"Viết lại, không có chữ mờ.":"Tự viết không có chữ mờ. Sai không quá 1 nét là đạt.";
}
function hangulPad(i){
  const box=document.getElementById("hgb-"+i),cv=document.getElementById("hgc-"+i);if(!box||!cv)return;
  const sz=Math.min(240,window.innerWidth-80),dpr=window.devicePixelRatio||1;box.style.width=box.style.height=sz+"px";
  cv.width=cv.height=sz*dpr;cv.style.width=cv.style.height=sz+"px";const g=cv.getContext("2d");g.scale(dpr,dpr);
  g.lineCap=g.lineJoin="round";g.lineWidth=Math.max(6,sz/22);g.strokeStyle=getComputedStyle(cv).getPropertyValue("--blue-strong").trim()||"#e2805f";
  let down=false,lx=0,ly=0;const pos=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];};
  cv.addEventListener("pointerdown",e=>{down=true;cv.setPointerCapture(e.pointerId);[lx,ly]=pos(e);g.beginPath();g.arc(lx,ly,g.lineWidth/2,0,7);g.fillStyle=g.strokeStyle;g.fill();});
  cv.addEventListener("pointermove",e=>{if(!down)return;const [x,y]=pos(e);g.beginPath();g.moveTo(lx,ly);g.lineTo(x,y);g.stroke();lx=x;ly=y;});
  const up=()=>{down=false;};cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
  cv._clear=()=>g.clearRect(0,0,sz,sz);
}
function startHanzi(it,st){
  const el=document.getElementById("hwq"),msg=document.getElementById("hz-msg"),pg=document.getElementById("hzp");
  if(!window.HanziWriter){msg.textContent="Cần mạng để tải nét chữ.";return;}
  const chars=[...it.chars];st.hz=st.hz||{k:0,miss:0,bad:0,retry:false};
  const draw=()=>{let miss=0;
    pg.innerHTML=chars.map((c,i)=>`<span class="hzc ${i<st.hz.k?"done":i===st.hz.k?"now":""}">${i<st.hz.k?c:"?"}</span>`).join("");
    const cur=L.steps[L.idx],outline=it.outline!==undefined?it.outline:(L.kind==="lesson"&&!cur.isCheck);
    msg.textContent=outline?"Tô theo chữ mờ, đúng thứ tự nét.":"Tự viết, không có chữ mờ. Sai 2 lần sẽ có gợi ý.";
    el.innerHTML="";writer=HanziWriter.create(el,chars[st.hz.k],hwOpts(boxSize(),outline));
    if(st.hz.retry)msg.textContent="Viết lại chữ này một lần nữa, cố gắng sai không quá 1 nét.";
    writer.quiz({onMistake:()=>{miss++;st.hz.miss++;msg.textContent=`Sai nét (${miss}), thử lại. Sai 2 lần sẽ có gợi ý.`;mood("sad");},
      onComplete:()=>{
        if(miss>WRITE_MAX_MISS&&!st.hz.retry){st.hz.retry=true;msg.textContent=`Sai ${miss} nét, chưa đạt. Viết lại chữ này một lần nữa.`;mood("sad");setTimeout(draw,900);return;}
        if(miss>WRITE_MAX_MISS)st.hz.bad++;st.hz.retry=false;st.hz.k++;
        if(st.hz.k<chars.length){msg.textContent=miss>WRITE_MAX_MISS?"Chữ này vẫn sai, sẽ ôn lại sau. Chữ tiếp theo.":"Đạt, chữ tiếp theo.";mood(miss>WRITE_MAX_MISS?"sad":"happy");setTimeout(draw,600);}
        else answer(st.hz.bad===0,"");}});
  };draw();
}
function startKo(it,st){
  const el=document.getElementById("kwq"),msg=document.getElementById("hz-msg"),pg=document.getElementById("hzp");
  const chars=[...it.chars];st.hz=st.hz||{k:0,miss:0,bad:0,retry:false};
  const draw=()=>{let miss=0;
    pg.innerHTML=chars.map((c,i)=>`<span class="hzc ko ${i<st.hz.k?"done":i===st.hz.k?"now":""}">${i<st.hz.k?c:"?"}</span>`).join("");
    const outline=it.outline!==undefined?it.outline:false;
    msg.textContent=st.hz.retry?"Viết lại chữ này một lần nữa.":outline?"Tô theo chữ mờ, đúng thứ tự nét.":"Tự viết, không có chữ mờ. Sai 2 lần sẽ có gợi ý.";
    const w=new KoWriter(el,chars[st.hz.k],{size:boxSize(),outline});
    w.quiz({onMistake:()=>{miss++;st.hz.miss++;msg.textContent=`Sai nét (${miss}), thử lại. Sai 2 lần sẽ có gợi ý.`;mood("sad");},
      onComplete:()=>{
        if(miss>WRITE_MAX_MISS&&!st.hz.retry){st.hz.retry=true;msg.textContent=`Sai ${miss} nét, chưa đạt. Viết lại chữ này một lần nữa.`;mood("sad");setTimeout(draw,900);return;}
        if(miss>WRITE_MAX_MISS)st.hz.bad++;st.hz.retry=false;st.hz.k++;
        if(st.hz.k<chars.length){msg.textContent="Chữ tiếp theo.";setTimeout(draw,600);}else answer(st.hz.bad===0,"");}});
  };draw();
}
function checkText(){const s=L.steps[L.idx],it=s.st.items[s.st.cur],v=(document.getElementById("ans").value||"").trim();if(!v){toast("KC nhập câu trả lời trước nhé");return;}answer(isRight(it,v),v);}
function lessonMatch(s){
  const pairs=s.pairs==="vocab"?L.data.vocab.map(v=>[v.w||v.h,v.vi]):s.pairs;
  const tiles=shuffle(pairs.flatMap((p,i)=>[{t:p[0],i,side:0},{t:p[1],i,side:1}]));
  const g=document.getElementById("game"),tm=document.getElementById("gtime");let first=null,start=null,left=pairs.length,tick=null;
  g.innerHTML=tiles.map((t,k)=>`<button class="gt ${t.side===0&&L.lang==="zh"?"zh":""}" data-k="${k}">${t.t}</button>`).join("");
  g.onclick=e=>{const b=e.target.closest(".gt");if(!b||b.classList.contains("ok"))return;
    if(!start){start=Date.now();tick=setInterval(()=>{tm.textContent=((Date.now()-start)/1000).toFixed(1)+" giây";},100);L.timer=tick;}
    const t=tiles[+b.dataset.k];if(!first){first={b,t};b.classList.add("sel");return;}
    if(first.b===b){b.classList.remove("sel");first=null;return;}
    if(first.t.i===t.i&&first.t.side!==t.side){first.b.classList.remove("sel");first.b.classList.add("ok");b.classList.add("ok");left--;mood("happy");
      if(!left){clearInterval(tick);const ms=Date.now()-start,k="t:lesson:"+L.lang+":"+L.day;tm.textContent=(ms/1000).toFixed(1)+" giây";if(!S.best[k]||ms<S.best[k]){S.best[k]=ms;save();toast("Kỷ lục mới!");}s.st.done=true;refreshNext();}}
    else{const a=first.b;b.classList.add("bad");a.classList.add("bad");mood("sad");setTimeout(()=>{a.classList.remove("bad","sel");b.classList.remove("bad");},400);}
    first=null;};
}

/* ---------- Ghi âm ---------- */
async function toggleRec(qi,btn){
  if(L.rec&&L.rec.state==="recording"){L.rec.stop();return;}
  if(!navigator.mediaDevices||!window.MediaRecorder){toast("Thiết bị chưa hỗ trợ ghi âm trên trình duyệt");return;}
  try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});const rec=new MediaRecorder(stream),chunks=[];
    rec.ondataavailable=e=>chunks.push(e.data);
    rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());const au=document.getElementById("au-"+qi);if(au){au.src=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType||"audio/mp4"}));au.style.display="block";}btn.classList.remove("live");btn.querySelector("span").textContent="Ghi âm lại";L.recs=(L.recs||0)+1;const sst=L.steps[L.idx];if(sst.type==="shadow"){sst.st.rec[qi]=1;btn.classList.add("done");}};
    rec.start();L.rec=rec;btn.classList.add("live");btn.querySelector("span").textContent="Dừng ghi âm";
  }catch(e){toast("KC cho phép dùng micro để ghi âm nhé");}
}

/* ---------- Hoàn thành ---------- */
function skillOf(name){name=name.toLowerCase();if(name.includes("nghe"))return "listening";if(name.includes("đọc"))return "reading";if(name.includes("viết chữ")||name.includes("pinyin"))return "hanzi";if(name.includes("viết"))return "writing";if(name.includes("nói"))return "speaking";if(name.includes("từ vựng"))return "vocab";if(name.includes("ngữ pháp")||name.includes("mẫu câu"))return "grammar";return "other";}
function finish(){
  if(L.finished)return;L.finished=true;
  const drills=L.steps.filter(x=>x.st&&x.st.score!==null&&x.st.score!==undefined&&x.type!=="finish");
  let avg=drills.length?Math.round(drills.reduce((a,b)=>a+b.st.score,0)/drills.length*100):100;
  const sp=L.steps.find(x=>x.type==="speak");if(L.kind==="practice"&&sp&&!drills.length)avg=Math.min(100,Math.round((L.recs||0)/sp.items.length*100));
  if(L.kind==="lesson"&&L.mode==="normal"&&!S.done[L.lang][L.day]){
    S.done[L.lang][L.day]=today();S.score[L.lang+":"+L.day]=avg;
    drills.forEach(d=>S.log.push({at:Date.now()+Math.random(),date:today(),mode:L.lang,kind:"skill",skill:d.skill||skillOf(d.name),score:Math.round(d.st.score*100),xp:0}));
    logAct(L.lang,"lesson","lesson",avg,50+Math.round(avg/2));
    const s=streakOf(L.lang),dd=L.day,mc=MODES[L.lang].mascot;setTimeout(()=>celebrate(`🔥 Chuỗi ${s.cur} ngày`,`Xong bài ngày ${dd} · điểm trung bình ${avg}%`,mc),300);
  }
  if(L.kind==="practice"&&L.pid==="shadow"){const sst=L.steps[0];L.avg=Math.round(Object.keys(sst.st.rec).length/sst.items.length*100);logAct(L.lang,"practice","speaking",L.avg,Math.round(L.avg/10)*2+5);return;}
  if(L.kind==="practice"){L.avg=avg;logAct(L.lang,"practice",L.skill||"other",avg,Math.round(avg/10)*2+5);}
  if(L.kind==="wtest"){const sc=L.steps[0].st.score||0,t=today();L.avg=Math.round(sc*100);L.passedW=sc>=PASS;
    if(L.passedW){L.days.forEach(d=>{if(!S.done[L.lang][d]){S.done[L.lang][d]="v:"+t;S.checked[L.lang][d]=true;}});
      L.vocab.forEach(v=>{const k=L.lang+":"+v.id;if(v.id&&!S.srs[k])S.srs[k]={box:1,due:addDays(t,1),t:Date.now()};});}
    logAct(L.lang,"wtest","wtest",L.avg,L.passedW?60:15);
    if(L.passedW){const wk=L.week,av=L.avg,mc=MODES[L.lang].mascot;setTimeout(()=>celebrate(`🚀 Đã vượt tuần ${wk}`,`Điểm ${av}%. Tuần ${wk+1} đã mở.`,mc),300);}return;}
  if(L.kind==="mock"){S.mock[L.mock.id]=(S.mock[L.mock.id]||[]).concat([{at:Date.now(),date:today(),scores:L.scores||{}}]);const v=Object.values(L.scores||{});logAct(L.lang,"mock","mock",v.length?v.reduce((a,b)=>a+b,0)/v.length:0,40);}
}
function finishHtml(){
  const Md=MODES[L.lang];
  if(L.kind==="practice")return `<div class="done-hero">${mascot(Md.mascot,L.avg>=80?"jump":"idle")}<div class="big">${L.avg}%</div><h2>${L.title}</h2><p class="small">${L.avg>=80?"Xuất sắc!":L.avg>=50?"Khá lắm, luyện thêm lần nữa nhé.":"Phần này đã vào danh sách cần làm lại."} +${Math.round(L.avg/10)*2+5} điểm</p></div><a class="btn block" href="#/${L.lang}/practice">Về Luyện tập</a><a class="btn ghost block" href="#/${L.lang}" style="margin-top:10px">Về trang chủ ${Md.name}</a>`;
  if(L.kind==="wtest")return `<div class="done-hero">${mascot(Md.mascot,L.passedW?"jump":"idle")}<div class="big">${L.avg}%</div><h2>${L.title}</h2><p class="small">${L.passedW?`Đạt! Tuần ${L.week} được đánh dấu "Đã vượt", tuần ${L.week+1} đã mở. Từ vựng của tuần đã vào lịch ôn tập. Muốn xem lại bài thì vào Lộ trình.`:`Chưa đạt 80%. KC học tuần ${L.week} như bình thường nhé, các câu sai đã vào sổ lỗi sai. Mai có thể thi lại.`}</p></div>
    <a class="btn block" href="#/${L.lang}/${L.passedW?"learn":"roadmap"}">${L.passedW?`Học ngày ${L.days[L.days.length-1]+1}`:"Xem lộ trình"}</a><a class="btn ghost block" href="#/${L.lang}" style="margin-top:10px">Về trang chủ ${Md.vn.toLowerCase()}</a>`;
  if(L.kind==="mock"){const sc=L.scores||{};return `<div class="done-hero">${mascot(Md.mascot,"jump")}<h2>${L.mock.title}</h2></div><div class="card">${Object.entries(sc).map(([k,v])=>`<div class="srow"><span>${k}</span><b>${v}%</b></div>`).join("")||'<p class="small">Không có phần chấm tự động.</p>'}<p class="small">Phần Viết và Nói: bấm sao chép bài viết gửi Claude để được chấm theo tiêu chí IELTS.</p></div><a class="btn block" href="#/${L.lang}/practice" style="margin-top:12px">Về Luyện tập</a>`;}
  const s=streakOf(L.lang),o=LK.find(k=>k!==L.lang&&status(k).state==="open"&&!needTest(k))||(L.lang==="en"?"zh":"en"),os=status(o),sc=S.score[L.lang+":"+L.day];
  return `<div class="done-hero">${mascot(Md.mascot,"jump")}<div class="big">🔥 ${s.cur}</div><h2>${L.mode==="normal"?"Xong ngày "+L.day+"!":"Đã xem lại ngày "+L.day}</h2>${sc!==undefined?`<p>Điểm trung bình các phần: <b>${sc}%</b></p>`:""}<p class="small">Từ mới hôm nay sẽ được kiểm tra ở đầu buổi học ngày mai.</p></div>
    ${L.mode==="normal"&&os.state==="open"?`<a class="btn block" href="#/${o}/learn">Học tiếp ${MODES[o].vn}</a>`:""}<a class="btn ghost block" href="#/${L.lang}" style="margin-top:10px">Về trang chủ ${Md.name}</a>`;
}

/* ---------- Game ---------- */
const GAMES={
  ko:[{id:"flip",ic:"🃏",t:"Lật thẻ",d:"Lật hai thẻ trùng cặp từ và nghĩa",c:"#e8876a"},{id:"rain",ic:"🌧️",t:"Mưa từ",d:"Chạm nghĩa đúng trước khi từ chạm đáy",c:"#6cc3b0"},{id:"trio",ic:"🎧",t:"Ba âm",d:"Nghe chọn thường, bật hơi hay căng",c:"#e9a24a"},{id:"link",ic:"🔗",t:"Nối từ",d:"Nối từ với nghĩa hoặc phiên âm",c:"#8fb8de"}],
  en:[{id:"flip",ic:"🃏",t:"Lật thẻ",d:"Lật hai thẻ trùng cặp từ và nghĩa",c:"#5b9bd5"},{id:"rain",ic:"🌧️",t:"Mưa từ",d:"Chạm nghĩa đúng trước khi từ chạm đáy",c:"#6cc3b0"},{id:"stress",ic:"🎯",t:"Trọng âm",d:"Chạm âm tiết được nhấn",c:"#e9a24a"},{id:"link",ic:"🔗",t:"Nối từ",d:"Nối từ với nghĩa hoặc phiên âm",c:"#8573cf"}],
  zh:[{id:"flip",ic:"🃏",t:"Lật thẻ",d:"Lật hai thẻ trùng cặp chữ và nghĩa",c:"#8573cf"},{id:"rain",ic:"🌧️",t:"Mưa chữ",d:"Chạm nghĩa đúng trước khi chữ chạm đáy",c:"#6cc3b0"},{id:"tone",ic:"🎵",t:"Thanh điệu",d:"Nghe và chọn đúng thanh",c:"#e9a24a"},{id:"link",ic:"🔗",t:"Nối từ",d:"Nối chữ Hán với nghĩa hoặc pinyin",c:"#5b9bd5"}]
};
function bestTxt(m,id){const t=S.best["t:"+m+":"+id],sc=S.best["s:"+m+":"+id];return t?`Kỷ lục ${(t/1000).toFixed(1)} giây`:sc!==undefined?`Điểm cao ${sc}`:"Chưa chơi";}
function renderGames(m){
  app.innerHTML=`<div class="wrap">${modeHeader(m,"Game")}<div class="greet">${mascot(MODES[m].mascot,"wave")}<div class="bubble">Chơi cho vui thôi KC, mỗi ván cộng 5 điểm!</div></div>
  <div class="ggrid">${GAMES[m].map(g=>`<a class="gcard" href="#/${m}/play/${g.id}" style="--gc:${g.c}"><span class="gi">${g.ic}</span><b>${g.t}</b><span class="gd">${g.d}</span><span class="gb">${bestTxt(m,g.id)}</span></a>`).join("")}</div></div>`;
}
function gameShell(m,g,inner){
  tabbar.style.display="none";document.body.classList.add("lesson-mode");
  app.innerHTML=`<div class="topbar"><div class="wrap row"><a class="back" href="#/${m}/game">${I_BACK}</a><b style="flex:1">${g.ic} ${g.t}</b><span class="step-label" id="gstat"></span><div class="mini-m" id="mm">${M[MODES[m].mascot]||""}</div></div></div><main class="wrap" id="gmain">${inner}</main>`;
}
function gameOver(m,id,{ms,score,label}){
  logAct(m,"game","game",100,5);
  let rec=false;
  if(ms!==undefined){const k="t:"+m+":"+id;if(!S.best[k]||ms<S.best[k]){S.best[k]=ms;rec=true;}}
  if(score!==undefined){const k="s:"+m+":"+id;if(S.best[k]===undefined||score>S.best[k]){S.best[k]=score;rec=true;}}
  save();
  document.getElementById("gmain").innerHTML=`<div class="done-hero">${mascot(MODES[m].mascot,"jump")}<div class="big">${label}</div><h2>${rec?"Kỷ lục mới!":"Hoàn thành!"}</h2><p class="small">${bestTxt(m,id)} · +5 điểm</p></div><button class="btn block" data-replay="${id}">Chơi lại</button><a class="btn ghost block" href="#/${m}/game" style="margin-top:10px">Chọn game khác</a>`;
}
function openGame(m,id){
  const g=GAMES[m].find(x=>x.id===id);if(!g){location.hash="#/"+m+"/game";return;}
  G={m,id,stop:null};
  const pool=gamePool(m),zh=m==="zh",tts=MODES[m].tts;
  if(id==="flip"){
    const pairs=pick(pool,6),cards=shuffle(pairs.flatMap((p,i)=>[{t:p.a,i,s:0},{t:p.b,i,s:1}]));
    gameShell(m,g,`<p class="small">Lật hai thẻ: một ${zh?"chữ Hán":m==="ko"?"từ tiếng Hàn":"từ tiếng Anh"} và nghĩa của nó.</p><div class="flip">${cards.map((c,k)=>`<button class="fc" data-k="${k}"><span class="fb">?</span><span class="ff ${c.s===0&&zh?"zh":""}">${c.t}</span></button>`).join("")}</div>`);
    let open=[],left=6,start=Date.now(),moves=0,lock=false;const stat=document.getElementById("gstat");
    const t=setInterval(()=>{stat.textContent=((Date.now()-start)/1000).toFixed(0)+" giây · "+moves+" lượt";},300);G.stop=()=>clearInterval(t);
    document.querySelector(".flip").onclick=e=>{const b=e.target.closest(".fc");if(!b||lock||b.classList.contains("open"))return;b.classList.add("open");open.push(b);
      const c=cards[+b.dataset.k];if(c.s===0)speak(c.t,tts);
      if(open.length===2){moves++;const [x,y]=open.map(o=>cards[+o.dataset.k]);
        if(x.i===y.i&&x.s!==y.s){open.forEach(o=>o.classList.add("ok"));open=[];left--;mood("happy");if(!left){clearInterval(t);setTimeout(()=>gameOver(m,id,{ms:Date.now()-start,label:((Date.now()-start)/1000).toFixed(1)+" giây"}),500);}}
        else{lock=true;mood("sad");setTimeout(()=>{open.forEach(o=>o.classList.remove("open"));open=[];lock=false;},800);}}};
  }
  if(id==="rain"){
    gameShell(m,g,`<div class="rain" id="rain"><div class="drop ${zh?"zh":""}" id="drop"></div></div><div class="ropts" id="ropts"></div>`);
    let score=0,hearts=3,speed=0.18,y=0,cur=null,raf=null,last=0;const drop=document.getElementById("drop"),area=document.getElementById("rain"),opts=document.getElementById("ropts"),stat=document.getElementById("gstat");
    const upd=()=>{stat.textContent="❤️".repeat(hearts)+" · "+score+" điểm";};
    const next=()=>{cur=pick(pool,1)[0];y=0;drop.textContent=cur.a;drop.style.left=(10+Math.random()*50)+"%";const o=shuffle([cur].concat(pick(pool.filter(x=>x.a!==cur.a),3)));opts.innerHTML=o.map(x=>`<button class="ro" data-a="${esc(x.a)}">${x.b}</button>`).join("");upd();};
    const lose=()=>{hearts--;mood("sad");area.classList.add("hit");setTimeout(()=>area.classList.remove("hit"),300);if(hearts<=0){cancelAnimationFrame(raf);gameOver(m,id,{score,label:score+" điểm"});return false;}next();return true;};
    const loop=ts=>{if(!last)last=ts;const dt=ts-last;last=ts;y+=speed*dt/16;drop.style.top=y+"px";if(y>area.clientHeight-40){if(!lose())return;}raf=requestAnimationFrame(loop);};
    opts.onclick=e=>{const b=e.target.closest(".ro");if(!b)return;if(b.dataset.a===cur.a){score++;speed+=0.03;mood("happy");if(zh||m==="ko")speak(cur.a,tts);next();}else lose();};
    G.stop=()=>cancelAnimationFrame(raf);next();raf=requestAnimationFrame(loop);
  }
  if(id==="trio"){
    const rounds=pick(window.KO_TRIO||[],10);let r=0,score=0;
    gameShell(m,g,`<div class="card q" id="sq"></div>`);const stat=document.getElementById("gstat"),box=document.getElementById("sq");
    const show=()=>{stat.textContent=`${r+1}/${rounds.length} · ${score} đúng`;const x=rounds[r];x.k=Math.floor(Math.random()*3);
      box.innerHTML=`<p class="prompt">Nghe và chọn âm đúng</p><div class="sayrow">${sayBtn(x[x.k],tts,false,"Nghe")}</div><div class="tonebtn">${x.slice(0,3).map((t,i)=>`<button class="syl ko" data-i="${i}">${t}<small> ${["thường","bật hơi","căng"][i]}</small></button>`).join("")}</div>`;speak(x[x.k],tts);};
    box.onclick=e=>{const b=e.target.closest(".syl");if(!b||box.dataset.lock)return;const x=rounds[r],ok=+b.dataset.i===x.k;if(ok){score++;mood("happy");}else mood("sad");
      box.dataset.lock=1;box.querySelectorAll(".syl").forEach(s=>{if(+s.dataset.i===x.k)s.classList.add("right");else if(s===b)s.classList.add("wrong");});
      setTimeout(()=>{delete box.dataset.lock;r++;if(r<rounds.length)show();else gameOver(m,id,{score,label:score+"/"+rounds.length});},1000);};
    show();
  }
  if(id==="stress"||id==="tone"){
    const rounds=pick(id==="stress"?window.EN_STRESS:window.ZH_TONES,10);let r=0,score=0;
    gameShell(m,g,`<div class="card q" id="sq"></div>`);
    const stat=document.getElementById("gstat"),box=document.getElementById("sq");
    const show=()=>{stat.textContent=`${r+1}/10 · ${score} đúng`;const x=rounds[r];
      if(id==="stress"){box.innerHTML=`<p class="prompt">Âm tiết nào được nhấn?</p><div class="sayrow">${sayBtn(x.w,tts,false,"Nghe")}</div><div class="syls">${x.syl.map((s,i)=>`<button class="syl" data-i="${i}">${s}</button>`).join("")}</div><div id="sfb"></div>`;speak(x.w,tts);}
      else{box.innerHTML=`<p class="prompt">Nghe và chọn thanh điệu</p><div class="sayrow">${sayBtn(x.h,tts,false,"Nghe")}</div><div class="tonebtn">${["ā Thanh 1","á Thanh 2","ǎ Thanh 3","à Thanh 4"].map((t,i)=>`<button class="syl" data-i="${i+1}">${t}</button>`).join("")}</div><div id="sfb"></div>`;speak(x.h,tts);}};
    box.onclick=e=>{const b=e.target.closest(".syl");if(!b||box.dataset.lock)return;const x=rounds[r],v=+b.dataset.i,ok=id==="stress"?v===x.s:v===x.t;
      if(ok){score++;mood("happy");}else mood("sad");
      box.dataset.lock=1;box.querySelectorAll(".syl").forEach(s=>{const i=+s.dataset.i;if(id==="stress"?i===x.s:i===x.t)s.classList.add("right");else if(s===b)s.classList.add("wrong");});
      document.getElementById("sfb").innerHTML=`<p class="small" style="text-align:center">${id==="stress"?x.syl.map((s,i)=>i===x.s?`<b>${s.toUpperCase()}</b>`:s).join(" · "):`<span class="zh" style="font-size:28px">${x.h}</span> ${x.py}`}</p>`;
      setTimeout(()=>{delete box.dataset.lock;r++;if(r<10)show();else gameOver(m,id,{score,label:score+"/10"});},1100);};
    show();
  }
  if(id==="link"){
    let modeK="b";
    const build=()=>{
      const pairs=pick(pool,5),L1=shuffle(pairs),R1=shuffle(pairs);
      gameShell(m,g,`<div class="seg"><button class="${modeK==="b"?"on":""}" data-lk="b">Nghĩa</button><button class="${modeK==="p"?"on":""}" data-lk="p">${zh?"Pinyin":"Phiên âm"}</button></div><div class="link" id="link"><svg id="lsvg"></svg><div class="lc">${L1.map(p=>`<button class="lt ${zh?"zh":m==="ko"?"ko":""}" data-a="${esc(p.a)}" data-side="0">${p.a}</button>`).join("")}</div><div class="lc">${R1.map(p=>`<button class="lt" data-a="${esc(p.a)}" data-side="1">${p[modeK]}</button>`).join("")}</div></div>`);
      const area=document.getElementById("link"),svg=document.getElementById("lsvg"),stat=document.getElementById("gstat");let sel=null,left=5,start=Date.now();
      const t=setInterval(()=>{stat.textContent=((Date.now()-start)/1000).toFixed(0)+" giây";},300);G.stop=()=>clearInterval(t);
      area.onclick=e=>{const b=e.target.closest(".lt");if(!b||b.classList.contains("ok"))return;
        if(!sel||sel.dataset.side===b.dataset.side){if(sel)sel.classList.remove("sel");sel=b;b.classList.add("sel");if(b.dataset.side==="0")speak(b.dataset.a,tts);return;}
        if(sel.dataset.a===b.dataset.a){const ar=area.getBoundingClientRect(),a=sel.getBoundingClientRect(),c=b.getBoundingClientRect();const l=a.left<c.left?[a,c]:[c,a];
          svg.insertAdjacentHTML("beforeend",`<line x1="${l[0].right-ar.left}" y1="${l[0].top+l[0].height/2-ar.top}" x2="${l[1].left-ar.left}" y2="${l[1].top+l[1].height/2-ar.top}"/>`);
          sel.classList.remove("sel");sel.classList.add("ok");b.classList.add("ok");sel=null;left--;mood("happy");
          if(!left){clearInterval(t);setTimeout(()=>gameOver(m,id,{ms:Date.now()-start,label:((Date.now()-start)/1000).toFixed(1)+" giây"}),600);}}
        else{const a=sel;a.classList.add("bad");b.classList.add("bad");mood("sad");setTimeout(()=>{a.classList.remove("bad","sel");b.classList.remove("bad");},400);sel=null;}};
      document.querySelectorAll("[data-lk]").forEach(x=>x.onclick=()=>{modeK=x.dataset.lk;clearInterval(t);build();});
    };
    build();
  }
}

/* ---------- Chấm nhanh bài viết ---------- */
function quickCheck(s,text){
  const out=[],t=text.trim();if(!t)return `<div class="fb no">KC viết vài câu rồi bấm chấm nhé.</div>`;
  const sents=t.split(/(?<=[.!?])\s+/).filter(Boolean),words=t.split(/\s+/).length;
  const good=(ok,msg)=>out.push(`<li class="${ok?"g":"w"}">${ok?"✅":"⚠️"} ${msg}</li>`);
  good(words>=s.min,`Độ dài: ${words}/${s.min} từ`);
  const lowStart=sents.filter(x=>/^[a-z]/.test(x)).length;good(!lowStart,lowStart?`${lowStart} câu chưa viết hoa chữ cái đầu`:"Các câu đều viết hoa chữ cái đầu");
  good(/[.!?]$/.test(t),/[.!?]$/.test(t)?"Có dấu chấm kết câu":"Câu cuối chưa có dấu chấm");
  if(s.table){const nums=new Set(s.table.rows.flat().filter(x=>/^\d/.test(x)));const used=[...nums].filter(n=>t.includes(n));good(used.length>=2,`Dùng ${used.length} số liệu trong bảng${used.length<2?", nên đưa ít nhất 2 con số":""}`);}
  if(s.bank&&s.bank.length){const used=s.bank.filter(b=>t.toLowerCase().includes(b[0].split(" / ")[0].replace(/\.\.\./g,"").trim().toLowerCase())).length;good(used>=2,`Dùng ${used} từ trong kho gợi ý${used<2?", thử dùng thêm":""}`);}
  (s.need||[]).forEach(([re,msg])=>good(new RegExp(re,"i").test(t),msg));
  const errs=[[/\bsince\s+\d+\s+(years?|months?|weeks?|days?)\b/i,"since đi với mốc thời gian; khoảng thời gian dùng for"],[/\b[A-Z]\s+city\b/,"Viết City X, không viết X city"],[/(^|[.!?]\s+|\s)i\s/,"Đại từ I luôn viết hoa"],[/\bmore\s+(better|bigger|higher|lower|faster)\b/i,"Không dùng more trước so sánh hơn có đuôi er"],[/\b(is|are|was|were)\s+increase\b/i,"Sau to be cần increasing hoặc increased"],[/\bhave\s+went\b/i,"have went sai, đúng là have gone"],[/\b(people|visits)\s+has\b/i,"Chủ ngữ số nhiều đi với have"],[/\b(I|you|we|they)\s+(busy|happy|tired|friendly|a|an)\b/i,"Thiếu am hoặc are trước tính từ, danh từ"],[/\b(he|she|it)\s+(go|have|work|start|finish|like|live)\b/i,"He, She, It: động từ cần thêm s hoặc es"],[/\b(doesn't|don't|didn't)\s+\w+(s|ed)\b(?<!\bdoes)/i,"Sau don't, doesn't, didn't dùng động từ nguyên mẫu"],[/\b(he|she|it)\s+are\b/i,"He, She, It đi với is"]];
  errs.forEach(([re,msg])=>{if(re.test(t))out.push(`<li class="w">⚠️ ${msg}</li>`);});
  const warn=out.filter(x=>x.includes("⚠️")).length;
  return `<div class="card qc"><b>${warn?`Có ${warn} điểm cần xem lại`:"Bài ổn rồi! 🎉"}</b><ul>${out.join("")}</ul><p class="small">Chấm nhanh chỉ bắt các lỗi phổ biến. Muốn sửa kỹ từng câu, bấm gửi Claude.</p></div>`;
}

/* ---------- Xé câu ---------- */
function xsTokens(sent){const toks=[],gold=[];sent.c.forEach(([txt,lab])=>{const w=txt.split(" ").filter(Boolean),st=toks.length;w.forEach(x=>toks.push(x));gold.push([st,toks.length-1,lab]);});return {toks,gold};}
function xsChunks(n,cuts){const out=[];let st=0;for(let k=0;k<n;k++){if(cuts[k]||k===n-1){out.push([st,k]);st=k+1;}}return out;}
function labIdx(m,l){return (window.XECAU_LABELS[m]||[]).findIndex(x=>x[0]===l);}
function xsUsed(d,m){const u=new Set();d.sents.forEach(x=>x.c.forEach(c=>u.add(c[1])));return window.XECAU_LABELS[m].filter(l=>u.has(l[0]));}
function xsAt(st,k){return st.rng.find(r=>k>=r.a&&k<=r.b);}
function xecauHtml(s){
  const st=s.st,d=s.data,m=L.lang,zh=m==="zh",labs=xsUsed(d,m);
  if(st.done)return `<div class="card result ok">${mascot(MODES[m].mascot,st.score>=0.8?"jump":"idle")}<div class="big">${Math.round(st.score*100)}%</div><p>Đã xé xong ${d.sents.length} câu.</p></div>`;
  const sent=d.sents[st.i],{toks,gold}=xsTokens(sent);
  const pal=`<div class="xpal">${labs.map(l=>`<button class="xl L${labIdx(m,l[0])} ${st.sel===l[0]?"on":""}" data-xl="${l[0]}"><b>${l[0]}</b> ${l[1]}</button>`).join("")}</div>`;
  let line="",k=0;
  while(k<toks.length){const r=xsAt(st,k);
    if(r){line+=`<span class="xc L${labIdx(m,r.l)}"><i class="xt">${r.l}</i>${toks.slice(r.a,r.b+1).map((w,j)=>`<button class="xw xb ${zh?"zh":""}" data-xw="${r.a+j}" ${st.checked?"disabled":""}>${w}</button>`).join("")}</span>`;k=r.b+1;}
    else{line+=`<button class="xw xb free ${st.pend===k?"pend":""} ${zh?"zh":""}" data-xw="${k}" ${st.checked?"disabled":""}>${toks[k]}</button>`;k++;}}
  const left=toks.filter((_,i)=>!xsAt(st,i)).length,lab=labs.find(l=>l[0]===st.sel);
  const hint=!st.sel?"<b>Bước 1:</b> chọn một nhãn màu ở trên.":st.pend===null?(left?`<b>Bước 2:</b> chạm vào <b>từ đầu tiên</b> của cụm <b>${lab[0]} ${lab[1]}</b>.`:"Đã chia hết câu. Bấm <b>Kiểm tra câu</b>."):`<b>Bước 3:</b> chạm vào <b>từ cuối cùng</b> của cụm. Cụm chỉ có 1 từ thì chạm lại chính từ đó.`;
  let res="";
  if(st.checked){const ok=gold.filter(g=>st.rng.some(u=>u.a===g[0]&&u.b===g[1]&&u.l===g[2])).length;
    res=`<div class="fb ${ok===gold.length?"ok":"no"}"><b>Đúng ${ok}/${gold.length} cụm</b></div><div class="sec">Đáp án</div><div class="xline ans">${gold.map(([a,b,l])=>`<span class="xc L${labIdx(m,l)}"><i class="xt">${l}</i>${toks.slice(a,b+1).map(w=>`<span class="xw ${zh?"zh":""}">${w}</span>`).join(zh?"":" ")}</span>`).join(" ")}</div>
      ${sent.py?`<p class="py">${sent.py}</p>`:""}<p class="vi-tr">${sent.vi}</p>${sayBtn(sent.c.map(c=>c[0]).join(zh?"":" ").replace(/ /g,zh?"":" "),MODES[m].tts,false,"Nghe câu")}
      <button class="btn block" data-xnext="1" style="margin-top:12px">${st.i<d.sents.length-1?"Câu tiếp":"Xong phần xé câu"}</button>`;}
  return `<details class="card legend" ${st.i===0&&!st.checked?"open":""}><summary>Cách xé câu</summary><p class="small">${d.steps}</p><p class="small">Chọn nhãn màu, chạm <b>từ đầu</b> rồi <b>từ cuối</b> của cụm để tô màu cả cụm. Chạm vào cụm đã tô để xoá cụm đó.</p></details>
    <div class="dprog"><span>Câu ${st.i+1}/${d.sents.length}</span><span>${st.scores.length?Math.round(st.scores.reduce((a,b)=>a+b,0)/st.scores.length*100)+"% đúng":""}</span></div>
    ${st.checked?"":pal}${st.checked?"":`<div class="xhint">${hint}</div>`}<div class="card"><div class="xline">${line}</div></div>
    ${st.checked?res:`<button class="btn block" data-xcheck="1">Kiểm tra câu</button><button class="btn ghost block" data-xreset="1" style="margin-top:10px">Làm lại câu này</button>`}`;
}
function svoHtml(s){
  const st=s.st,m=L.lang,zh=m==="zh",labs=window.SVO_LABELS[m];
  if(st.done)return `<div class="card result ok">${mascot(MODES[m].mascot,st.score>=0.8?"jump":"idle")}<div class="big">${Math.round(st.score*100)}%</div><p>Hoàn thành ${s.items.length} câu dịch.</p></div>`;
  const it=s.items[st.i];
  const chunkBtns=it.c.map(([t,l],ci)=>{const u=st.lab[ci],li=u?labs.findIndex(x=>x[0]===u):-1,ok=st.phase>1;const right=labs.findIndex(x=>x[0]===l);
    return `<button class="xc svc ${ok?"L"+right:li>=0?"L"+li:""}" data-svc="${ci}" ${ok?"disabled":""}>${ok||u?`<i class="xt">${ok?l:u}</i>`:""}${t}${ok&&u!==l?` <s class="small">${u||"?"}</s>`:""}</button>`;}).join("");
  let p2="";
  if(st.phase===1)p2=`<div class="xpal">${labs.map((l,i)=>`<button class="xl L${i} ${st.sel===l[0]?"on":""}" data-xl="${l[0]}"><b>${l[0]}</b> ${l[1]}</button>`).join("")}</div><button class="btn block" data-svcheck="1">Kiểm tra S, V, O</button>`;
  else if(!zh){p2=`<div class="fb ${st.labScore===1?"ok":"no"}"><b>Nhãn đúng ${Math.round(st.labScore*100)}%</b></div><div class="sec">Bước 2: dịch sang tiếng Anh</div><textarea class="field area" id="svt" style="min-height:90px" placeholder="Viết câu tiếng Anh, giữ đúng thứ tự S, V, O">${esc(st.text||"")}</textarea>
      ${st.shown?`<div class="sec">Bản mẫu</div>${it.model.map(x=>`<div class="ex-item"><div class="txt en">${x}</div>${sayBtn(x,"en-GB",true)}</div>`).join("")}<div class="bookref">Nâng cấp từ vựng: ${it.up}</div><p class="small">Tự chấm bản dịch của KC:</p><div class="two3"><button class="btn good" data-svr="1">Đúng ý</button><button class="btn ghost" data-svr="0.5">Gần đúng</button><button class="btn bad" data-svr="0">Chưa đúng</button></div>`:`<button class="btn block" data-svshow="1">Xem bản mẫu</button>`}`;}
  else{if(!st.tiles)st.tiles=shuffle(it.tiles.map((w,i)=>({w,i})));const used=new Set(st.osel);
    p2=`<div class="fb ${st.labScore===1?"ok":"no"}"><b>Nhãn đúng ${Math.round(st.labScore*100)}%</b></div><div class="sec">Bước 2: xếp câu tiếng Trung</div>
      <div class="order-ans">${st.osel.map((ti,k)=>`<button class="tile on zh" data-svu="${k}" ${st.ochk?"disabled":""}>${st.tiles[ti].w}</button>`).join("")||'<span class="small">Chạm các ô theo đúng trật tự tiếng Trung</span>'}</div>
      <div class="tiles">${st.tiles.map((t,ti)=>used.has(ti)?"":`<button class="tile zh" data-svs="${ti}">${t.w}</button>`).join("")}</div>
      ${st.ochk?`<div class="fb ${st.ook?"ok":"no"}"><b>${st.ook?"Chính xác!":"Chưa đúng."}</b> <span class="zh">${it.ans[0]}</span><div>${it.vi}</div></div>${sayBtn(it.ans[0],"zh-CN",false,"Nghe")}<button class="btn block" data-svnext="1" style="margin-top:10px">Câu tiếp</button>`:`<button class="btn block" data-svocheck="1" ${st.osel.length===st.tiles.length?"":"disabled"}>Kiểm tra</button>`}`;}
  return `${st.i===0&&s.note?s.note:""}<div class="dprog"><span>Câu ${st.i+1}/${s.items.length}</span></div><p class="lead">Bước 1: chọn nhãn rồi chạm vào từng cụm tiếng Việt để xác định ${zh?"chủ ngữ, thời gian, nơi chốn, động từ, tân ngữ":"chủ ngữ, động từ, tân ngữ, trạng ngữ"}.</p><div class="card"><div class="xline">${chunkBtns}</div></div>${p2}`;
}
function handleXS(e){
  const s=L.steps[L.idx];if(!s||(s.type!=="xecau"&&s.type!=="svo"))return false;const st=s.st;
  const xl=e.target.closest("[data-xl]");if(xl){st.sel=xl.dataset.xl;rerenderDrill();return true;}
  if(s.type==="xecau"){
    const w=e.target.closest("[data-xw]");if(w&&!st.checked){const k=+w.dataset.xw,r=xsAt(st,k);
      if(r){st.rng=st.rng.filter(x=>x!==r);st.pend=null;rerenderDrill();return true;}
      if(!st.sel){toast("Chọn nhãn màu trước rồi chạm vào từ");return true;}
      if(st.pend===null){st.pend=k;rerenderDrill();return true;}
      const a=Math.min(st.pend,k),b=Math.max(st.pend,k);
      for(let i=a;i<=b;i++)if(xsAt(st,i)){toast("Cụm này chồng lên cụm đã tô. Chạm cụm cũ để xoá trước nhé");st.pend=null;rerenderDrill();return true;}
      st.rng.push({a,b,l:st.sel});st.pend=null;rerenderDrill();return true;}
    if(e.target.closest("[data-xreset]")){st.rng=[];st.pend=null;rerenderDrill();return true;}
    if(e.target.closest("[data-xcheck]")){const sent=s.data.sents[st.i],{toks,gold}=xsTokens(sent);
      const left=toks.filter((_,i)=>!xsAt(st,i)).length;if(left){toast(`Còn ${left} từ chưa tô vào cụm nào`);return true;}
      const ok=gold.filter(g=>st.rng.some(u=>u.a===g[0]&&u.b===g[1]&&u.l===g[2])).length;st.scores.push(ok/gold.length);st.checked=true;mood(ok===gold.length?"happy":"sad");rerenderDrill();return true;}
    if(e.target.closest("[data-xnext]")){st.i++;st.rng=[];st.pend=null;st.sel=null;st.checked=false;if(st.i>=s.data.sents.length){st.done=true;st.score=st.scores.reduce((a,b)=>a+b,0)/st.scores.length;}rerenderDrill();window.scrollTo(0,0);return true;}
  }
  if(s.type==="svo"){
    const it=s.items[st.i];
    const c=e.target.closest("[data-svc]");if(c){if(!st.sel){toast("Chọn nhãn trước rồi chạm vào cụm");return true;}st.lab[c.dataset.svc]=st.sel;rerenderDrill();return true;}
    if(e.target.closest("[data-svcheck]")){const ok=it.c.filter(([t,l],ci)=>st.lab[ci]===l).length;st.labScore=ok/it.c.length;st.phase=2;mood(st.labScore===1?"happy":"sad");rerenderDrill();return true;}
    if(e.target.closest("[data-svshow]")){const t=document.getElementById("svt");st.text=t?t.value:"";if(!st.text.trim()){toast("KC dịch thử trước rồi mới xem bản mẫu nhé");return true;}st.shown=true;rerenderDrill();return true;}
    const r=e.target.closest("[data-svr]");if(r){st.scores.push(0.4*st.labScore+0.6*(+r.dataset.svr));svoNext(s);return true;}
    const ss=e.target.closest("[data-svs]");if(ss){st.osel.push(+ss.dataset.svs);rerenderDrill();return true;}
    const su=e.target.closest("[data-svu]");if(su){st.osel.splice(+su.dataset.svu,1);rerenderDrill();return true;}
    if(e.target.closest("[data-svocheck]")){const v=st.osel.map(ti=>st.tiles[ti].w).join("");st.ook=it.ans.includes(v);st.ochk=true;mood(st.ook?"happy":"sad");rerenderDrill();return true;}
    if(e.target.closest("[data-svnext]")){st.scores.push(0.4*st.labScore+0.6*(st.ook?1:0));svoNext(s);return true;}
  }
  return false;
}
function svoNext(s){const st=s.st;st.i++;Object.assign(st,{lab:{},sel:null,phase:1,labScore:0,shown:false,text:"",osel:[],tiles:null,ochk:false,ook:false});
  if(st.i>=s.items.length){st.done=true;st.score=st.scores.reduce((a,b)=>a+b,0)/st.scores.length;}rerenderDrill();window.scrollTo(0,0);}

/* ---------- Phản xạ ngữ pháp 60 giây ---------- */
function openReflex(m,p){
  drawTabbar(null);tabbar.style.display="none";document.body.classList.add("lesson-mode");
  const pool=window.EN_PHANXA.filter(x=>Math.abs((x.lv||3)-(P.lv.en||3))<=1);
  const best=S.best["s:en:phanxa"];
  app.innerHTML=`<div class="topbar"><div class="wrap row"><a class="back" href="#/en/practice">${I_BACK}</a><b style="flex:1">⚡ Phản xạ 60 giây</b><span class="step-label" id="rx">60 giây</span><div class="mini-m" id="mm">${M.tem||""}</div></div></div>
  <main class="wrap" id="rxm"><div class="done-hero">${mascot("tem","wave")}<h2>Sẵn sàng chưa?</h2><p class="small">Cấp ${lvName("en",P.lv.en)} · ${pool.length} câu · Chọn đáp án đúng nhanh nhất có thể trong 60 giây.${best!==undefined?` Kỷ lục: ${best} câu đúng.`:""}</p></div><button class="btn block" id="rxgo">Bắt đầu</button></main>`;
  document.getElementById("rxgo").onclick=()=>{
    let q=shuffle(pool),k=0,ok=0,n=0,end=Date.now()+60000;const box=document.getElementById("rxm"),lab=document.getElementById("rx");
    const show=()=>{if(k>=q.length){q=shuffle(pool);k=0;}const it=shuffleMcq(q[k]);box.innerHTML=`<div class="card q rxq"><p class="prompt">${it.q}</p><div class="opts">${it.o.map((o,i)=>`<button class="opt" data-rx="${i}" data-a="${it.a}">${o}</button>`).join("")}</div></div><p class="small" style="text-align:center">${ok} đúng / ${n} câu</p>`;};
    const t=setInterval(()=>{const left=Math.max(0,Math.ceil((end-Date.now())/1000));lab.textContent=left+" giây";if(left<=0){clearInterval(t);fin();}},200);
    G={stop:()=>clearInterval(t)};
    box.onclick=e=>{const b=e.target.closest("[data-rx]");if(!b||box.dataset.lock)return;n++;const good=b.dataset.rx===b.dataset.a;if(good){ok++;mood("happy");}else mood("sad");
      b.classList.add(good?"right":"wrong");if(!good)box.querySelector(`[data-rx="${b.dataset.a}"]`).classList.add("right");box.dataset.lock=1;setTimeout(()=>{delete box.dataset.lock;k++;show();},good?250:900);};
    const fin=()=>{const pct=n?Math.round(ok/n*100):0;let rec=false;if(S.best["s:en:phanxa"]===undefined||ok>S.best["s:en:phanxa"]){S.best["s:en:phanxa"]=ok;rec=true;}
      logAct("en","practice","grammar",pct,ok*2+5);G=null;
      box.innerHTML=`<div class="done-hero">${mascot("tem","jump")}<div class="big">${ok} câu</div><h2>${rec?"Kỷ lục mới!":"Hết giờ!"}</h2><p class="small">Đúng ${ok}/${n} câu (${pct}%) · +${ok*2+5} điểm</p></div><button class="btn block" data-rxagain="1">Chơi lại</button><a class="btn ghost block" href="#/en/practice" style="margin-top:10px">Về Luyện tập</a>`;};
    show();
  };
}

/* ---------- Bài kiểm tra đầu vào bắt buộc ---------- */
function renderTestGate(m){
  const Md=MODES[m],vn=Md.vn.replace("Tiếng","tiếng");tabbar.innerHTML="";tabbar.style.display="none";
  app.innerHTML=`<div class="wrap"><div class="mhead"><a class="back" href="#/" aria-label="Trang chào">${I_BACK}</a><div class="mtitle"><span class="mb">${Md.badge}</span>${Md.name}</div><span></span></div>
  <div class="greet">${mascot(Md.mascot,"idle")}<div class="bubble">Chào ${esc(P.name)}! Trước khi học ${vn}, mình làm bài kiểm tra đầu vào nhé.</div></div>
  <div class="card prose"><p><b>Vì sao cần làm?</b> Kết quả giúp chọn cấp độ vừa sức cho phần Luyện tập. Bài làm khoảng 10 đến 15 phút, có câu nghe nên nhớ bật loa.</p>
  <p class="small">Chưa học ${vn} bao giờ thì chọn “Mới bắt đầu”, khỏi phải làm bài.</p></div>
  <a class="btn block" href="test.html?m=${m}">Làm bài kiểm tra ${vn}</a>
  <button class="btn ghost block" data-tskip="${m}" style="margin-top:10px">Mới bắt đầu, học từ đầu luôn</button></div>`;
}

/* ---------- Mã chuyển máy ---------- */
const XF_TAG="KCW1.";
const b64e=u8=>{let s="";for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s);};
const b64d=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function gz(u8,dir){const cs=dir?new CompressionStream("gzip"):new DecompressionStream("gzip");const out=new Response(new Blob([u8]).stream().pipeThrough(cs));return new Uint8Array(await out.arrayBuffer());}
async function makeTransfer(){
  const pack={v:1,p:{id:P.id,name:P.name,pin:P.pin||"",lv:P.lv,test:P.test||{},owner:!!P.owner},s:S,at:Date.now()};
  const raw=new TextEncoder().encode(JSON.stringify(pack));
  if(window.CompressionStream)return XF_TAG+"z"+b64e(await gz(raw,true));
  return XF_TAG+"r"+b64e(raw);
}
async function readTransfer(code){
  code=String(code||"").replace(/\s+/g,"");
  if(!code.startsWith(XF_TAG))throw new Error("Mã không đúng định dạng");
  const kind=code.charAt(XF_TAG.length),body=b64d(code.slice(XF_TAG.length+1));
  const raw=kind==="z"?await gz(body,false):body;
  const pack=JSON.parse(new TextDecoder().decode(raw));
  if(!pack||!pack.p||!pack.s||!pack.s.done)throw new Error("Mã thiếu dữ liệu");
  return pack;
}
function importTransfer(pack){
  const src=pack.p;
  let tgt=src.owner?PROFS.find(x=>x.owner):PROFS.find(x=>!x.owner&&x.id===src.id);
  if(src.pin){const v=prompt("Nhập mã PIN của "+src.name);if(v!==src.pin){toast("Mã PIN chưa đúng");return false;}}
  if(!tgt){tgt={id:src.id,name:src.name,pin:src.pin,lv:src.lv,test:src.test};PROFS.push(tgt);}
  else{tgt.name=src.name;tgt.pin=src.pin;tgt.lv=Object.assign({},tgt.lv,src.lv);tgt.test=Object.assign({},tgt.test||{},src.test||{});}
  const key=tgt.owner?STORE_BASE:STORE_BASE+":"+tgt.id;
  let cur=null;try{cur=JSON.parse(localStorage.getItem(key));}catch(e){}
  if(!cur||!cur.done)cur=blank();else cur=Object.assign(blank(),cur);
  if(cur.cur!==CUR)resetCur(cur);
  const merged=Sync.merge(cur,pack.s);merged.updated=Date.now();
  try{localStorage.setItem(key,JSON.stringify(merged));}catch(e){toast("Máy hết chỗ lưu");return false;}
  P=tgt;saveProfiles();return true;
}
function renderTransfer(sub){
  const head=t=>`<div class="mhead"><a class="back" href="#/profiles">${I_BACK}</a><div class="mtitle">${t}</div><span></span></div>`;
  if(sub==="export"){
    app.innerHTML=`<div class="wrap">${head("Chuyển sang máy khác")}
    <div class="card prose"><p>Mã này chứa toàn bộ tiến độ của <b>${esc(P.name)}</b> (ID ${esc(P.id)}).</p>
    <ol class="steps"><li>Bấm <b>Sao chép mã</b> hoặc <b>Gửi mã</b> (qua Zalo, Messenger, email cho chính mình).</li><li>Trên máy mới, mở Kim Cun world, vào <b>Đổi hồ sơ</b>, chọn <b>Nhập mã từ máy khác</b>.</li><li>Dán mã và bấm <b>Nhập</b>.</li></ol>
    <p class="small">Mã chỉ chụp lại tiến độ tại lúc này. Học tiếp ở máy nào thì lần sau chuyển mã từ máy đó.</p></div>
    <textarea class="field xfcode" id="xfout" readonly rows="5">Đang tạo mã…</textarea>
    <div class="btns"><button class="btn" data-xf="copy">Sao chép mã</button>${navigator.share?`<button class="btn ghost" data-xf="share">Gửi mã</button>`:""}</div></div>`;
    makeTransfer().then(c=>{const t=document.getElementById("xfout");if(t)t.value=c;}).catch(()=>{const t=document.getElementById("xfout");if(t)t.value="Chưa tạo được mã trên trình duyệt này.";});
    return;
  }
  app.innerHTML=`<div class="wrap">${head("Nhập mã từ máy khác")}
  <div class="card prose"><p>Dán mã chuyển máy vào ô dưới. Nếu hồ sơ đã có trên máy này, tiến độ sẽ được gộp lại, không mất phần đã học.</p></div>
  <textarea class="field xfcode" id="xfin" rows="5" placeholder="Dán mã bắt đầu bằng KCW1."></textarea>
  <button class="btn block" data-xf="import">Nhập</button></div>`;
}

/* ---------- Hồ sơ ---------- */
function renderProfiles(sub){
  if(sub==="export"||sub==="import")return renderTransfer(sub);
  if(sub==="new"){
    app.innerHTML=`<div class="wrap"><div class="mhead"><a class="back" href="#/profiles">${I_BACK}</a><div class="mtitle">Thêm người học</div><span></span></div>
    <div class="card"><label class="flab">Tên hiển thị</label><input class="field" id="pn" placeholder="Ví dụ: Lan" maxlength="20">
    <label class="flab">Mã ID (chữ và số, không dấu)</label><input class="field" id="pid" placeholder="Ví dụ: LAN01" maxlength="12" style="text-transform:uppercase">
    <label class="flab">Mã PIN 4 số (để trống nếu không cần)</label><input class="field" id="ppin" inputmode="numeric" maxlength="4" placeholder="••••">
    <p class="small">Cấp độ từng môn sẽ được chọn qua bài kiểm tra đầu vào khi vào học môn đó lần đầu.</p>
    <button class="btn block" data-pcreate="1">Tạo hồ sơ và bắt đầu</button></div></div>`;return;
  }
  app.innerHTML=`<div class="wrap"><div class="mhead"><a class="back" href="#/">${I_BACK}</a><div class="mtitle">Ai đang học?</div><span></span></div>
  ${PROFS.map(x=>`<div class="card prow pcard ${x.id===P.id?"cur":""}"><span class="pic">${x.owner?"👑":"👤"}</span><div class="meta"><b>${esc(x.name)}</b><div class="small">ID ${esc(x.id)} · ${LK.filter(k=>x.lv[k]).map(k=>lvName(k,x.lv[k])).join(" · ")}${x.pin?" · có PIN":""}</div></div>${x.id===P.id?'<span class="pill ok">Đang học</span>':`<button class="btn sm" data-puse="${esc(x.id)}">Vào học</button>`}${!x.owner&&x.id!==P.id?`<button class="btn ghost sm" data-pdel="${esc(x.id)}">Xóa</button>`:""}</div>`).join("")}
  <a class="btn block" href="#/profiles/new" style="margin-top:14px">＋ Thêm người học</a>
  <div class="sec">Đổi máy</div>
  <a class="card prow" href="#/profiles/export"><span class="pic">📤</span><div class="meta"><b>Chuyển hồ sơ ${esc(P.name)} sang máy khác</b><div class="small">Tạo mã chứa tiến độ để dán vào máy mới</div></div><span class="pill">Tạo mã</span></a>
  <a class="card prow" href="#/profiles/import"><span class="pic">📥</span><div class="meta"><b>Nhập mã từ máy khác</b><div class="small">Đưa hồ sơ và tiến độ từ máy cũ sang máy này</div></div><span class="pill">Nhập</span></a>
  <p class="small">Mỗi hồ sơ lưu tiến độ riêng trên thiết bị này. Đổi máy thì dùng mã chuyển máy ở trên.</p></div>`;
}
function switchProfile(id){
  const x=PROFS.find(p=>p.id===id);if(!x)return;
  if(x.pin){const v=prompt("Nhập mã PIN của "+x.name);if(v!==x.pin){toast("Mã PIN chưa đúng");return;}}
  localStorage.setItem(CURP,x.id);location.hash="#/";location.reload();
}

/* ---------- Sổ tay ---------- */
function renderNotes(m){
  const v=learnedVocab(m),tts=MODES[m].tts,mist=Object.values(S.mist).filter(x=>x.mode===m&&!x.fixed);
  app.innerHTML=`<div class="wrap">${modeHeader(m,"Sổ tay")}
  <a class="card prow" href="#/${m}/mistakes"><span class="pic">🩹</span><div class="meta"><b>Sổ lỗi sai</b><div class="small">${mist.length} câu chưa sửa · tự động ghi lại mọi câu làm sai lần đầu</div></div><span class="pill">Ôn ngay</span></a>
  <div class="sec">Từ đã học (${v.length})</div>
  <input class="field" id="nsearch" placeholder="Tìm từ hoặc nghĩa">
  <div id="nlist">${v.length?v.map(x=>{const k=m+":"+x.id,b=(S.srs[k]||{}).box||0;return `<div class="card nrow" data-s="${esc((x.w||x.h)+" "+x.vi+" "+(x.py||""))}"><div class="meta"><b class="${m==="zh"?"zh nz":m==="ko"?"ko":""}">${x.w||x.h}</b> <span class="ipa">${x.ipa||x.py}</span><div class="small">${x.vi} · Ngày ${x.lesson}</div></div><span class="lvl l${b}">${b>=3?"Đã thuộc":b?"Đang nhớ":"Mới"}</span>${sayBtn(x.w||x.h,tts,true)}</div>`;}).join(""):'<p class="small">Học xong bài đầu tiên là từ sẽ hiện ở đây.</p>'}</div></div>`;
  const inp=document.getElementById("nsearch");inp.oninput=()=>{const q=inp.value.toLowerCase();document.querySelectorAll(".nrow").forEach(r=>r.style.display=r.dataset.s.toLowerCase().includes(q)?"":"none");};
}

/* ---------- Tiến độ ---------- */
const SKILL={en:[["listening","🎧","Nghe"],["reading","📖","Đọc"],["writing","✍️","Viết"],["speaking","🎙️","Nói"],["grammar","⚡","Ngữ pháp"],["vocab","📚","Từ vựng"]],zh:[["hanzi","字","Mặt chữ"],["grammar","🧩","Mẫu câu"],["listening","🎧","Nghe"],["speaking","🎙️","Nói"],["reading","📖","Đọc"]],ko:[["hangul","한","Chữ Hangul"],["vocab","📚","Từ vựng"],["listening","🎧","Nghe"],["speaking","🎙️","Nói"]]};
function band(p){return p>=95?"8.5":p>=88?"8.0":p>=80?"7.5":p>=72?"7.0":p>=63?"6.5":p>=55?"6.0":p>=45?"5.5":"5.0";}
function spark(vals){if(vals.length<2)return "";const w=120,h=32,mx=100;const pts=vals.map((v,i)=>`${(i/(vals.length-1)*w).toFixed(1)},${(h-v/mx*h).toFixed(1)}`).join(" ");return `<svg class="spark" viewBox="0 0 ${w} ${h}"><polyline points="${pts}"/></svg>`;}
function renderProgress(m){
  const logs=S.log.filter(x=>x.mode===m),s=streakOf(m),t=today();
  let cal="";for(let i=27;i>=0;i--){const d=addDays(t,-i),n=logs.filter(x=>x.date===d&&x.kind!=="game").length;cal+=`<i class="c${Math.min(3,n)}" title="${dmy(d)}"></i>`;}
  const skills=SKILL[m].map(([k,ic,name])=>{const v=logs.filter(x=>x.skill===k).map(x=>x.score);const last=v.slice(-5),avg=last.length?Math.round(last.reduce((a,b)=>a+b,0)/last.length):null;
    return `<div class="card skrow"><span class="pic ${ic==="字"?"zh":ic==="한"?"ko":""}">${ic}</span><div class="meta"><b>${name}</b><div class="small">${v.length} lượt${avg!==null?` · TB 5 lượt gần nhất ${avg}%`:""}${avg!==null&&m==="en"&&(k==="listening"||k==="reading")?` · band ước tính ${band(avg)}`:""}</div><div class="sbar"><i style="width:${avg||0}%"></i></div></div>${spark(v.slice(-10))}</div>`;}).join("");
  const redo=logs.filter(x=>(x.kind==="practice"||x.kind==="skill")&&x.score<50).slice(-6).reverse();
  app.innerHTML=`<div class="wrap">${modeHeader(m,"Tiến độ")}
  <div class="stats"><div class="stc"><b>🔥 ${s.cur}</b><span>Chuỗi hiện tại</span></div><div class="stc"><b>${s.best}</b><span>Kỷ lục chuỗi</span></div><div class="stc"><b>${xpOf(m).toLocaleString("vi-VN")}</b><span>Điểm ${MODES[m].name}</span></div></div>
  <div class="sec">28 ngày gần nhất</div><div class="card"><div class="cal">${cal}</div></div>
  <div class="sec">Từng kỹ năng</div>${skills}
  <p class="small">Band ước tính chỉ là tham khảo sơ bộ dựa trên % đúng.</p>
  <div class="sec">Cần làm lại (dưới 50%)</div>${redo.length?redo.map(x=>`<div class="card srow2"><span>${dmy(x.date)} · ${(SKILL[m].find(s=>s[0]===x.skill)||[0,0,x.skill])[2]}</span><b class="bad-t">${x.score}%</b></div>`).join(""):'<p class="small">Chưa có phần nào dưới 50%.</p>'}
  </div>`;
}

/* ---------- Lộ trình ---------- */
function renderRoadmap(m){
  const Md=MODES[m];
  const rows=Md.plan.map(p=>{const d=S.done[m][p.day],has=Md.lessons.find(x=>x.day===p.day);return `<${d?"a":"div"} class="dl ${d?"done":""}" ${d?`href="#/${m}/learn/${p.day}"`:""}><span class="n">${p.day}</span><span class="tt"><span class="${m==="zh"?"zh":""}">${p.title}</span>${p.vi?` · ${p.vi}`:""}<br><span class="small">${p.book}</span></span>${d?`<span class="pill ok">${isSkip(d)?"Đã vượt":S.score[m+":"+p.day]!==undefined?S.score[m+":"+p.day]+"%":"Đã học"}</span>`:has?"":'<span class="pill lock">Đang soạn</span>'}</${d?"a":"div"}>`;}).join("");
  app.innerHTML=`<div class="wrap">${modeHeader(m,"Lộ trình")}${weekTestCard(m)}<p class="small">${m==="ko"?"Theo giáo trình Tiếng Hàn tổng hợp dành cho người Việt Nam, Sơ cấp 1. Tuần 1 học bảng chữ Hangul và phát âm, từ tuần 2 vào Bài 1. Mỗi ngày 5 từ, khoảng 15 phút, có phiên âm Latin để đối chiếu.":m==="en"?"Học lại từ nền tảng: phát âm và ngữ pháp cơ bản, đối chiếu Essential Grammar in Use. Mỗi ngày 6 từ, khoảng 20 phút. Hết 30 ngày chuyển sang tiền trung cấp, sau đó vào sách Achieve IELTS.":"Học lại từ HSK1: pinyin, thanh điệu, bộ thủ và 3 chữ Hán mỗi ngày, khoảng 15 phút. Hết HSK1 sang HSK2, sau đó vào sách Luyện nói cấp tốc."}</p><div class="card">${rows}</div><a class="btn ghost block" href="test.html?m=${m}" style="margin-top:14px">Làm lại bài kiểm tra đầu vào</a></div>`;
}

/* ---------- Phiên dịch ---------- */
const TR_PAIRS=[["vi","en","Việt → Anh"],["en","vi","Anh → Việt"],["vi","zh","Việt → Trung"],["zh","vi","Trung → Việt"],["en","zh","Anh → Trung"],["zh","en","Trung → Anh"]];
const TR_CODE={google:{vi:"vi",en:"en",zh:"zh-CN"},papago:{vi:"vi",en:"en",zh:"zh-CN"}};
const plain=t=>String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/đ/g,"d").replace(/ü/g,"u").trim();
function trWords(){
  const out=[],seen=new Set(),add=(lang,w,ph,vi,day)=>{const k=lang+"|"+w;if(seen.has(k))return;seen.add(k);out.push({lang,w,ph,vi,day,learned:day&&S.done[lang]&&S.done[lang][day]});};
  MODES.en.lessons.forEach(l=>(l.vocab||[]).forEach(v=>add("en",v.w,v.ipa,v.vi,l.day)));
  MODES.zh.lessons.forEach(l=>(l.vocab||[]).forEach(v=>add("zh",v.h,v.py,v.vi,l.day)));
  (window.EN_POOL||[]).forEach(v=>add("en",v.w,v.ipa,v.vi,0));
  (window.ZH_POOL||[]).forEach(v=>add("zh",v.h,v.py,v.vi,0));
  return out;
}
function renderTranslate(){
  let pi=0;try{pi=+(localStorage.getItem("kc-tr-pair")||0)||0;}catch(e){}
  app.innerHTML=`<div class="wrap"><div class="mhead"><a class="back" href="#/">${I_BACK}</a><div class="mtitle">🌐 Phiên dịch</div><span></span></div>
  <div class="sec">Dịch câu</div>
  <div class="card">
    <div class="trpairs">${TR_PAIRS.map((x,i)=>`<button class="lvc ${i===pi?"on":""}" data-trp="${i}">${x[2]}</button>`).join("")}</div>
    <textarea class="field area trin" id="trin" placeholder="Gõ hoặc dán câu cần dịch, có thể viết tay bằng bút trên iPad"></textarea>
    <div class="btns">${gemKey()?`<button class="btn" data-tr="gem">✨ Dịch ngay</button>`:""}<button class="btn ghost mic" ${gemKey()?`data-rec="main"`:`data-tr="mic"`}>🎙️ Nói</button><button class="btn ghost" data-tr="say">${I_SAY}<span>Nghe</span></button></div>
    <div id="trout"></div>
    <div class="btns"><button class="btn ghost sm" data-tr="google">Mở Google Dịch</button><button class="btn ghost sm" data-tr="papago">Mở Papago</button></div>
    ${gemKey()?`<p class="small">✨ Dịch ngay dùng Gemini, kết quả hiện ngay bên dưới. Không dán hợp đồng, số tài khoản hay thông tin nhạy cảm.</p>`:`<div class="banner"><span>Muốn dịch ngay trong web và dùng chế độ hội thoại, thêm khoá Gemini miễn phí trong Cài đặt.</span><a href="#/settings">Thêm khoá</a></div>`}
  </div>
  ${gemKey()?`<div class="sec">Hội thoại trực tiếp</div>
  <div class="card">
    <p class="small">Bấm giữ nút của người đang nói, thả tay ra là máy dịch và đọc to cho người kia nghe. Hoặc bấm một lần để bắt đầu, bấm lần nữa để dừng. Nói nhầm thứ tiếng máy vẫn tự nhận ra.</p>
    <div class="seg trfor">${[["zh","Khách nói tiếng Trung"],["en","Khách nói tiếng Anh"]].map(([k,t])=>`<button class="${trFor()===k?"on":""}" data-trfor="${k}">${t}</button>`).join("")}</div>
    <div class="trtalk"><button class="btn mic" data-rec="vi">🎙️ Tôi nói tiếng Việt</button><button class="btn ghost mic" data-rec="${trFor()}">🎙️ Khách nói ${trFor()==="zh"?"tiếng Trung":"tiếng Anh"}</button></div>
    <div id="trlog">${(L_TALK||[]).map(talkHtml).join("")}</div>
  </div>`:""}
  ${(S.trSaved||[]).length?`<div class="sec">Câu đã lưu (${S.trSaved.length})</div><div id="trsaved">${S.trSaved.slice().reverse().map((x,i)=>`<div class="card nrow"><div class="meta"><b class="${x.tl==="zh"?"zh":""}">${esc(x.out)}</b>${x.read?` <span class="ipa">${esc(x.read)}</span>`:""}<div class="small">${esc(x.src)}</div></div>${sayBtn(x.out,TR_TTS[x.tl],true)}<button class="btn ghost sm" data-trdel="${S.trSaved.length-1-i}">Xóa</button></div>`).join("")}</div>`:""}
  <div class="sec">Tra nhanh từ đã học</div>
  <input class="field" id="trq" placeholder="Gõ tiếng Việt, tiếng Anh, chữ Hán hoặc pinyin, ví dụ: sữa, coffee, 朋友, pengyou" autocomplete="off">
  <div id="trres"><p class="small">Tra trong từ vựng các bài tiếng Anh, tiếng Trung và kho từ của web. Không cần mạng.</p></div>
  </div>`;
  const q=document.getElementById("trq"),res=document.getElementById("trres"),all=trWords();
  q.oninput=()=>{const t=plain(q.value);if(!t){res.innerHTML='<p class="small">Gõ từ cần tra.</p>';return;}
    const tn=t.replace(/\s/g,""),score=x=>{const v=plain(x.vi),w=plain(x.w),ph=plain(x.ph).replace(/[\s\/ˈˌ]/g,"");
      if(w===t||v===t||ph===tn||v.split(/[,;()]\s*/).includes(t))return 0;if(w.startsWith(t)||ph.startsWith(tn)||(" "+v).includes(" "+t))return 1;if(v.includes(t)||w.includes(t)||ph.includes(tn))return 2;return 9;};
    const hit=all.map(x=>[score(x),x]).filter(a=>a[0]<9).sort((a,b)=>a[0]-b[0]||(b[1].learned?1:0)-(a[1].learned?1:0)).map(a=>a[1]).slice(0,30);
    res.innerHTML=hit.length?hit.map(x=>`<div class="card nrow"><div class="meta"><span class="pill sm">${x.lang==="en"?"EN":"中"}</span> <b class="${x.lang==="zh"?"zh nz":""}">${esc(x.w)}</b> <span class="ipa">${esc(x.ph||"")}</span><div class="small">${esc(x.vi)}${x.day?` · ${x.learned?"Đã học":"Bài"} ngày ${x.day}`:" · Kho từ"}</div></div>${sayBtn(x.w,TTS[x.lang],true)}</div>`).join(""):`<p class="small">Chưa có từ này trong web. Thử dịch ở phần Dịch câu phía trên.</p>`;};
}
/* ---------- Dịch ngay bằng Gemini ---------- */
const TR_NAME={vi:"Vietnamese",en:"English",zh:"Simplified Chinese"},TR_VN={vi:"tiếng Việt",en:"tiếng Anh",zh:"tiếng Trung"};
const TR_TTS={vi:"vi-VN",en:"en-US",zh:"zh-CN"},TR_SR={vi:"vi-VN",en:"en-US",zh:"zh-CN"};
const GEM_MODELS=["gemini-3.1-flash-lite","gemini-flash-lite-latest","gemini-3.5-flash-lite","gemini-3.5-flash"];
let L_TALK=[];
const gemKey=()=>{try{return localStorage.getItem("kc-gemini-key")||"";}catch(e){return "";}};
const trFor=()=>{try{return localStorage.getItem("kc-tr-for")||"zh";}catch(e){return "zh";}};
let GEM_LAST="";
async function gemOne(m,key,body,ms){const t0=Date.now();if(/^gemini-3/.test(m)){const o=JSON.parse(body);o.generationConfig.thinkingConfig={thinkingLevel:"minimal"};body=JSON.stringify(o);}
  const ac=window.AbortController?new AbortController():null,tm=ac&&setTimeout(()=>ac.abort(),ms);
  try{const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":key},body,signal:ac&&ac.signal});
    let j={};try{j=await r.json();}catch(e){}
    if(!r.ok){const msg=(j.error&&j.error.message)||("Lỗi "+r.status),er=new Error(msg);er.status=r.status;
      if(r.status===429)er.message="Hết lượt dùng miễn phí, thử lại sau ít phút hoặc ngày mai";
      else if(r.status===400||r.status===403)er.message="Khoá Gemini chưa đúng hoặc chưa được bật: "+msg;
      else if(r.status>=500)er.message="Máy chủ Gemini đang bận, thử lại sau ít phút";
      er.soft=r.status===404||r.status>=500||r.status===429;throw er;}
    GEM_LAST=m.replace("gemini-","")+" "+((Date.now()-t0)/1000).toFixed(1).replace(".",",")+"s";const t=(((j.candidates||[])[0]||{}).content||{}).parts||[];return t.map(x=>x.text||"").join("");}
  catch(e){if(e.name==="AbortError"){const er=new Error("Gemini trả lời quá lâu, thử lại nhé");er.soft=true;throw er;}if(e.soft===undefined)e.soft=true;throw e;}
  finally{if(tm)clearTimeout(tm);}
}
async function gemini(prompt,extra){
  const key=gemKey();if(!key)throw new Error("Chưa có khoá Gemini");
  const body=JSON.stringify({contents:[{role:"user",parts:[...(extra||[]),{text:prompt}]}],generationConfig:{temperature:0.2,responseMimeType:"application/json"}});
  const ms=extra?15000:10000;
  /* gửi song song 2 mô hình, lấy kết quả về trước */
  try{return await Promise.any(GEM_MODELS.slice(0,2).map(m=>gemOne(m,key,body,ms)));}
  catch(agg){const errs=(agg&&agg.errors)||[agg],hard=errs.find(e=>!e.soft);if(hard)throw hard;
    let last=errs[0];for(const m of GEM_MODELS.slice(2)){try{return await gemOne(m,key,body,ms+5000);}catch(e){if(!e.soft)throw e;last=e;}}
    throw last||new Error("Không gọi được Gemini");}
}
async function trGemini(text,a,b){
  const prompt=`You are a professional interpreter for a Vietnamese businesswoman working in food and beverage and marketing.
Translate the text from ${TR_NAME[a]} to ${TR_NAME[b]}. Keep the meaning, tone and politeness natural for everyday conversation.
Return only JSON with these keys:
"translation": the translated text,
"reading": Hanyu Pinyin with tone marks for the Chinese text (the translation if the target is Chinese, otherwise the source if the source is Chinese); empty string if no Chinese is involved,
"note": at most 2 short notes written in Vietnamese about word choice, politeness or a more natural alternative; empty string if nothing useful. Do not use dash characters.
Text: ${JSON.stringify(text)}`;
  const raw=await gemini(prompt);let o;try{o=JSON.parse(raw.replace(/^```json|```$/g,"").trim());}catch(e){o={translation:raw,reading:"",note:""};}
  return {src:text,out:String(o.translation||"").trim(),read:String(o.reading||"").trim(),note:String(o.note||"").trim(),sl:a,tl:b};
}
function trResHtml(x){return `<div class="card trres ok">${x.voice?`<div class="small">🎧 Máy nghe được: ${esc(x.src)}</div>`:""}<div class="trbig ${x.tl==="zh"?"zh":""}">${esc(x.out)}</div>${x.read?`<div class="ipa">${esc(x.read)}</div>`:""}${x.note?`<div class="small trnote">💡 ${esc(x.note)}</div>`:""}
  <div class="btns left">${sayBtn(x.out,TR_TTS[x.tl],false,"Nghe")}<button class="btn ghost sm" data-trsave="1">⭐ Lưu</button><button class="btn ghost sm" data-trcopy="1">Sao chép</button></div></div>`;}
function talkHtml(x){return `<div class="trmsg ${x.sl==="vi"?"me":"them"}"><div class="small">${x.sl==="vi"?"Tôi":"Khách"} · ${esc(x.src)}</div><div class="trbig ${x.tl==="zh"?"zh":""}">${esc(x.out)}</div>${x.read?`<div class="ipa">${esc(x.read)}</div>`:""}${sayBtn(x.out,TR_TTS[x.tl],true)}</div>`;}
let trLast=null,trRec=null,REC=null;
/* Ghi âm rồi gửi Gemini nghe và dịch */
function wavB64(d,rate){const n=d.length,b=new ArrayBuffer(44+n*2),v=new DataView(b);const w=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i));};
  w(0,"RIFF");v.setUint32(4,36+n*2,true);w(8,"WAVE");w(12,"fmt ");v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,"data");v.setUint32(40,n*2,true);
  let pk=0;for(let i=0;i<n;i++)pk=Math.max(pk,Math.abs(d[i]));const g=pk>0.02&&pk<0.5?0.5/pk:1;
  for(let i=0;i<n;i++){const x=Math.max(-1,Math.min(1,d[i]*g));v.setInt16(44+i*2,x<0?x*0x8000:x*0x7fff,true);}
  const u=new Uint8Array(b);let s="";for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(s);}
async function toWav16k(blob){
  const buf=await blob.arrayBuffer(),OAC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
  const ab=await new Promise((res,rej)=>{const p=new OAC(1,1,16000).decodeAudioData(buf,res,rej);if(p&&p.then)p.then(res,rej);});
  const rate=16000,len=Math.max(1,Math.ceil(ab.duration*rate)),off=new OAC(1,len,rate),src=off.createBufferSource();src.buffer=ab;src.connect(off.destination);src.start(0);
  const out=await new Promise(res=>{off.oncomplete=e=>res(e.renderedBuffer);const p=off.startRendering();if(p&&p.then)p.then(res);});
  return {b64:wavB64(out.getChannelData(0),rate),sec:ab.duration};
}
async function recStart(btn,onDone){
  let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}});}
  catch(e){toast("Cho phép web dùng micro để nói nhé. iPhone: Cài đặt, Safari, Micro, chọn Cho phép.");return;}
  try{speechSynthesis.cancel();}catch(e){}
  const mr=new MediaRecorder(stream),chunks=[],old=btn.innerHTML;mr.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data);};
  btn.classList.add("live");btn.innerHTML="🔴 Đang nghe… thả tay hoặc bấm để dịch";
  const r={mr,btn,t0:Date.now(),timer:setTimeout(recStop,60000)};REC=r;
  mr.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());clearTimeout(r.timer);btn.classList.remove("live");btn.innerHTML=old;REC=null;
    if(Date.now()-r.t0<700){toast("Nói lâu hơn một chút nhé");return;}
    try{onDone(await toWav16k(new Blob(chunks,{type:mr.mimeType||"audio/mp4"})));}catch(e){toast("Chưa xử lý được đoạn ghi âm, thử lại nhé");}};
  mr.start();
}
function recStop(){if(REC&&REC.mr.state!=="inactive")REC.mr.stop();}
async function trAudio(wav,a,b){
  const prompt=`You are an interpreter for a Vietnamese businesswoman working in food and beverage and marketing. Listen to the audio.
The speaker most likely speaks ${TR_NAME[a]}, but may speak ${TR_NAME[b]} instead or mix in some English words.
Return only JSON with these keys:
"heard": an exact transcription of what was said, in the language it was spoken, with correct Vietnamese diacritics or Chinese characters; empty string if there is no clear speech,
"lang": the main spoken language code, one of "vi","en","zh",
"target": "${b}" if lang is not "${b}", otherwise "${a}",
"translation": the heard text translated into the target language, natural and polite for everyday conversation,
"reading": Hanyu Pinyin with tone marks for whichever side is Chinese (the translation if the target is zh, otherwise the heard text if it is zh); empty string if no Chinese,
"note": always an empty string.`;
  const raw=await gemini(prompt,[{inlineData:{mimeType:"audio/wav",data:wav.b64}}]);let o;try{o=JSON.parse(raw.replace(/^```json|```$/g,"").trim());}catch(e){throw new Error("Gemini trả về kết quả lạ, thử lại nhé");}
  const heard=String(o.heard||"").trim();if(!heard)throw new Error("Chưa nghe rõ tiếng nói, nói gần micro hơn và thử lại nhé");
  const sl=TR_NAME[o.lang]?o.lang:a,tl=TR_NAME[o.target]&&o.target!==sl?o.target:(sl===b?a:b);
  return {src:heard,out:String(o.translation||"").trim(),read:String(o.reading||"").trim(),note:String(o.note||"").trim(),sl,tl,voice:1};
}
function tick(el){const t0=Date.now(),iv=setInterval(()=>{const w=el.querySelector(".wsec");if(!w||!document.body.contains(w)){clearInterval(iv);return;}w.textContent=Math.round((Date.now()-t0)/1000)+" giây";},1000);}
async function recDone(kind,wav){const T0=Date.now(),tm=()=>`<div class="small tmr">⏱ Tổng ${((Date.now()-T0)/1000).toFixed(1).replace(".",",")}s · Gemini ${GEM_LAST} · âm thanh ${wav.sec.toFixed(1).replace(".",",")}s</div>`;
  if(kind==="main"){const [a,b]=trPair(),box=document.getElementById("trout");box.innerHTML=`<p class="small">⏳ Đang nghe và dịch… <span class="wsec"></span></p>`;tick(box);
    try{const x=await trAudio(wav,a,b);trLast=x;document.getElementById("trin").value=x.src;box.innerHTML=trResHtml(x)+tm();speak(x.out,TR_TTS[x.tl]);}
    catch(e){box.innerHTML=`<div class="fb no"><b>Chưa dịch được.</b> ${esc(e.message)}</div>`;}return;}
  const a=kind,b=a==="vi"?trFor():"vi",log=document.getElementById("trlog"),tmp=document.createElement("div");tmp.innerHTML=`<p class="small">⏳ Đang nghe và dịch… <span class="wsec"></span></p>`;log.prepend(tmp);tick(tmp);
  try{const x=await trAudio(wav,a,b);L_TALK.unshift(x);L_TALK=L_TALK.slice(0,20);tmp.outerHTML=talkHtml(x).replace(/<\/div>$/,tm()+"</div>");speak(x.out,TR_TTS[x.tl]);}
  catch(e){tmp.innerHTML=`<div class="fb no">${esc(e.message)}</div>`;}
}
let recPress=null;
document.addEventListener("pointerdown",e=>{const b=e.target.closest("[data-rec]");if(!b)return;e.preventDefault();
  if(REC){recStop();recPress=null;return;}
  if(!window.MediaRecorder||!navigator.mediaDevices){toast("Máy này chưa ghi âm được, dùng Safari bản mới hoặc Chrome nhé");return;}
  recPress={t:Date.now()};recStart(b,w=>recDone(b.dataset.rec,w));});
document.addEventListener("pointerup",()=>{if(recPress&&Date.now()-recPress.t>600&&REC)recStop();recPress=null;});
document.addEventListener("pointercancel",()=>{if(recPress&&REC)recStop();recPress=null;});
async function trRun(text,a,b,box){
  box.innerHTML=`<p class="small">⏳ Đang dịch…</p>`;
  try{const x=await trGemini(text,a,b);if(!x.out)throw new Error("Không có kết quả");trLast=x;box.innerHTML=trResHtml(x);return x;}
  catch(e){box.innerHTML=`<div class="fb no"><b>Chưa dịch được.</b> ${esc(e.message)}<div class="small">Có thể dùng nút Mở Google Dịch hoặc Mở Papago bên dưới.</div></div>`;return null;}
}
function listen(lang,btn,cb){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){toast("Trình duyệt này chưa nghe được giọng nói. iPhone, iPad dùng Safari; máy tính dùng Chrome.");return;}
  if(trRec){try{trRec.stop();}catch(e){}trRec=null;return;}
  const r=new SR();r.lang=lang;r.interimResults=false;r.maxAlternatives=1;trRec=r;
  const old=btn.innerHTML;btn.classList.add("live");btn.innerHTML="🔴 Đang nghe… bấm để dừng";
  r.onresult=e=>{const t=(e.results[0]&&e.results[0][0]&&e.results[0][0].transcript)||"";if(t)cb(t);};
  r.onerror=e=>toast(e.error==="not-allowed"||e.error==="service-not-allowed"?"Cho phép web dùng micro để nói nhé":e.error==="no-speech"?"Chưa nghe thấy gì, bấm nói lại nhé":"Chưa nghe rõ, nói lại nhé");
  r.onend=()=>{trRec=null;btn.classList.remove("live");btn.innerHTML=old;};
  try{r.start();}catch(e){trRec=null;btn.classList.remove("live");btn.innerHTML=old;}
}
function trPair(){let pi=0;try{pi=+(localStorage.getItem("kc-tr-pair")||0)||0;}catch(e){}return TR_PAIRS[pi]||TR_PAIRS[0];}
function trOpen(kind){
  if(kind==="mic"){const [a]=trPair(),btn=document.querySelector('[data-tr="mic"]');listen(TR_SR[a],btn,t=>{document.getElementById("trin").value=t;if(gemKey())trOpen("gem");});return;}
  if(kind==="gem"){const t=(document.getElementById("trin").value||"").trim();if(!t){toast("Gõ hoặc nói câu cần dịch trước nhé");return;}const [a,b]=trPair();trRun(t,a,b,document.getElementById("trout"));return;}
  const t=(document.getElementById("trin").value||"").trim();if(!t){toast("Gõ câu cần dịch trước nhé");return;}
  let pi=0;try{pi=+(localStorage.getItem("kc-tr-pair")||0)||0;}catch(e){}
  const [a,b]=TR_PAIRS[pi],c=TR_CODE[kind];
  if(kind==="say"){speak(t,TR_TTS[a]||"vi-VN");return;}
  const url=kind==="google"?`https://translate.google.com/?sl=${c[a]}&tl=${c[b]}&text=${encodeURIComponent(t)}&op=translate`:`https://papago.naver.com/?sk=${c[a]}&tk=${c[b]}&st=${encodeURIComponent(t)}`;
  window.open(url,"_blank","noopener");
}

/* ---------- Cài đặt ---------- */
function renderSettings(){
  const c=syncCfg(),on=Sync.on(),last=Sync.last||(c.lastOk?"Lần đồng bộ gần nhất: "+new Date(c.lastOk).toLocaleString("vi-VN"):"");
  app.innerHTML=`<div class="wrap"><div class="mhead"><a class="back" href="#/">${I_BACK}</a><div class="mtitle">Cài đặt</div><span></span></div>
  ${P.owner?"":`<div class="card small" style="margin-top:10px">Hồ sơ <b>${esc(P.name)}</b> lưu tiến độ trên thiết bị này. Đổi sang máy khác thì dùng <a href="#/profiles/export">mã chuyển máy</a>.</div>`}
  <div style="${P.owner?"":"display:none"}"><div class="sec">Đồng bộ giữa các thiết bị</div><div class="card"><div class="status ${on?"on":""}"><i></i>${on?"Đang bật đồng bộ":"Chưa bật đồng bộ"}</div>${last?`<p class="small">${last}</p>`:""}
    ${on?`<div class="btns left"><button class="btn" data-set="sync">Đồng bộ ngay</button><button class="btn ghost" data-set="off">Tắt trên máy này</button></div>`:`
    <p class="small">Tiến độ được lưu vào một ghi chú bí mật (Gist) trong tài khoản GitHub của KC. Mỗi thiết bị dán mã truy cập một lần.</p>
    <ol class="steps"><li>Mở <a href="https://github.com/settings/tokens/new?scopes=gist&description=Kim%20Cun%20world" target="_blank" rel="noopener">trang tạo mã truy cập</a> (đã đăng nhập tài khoản Kimcunworld).</li><li>Expiration chọn thời hạn KC muốn, chỉ tick quyền <b>gist</b>.</li><li>Bấm Generate token, sao chép mã bắt đầu bằng ghp_ và dán vào ô dưới đây.</li><li>Trên iPad và điện thoại, dán lại đúng mã đó một lần.</li></ol>
    <input class="field" id="tok" type="password" placeholder="Dán mã truy cập vào đây" autocomplete="off"><button class="btn block" data-set="connect">Bật đồng bộ</button>`}</div></div>
  <div class="sec">Hồ sơ</div><a class="card prow" href="#/profiles"><span class="pic">👤</span><div class="meta"><b>${esc(P.name)} · ID ${esc(P.id)}</b><div class="small">Cấp độ: ${LK.filter(k=>P.lv[k]).map(k=>lvName(k,P.lv[k])).join(" · ")}</div></div><span class="pill">Đổi</span></a>
  <div class="sec">Phiên dịch bằng Gemini</div><div class="card">${gemKey()?`<div class="status on"><i></i>Đã có khoá trên máy này</div><p class="small">Khoá chỉ lưu trong trình duyệt của máy này, không đồng bộ, không gửi lên GitHub.</p><div class="btns left"><a class="btn" href="#/dich">Mở Phiên dịch</a><button class="btn ghost" data-gemk="del">Xóa khoá</button></div>`:`
    <p class="small">Khoá miễn phí của Google giúp dịch ngay trong web và nói chuyện trực tiếp. Khoá chỉ lưu trong trình duyệt của máy này.</p>
    <ol class="steps"><li>Mở <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Google AI Studio</a>, đăng nhập bằng Gmail.</li><li>Bấm <b>Create API key</b> (Tạo khoá API), chọn dự án có sẵn hoặc tạo mới.</li><li>Bấm <b>Copier la clé</b> hoặc Copy key để sao chép khoá, dán vào ô dưới đây.</li><li>Trên iPhone, iPad cũng dán lại khoá đó một lần.</li></ol>
    <input class="field" id="gemk" type="password" placeholder="Dán khoá Gemini vào đây" autocomplete="off"><button class="btn block" data-gemk="save">Lưu và thử khoá</button>`}</div>
  <div class="sec">Tốc độ đọc to</div><div class="seg">${[0.75,1,1.25].map(r=>`<button class="${speakRate===r?"on":""}" data-rate="${r}">${r}x</button>`).join("")}</div>
  <div class="sec">Viết tay bằng bút trên iPad</div><div class="card prose small"><p>Vào Cài đặt của iPad, mục Apple Pencil, bật <b>Scribble</b> (Viết tay). Muốn viết tay chữ Hán vào ô, thêm bàn phím Tiếng Trung giản thể trong Cài đặt, Bàn phím.</p></div>
  <div class="sec">Cài lên màn hình chính</div><div class="card prose small"><p><b>iPhone, iPad:</b> mở bằng Safari, bấm Chia sẻ, chọn “Thêm vào MH chính”.</p><p><b>Máy tính:</b> mở bằng Chrome, bấm biểu tượng cài đặt ở cuối thanh địa chỉ.</p></div>
  </div>`;
}

/* ---------- Sự kiện ---------- */
document.addEventListener("click",async e=>{
  const vs=e.target.closest("[data-vbslow]");if(vs){const r=speakRate;speakRate=0.6;speak(decodeURIComponent(vs.dataset.slow),vs.dataset.vbslow);speakRate=r;return;}
  const vb=e.target.closest("[data-vb]");if(vb&&MODE){const k=vb.dataset.vb;if(k==="submit")vbSubmit(MODE);else if(k==="swap"){try{localStorage.removeItem(VBK(MODE));}catch(err){}openVietBai(MODE,"new");}else if(k==="again")openVietBai(MODE,"again");return;}
  const say=e.target.closest("[data-say]");if(say){speak(decodeURIComponent(say.dataset.say),say.dataset.lang);return;}
  const sl=e.target.closest("[data-slow]");if(sl&&L){const r=speakRate;speakRate=0.65;speak(decodeURIComponent(sl.dataset.slow),MODES[L.lang].tts);speakRate=r;return;}
  if(e.target.id==="shide"&&L){const sst=L.steps[L.idx];sst.st.hide=e.target.checked;document.querySelectorAll(".shd").forEach(c=>c.classList.toggle("hid",sst.st.hide));return;}
  const ins=e.target.closest("[data-ins]");if(ins&&L){const ta=document.getElementById("wr");if(ta){const t=decodeURIComponent(ins.dataset.ins),a=ta.selectionStart??ta.value.length,b=ta.selectionEnd??a;const pre=ta.value.slice(0,a),sp=pre&&!/\s$/.test(pre)?" ":"";ta.value=pre+sp+t+ta.value.slice(b);const pos=(pre+sp+t).length;ta.focus();ta.setSelectionRange(pos,pos);ta.dispatchEvent(new Event("input"));}return;}
  if(e.target.closest("[data-wcheck]")&&L){const s=L.steps[L.idx],ta=document.getElementById("wr");s.st.text=ta.value;s.st.fb=quickCheck(s,ta.value);document.getElementById("wfb").innerHTML=s.st.fb;mood(s.st.fb.includes("Bài ổn")?"happy":"sad");return;}
  if(e.target.closest("[data-wpeek]")&&L){const s=L.steps[L.idx];s.st.peek=true;const ta=document.getElementById("wr");if(ta)s.st.text=ta.value;rerenderDrill();toast("Đọc bài mẫu, rồi thử viết lại bằng lời của KC nhé");return;}
  const lvb=e.target.closest("[data-lv]");if(lvb&&MODE){P.lv[MODE]=+lvb.dataset.lv;saveProfiles();renderPractice(MODE);toast("Đã chọn cấp "+lvName(MODE,P.lv[MODE]));return;}
  if(L&&handleXS(e))return;
  const rp=e.target.closest("[data-replay]");if(rp){openGame(MODE,rp.dataset.replay);return;}
  const rt=e.target.closest("[data-rate]");if(rt){speakRate=+rt.dataset.rate;try{localStorage.setItem("kc-rate",speakRate);}catch(x){}renderSettings();return;}
  if(e.target.id==="next"&&L){stopAll();if(L.timer)clearInterval(L.timer);L.idx=Math.min(L.idx+1,L.steps.length-1);render();window.scrollTo(0,0);return;}
  if(L){
    const s=L.steps[L.idx],st=s.st;
    const mc=e.target.closest("[data-mcq]");if(mc&&!st.fb){const it=st.items[st.cur],v=+mc.dataset.mcq;answer(v===it.a,v);return;}
    const ck=e.target.closest("[data-check]");if(ck){if(ck.dataset.check==="text")checkText();else{const it=st.items[st.cur],val=st.sel.map(ti=>it.tiles[ti].w).join(it.zh?"":" ");answer(isRight(it,val),val);}return;}
    const sel=e.target.closest("[data-sel]");if(sel){st.sel.push(+sel.dataset.sel);rerenderDrill();return;}
    const uns=e.target.closest("[data-unsel]");if(uns){st.sel.splice(+uns.dataset.unsel,1);rerenderDrill();return;}
    if(e.target.closest("[data-nextq]")){nextQ();return;}
    if(e.target.closest("[data-redo]")){redo();return;}
    const tn=e.target.closest("[data-tone]");if(tn){const i=document.getElementById("ans");i.value+=tn.dataset.tone;i.focus();return;}
    if(e.target.closest("[data-hzhint]")&&writer){writer.showOutline();setTimeout(()=>writer&&writer.hideOutline(),1200);if(st.hz)st.hz.miss+=1;return;}
    if(e.target.closest("[data-play]")){const max=s.head.max||3;if(st.plays>=max)return;st.plays++;speakLines(s.head.audio,TTS[s.head.lang]||"en-GB");const b=e.target.closest("[data-play]"),left=max-st.plays;b.querySelector("span").textContent=left?`Nghe đoạn (còn ${left} lượt)`:"Nghe đoạn (hết lượt)";if(!left)b.disabled=true;return;}
    const an=e.target.closest("[data-anim]");if(an&&window.HanziWriter){const box=document.getElementById("mb-"+an.dataset.anim.split("-")[0]);box.innerHTML="";box.classList.add("open");HanziWriter.create(box,an.dataset.c,Object.assign(hwOpts(150,true),{showCharacter:false})).animateCharacter();return;}
    const cg=e.target.closest("[data-cg]");if(cg&&writer){const msg=document.getElementById("cg-msg");writer.cancelQuiz&&writer.cancelQuiz();
      if(cg.dataset.cg==="anim"){writer.showOutline();writer.animateCharacter();msg.textContent="Quan sát hướng đi và độ dài từng nét.";}
      else if(cg.dataset.cg==="quiz"){writer.showOutline();writer.hideCharacter();writer.quiz({onComplete:d=>{msg.textContent=d.totalMistakes?`Tô xong, sai ${d.totalMistakes} nét. Tô thêm 1 lượt hoặc bấm Kiểm tra.`:"Tô đúng hết. Bấm Kiểm tra để tự viết.";}});msg.textContent="Tô theo chữ mờ.";}
      else{const s=L.steps[L.idx];calligCheck(s,msg);}return;}
    const rc=e.target.closest("[data-rec]");if(rc){toggleRec(rc.dataset.rec,rc);return;}
    const hg=e.target.closest("[data-hg]");if(hg){hangulAction(...hg.dataset.hg.split(":"));return;}
    const pr=e.target.closest("[data-prep]");if(pr){let left=+pr.dataset.sec;const cd=document.getElementById("cd-"+pr.dataset.prep);pr.disabled=true;cd.textContent=left+" giây";const t=setInterval(()=>{left--;cd.textContent=left>0?left+" giây":"Bắt đầu nói và ghi âm!";if(left<=0){clearInterval(t);const b=document.querySelector(`[data-rec="${pr.dataset.prep}"]`);if(b)toggleRec(pr.dataset.prep,b);}},1000);return;}
    if(e.target.closest("[data-copy]")){const txt=`Claude chấm giúp KC bài viết này theo tiêu chí IELTS (Task Achievement, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy), chỉ ra lỗi và sửa:\n\nĐề: ${s.prompt.replace(/<[^>]+>/g,"")}\n\nBài của KC:\n${st.text}`;try{await navigator.clipboard.writeText(txt);toast("Đã sao chép, KC dán vào chat với Claude nhé");}catch(err){prompt("Sao chép đoạn này:",txt);}return;}
    if(e.target.closest("[data-lgame]")){lessonMatch(s);document.getElementById("gtime").textContent="0.0 giây";return;}
  }
  if(e.target.closest("[data-rxagain]")){openReflex("en",PRACTICE.en.find(x=>x.id==="phan-xa"));return;}
  const ts=e.target.closest("[data-tskip]");if(ts){const m=ts.dataset.tskip;P.lv[m]=1;P.test=Object.assign({},P.test,{[m]:"start"});saveProfiles();route();toast("Bắt đầu từ bài đầu tiên nhé");return;}
  const xf=e.target.closest("[data-xf]");if(xf){const k=xf.dataset.xf;
    if(k==="copy"||k==="share"){const c=(document.getElementById("xfout")||{}).value||"";if(!c.startsWith(XF_TAG)){toast("Mã chưa tạo xong");return;}
      if(k==="share"){try{await navigator.share({title:"Mã chuyển máy Kim Cun world",text:c});}catch(err){}return;}
      try{await navigator.clipboard.writeText(c);toast("Đã sao chép mã");}catch(err){const t=document.getElementById("xfout");t.focus();t.select();toast("Giữ vào ô mã để sao chép");}return;}
    if(k==="import"){const v=document.getElementById("xfin").value;xf.disabled=true;try{const pack=await readTransfer(v);if(importTransfer(pack)){toast("Đã nhập hồ sơ "+pack.p.name);location.hash="#/";location.reload();return;}}catch(err){toast("Mã chưa đúng, kiểm tra lại đã sao chép đủ chưa");}xf.disabled=false;}
    return;}
  const trp=e.target.closest("[data-trp]");if(trp){try{localStorage.setItem("kc-tr-pair",trp.dataset.trp);}catch(err){}document.querySelectorAll("[data-trp]").forEach(b=>b.classList.toggle("on",b===trp));return;}
  const trb=e.target.closest("[data-tr]");if(trb){trOpen(trb.dataset.tr);return;}
  const tf=e.target.closest("[data-trfor]");if(tf){try{localStorage.setItem("kc-tr-for",tf.dataset.trfor);}catch(err){}renderTranslate();return;}
  const tk=e.target.closest("[data-talk]");if(tk){const a=tk.dataset.talk,b=a==="vi"?trFor():"vi";listen(TR_SR[a],tk,async t=>{const log=document.getElementById("trlog"),tmp=document.createElement("div");log.prepend(tmp);const x=await trRun(t,a,b,tmp);if(x){L_TALK.unshift(x);L_TALK=L_TALK.slice(0,20);tmp.outerHTML=talkHtml(x);speak(x.out,TR_TTS[b]);}});return;}
  if(e.target.closest("[data-trsave]")&&trLast){S.trSaved=S.trSaved||[];S.trSaved.push({src:trLast.src,out:trLast.out,read:trLast.read,sl:trLast.sl,tl:trLast.tl,at:Date.now()});S.trSaved=S.trSaved.slice(-200);save();toast("Đã lưu vào Câu đã lưu");return;}
  if(e.target.closest("[data-trcopy]")&&trLast){try{await navigator.clipboard.writeText(trLast.out);toast("Đã sao chép");}catch(err){toast("Chưa sao chép được, giữ vào chữ để chọn");}return;}
  const td=e.target.closest("[data-trdel]");if(td){S.trSaved.splice(+td.dataset.trdel,1);save();renderTranslate();return;}
  const gk=e.target.closest("[data-gemk]");if(gk){const k=gk.dataset.gemk,inp=document.getElementById("gemk");
    if(k==="save"){const v=(inp.value||"").trim();if(!v){toast("Dán khoá vào ô trước nhé");return;}try{localStorage.setItem("kc-gemini-key",v);}catch(err){}gk.disabled=true;gk.textContent="Đang thử khoá…";
      try{const x=await trGemini("Xin chào","vi","zh");toast("Khoá dùng được: "+x.out);renderSettings();}catch(err){try{localStorage.removeItem("kc-gemini-key");}catch(e2){}toast(err.message);gk.disabled=false;gk.textContent="Lưu và thử khoá";}}
    else if(k==="del"){try{localStorage.removeItem("kc-gemini-key");}catch(err){}renderSettings();toast("Đã xóa khoá trên máy này");}
    return;}
  const pu=e.target.closest("[data-puse]");if(pu){switchProfile(pu.dataset.puse);return;}
  const pd=e.target.closest("[data-pdel]");if(pd){const x=PROFS.find(p=>p.id===pd.dataset.pdel);if(x&&confirm("Xóa hồ sơ "+x.name+" và toàn bộ tiến độ của hồ sơ này trên máy? Không thể hoàn tác.")){PROFS=PROFS.filter(p=>p!==x);try{localStorage.removeItem(STORE_BASE+":"+x.id);}catch(err){}saveProfiles();renderProfiles();toast("Đã xóa hồ sơ");}return;}
  if(e.target.closest("[data-pcreate]")){const name=document.getElementById("pn").value.trim(),id=document.getElementById("pid").value.trim().toUpperCase(),pin=document.getElementById("ppin").value.trim();
    if(!name){toast("Nhập tên trước nhé");return;}if(!/^[A-Z0-9]{2,12}$/.test(id)){toast("ID gồm 2 đến 12 chữ cái hoặc số, không dấu");return;}if(PROFS.some(p=>p.id===id)){toast("ID này đã có, chọn ID khác");return;}if(pin&&!/^\d{4}$/.test(pin)){toast("PIN gồm đúng 4 số");return;}
    PROFS.push({id,name,pin,lv:{},test:{}});saveProfiles();localStorage.setItem(CURP,id);location.hash="#/";location.reload();return;}
  const se=e.target.closest("[data-set]");
  if(se){
    if(se.dataset.set==="connect"){const tok=(document.getElementById("tok").value||"").trim();if(!tok){toast("KC dán mã truy cập trước nhé");return;}se.disabled=true;se.textContent="Đang kết nối";try{await Sync.connect(tok);toast("Đã bật đồng bộ");renderSettings();}catch(err){setSyncCfg({});toast("Không kết nối được, KC kiểm tra lại mã");se.disabled=false;se.textContent="Bật đồng bộ";}}
    else if(se.dataset.set==="sync"){toast("Đang đồng bộ");await Sync.run();toast(Sync.last||"Xong");}
    else if(se.dataset.set==="off"){setSyncCfg({});Sync.last="";renderSettings();toast("Đã tắt đồng bộ trên máy này");}
  }
});

document.addEventListener("input",e=>{const t=e.target.closest&&e.target.closest("[data-vbi]");if(!t||!MODE)return;const d=vbDraft(MODE);if(!d)return;d.ans[t.dataset.vbi]=t.value;d.started=true;vbSaveDraft(MODE,d);});
try{const r=+localStorage.getItem("kc-rate");if(r)speakRate=r;}catch(e){}
if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});
window.__kc={save:()=>save(),get L(){return L;},go:i=>{L.idx=i;render();},get S(){return S;},answer:ok=>answer(ok,"")};
route();
Sync.run();
})();
