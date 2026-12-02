import fs from'node:fs';
const A=process.env.MAKEFUN_INPUT_DIR??'/input',B=process.env.MAKEFUN_OUTPUT_DIR??'/output',
[D,U,R,N,X,M,C]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e})),
E=v=>v&&typeof v=='object'&&typeof v.e=='string',
F=x=>Number.isFinite(x)?x:M,
G=/^ *([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?) *(%?) *$/,
tn=v=>{if(typeof v=='number'||v===null)return v??0;if(E(v))return v;if(typeof v=='boolean')return+v;const m=G.exec(v);return m?+m[1]/(m[2]=='%'?100:1):U;},
tx=v=>typeof v=='string'?v:v===null?'':E(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):String(+v.toPrecision(15)),
tb=v=>typeof v=='boolean'?v:E(v)?v:v===null||typeof v=='number'?!!v:{TRUE:true,FALSE:false}[v.toUpperCase()]??U,
rk=v=>typeof v=='number'?0:typeof v=='string'?1:2,
df=v=>typeof v=='number'?0:typeof v=='string'?'':false,
od=(a,b)=>{if(a===null)a=df(b);if(b===null)b=df(a);const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;},
cst=c=>c[0]==="'"?c.slice(1):{TRUE:true,FALSE:false}[c]??(/^-?\d+\.?\d*$/.test(c)?+c:c),
EP=Date.UTC(1899,11,30);
const TR=/ *(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,
co=s=>[s.charCodeAt(0)-64,+s.slice(1)],
tok=s=>{const t=[];let i=0;while(i<s.length){TR.lastIndex=i;const m=TR.exec(s);if(m===null)break;i=TR.lastIndex;if(m[1]!==undefined)t.push(['n',+m[1]]);else if(m[2]!==undefined)t.push(['s',m[2].slice(1,-1).replaceAll('""','"')]);else if(m[3]!==undefined){const q=m[3].replaceAll('$','').split(':'),a=co(q[0]),b=q[1]?co(q[1]):a;t.push(q[1]?['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['r',a[0],a[1]]);}else if(m[4]!==undefined)t.push(['w',m[4].toUpperCase()]);else t.push(['o',m[5]]);}return t;},
parse=s=>{const T=tok(s);let i=0;const rf=[],is=v=>T[i]?.[0]==='o'&&T[i][1]===v,BP={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const pr=()=>{const t=T[i++];if(t[0]==='w'){if(is('(')){i++;const a=[];for(;;){if(is(')'))break;if(a.length)i++;a.push(e(0));}i++;return['f',t[1],a];}return t[1]==='TRUE'||t[1]==='FALSE'?['l',t[1]==='TRUE']:['x',t[1]];}if(t[0]==='o'){const x=e(0);return i++,x;}if(t[0]==='r'||t[0]==='g')rf.push(t);return t[0]==='n'||t[0]==='s'?['l',t[1]]:t;},
un=()=>{let a=is('-')||is('+')?['u',T[i++][1],[un()]]:pr();while(is('%')){i++;a=['p',0,[a]];}return a;},
e=p=>{let a=un();while(T[i]?.[0]==='o'&&BP[T[i][1]]>p){const o=T[i++][1];a=['b',o,[a,e(BP[o])]];}return a;},
tr=e(0);tr.rf=rf;return tr;};
const sh=cl=>{const at={};for(const q of cl){const f=q.t[0]==='=';at[q.r*32+q.c]={c:q.c,r:q.r,f,a:f?parse(q.t.slice(1)):null,v:f?undefined:cst(q.t)};}
const fs=Object.values(at).filter(x=>x.f);
for(const x of fs){const o=[];for(const n of x.a.rf){if(n[0]==='r'){const g=at[n[2]*32+n[1]];if(g?.f)o.push(g);}else for(const g of fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])o.push(g);}x.d=o;}
let g=0;
for(const x of fs){const t=++g,q=[...x.d];while(q.length){const w=q.pop();if(w===x){x.y=1;break;}if(w.m===t)continue;w.m=t;q.push(...w.d);}}
const cv=(c,r)=>{const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.y)return C;if(x.v===undefined&&(x.v=ev(x.a))===null)x.v=0;return x.v;},
rt=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null,
cs=(q,c)=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let x=c??q[1];x<=(c??q[3]);x++)o.push(cv(x,r));return o;},
nm=a=>{const o=[];for(const x of a){const q=rt(x),vs=q!==null?cs(q):[tn(ev(x))];for(const v of vs){if(E(v))return v;if(typeof v=='number')o.push(v);}}return o;},
lk=(v,l,t)=>{let f=-1;const y=rk(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||E(x)||rk(x)!==y)continue;const o=od(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;},
wn=a=>{const v=tn(ev(a));return E(v)?v:Math.trunc(v);},
nz=a=>{const o=[];for(const x of a){const q=rt(x);if(q!==null){for(const v of cs(q))if(typeof v=='number')o.push(v);continue;}const v=ev(x);if(!E(v)&&v!==null&&(typeof v!=='string'||!E(tn(v))))o.push(1);}return o;},
ac=(a,l,h)=>a.length>=l&&a.length<=h;
const ag=(a,f)=>{const x=nm(a);return E(x)?x:f(x);},
sd=(a,l)=>{if(!ac(a,1,2))return U;const t=tx(ev(a[0])),n=E(t)?t:a.length===2?wn(a[1]):1;if(E(n))return n;if(n<0)return U;return l?t.slice(0,n):t.slice(t.length-n);},
pt=(a,k)=>{if(!ac(a,1,1))return U;const n=wn(a[0]);if(E(n))return n;if(n<61||n>2958465)return M;const d=new Date(EP+n*864e5);return k?k===1?d.getUTCMonth()+1:d.getUTCDate():d.getUTCFullYear();},
FN={
SUM:a=>ag(a,x=>F(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>ag(a,x=>x.length?F(x.reduce((s,v)=>s+v,0)/x.length):D),
MIN:a=>ag(a,x=>x.length?x.reduce((m,v)=>v<m?v:m):0),
MAX:a=>ag(a,x=>x.length?x.reduce((m,v)=>v>m?v:m):0),
COUNT:a=>nz(a).length,
IF:a=>{if(!ac(a,2,3))return U;const c=tb(ev(a[0]));if(E(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{if(!ac(a,3,4))return U;const v=ev(a[0]);if(E(v))return v;if(v===null)return X;const q=rt(a[1]);if(q===null)return U;const c=wn(a[2]),p=E(c)?c:a.length===4?tb(ev(a[3])):true;if(E(p))return p;if(c<1)return U;if(c>q[3]-q[1]+1)return R;const k=lk(v,cs(q,q[1]),p?1:0);if(k<0)return X;return cv(q[1]+c-1,q[2]+k);},
INDEX:a=>{if(!ac(a,2,3))return U;const q=rt(a[0]);if(q===null)return U;let r=wn(a[1]);if(E(r))return r;let c=1;if(a.length===3){c=wn(a[2]);if(E(c))return c;}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return U;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return cv(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(!ac(a,2,3))return U;const v=ev(a[0]);if(E(v))return v;if(v===null)return X;const q=rt(a[1]);if(q===null)return U;let t=1;if(a.length===3){t=wn(a[2]);if(E(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return X;const k=lk(v,cs(q),t);return k<0?X:k+1;},
CONCAT:a=>{let s='';for(const x of a){const q=rt(x);for(const v of q!==null?cs(q):[ev(x)]){const t=tx(v);if(E(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,true),
RIGHT:a=>sd(a,false),
LEN:a=>{if(!ac(a,1,1))return U;const t=tx(ev(a[0]));return E(t)?t:t.length;},
DATE:a=>{if(!ac(a,3,3))return U;const y=wn(a[0]),m=E(y)?y:wn(a[1]),d=E(m)?m:wn(a[2]);if(E(d))return d;if(y<1900||y>9999)return M;const s=(Date.UTC(y,m-1,1)-EP)/864e5+d-1;if(s<61||s>2958465)return M;return s;},
YEAR:a=>pt(a,0),
MONTH:a=>pt(a,1),
DAY:a=>pt(a,2)};
const EV={l:n=>n[1],r:n=>cv(n[1],n[2]),g:()=>U,x:()=>N,u:n=>{const v=ev(n[2][0]);if(n[1]==='+')return v;const x=tn(v);return E(x)?x:-x;},p:n=>(x=>E(x)?x:x/100)(tn(ev(n[2][0]))),f:n=>{const f=FN[n[1]];return typeof f=='function'?f(n[2]):N;},b:n=>bn(n[1],ev(n[2][0]),ev(n[2][1]))},
ev=n=>EV[n[0]](n),
bn=(o,a,b)=>{if(o==='&'){const s=tx(a),t=E(s)?s:tx(b);return E(t)?t:s+t;}if('=<><><=>='.includes(o)){if(E(a))return a;if(E(b))return b;const r=od(a,b);return o==='='?r===0:o==='<>'?r!==0:o==='<'?r<0:o==='<='?r<=0:o==='>'?r>0:r>=0;}const x=tn(a),y=E(x)?x:tn(b);if(E(y))return y;if('+-*'.includes(o))return F(o==='+'?x+y:o==='-'?x-y:x*y);if(o==='/')return y===0?D:F(x/y);if(x===0)return y===0?M:y<0?D:0;return F(Math.pow(x,y));};
return cv;};
for(const id of fs.readdirSync(A).sort()){const cl=[];for(const m of fs.readFileSync(A+'/'+id+'/workbook.txt','utf8').matchAll(/^([A-Z])([1-9]\d{0,2})\t(.*)$/gm))cl.push({f:m[1]+m[2],c:m[1].charCodeAt(0)-64,r:+m[2],t:m[3]});const cv=sh(cl);let o='';for(const c of cl)if(c.t[0]==='='){const v=cv(c.c,c.r);o+=c.f+'\t'+(E(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):JSON.stringify(v))+'\n';}fs.mkdirSync(B+'/'+id,{recursive:true});fs.writeFileSync(B+'/'+id+'/values.txt',o);}
