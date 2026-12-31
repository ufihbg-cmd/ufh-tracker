/* UFH core: configuration, helpers, pricing and capacity engine */
var DEF={P:{t:{30:399,60:599,120:999},s:{30:239,60:399,120:649}},CAP:{t:30,s:10},sk:[79,99,119],open:600,last:1200,close:1260,offers:[],ann:"",hold_min:5,wa:"",rules:[],banners:[],phone:"",maps:"https://maps.app.goo.gl/nAJ8WdDrLyqgaJsM8",addons:[{id:"flex",name:"Flexible slot",price:50,days:7,changes:1,on:true}],refund:{pct:50,hours:24},cards:{basic:150,premium:500},upi:{id:"",name:"UFH"},slot_step:60};
function lc(){return JSON.parse(JSON.stringify(DEF))}
function sc(){return DB.from("ufh_settings").update({cfg:CFG,updated_at:new Date().toISOString()}).eq("id",1)}
var CFG=lc(),P=CFG.P,CAP=CFG.CAP,ZN={t:"Trampoline",s:"Softplay"},DN={30:"30 min",60:"1 hour",120:"2 hours"};
function applyCfg(c){CFG=Object.assign(lc(),c);P=CFG.P;CAP=CFG.CAP}
var DAYS=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
var $=function(i){return document.getElementById(i)};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function ds(d){return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0")}
function dl(k){var p=k.split("-"),d=new Date(+p[0],p[1]-1,+p[2]);return DAYS[d.getDay()]+", "+d.getDate()+" "+MON[d.getMonth()]}
function fm(m){var h=Math.floor(m/60),ap=h>=12?"PM":"AM";h=h%12||12;return h+":"+String(m%60).padStart(2,"0")+" "+ap}
function sock(a){a=+a;return a<=5?{l:"Small",p:CFG.sk[0]}:a<=12?{l:"Medium",p:CFG.sk[1]}:{l:"Large",p:CFG.sk[2]}}
function sv(){}
var DB=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}});
var BK=[],adm=false;
function nv(){return{n:"",a:"",w:"",z:"t",own:false,mem:"guest",buy:"",g:""}}
var S={type:"new",name:"",phone:"",card:"",date:ds(new Date()),dur:60,v:[nv()],t:null,pm:"online",err:"",done:null,cp:null,cpi:"",cpm:"",agree:false,sig:"",wg:"",wa:"",wc:"",ad:[],dis:{}};
var REL={};function relDates(){var t=ds(new Date());return Object.keys(REL).filter(function(k){return k>=t}).sort()}
function need(){var n={t:0,s:0};S.v.forEach(function(v){n[v.z]++});return n}
function cpPct(){return S.cp&&S.dur!==30?S.cp.pct:0}
function ruleBest(v,d){d=d||S.dur;var best={pct:0,name:""};if(S.t===null)return best;var p=S.date.split("-"),wd=new Date(+p[0],p[1]-1,+p[2]).getDay();(CFG.rules||[]).forEach(function(r){if(r.on&&r.cats.indexOf(em(v))>=0&&r.durs.indexOf(d)>=0&&r.areas.indexOf(v.z)>=0&&r.days.indexOf(wd)>=0&&S.t>=r.from&&S.t<r.to&&(!r.dfrom||S.date>=r.dfrom)&&(!r.dto||S.date<=r.dto)&&(!(r.dates&&r.dates.length)||r.dates.indexOf(S.date)>=0)&&r.pct>best.pct)best={pct:r.pct,name:r.name}});return best}
function rulePct(v){return ruleBest(v).pct}
function adTotal(){var t=0;(CFG.addons||[]).forEach(function(a){if(a.on&&S.ad.indexOf(a.id)>=0)t+=a.price});return t}
function vp(v){var b=P[v.z][S.dur],d=Math.max(rulePct(v),cpPct());return d?Math.round(b*(100-d)/100):b}
function amt(){return S.v.reduce(function(s,v){return s+vp(v)+(v.own||v.a===""?0:sock(v.a).p)+cardFee(v)},0)+adTotal()}
function fitsDur(s,d){var o=S.dur;S.dur=d;var r=fits(s);S.dur=o;return r}
function quoteFor(d){var o=S.dur,a,l=0,off=0,nm="";S.dur=d;a=amt();S.v.forEach(function(v){l+=P[v.z][d];var b=ruleBest(v,d),k=Math.max(b.pct,cpPct());if(k>off){off=k;nm=b.pct>=cpPct()?b.name:"Coupon "+S.cp.code}});S.dur=o;return{amt:a,list:l,off:off,name:nm}}
function act(b){return b.pay!=="failed"&&["cancelled","noshow","expired"].indexOf(b.st)<0}
function sweep(){}
function used(z,d,t){var n=0;BK.forEach(function(b){if(b.date===d&&act(b)&&b.t<=t&&t<b.t+b.dur)b.vis.forEach(function(v){if(v.z===z)n++})});return n}
function left(z,d,s){var m=0;for(var t=s;t<s+S.dur;t+=15)m=Math.max(m,used(z,d,t));return CAP[z]-m}
function fits(s){var n=need();if(n.t+n.s<1)return false;return left("t",S.date,s)>=n.t&&left("s",S.date,s)>=n.s}
function past(s){var n=new Date();return S.date===ds(n)&&s<=n.getHours()*60+n.getMinutes()}

function mapUrl(){return /^https:\/\//.test(CFG.maps||"")?CFG.maps:DEF.maps}

var SEO0={t:document.title,d:(document.querySelector('meta[name="description"]')||{}).content||"",c:(document.querySelector('link[rel="canonical"]')||{}).href||""};
function seoSet(t,d,cn,r){document.title=t||SEO0.t;var m=document.querySelector('meta[name="description"]');if(m&&(d||SEO0.d))m.setAttribute("content",d||SEO0.d);var l=document.querySelector('link[rel="canonical"]');if(l&&(cn||SEO0.c))l.setAttribute("href",cn||SEO0.c);var rb=document.querySelector('meta[name="robots"]');if(rb)rb.setAttribute("content",r||"index,follow,max-image-preview:large")}

function em(v){return v.buy||v.mem}
function cardName(k){return k==="premium"?"Premium":"Basic"}
function cardP(k){return((CFG.cards||DEF.cards)[k])||0}
function cardFee(v){return v.buy?cardP(v.buy):0}
function refundFor(b){var r=CFG.refund||DEF.refund;if(b.pay!=="success")return 0;var hrs=(new Date(b.date+"T00:00:00").getTime()+b.t*60000-Date.now())/36e5;return hrs>=r.hours?Math.round((b.amt-(b.card_amt||0)-(b.addon_amt||0))*r.pct/100):0}

function stp(){return CFG.slot_step||60}
