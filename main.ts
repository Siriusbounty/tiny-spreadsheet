import fs from'node:fs';
const C=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'];
const[D,V,R,N,A,U,G]=C.map((_,i)=>({e:i}));
const qn='number',qs='string',qb='boolean';
const ie=v=>v instanceof Object;
const isT=t=>Array.isArray(t)&&(t[0]=='r'||t[0]=='R');
const rk=v=>typeof v==qn?0:typeof v==qs?1:2;
const tn=v=>{
if(typeof v==qn||v==null||typeof v==qb)return typeof v==qn?v:v==null?0:v?1:0;
if(ie(v))return v;
if(!/^ *[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)? *%? *$/.test(v))return V;
let x=parseFloat(v);
return/% *$/.test(v)?x/100:x;
};
const tt=v=>typeof v==qs?v:v==null?'':typeof v==qb?v?'TRUE':'FALSE':ie(v)?v:''+v.toPrecision(15)*1;
const tb=v=>typeof v==qb?v:typeof v==qn?v!=0:v==null?false:ie(v)?v:v.toLowerCase()=='true'?true:v.toLowerCase()=='false'?false:V;
const df=(v,w)=>v==null?w==null?0:typeof w==qn?0:typeof w==qs?'':false:v;
function cp(a,o,b){
if(ie(a))return a;
if(ie(b))return b;
let x=df(a,b),y=df(b,x),r=rk(x)-rk(y);
if(!r){
if(typeof x==qs){let p=x.toLowerCase(),q=y.toLowerCase();r=p<q?-1:p>q?1:0;}
else r=x<y?-1:x>y?1:0;
}
return{'=':r==0,'<>':r!=0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o];
}
let K={},F={},J={},M,L=[];
const mm=(a,b)=>a<b?[a,b]:[b,a];
const rf=s=>{
let k=+s.replace(/[^0-9]/g,'')*32+s.charCodeAt(s[0]=='$'?1:0)-64;
W.push(k);
return k;
};
const rg=(a,b)=>{
let u=mm(a>>5,b>>5),v=mm(a&31,b&31);
for(let r=u[0];r<=u[1];r++)for(let c=v[0];c<=v[1];c++)W.push(r*32+c);
return['R',u[0]*32+v[0],u[1]*32+v[1]];
};
const bd=t=>{
let x=t[1],y=t[0]=='r'?t[1]:t[2];
return[x>>5,x&31,y>>5,y&31];
};
const rc=(x,f)=>{
let[r1,c1,r2,c2]=bd(x);
for(let r=r1;r<=r2;r++)for(let q=c1;q<=c2;q++){let e=f(r*32+q);if(e!==undefined)return e;}
};
const cy=k=>{
let s=new Set(),t=J[k].slice();
while(t.length){
let x=t.pop();
if(x==k)return true;
if(s.has(x))continue;
s.add(x);
t.push(...(J[x]||[]));
}
return false;
};
const rd=k=>{
if(k in M)return M[k];
let v=F[k]!==undefined?cy(k)?G:ev(F[k])??0:null;
M[k]=v;
return v;
};
let T=[],p=0,W=[];
const tk=s=>{
let a=[],i=0,m,r=/\s+|(\d+(?:\.\d+)?)|"((?:[^"]|"")*)"|(\$?[A-Z]\$?\d+)|([A-Za-z]+)|(<=|>=|<>|[=<>+*/^%&,():-])/y;
let h=[x=>+x[1],x=>['s',x[2].replace(/""/g,'"')],x=>['r',rf(x[3])],x=>['w',x[4].toUpperCase()],x=>x[5]];
while(i<s.length){
m=r.exec(s);
if(!m)return 0;
i=r.lastIndex;
for(let j=1;j<6;j++)if(m[j]!=null){a.push(h[j-1](m));break;}
}
return a;
};
const ps=s=>{
W=[];
T=tk(s);
if(!T)return['E',N];
p=0;
let a=g0();
if(p<T.length){W=[];return['E',N];}
return a;
};
const bl=(f,o)=>{
let a=f();
while(o.indexOf(T[p])>=0){
let x=T[p++];
a=['o',x,a,f()];
}
return a;
};
function g0(){return bl(g1,['=','<>','<','>','<=','>=']);}
function g1(){return bl(g2,'&');}
function g2(){return bl(g3,'+-');}
function g3(){return bl(g4,'*/');}
function g4(){return bl(g5,'^');}
const g5=()=>{
let o=T[p];
if(o=='+'||o=='-'){p++;let a=g5();return o=='+'?a:['u','-',a];}
return g6();
};
const g6=()=>{
let a=g7();
while(T[p]=='%'){p++;a=['u','%',a];}
return a;
};
const g7=()=>{
let t=T[p++];
if(t===+t)return t;
if(Array.isArray(t)){
if(t[0]=='s')return t;
if(t[0]=='r'){
if(T[p]==':'){p++;let u=T[p++];return rg(t[1],u[1]);}
return t;
}
if(t[0]=='w'){
let n=t[1];
if(n=='TRUE'||n=='FALSE')return n=='TRUE';
if(T[p]!='(')return['E',N];
p++;
let a=[];
if(T[p]!=')')do{a.push(g0());}while(T[p]==','&&p++);
if(T[p]==')')p++;
return['c',n,a];
}
}
if(t=='('){let a=g0();if(T[p]==')')p++;return a;}
return['E',N];
};
const ev=a=>{
if(typeof a!='object')return a;
let t=a[0];
if(t=='R')return V;
if(t=='E'||t=='s')return a[1];
if(t=='r')return rd(a[1]);
if(t=='u'){
let x=ev(a[2]);
if(ie(x))return x;
if(a[1]=='+')return x;
let y=tn(x);
return ie(y)?y:a[1]=='%'?y/100:-y;
}
if(t=='o'){
let o=a[1],l=ev(a[2]);
if(ie(l))return l;
let r=ev(a[3]);
if(ie(r))return r;
if(o=='&')return tt(l)+tt(r);
if('<=>'.includes(o[0]))return cp(l,o,r);
let x=tn(l),y=tn(r);
if(ie(x))return x;
if(ie(y))return y;
let s=o=='+'?x+y:o=='-'?x-y:o=='*'?x*y:o=='/'?x/y:x**y;
if(o=='^'&&x==0&&y<0)return D;
if(o=='^'&&(x==0&&y==0||s!==s))return U;
if(o=='/'&&y==0)return D;
return isFinite(s)?s:U;
}
return fn(a[1],a[2]);
};
const at=(a,i)=>{
let x=tn(ev(a[i]));
if(ie(x))return x;
return Math.trunc(x);
};
function lk(v,s,t){
let b=-1;
for(let i=0;i<s.length;i++){
let c=s[i];
if(c==null||ie(c)||typeof c!=typeof v)continue;
let r;
if(typeof c==qs){let a=c.toLowerCase(),q=v.toLowerCase();r=a<q?-1:a>q?1:0;}
else r=c<v?-1:c>v?1:0;
if(t==0){if(r==0)return i;}
else if(t==1?r>0:r<0)break;
else b=i;
}
return b;
}
const wk=(a,f)=>{
for(let x of a){
let e=isT(x)?rc(x,j=>f(rd(j),1)):f(ev(x),0);
if(e!==undefined)return e;
}
};
const ag=(k,a)=>{
let s=0,c=0,m=k==2?Infinity:-Infinity;
function ad(v){
s+=v;
c++;
m=k==2?Math.min(m,v):k==3?Math.max(m,v):m;
}
let e=wk(a,(v,r)=>{
if(v==null)return;
if(ie(v))return v;
if(r){if(typeof v==qn)ad(v);}
else{
let y=tn(v);
if(ie(y))return y;
ad(y);
}
});
if(e!==undefined)return e;
if(k==1&&c==0)return D;
if(k<2&&!isFinite(s))return U;
return k==0?s:k==1?s/c:c==0?0:m;
};
const ct=(k,a)=>{
let c=0;
wk(a,(v,r)=>{
if(typeof v==qn)c++;
else if(!r&&(typeof v==qb||typeof v==qs&&!ie(tn(v))))c++;
});
return c;
};
const cn=(k,a)=>{
let s='';
let e=wk(a,v=>{
let y=tt(v);
if(ie(y))return y;
s+=y;
});
if(e!==undefined)return e;
return s;
};
const fi=(k,a)=>{
let c=tb(ev(a[0]));
if(ie(c))return c;
if(c)return ev(a[1]);
return a.length==3?ev(a[2]):false;
};
const vl=(k,a)=>{
let v=ev(a[0]);
if(ie(v))return v;
if(v==null)return A;
let t=a[1];
if(!isT(t))return V;
let c=at(a,2);
if(ie(c))return c;
let ap=a.length==4?tb(ev(a[3])):true;
if(ie(ap))return ap;
if(c<1)return V;
let b=bd(t);
if(c>b[3]-b[1]+1)return R;
let s=[];
for(let r=b[0];r<=b[2];r++)s.push(rd(r*32+b[1]));
let i=lk(v,s,ap?1:0);
if(i<0)return A;
return rd((b[0]+i)*32+b[1]+c-1);
};
const ix=(k,a)=>{
let t=a[0];
if(!isT(t))return V;
let b=bd(t),r,c;
if(a.length==2){
let x=at(a,1);
if(ie(x))return x;
r=b[2]==b[0]&&b[3]>b[1]?1:x;
c=r==1?x:1;
}
else{
r=at(a,1);
if(ie(r))return r;
c=at(a,2);
if(ie(c))return c;
}
if(r<1||c<1)return V;
if(r>b[2]-b[0]+1||c>b[3]-b[1]+1)return R;
return rd((b[0]+r-1)*32+b[1]+c-1);
};
const mt=(k,a)=>{
let v=ev(a[0]);
if(ie(v))return v;
if(v==null)return A;
let t=a[1];
if(!isT(t))return V;
let tp=1;
if(a.length==3){
tp=at(a,2);
if(ie(tp))return tp;
tp=tp>0?1:tp<0?-1:0;
}
let b=bd(t);
if(b[2]>b[0]&&b[3]>b[1])return A;
let s=[];
rc(t,j=>{s.push(rd(j));});
let i=lk(v,s,tp);
return i<0?A:i+1;
};
const lx=(w,a)=>{
let s=tt(ev(a[0]));
if(ie(s))return s;
if(w==2)return s.length;
let n=1;
if(a.length==2){
n=at(a,1);
if(ie(n))return n;
}
if(n<0)return V;
return w==0?s.slice(0,n):n==0?'':s.slice(-n);
};
const dt=(k,a)=>{
let z=[at(a,0),at(a,1),at(a,2)];
for(let x of z)if(ie(x))return x;
let[y,m,d]=z;
if(y<1900||y>9999)return U;
let s=(Date.UTC(y,m-1,d)-Date.UTC(1899,11,30))/86400000;
if(!(s>=61&&s<=2958465))return U;
return s;
};
const ym=(w,a)=>{
let s=at(a,0);
if(ie(s))return s;
if(!(s>=61&&s<=2958465))return U;
let d=new Date(Date.UTC(1899,11,30)+s*86400000);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][w];
};
const fn=(n,a)=>{
let h=H[n];
if(!h)return N;
if(a.length<h[0]||a.length>h[1])return V;
return h[2](h[3]||0,a);
};
const H={SUM:[,,ag],AVERAGE:[,,ag,1],MIN:[,,ag,2],MAX:[,,ag,3],COUNT:[,,ct],IF:[2,3,fi],VLOOKUP:[3,4,vl],INDEX:[2,3,ix],MATCH:[2,3,mt],CONCAT:[,,cn],LEFT:[1,2,lx],RIGHT:[1,2,lx,1],LEN:[1,1,lx,2],DATE:[3,3,dt],YEAR:[1,1,ym],MONTH:[1,1,ym,1],DAY:[1,1,ym,2]};
const fm=v=>typeof v==qn?''+v:typeof v==qs?JSON.stringify(v):typeof v==qb?v?'TRUE':'FALSE':C[v.e];
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
for(let id of fs.readdirSync(I).sort()){
K={};
F={};
J={};
L=[];
let o='';
for(let ln of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n').slice(0,-1)){
let e=ln.split('\t'),k=rf(e[0]),c=e[1];
if(c[0]=='='){
F[k]=ps(c.slice(1));
L.push(k);
J[k]=W,W=[];
}
else{
let v=c[0]=="'"?c.slice(1):c=='TRUE'?true:c=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(c)?+c:c;
K[k]=v;
}
}
M={...K};
for(let k of L)o+=String.fromCharCode(64+(k&31))+(k>>5)+'\t'+fm(rd(k))+'\n';
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',o);
}
