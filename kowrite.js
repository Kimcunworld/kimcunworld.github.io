/* Kim Cun world · viết chữ Hàn có chấm từng nét
   Mỗi chữ cái là danh sách nét, mỗi nét là dãy điểm trong khung 0 đến 100, đúng thứ tự và hướng viết. */
(function(){
const circle=(cx,cy,r)=>{const p=[];for(let i=0;i<=24;i++){const t=i/24*Math.PI*2;p.push([cx-r*Math.sin(t),cy-r*Math.cos(t)]);}return p;};
const J={
  "ㅏ":[[[40,15],[40,85]],[[40,50],[66,50]]],
  "ㅑ":[[[40,15],[40,85]],[[40,38],[66,38]],[[40,62],[66,62]]],
  "ㅓ":[[[34,50],[60,50]],[[60,15],[60,85]]],
  "ㅕ":[[[34,38],[60,38]],[[34,62],[60,62]],[[60,15],[60,85]]],
  "ㅗ":[[[50,34],[50,60]],[[15,60],[85,60]]],
  "ㅛ":[[[38,34],[38,60]],[[62,34],[62,60]],[[15,60],[85,60]]],
  "ㅜ":[[[15,40],[85,40]],[[50,40],[50,68]]],
  "ㅠ":[[[15,40],[85,40]],[[38,40],[38,68]],[[62,40],[62,68]]],
  "ㅡ":[[[15,50],[85,50]]],
  "ㅣ":[[[50,15],[50,85]]],
  "ㅐ":[[[34,15],[34,85]],[[34,50],[56,50]],[[62,15],[62,85]]],
  "ㅔ":[[[28,50],[48,50]],[[48,15],[48,85]],[[66,15],[66,85]]],
  "ㅒ":[[[34,15],[34,85]],[[34,38],[55,38]],[[34,62],[55,62]],[[62,15],[62,85]]],
  "ㅖ":[[[26,38],[46,38]],[[26,62],[46,62]],[[46,15],[46,85]],[[66,15],[66,85]]],
  "ㅘ":[[[34,40],[34,62]],[[12,62],[56,62]],[[66,15],[66,85]],[[66,48],[84,48]]],
  "ㅙ":[[[28,40],[28,62]],[[10,62],[48,62]],[[56,15],[56,85]],[[56,48],[70,48]],[[78,15],[78,85]]],
  "ㅚ":[[[34,40],[34,62]],[[12,62],[56,62]],[[70,15],[70,85]]],
  "ㅝ":[[[10,42],[54,42]],[[32,42],[32,72]],[[50,56],[66,56]],[[66,15],[66,85]]],
  "ㅞ":[[[8,42],[48,42]],[[28,42],[28,72]],[[44,56],[58,56]],[[58,15],[58,85]],[[76,15],[76,85]]],
  "ㅟ":[[[10,42],[56,42]],[[33,42],[33,72]],[[70,15],[70,85]]],
  "ㅢ":[[[12,56],[60,56]],[[72,15],[72,85]]],
  "ㄱ":[[[22,24],[76,24],[72,80]]],
  "ㄴ":[[[28,20],[28,76],[80,76]]],
  "ㄷ":[[[24,24],[76,24]],[[26,26],[26,76],[78,76]]],
  "ㄹ":[[[24,18],[74,18],[74,48]],[[26,48],[74,48]],[[26,48],[26,82],[78,82]]],
  "ㅁ":[[[25,24],[25,78]],[[25,24],[75,24],[75,78]],[[25,78],[75,78]]],
  "ㅂ":[[[27,20],[27,80]],[[73,20],[73,80]],[[27,50],[73,50]],[[27,80],[73,80]]],
  "ㅅ":[[[50,18],[22,82]],[[46,46],[80,82]]],
  "ㅇ":[circle(50,50,28)],
  "ㅈ":[[[24,22],[72,22],[22,84]],[[47,50],[80,84]]],
  "ㅊ":[[[50,8],[50,20]],[[24,30],[72,30],[22,88]],[[47,58],[80,88]]],
  "ㅋ":[[[22,24],[76,24],[72,80]],[[24,52],[74,52]]],
  "ㅌ":[[[25,20],[76,20]],[[27,48],[74,48]],[[27,22],[27,78],[78,78]]],
  "ㅍ":[[[20,22],[80,22]],[[38,22],[35,78]],[[62,22],[65,78]],[[18,78],[82,78]]],
  "ㅎ":[[[50,8],[50,20]],[[22,30],[78,30]],circle(50,62,19)]
};
const dbl=k=>J[k].map(st=>st.map(([x,y])=>[x*0.46+2,y])).concat(J[k].map(st=>st.map(([x,y])=>[x*0.46+52,y])));
J["ㄲ"]=dbl("ㄱ");J["ㄸ"]=dbl("ㄷ");J["ㅃ"]=dbl("ㅂ");J["ㅆ"]=dbl("ㅅ");J["ㅉ"]=dbl("ㅈ");
const CI="ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ",VI="ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ";
const TI=["","ㄱ","ㄲ","ㄱㅅ","ㄴ","ㄴㅈ","ㄴㅎ","ㄷ","ㄹ","ㄹㄱ","ㄹㅁ","ㄹㅂ","ㄹㅅ","ㄹㅌ","ㄹㅍ","ㄹㅎ","ㅁ","ㅂ","ㅂㅅ","ㅅ","ㅆ","ㅇ","ㅈ","ㅊ","ㅋ","ㅌ","ㅍ","ㅎ"];
const VERT="ㅏㅐㅑㅒㅓㅔㅕㅖㅣ",HORI="ㅗㅛㅜㅠㅡ";
const fit=(strokes,[x0,y0,x1,y1])=>strokes.map(st=>st.map(([x,y])=>[x0+x*(x1-x0)/100,y0+y*(y1-y0)/100]));
function finalStrokes(t,rect){const parts=[...t];if(parts.length===1)return fit(J[parts[0]],rect);
  const [x0,y0,x1,y1]=rect,mid=(x0+x1)/2;return fit(J[parts[0]],[x0,y0,mid+2,y1]).concat(fit(J[parts[1]],[mid-2,y0,x1,y1]));}
/* Trả về danh sách nét của một chữ cái hoặc một khối âm tiết */
function strokesOf(ch){
  if(J[ch])return J[ch];
  const c=ch.charCodeAt(0)-0xAC00;if(c<0||c>11171)return null;
  const l=CI[Math.floor(c/588)],v=VI[Math.floor(c%588/28)],t=TI[c%28];
  const vert=VERT.includes(v),hori=HORI.includes(v);let R;
  if(vert)R=t?{c:[4,4,54,56],v:[44,2,96,62],t:[22,60,78,98]}:{c:[4,12,56,88],v:[44,4,96,96]};
  else if(hori)R=t?{c:[22,0,78,36],v:[4,24,96,64],t:[24,63,76,98]}:{c:[20,4,80,52],v:[4,36,96,92]};
  else R=t?{c:[4,0,50,36],v:[2,2,96,66],t:[24,64,76,98]}:{c:[4,4,52,50],v:[2,4,98,96]};
  let out=fit(J[l],R.c).concat(fit(J[v],R.v));if(t)out=out.concat(finalStrokes(t,R.t));return out;
}
/* So khớp nét: lấy mẫu lại 16 điểm, đo khoảng cách trung bình theo đúng thứ tự (nên sai hướng cũng bị bắt) */
function resample(pts,n){const d=[0];for(let i=1;i<pts.length;i++)d.push(d[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
  const L=d[d.length-1]||1,out=[];let j=0;for(let k=0;k<n;k++){const t=k/(n-1)*L;while(j<d.length-2&&d[j+1]<t)j++;const seg=(d[j+1]-d[j])||1,f=Math.min(1,(t-d[j])/seg);
  out.push([pts[j][0]+(pts[j+1]?pts[j+1][0]-pts[j][0]:0)*f,pts[j][1]+(pts[j+1]?pts[j+1][1]-pts[j][1]:0)*f]);}return out;}
function strokeLen(p){let s=0;for(let i=1;i<p.length;i++)s+=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);return s;}
function matches(user,exp){if(user.length<2)return false;const a=resample(user,16),b=resample(exp,16);
  const mean=a.reduce((s,p,i)=>s+Math.hypot(p[0]-b[i][0],p[1]-b[i][1]),0)/16;
  const tol=Math.max(9,Math.min(17,strokeLen(exp)*0.38));
  const lu=strokeLen(user),le=strokeLen(exp);
  return mean<=tol&&Math.hypot(a[0][0]-b[0][0],a[0][1]-b[0][1])<=tol*1.5&&lu>le*0.45&&lu<le*2.2;}
const pathD=p=>"M"+p.map(q=>q[0].toFixed(1)+" "+q[1].toFixed(1)).join(" L");

/* Bảng viết: SVG hiện chữ mờ và nét đã đúng, canvas nhận nét bút */
function KoWriter(box,ch,opt){
  opt=opt||{};this.box=box;this.ch=ch;this.strokes=strokesOf(ch)||[];this.size=opt.size||240;
  const s=this.size,w=Math.max(5,s/24);
  box.style.width=box.style.height=s+"px";box.classList.add("kw");
  box.innerHTML=`<svg viewBox="0 0 100 100" class="kw-svg"><g class="kw-grid"><line x1="50" y1="0" x2="50" y2="100"/><line x1="0" y1="50" x2="100" y2="50"/></g>
    <g class="kw-out">${this.strokes.map(p=>`<path d="${pathD(p)}"/>`).join("")}</g><g class="kw-done"></g><g class="kw-hint"></g></svg><canvas></canvas>`;
  this.svg=box.querySelector("svg");this.done=box.querySelector(".kw-done");this.hintG=box.querySelector(".kw-hint");this.out=box.querySelector(".kw-out");
  this.svg.style.setProperty("--kw",w*100/s);
  const cv=this.cv=box.querySelector("canvas"),dpr=window.devicePixelRatio||1;cv.width=cv.height=s*dpr;cv.style.width=cv.style.height=s+"px";
  const g=this.g=cv.getContext("2d");g.scale(dpr,dpr);g.lineCap=g.lineJoin="round";g.lineWidth=w;
  g.strokeStyle=getComputedStyle(box).getPropertyValue("--blue-strong").trim()||"#e2805f";
  let pts=null;const pos=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*100,(e.clientY-r.top)/r.height*100];};
  const line=(a,b)=>{g.beginPath();g.moveTo(a[0]*s/100,a[1]*s/100);g.lineTo(b[0]*s/100,b[1]*s/100);g.stroke();};
  cv.addEventListener("pointerdown",e=>{if(!this.q)return;e.preventDefault();cv.setPointerCapture(e.pointerId);pts=[pos(e)];});
  cv.addEventListener("pointermove",e=>{if(!pts)return;const p=pos(e);line(pts[pts.length-1],p);pts.push(p);});
  const up=()=>{if(!pts)return;const p=pts;pts=null;g.clearRect(0,0,s,s);this._stroke(p);};
  cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
  if(opt.outline===false)this.hideOutline();
}
KoWriter.prototype.showOutline=function(){this.out.style.display="";};
KoWriter.prototype.hideOutline=function(){this.out.style.display="none";};
KoWriter.prototype.reset=function(){this.done.innerHTML="";this.hintG.innerHTML="";this.q=null;};
KoWriter.prototype.animate=function(){this.reset();let i=0;const step=()=>{if(i>=this.strokes.length)return;
  const p=document.createElementNS("http://www.w3.org/2000/svg","path");p.setAttribute("d",pathD(this.strokes[i]));p.setAttribute("class","kw-anim");
  const L=Math.max(1,strokeLen(this.strokes[i]));p.style.strokeDasharray=L;p.style.strokeDashoffset=L;this.done.appendChild(p);
  requestAnimationFrame(()=>{p.style.transition="stroke-dashoffset .55s ease";p.style.strokeDashoffset=0;});i++;this._t=setTimeout(step,700);};step();};
KoWriter.prototype.quiz=function(cb){clearTimeout(this._t);this.reset();this.q={k:0,miss:0,missHere:0,cb:cb||{}};};
KoWriter.prototype.cancel=function(){this.q=null;};
KoWriter.prototype._stroke=function(user){const q=this.q;if(!q)return;const exp=this.strokes[q.k];
  if(matches(user,exp)){const p=document.createElementNS("http://www.w3.org/2000/svg","path");p.setAttribute("d",pathD(exp));this.done.appendChild(p);this.hintG.innerHTML="";
    q.k++;q.missHere=0;if(q.cb.onCorrect)q.cb.onCorrect(q.k);
    if(q.k>=this.strokes.length){this.q=null;if(q.cb.onComplete)q.cb.onComplete({totalMistakes:q.miss});}}
  else{q.miss++;q.missHere++;if(q.cb.onMistake)q.cb.onMistake(q.miss);
    if(q.missHere>=2)this.hintG.innerHTML=`<path d="${pathD(exp)}"/><circle cx="${exp[0][0]}" cy="${exp[0][1]}" r="3.5"/>`;}
};
window.KoWriter=KoWriter;window.koStrokesOf=strokesOf;
})();
