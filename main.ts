import{readdirSync as D,readFileSync as R,writeFileSync as W,mkdirSync as M}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const e=c=>({e:c}),isE=v=>v&&v.e;
const fin=x=>isFinite(x)?x:e('#NUM!');
const U=v=>v&&v.q?v.v:v;
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const toN=v=>(v=U(v),typeof v=='number'?v:v===null?0:isE(v)?v:typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:e('#VALUE!'))(NT.exec(v)));
const toT=v=>(v=U(v),typeof v=='string'?v:v===null?'':isE(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):String(+v.toPrecision(15)||0));
const toB=v=>(v=U(v),typeof v=='boolean'?v:isE(v)?v:v===null?false:typeof v=='number'?v!=0:(u=>u=='TRUE'?true:u=='FALSE'?false:e('#VALUE!'))(v.toUpperCase()));
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=(v,o)=>v===null?(typeof o=='number'?0:typeof o=='string'?'':false):v;
const ord=(a,b)=>{a=bl(a,b);b=bl(b,a);if(a===null)return 0;const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){const p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return+a<+b?-1:+a>+b?1:0};
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const LV=['<><=>=','&','+-','*/','^'];
const E0=Date.UTC(1899,11,30);
function wb(text){
 const cells=new Map(),order=[];
 for(const line of text.split('\n')){
  if(!line)continue;
  const[ref,s]=line.split('\t'),[c,r]=cc(ref),x={c,r};
  if(s[0]=='='){x.t=s.slice(1);order.push([ref,c,r])}
  else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
  cells.set(r*32+c,x);
 }
 const forms=[...cells.values()].filter(x=>x.t);
 const deps=new Map();
 for(const f of forms){
  const o=new Set();
  RX.lastIndex=0;
  let m;
  while((m=RX.exec(f.t))){
   if(!m[3])continue;
   const s=m[3].replaceAll('$',''),[p,q]=s.split(':'),a=cc(p);
   if(!q){const x=cells.get(a[1]*32+a[0]);if(x&&x.t)o.add(x)}
   else{const b=cc(q),c1=Math.min(a[0],b[0]),r1=Math.min(a[1],b[1]),c2=Math.max(a[0],b[0]),r2=Math.max(a[1],b[1]);for(const y of forms)if(y.c>=c1&&y.c<=c2&&y.r>=r1&&y.r<=r2)o.add(y)}
  }
  deps.set(f,[...o]);
 }
 const circ=new Set();
 for(const f of forms){
  const s=new Set([f]),q=[f];
  while(q.length){const x=q.pop();for(const y of deps.get(x))y===f?circ.add(f):s.has(y)||(s.add(y),q.push(y))}
 }
 const get=(c,r)=>{
  const x=cells.get(r*32+c);
  if(!x)return null;
  if(x.t===undefined)return x.v;
  if(circ.has(x))return e('#CIRC!');
  if(x.v===undefined&&(x.v=run(x.t))===null)x.v=0;
  return x.v;
 };
 const rect=x=>x&&x.q?x.q:null;
 const all=([a,b,c,d])=>{const o=[];for(let r=b;r<=d;r++)for(let x=a;x<=c;x++)o.push(get(x,r));return o};
 const wn=v=>{const x=toN(v);return isE(x)?x:Math.trunc(x)};
 const nums=a=>{const o=[];for(const n of a){const q=rect(n);for(const v of q?all(q):[toN(n)]){if(isE(v))return v;if(typeof v=='number')o.push(v)}}return o};
 const look=(v,l,t)=>{v=U(v);let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||isE(x)||isE(v)||rk(x)!=rk(v))continue;const o=ord(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
 const sm2=a=>{const x=nums(a);if(isE(x))return x;return[x,x.reduce((s,v)=>s+v,0)]};
 const ext=(a,h)=>{const x=nums(a);if(isE(x))return x;return x.reduce((m,v)=>h?Math.max(m,v):Math.min(m,v),x[0]??0)};
 const side=(a,l)=>{const t=toT(a[0]);if(isE(t))return t;const n=a.length==2?wn(a[1]):1;if(isE(n))return n;if(n<0)return e('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n)};
 const part=(a,k)=>{let n=wn(a[0]);if(isE(n))return n;if(n<61||n>2958465)return e('#NUM!');const d=new Date(n*864e5+E0);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
 const F={
  SUM:a=>{const y=sm2(a);return isE(y)?y:fin(y[1])},
  AVERAGE:a=>{const y=sm2(a);return isE(y)?y:y[0].length?fin(y[1]/y[0].length):e('#DIV/0!')},
  MIN:a=>ext(a,0),
  MAX:a=>ext(a,1),
  COUNT:a=>{let n=0;for(const x of a){const q=rect(x);for(const v of q?all(q):[x])if(typeof v=='number')n++;else if(!q&&(typeof v=='boolean'||(typeof v=='string'&&NT.test(v))))n++}return n},
  IF:a=>{const c=toB(a[0]);if(isE(c))return c;return c?U(a[1]):a.length==3?U(a[2]):false},
  VLOOKUP:a=>{let v=U(a[0]);if(v===null)return e('#N/A');if(isE(v))return v;const q=rect(a[1]);if(!q)return e('#VALUE!');const c=wn(a[2]);if(isE(c))return c;const p=a.length==4?toB(a[3]):true;if(isE(p))return p;if(c<1||c>q[2]-q[0]+1)return e(c<1?'#VALUE!':'#REF!');const k=look(v,all([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return e('#N/A');return get(q[0]+c-1,q[1]+k)},
  INDEX:a=>{const q=rect(a[0]);if(!q)return e('#VALUE!');let r=wn(a[1]);if(isE(r))return r;let c=1;if(a.length==3){c=wn(a[2]);if(isE(c))return c}else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return e(r<1||c<1?'#VALUE!':'#REF!');return get(q[0]+c-1,q[1]+r-1)},
  MATCH:a=>{let v=U(a[0]);if(v===null)return e('#N/A');if(isE(v))return v;const q=rect(a[1]);if(!q)return e('#VALUE!');let t=1;if(a.length==3){t=wn(a[2]);if(isE(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return e('#N/A');const k=look(v,all(q),t);return k<0?e('#N/A'):k+1},
  CONCAT:a=>{let s='';for(const x of a){const q=rect(x);for(const v of q?all(q):[x]){const t=toT(v);if(isE(t))return t;s+=t}}return s},
  LEFT:a=>side(a,1),
  RIGHT:a=>side(a,0),
  LEN:a=>{const t=toT(a[0]);return isE(t)?t:t.length},
  DATE:a=>{const p=a.map(wn);for(const v of p)if(isE(v))return v;if(p[0]<1900||p[0]>9999)return e('#NUM!');const s=(Date.UTC(p[0],p[1]-1,1)+(p[2]-1)*864e5-E0)/864e5;if(!isFinite(s)||s<61||s>2958465)return e('#NUM!');return s},
  YEAR:a=>part(a,0),
  MONTH:a=>part(a,1),
  DAY:a=>part(a,2),
 };
 const bn=(o,a,b)=>{
  a=U(a);b=U(b);
  if(o=='&'){const s=toT(a);if(isE(s))return s;const t=toT(b);return isE(t)?t:s+t}
  if(LV[0].includes(o)){if(isE(a))return a;if(isE(b))return b;const r=ord(a,b);return o=='='?r==0:o=='<>'?r!=0:o=='<'?r<0:o=='>'?r>0:o=='<='?r<=0:r>=0}
  const x=toN(a);if(isE(x))return x;const y=toN(b);if(isE(y))return y;
  if(o=='+')return fin(x+y);if(o=='-')return fin(x-y);if(o=='*')return fin(x*y);
  if(o=='/')return y==0?e('#DIV/0!'):fin(x/y);
  const p=Math.pow(x,y);
  return x==0&&y==0?e('#NUM!'):x==0&&y<0?e('#DIV/0!'):p!=p?e('#NUM!'):fin(p);
 };
 const run=s=>{
  let t=[],m;RX.lastIndex=0;
  for(let a=0;a<s.length&&(RX.lastIndex=a,m=RX.exec(s));a=RX.lastIndex)t.push(m);
  let i=0;
  const is=v=>t[i]?.[5]==v;
  const ex=l=>{let a=l>4?up():ex(l+1);while(l<5&&LV[l].includes(t[i]?.[5])){const o=t[i++][5];a=bn(o,a,ex(l+1))}return a};
  const prim=()=>{
   let x=t[i++];
   if(x[1]!==undefined)return+x[1];
   if(x[2]!==undefined)return x[2].slice(1,-1).replaceAll('""','"');
   if(x[3]!==undefined){
    let[p,q]=x[3].replaceAll('$','').split(':'),a=cc(p);
    if(!q)return{q:[a[0],a[1],a[0],a[1]],v:get(a[0],a[1])};
    let b=cc(q);
    return{q:[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])],v:e('#VALUE!')};
   }
   if(x[4]!==undefined){
    const w=x[4].toUpperCase();
    if(is('(')){
     i++;let A=[];
     if(!is(')')){A.push(ex(0));while(is(',')){i++;A.push(ex(0))}}
     i++;
     return Object.hasOwn(F,w)?F[w](A):e('#NAME?');
    }
    return w=='TRUE'?true:w=='FALSE'?false:e('#NAME?');
   }
   let y=ex(0);i++;return y;
  };
  const up=()=>{
   let a;
   if(is('-')||is('+')){const o=t[i++][5];a=up();if(o=='+')return a;const x=toN(a);return isE(x)?x:x==0?0:-x}
   a=prim();
   while(is('%')){i++;const x=toN(a);a=isE(x)?x:x/100}
   return a;
  };
  return U(ex(0));
 };
 const fmt=v=>isE(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):String(v||0);
 return order.map(([ref,c,r])=>ref+'\t'+fmt(get(c,r))+'\n').join('');
}
for(const id of D(I)){M(O+'/'+id,{recursive:true});W(O+'/'+id+'/values.txt',wb(R(I+'/'+id+'/workbook.txt','utf8')))}
