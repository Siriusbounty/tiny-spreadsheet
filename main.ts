import fs from'node:fs';
const C=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'];
const[D,V,R,N,A,U,G]=C.map((_,i)=>[i]);
const EN=['E',N];
const qs='string',qb='boolean';
const ie=v=>Object(v)===v;
const _=v=>typeof v;
const lc=v=>v.toLowerCase();
const Y='TRUE',Z='FALSE';
const isT=t=>ie(t)&&(t[0]=='R'||t[0]=='r');
const rk=v=>'nsb'.indexOf(_(v)[0]);
const tn=v=>{if(!rk(v)|v==null|_(v)==qb)return +v||0;if(ie(v))return v;let t=v.trim(),x=parseFloat(t);if(x!=+t.replace('%',''))return V;return /%/.test(t)?x/100:x;};
const tt=v=>_(v)==qs?v:v==null?'':_(v)==qb?v?Y:Z:ie(v)?v:+v.toPrecision(15)+'';
const tb=v=>_(v)==qb?v:!rk(v)?v!=0:v==null?false:ie(v)?v:lc(v)=='true'?1:lc(v)=='false'?0:V;
const df=(v,w)=>v==null?w==null|!rk(w)?0:_(w)==qs?'':false:v;
function cp(a,o,b){
if(ie(a)|ie(b))return ie(a)?a:b;
let x=df(a,b),y=df(b,x),r=rk(x)-rk(y);
if(!r){
if(_(x)==qs){let p=lc(x),q=lc(y);r=p<q?-1:+(p>q);}
else r=x<y?-1:+(x>y);
}
return eval('r'+(o=='='?'==':o=='<>'?'!=':o)+'0');
}
let K,F,J,M,L;
const mm=(a,b)=>a<b?[a,b]:[b,a];
const rf=s=>{
let k=s.match(/\d+/)*32+s.charCodeAt(s[0]=='$')-64;
return W.push(k),k;
};
const rg=(a,b)=>{
let u=mm(a>>5,b>>5),v=mm(a&31,b&31),x=['R',u[0]<<5|v[0],u[1]<<5|v[1]];
rc(x,j=>{W.push(j)});
return x;
};
const bd=t=>{
let a=t[1],y=t[2]||a;
return[a>>5,a&31,y>>5,y&31];
};
const rc=(x,f)=>{
let[r1,c1,r2,c2]=bd(x),e;
for(let r=r1;r<=r2;r++)for(let q=c1;q<=c2;q++)if((e=f(r*32+q))!=null)return e;
};
const cy=k=>{let s={},t=[...J[k]];while(t.length){let x=t.pop();if(x==k)return true;if(!s[x])s[x]=1,t.push(...(J[x]||[]));}return false;};
const rd=k=>{if(k in M)return M[k];return M[k]=F[k]!=null?cy(k)?G:ev(F[k])??0:null;};
let T,p,W=[];
const tk=s=>{
let a=[],m,r=/\s+|(\d+(?:\.\d+)?)|"((?:[^"]|"")*)"|(\$?[A-Z]\$?\d+)|([A-Za-z]+)|([<>=][=>]?|[+*/^%&,():-])/y;
let h=[x=>+x[1],x=>['s',x[2].replace(/""/g,'"')],x=>['r',rf(x[3])],x=>['w',x[4].toUpperCase()],x=>x[5]];
while(r.lastIndex<s.length){m=r.exec(s);if(!m)return 0;m.some((v,j)=>j&&v!=null&&a.push(h[j-1](m)));}
return a;
};
const ps=s=>{
W=[],T=tk(s);
if(!T)return EN;
p=0;
let a=g0();return p<T.length?(W=[],EN):a;
};
const bl=(f,o)=>{let a=f();while(o.includes(T[p]))a=['o',T[p++],a,f()];return a;};
const g0=()=>bl(g1,'<=<>='),g1=()=>bl(g2,'&'),g2=()=>bl(g3,'+-'),g3=()=>bl(g4,'*/'),g4=()=>bl(g5,'^');
const g5=()=>{let a='+-'.includes(T[p])?['u',T[p++],g5()]:g7();while(T[p]=='%')p++,a=['u','%',a];return a;};
const g7=()=>{
let t=T[p++];
if(t===+t)return t;
if(ie(t)){
if(t[0]=='s')return t;
if(t[0]=='r'){
if(T[p]==':'&&p++)return rg(t[1],T[p++][1]);
return t;
}
if(t[0]=='w'){
let n=t[1];
if(n==Y|n==Z)return n==Y;
if(T[p++]!='(')return EN;
let a=[];
if(T[p]!=')')do{a.push(g0());}while(T[p]==','&&p++);
T[p]==')'&&p++;
return['c',n,a];
}
}
if(t=='('){let a=g0();T[p]==')'&&p++;return a;}
return EN;
};
const ev=a=>{if(!ie(a))return a;let t=a[0];if(t=='R')return V;if(t=='E'|t=='s')return a[1];if(t=='r')return rd(a[1]);if(t=='u'){let x=ev(a[2]);if(ie(x))return x;if(a[1]=='+')return x;let y=tn(x);return ie(y)?y:a[1]=='%'?y/100:-y;}if(t=='o'){let o=a[1],l=ev(a[2]),r=ev(a[3]);if(ie(l))return l;if(ie(r))return r;if(o=='&')return tt(l)+tt(r);if('<=>'.includes(o[0]))return cp(l,o,r);let x=tn(l),y=tn(r);if(ie(x)|ie(y))return ie(x)?x:y;let s=o=='^'?x**y:eval(x+o+' '+y);if(o=='^'&!x&y<=0)return y<0?D:U;if(o=='/'&!y)return D;return isFinite(s)?s:U;}return fn(a[1],a[2]);};
const at=(a,i)=>{
let x=tn(ev(a[i]));
return ie(x)?x:Math.trunc(x);
};
function lk(v,s,t){let b=-1,i=-1;for(let c of s){i++;if(c==null||ie(c)||_(c)!=_(v))continue;let r=cp(c,'<',v)?-1:cp(c,'>',v)?1:0;if(!t){if(!r)return i;}else if(t*r>0)break;else b=i;}return b;}
const wk=(a,f)=>{
let e;
for(let x of a)if((e=isT(x)?rc(x,j=>f(rd(j),1)):f(ev(x),0))!=null)return e;
};
const ag=(k,a)=>{
let s=0,c=0,m=(k==2?1:-1)/0;
const ad=v=>{s+=v,c++,m=k==2&&v<m?v:k==3&&v>m?v:m;}
let e=wk(a,(v,r)=>{
if(v==null)return;
if(ie(v))return v;
if(r){!rk(v)&&ad(v);}
else{let y=tn(v);return ie(y)?y:ad(y);}
});
if(e!=null)return e;
if(k==1&&c==0)return D;
if(k<2&&!isFinite(s))return U;
return k==0?s:k==1?s/c:c==0?0:m;
};
const ct=(k,a)=>{
let c=0;
wk(a,(v,r)=>{
if(!rk(v)||!r&&(_(v)==qb||_(v)==qs&&!ie(tn(v))))c++;
});
return c;
};
const cn=(k,a)=>{
let s='',e=wk(a,v=>{
let y=tt(v);
if(ie(y))return y;
s+=y;
});
return e??s;
};
const fi=(k,a)=>{
let c=tb(ev(a[0]));
return ie(c)?c:c?ev(a[1]):a[2]!=null?ev(a[2]):false;
};
const vl=(k,a)=>{
let v=ev(a[0]);
if(ie(v))return v;
if(v==null)return A;
let t=a[1];
if(!isT(t))return V;
let c;if(ie(c=at(a,2)))return c;
let ap=a.length<4||tb(ev(a[3]));
if(ie(ap))return ap;
if(c<1)return V;
let b=bd(t);
if(c>b[3]-b[1]+1)return R;
let s=[];
for(let r=b[0];r<=b[2];)s.push(rd(r++*32+b[1]));
let i=lk(v,s,ap);
if(i<0)return A;
return rd((b[0]+i)*32+b[1]+c-1);
};
const ix=(k,a)=>{
let t=a[0];
if(!isT(t))return V;
let b=bd(t),r,c;
if(a.length==2){
let x;if(ie(x=at(a,1)))return x;
r=b[2]==b[0]&&b[3]>b[1]?1:x;
c=r==1?x:1;
}
else{
if(ie(r=at(a,1)))return r;if(ie(c=at(a,2)))return c;
}
if(r<1||c<1)return V;
if(r>b[2]-b[0]+1||c>b[3]-b[1]+1)return R;
return rd((b[0]+r-1)*32+b[1]+c-1);
};
const E=Date.UTC(1899,11,30);
const mt=(k,a)=>{
let v=ev(a[0]);
if(ie(v))return v;
if(v==null)return A;
let t=a[1];
if(!isT(t))return V;
let tp=1;
if(a.length==3){if(ie(tp=at(a,2)))return tp;tp=Math.sign(tp);}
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
if(a.length==2&&ie(n=at(a,1)))return n;
if(n<0)return V;
return w?s.slice(-n||1/0):s.slice(0,n);
};
const dt=(k,a)=>{
let[y,m,d]=[at(a,0),at(a,1),at(a,2)];
for(let x of[y,m,d])if(ie(x))return x;
if(y<1900||y>9999)return U;
let s=(Date.UTC(y,m-1,d)-E)/864e5;
if(s<61|s>2958465)return U;
return s;
};
const ym=(w,a)=>{
let s=at(a,0);
if(ie(s))return s;
if(s<61|s>2958465)return U;
let d=new Date(E+s*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][w];
};
const fn=(n,a)=>{
let h=H[n];
if(!h)return N;
if(a.length<h[0]||a.length>h[1])return V;
return h[2](h[3]||0,a);
};
const H={SUM:[,,ag],AVERAGE:[,,ag,1],MIN:[,,ag,2],MAX:[,,ag,3],COUNT:[,,ct],IF:[2,3,fi],VLOOKUP:[3,4,vl],INDEX:[2,3,ix],MATCH:[2,3,mt],CONCAT:[,,cn],LEFT:[1,2,lx],RIGHT:[1,2,lx,1],LEN:[1,1,lx,2],DATE:[3,3,dt],YEAR:[1,1,ym],MONTH:[1,1,ym,1],DAY:[1,1,ym,2]};
const fm=v=>!rk(v)?''+v:_(v)==qs?JSON.stringify(v):_(v)==qb?v?Y:Z:C[v[0]];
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
let v=c[0]=="'"?c.slice(1):c==Y||c==Z?c==Y:/^-?\d+(\.\d+)?$/.test(c)?+c:c;
K[k]=v;
}
}
M={...K};
for(let k of L)o+=String.fromCharCode(k&31|64)+(k>>5)+'\t'+fm(rd(k))+'\n';
let d=O+'/'+id;fs.mkdirSync(d,{recursive:true});fs.writeFileSync(d+'/values.txt',o);
}
