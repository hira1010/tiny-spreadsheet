import*as f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const VE={e:'#VALUE!'},DE={e:'#DIV/0!'},RE={e:'#REF!'},NE={e:'#NAME?'},NA={e:'#N/A'},NU={e:'#NUM!'},CI={e:'#CIRC!'};
const Z=v=>v!==null&&typeof v=='object'&&typeof v.e=='string',J=Math.floor,FI=x=>Number.isFinite(x)?x:NU,WH=v=>Z(v)?v:Math.trunc(v);
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:Z(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:VE)(NR.exec(v));
const T=v=>typeof v=='string'?v:v===null?'':Z(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':''+Number(v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:Z(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:VE)(v.toUpperCase());
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const BL=(v,t)=>v===null?(typeof t=='number'?0:typeof t=='string'?'':false):v;
const C=(a,b)=>{a=BL(a,b);b=BL(b,a);let x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const Y=(y,m,d)=>{y-=m<=2?1:0;let e=J(y/400),o=y-e*400;return e*146097+o*365+J(o/4)-J(o/100)+J((153*(m+(m>2?-3:9))+2)/5)+d-1-719468};
const G=z=>{z+=719468;let e=J(z/146097),o=z-e*146097,y=J((o-J(o/1460)+J(o/36524)-J(o/146096))/365),q=o-(365*y+J(y/4)-J(y/100)),p=J((5*q+2)/153);q-=J((153*p+2)/5)-1;let m=p+(p<10?3:-9);return[y+e*400+(m<=2?1:0),m,q]};
const EP=Y(1899,12,30);
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const TK=s=>[...s.matchAll(TR)].map(m=>m[1]!==undefined?[0,m[1]]:m[2]!==undefined?[1,m[2]]:m[3]!==undefined?[2,m[3]]:m[4]!==undefined?[3,m[4]]:[4,m[5]]);
const CC=s=>[s.charCodeAt(0)-64,+s.slice(1)];
let RS;
const PS=s=>{
let t=TK(s),i=0;RS=[];
const io=v=>t[i]&&t[i][0]==4&&t[i][1]==v,ex=v=>{if(!io(v))throw 0;i++};
const OP=['=<<=><>=','&','+-','*/','^'];
const pr=()=>{
let x=t[i++];
if(!x)throw 0;
if(x[0]<2)return['l',x[0]?x[1].slice(1,-1).replaceAll('""','"'):+x[1]];
if(x[0]==2){let p=x[1].replaceAll('$','').split(':'),a=CC(p[0]),b=p[1]?CC(p[1]):a,q=['R',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];RS.push(q);return q}
if(x[0]==3){let w=x[1].toUpperCase();
if(io('(')){i++;let g=[];while(!io(')')){g.push(cl(0));if(!io(','))break;i++}ex(')');return['f',w,g]}
if(w=='TRUE'||w=='FALSE')return['l',w=='TRUE'];
return['N',w];
}
if(x[1]=='('){let e=cl(0);ex(')');return e}
throw 0;
};
function cl(p){let a;if(p>4){if(io('-')||io('+')){let o=t[i++][1];a=['g',o,cl(5)]}else a=pr();while(io('%')){i++;a=['p',a]}}else a=cl(p+1);while(p<5&&t[i]&&t[i][0]==4&&OP[p].includes(t[i][1])){let o=t[i++][1];a=['b',o,a,cl(p+1)]}return a}
let r=cl(0);
if(t[i]!==undefined)throw 0;
return r;
};
let at,circ;
const RC=n=>n[0]=='R'?n:null;
const CO=q=>{let o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(VL(c,r));return o};
const VL=(c,r)=>{let k=r*32+c,x=at.get(k);if(!x)return null;if(!x.f)return x.v;if(circ.has(k))return CI;if(x.v!==null)return x.v;let v=EV(x.a);x.v=v===null?0:v;return x.v};
const LK=(v,ls,t)=>{let f=-1;for(let k=0;k<ls.length;k++){let x=ls[k];if(x===null||Z(x)||K(x)!==K(v))continue;let o=C(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const NM=a=>{let o=[];for(let x of a){let q=RC(x);if(q){for(let v of CO(q)){if(Z(v))return v;if(typeof v=='number')o.push(v)}}else{let v=N(EV(x));if(Z(v))return v;o.push(v)}}return o};
const SD=(a,lf)=>{if(a.length<1||a.length>2)return VE;let t=T(EV(a[0]));if(Z(t))return t;let n=a.length===2?WH(N(EV(a[1]))):1;if(Z(n))return n;if(n<0)return VE;return lf?t.slice(0,n):n===0?'':t.slice(-n)};
const PT=(a,k)=>{if(a.length!==1)return VE;let n=N(EV(a[0]));if(Z(n))return n;n=J(n);if(n<61||n>2958465)return NU;return G(n+EP)[k]};
const CK=(a,l,h)=>a.length<l||a.length>h;
const PR=a=>{let v=EV(a[0]);if(Z(v))return v;if(v===null)return NA;let q=RC(a[1]);if(!q)return VE;return[v,q]};
const AG=a=>{let x=NM(a);if(Z(x))return x;let s=0;for(let v of x)s+=v;return[s,x.length]};
const MM=(a,g)=>{let x=NM(a);if(Z(x))return x;let m=x[0]??0;for(let v of x)if(g(v,m))m=v;return m};
const F={
SUM:a=>{let s=AG(a);return Z(s)?s:FI(s[0])},
AVERAGE:a=>{let s=AG(a);return Z(s)?s:s[1]?FI(s[0]/s[1]):DE},
MIN:a=>MM(a,(v,m)=>v<m),
MAX:a=>MM(a,(v,m)=>v>m),
COUNT:a=>{let n=0;for(let x of a){let q=RC(x);if(q){for(let v of CO(q))if(typeof v=='number')n++;continue}let v=EV(x);if(v!==null&&!Z(v)&&(typeof v!='string'||!Z(N(v))))n++}return n},
IF:a=>{if(CK(a,2,3))return VE;let c=B(EV(a[0]));if(Z(c))return c;return c?EV(a[1]):a.length===3?EV(a[2]):false},
VLOOKUP:a=>{if(CK(a,3,4))return VE;let z=PR(a);if(z.e)return z;let[v,q]=z;let c=WH(N(EV(a[2]))),p=a.length===4?B(EV(a[3])):true;if(Z(c))return c;if(Z(p))return p;if(c<1)return VE;if(c>q[3]-q[1]+1)return RE;let k=LK(v,CO(['R',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return NA;return VL(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(CK(a,2,3))return VE;let q=RC(a[0]);if(!q)return VE;let r=WH(N(EV(a[1])));if(Z(r))return r;let c=1;if(a.length===3){c=WH(N(EV(a[2])));if(Z(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return VE;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return RE;return VL(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(CK(a,2,3))return VE;let z=PR(a);if(z.e)return z;let[v,q]=z;let t=a.length===3?WH(N(EV(a[2]))):1;if(Z(t))return t;t=Math.sign(t);if(q[2]!==q[4]&&q[1]!==q[3])return NA;let k=LK(v,CO(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(let x of a){let q=RC(x);for(let v of q?CO(q):[EV(x)]){let t=T(v);if(Z(t))return t;s+=t}}return s},
LEFT:a=>SD(a,true),
RIGHT:a=>SD(a,false),
LEN:a=>{if(CK(a,1,1))return VE;let t=T(EV(a[0]));return Z(t)?t:t.length},
DATE:a=>{if(CK(a,3,3))return VE;let p=[];for(let x of a){let v=WH(N(EV(x)));if(Z(v))return v;p.push(v)}let[y,m,d]=p;if(y<1900||y>9999)return NU;let mo=y*12+m-1,yy=J(mo/12),s=Y(yy,mo-yy*12+1,1)+d-1-EP;if(s<61||s>2958465)return NU;return s},
YEAR:a=>PT(a,0),
MONTH:a=>PT(a,1),
DAY:a=>PT(a,2),
};
const EV=n=>{
switch(n[0]){
case'l':return n[1];
case'R':return n[1]==n[3]&&n[2]==n[4]?VL(n[1],n[2]):VE;
case'N':return NE;
case'g':{let v=EV(n[2]);if(n[1]=='+')return v;let x=N(v);return Z(x)?x:-x||0}
case'p':{let x=N(EV(n[1]));return Z(x)?x:x/100}
case'f':{let g=F[n[1]];return g?g(n[2]):NE}
case'b':return BO(n[1],EV(n[2]),EV(n[3]));
}
};
const BO=(op,a,b)=>{
if(op=='&'){let s=T(a);if(Z(s))return s;let t=T(b);return Z(t)?t:s+t}
if('=<<=><>='.includes(op)){if(Z(a))return a;if(Z(b))return b;let o=C(a,b);return op=='='?o===0:op=='<>'?o!==0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
let x=N(a);if(Z(x))return x;let y=N(b);if(Z(y))return y;
if(op==='/')return y===0?DE:FI(x/y);
if(op==='^'){if(x===0&&y===0)return NU;if(x===0&&y<0)return DE;return FI(Math.pow(x,y))}
return FI(op=='+'?x+y:op=='-'?x-y:x*y);
};
const FM=v=>Z(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':''+v;
const RN=text=>{
at=new Map();circ=new Set();
let fl=[];
for(let ln of text.split('\n')){
if(!ln)continue;
let p=ln.split('\t'),ct=p[1],z=CC(p[0]),c=z[0],r=z[1],w=ct[0]=='=';
let x={c,r,f:w,a:null,q:null,v:null};
if(w){x.a=PS(ct.slice(1));x.q=RS}else x.v=ct[0]=="'"?ct.slice(1):ct=='TRUE'?true:ct=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct;
at.set(r*32+c,x);
if(w)fl.push(x);
}
const NM2=x=>{let o=[];for(let n of x.q)for(let rr=n[2];rr<=n[4];rr++)for(let cc=n[1];cc<=n[3];cc++){let k=rr*32+cc,g=at.get(k);if(g&&g.f)o.push(k)}return o};
for(let x of at.values())if(x.f){
let k=x.r*32+x.c,st=NM2(x),sn=new Set();
while(st.length){let y=st.pop();if(y===k){circ.add(k);break}if(!sn.has(y)){sn.add(y);st.push(...NM2(at.get(y)))}}
}
return fl.map(x=>String.fromCharCode(64+x.c)+x.r+'\t'+FM(VL(x.c,x.r))+'\n').join('');
};
for(let id of f.readdirSync(I)){
f.mkdirSync(O+'/'+id,{recursive:true});
f.writeFileSync(O+'/'+id+'/values.txt',RN(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
