import{An as e,At as t,B as n,Dn as r,Dt as i,En as a,Et as o,F as s,G as c,I as l,Jt as u,K as d,L as f,Mn as p,Nn as m,Nt as h,On as g,Ot as _,Pn as v,Tn as y,V as b,Vt as x,Xt as S,Y as C,Zt as w,_ as T,_n as E,_t as D,an as O,bt as k,c as A,d as j,gn as ee,gt as M,ht as te,in as N,jn as P,kn as ne,l as re,m as ie,mn as ae,mt as oe,nn as se,nt as ce,on as le,ot as ue,p as de,q as fe,s as pe,t as me,tt as he,vn as ge,wn as _e,wt as ve,z as ye}from"./main-BYc5DedX.js";import{$ as be,$t as xe,A as Se,B as Ce,Bt as F,C as we,Ct as I,Dt as Te,E as L,Et as Ee,F as R,Ft as z,G as De,H as Oe,Ht as ke,I as Ae,It as je,J as Me,Jt as Ne,K as Pe,Kt as B,L as Fe,Lt as Ie,M as Le,Nt as Re,O as ze,Ot as Be,P as Ve,Pt as He,Qt as Ue,R as We,Rt as Ge,St as Ke,T as qe,Tt as Je,U as Ye,Ut as Xe,Vt as Ze,Wt as Qe,X as $e,Xt as et,Y as tt,Yt as nt,Z as rt,Zt as it,_ as at,an as ot,b as st,bt as ct,c as lt,cn as ut,d as dt,en as ft,et as pt,f as mt,h as ht,in as gt,j as _t,k as vt,kt as yt,ln as bt,lt as xt,m as St,nn as Ct,nt as wt,o as Tt,on as Et,p as Dt,qt as Ot,sn as kt,tn as At,tt as jt,w as Mt,wt as Nt,x as Pt,xt as Ft,z as It,zt as Lt}from"./map-picture-CVwRyi7y.js";var Rt=[2,5],zt=1.5,Bt=3,Vt=.6,Ht=.5,Ut=5,Wt=1.5,Gt=.6,Kt=.1,qt=600,Jt=64,Yt=16,Xt={still:4,sway:2.8,hop:1.2,flutter:5,wander:1.6,drive:.8,swim:3,bob:2.4},Zt=new WeakMap;function Qt(e){let t=Zt.get(e);if(t)return t;let n=new Map;for(let t of e.map.routes){let e=t.loop&&t.points.length>1?[...t.points,t.points[0]]:[...t.points],r=[0];for(let t=1;t<e.length;t++)r.push(r[t-1]+Math.hypot(e[t][0]-e[t-1][0],e[t][1]-e[t-1][1]));n.set(t.id,{pts:e,cum:r,length:r[r.length-1],loop:t.loop})}let r=[],i=new Uint8Array(e.map.things.length);return e.map.things.forEach((e,t)=>{let a=[[e.x,e.y],...e.perches??[]],o=e.route===void 0?void 0:n.get(e.route);_[e.kind].motion===`drive`&&o&&a.push(...o.pts);let s=e.x,c=e.y,l=e.x,u=e.y;for(let[e,t]of a)s=Math.min(s,e),c=Math.min(c,t),l=Math.max(l,e),u=Math.max(u,t);Math.max(e.x-s,l-e.x,e.y-c,u-e.y)+2+Gt>Yt&&(r.push({i:t,x0:s-2,y0:c-2,x1:l+2,y1:u+2}),i[t]=1)}),t={routes:n,far:r,isFar:i,baseSeed:0,base:[]},Zt.set(e,t),t}function $t(e,t){let{pts:n,cum:r}=e,i=1;for(;i<n.length-1&&r[i]<t;)i++;let a=n[i-1],o=n[i],s=r[i]-r[i-1],c=s>0?Math.max(0,Math.min(1,(t-r[i-1])/s)):0,l=s>0?s:1;return{x:a[0]+(o[0]-a[0])*c,y:a[1]+(o[1]-a[1])*c,hx:(o[0]-a[0])/l,hy:(o[1]-a[1])/l}}function en(e,t,n){let r=0,i=1/0;for(let a=1;a<e.pts.length;a++){let[o,s]=e.pts[a-1],[c,l]=e.pts[a],u=c-o,d=l-s,f=u*u+d*d,p=f>0?Math.max(0,Math.min(1,((t-o)*u+(n-s)*d)/f)):0,m=Math.hypot(o+u*p-t,s+d*p-n);m<i&&(i=m,r=e.cum[a-1]+Math.sqrt(f)*p)}return r}function tn(e){e.rng=e.rng+1831565813>>>0;let t=e.rng;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nn(e){return e===Be||e===z?1:e===He?2:e===Te?3:e===Re?4:0}function rn(e,t,n,r){return n<.2||r<.2||n>e.w-.2||r>e.h-.2||nn(nt(e,n,r))!==t?!1:Ie(e,n,r,7,.15)}function an(e,t,n,r,i,a){let o=Math.max(1,Math.ceil(Math.hypot(i-n,a-r)/.2));for(let s=1;s<=o;s++)if(!rn(e,t,n+(i-n)*s/o,r+(a-r)*s/o))return!1;return!0}function on(e,t){let n=e.map.things[t],r=n.perches??[];return r.length?r.some(([e,t])=>Math.hypot(e-n.x,t-n.y)<1e-6)?r:[[n.x,n.y],...r]:[[n.x,n.y]]}function sn(e,t,n){let r=-1,i=-1;for(let a=1;a<e.length;a++){let o=(t+a)%e.length,s=Math.hypot(e[o][0]-n.x,e[o][1]-n.y);if(s>4)return o;s>i&&(r=o,i=s)}return r}function cn(e,t){let n=e.map.things[t];return _[n.kind].needs===`binoculars`&&(n.perches?.length??0)>0}function ln(e,t,n){let r=Qt(e);r.baseSeed!==t&&(r.baseSeed=t,r.base=[]);let i=r.base,a=i[n];if(a)return a;let o=e.map.things[n],s=_[o.kind],c={x:o.x,y:o.y,phase:0,flip:!1,hx:o.x,hy:o.y,cx:o.x,cy:o.y,tx:o.x,ty:o.y,going:!1,timer:0,angle:0,s:0,dir:1,waiting:!1,perch:0,fleeing:!1,wary:!1,rest:0,rng:(t^Math.imul(n+1,2654435761))>>>0};c.phase=tn(c),c.angle=tn(c)*Math.PI*2,c.timer=Rt[0]+tn(c)*(Rt[1]-Rt[0]),c.flip=tn(c)<.5;let l=o.route===void 0?void 0:r.routes.get(o.route);if(s.motion===`drive`&&l&&l.length>0&&!cn(e,n)){c.s=en(l,o.x,o.y);let e=$t(l,c.s);c.x=e.x,c.y=e.y,c.flip=e.hx<-1e-6}return s.motion===`flutter`&&(c.x=c.cx+Gt*Math.cos(c.angle),c.y=c.cy+Gt*.6*Math.sin(c.angle)),i[n]=c,c}function un(e,t){return e.blocks[Math.floor(t/Jt)]?.[t%Jt]??ln(e.world,e.seed,t)}function dn(e,t){return Qt(e),{t:0,seed:t>>>0,world:e,blocks:[],picked:[]}}function fn(e,t,n,r,i,a){let o=a.x-e.x,s=a.y-e.y,c=o*t+s*n,l=Math.abs(o*n-s*t);return c>=-r/2&&c<=r/2+1.6&&l<=i/2+.6}function pn(e,t,n,r){let i=t-e.x,a=n-e.y,o=Math.hypot(i,a);return Math.abs(i)>1e-6&&(e.flip=i<0),o<=r?(e.x=t,e.y=n,!0):(e.x+=i/o*r,e.y+=a/o*r,!1)}function mn(e,t,n,r,i,a,o,s){let c=e.map.things[n],l=_[c.kind],u=l.motion;r.phase=(r.phase+i/Xt[u])%1;let d=cn(e,n);if(d){r.rest>0&&(r.rest=Math.max(0,r.rest-i));let t=Math.hypot(a.x-r.x,a.y-r.y)<3;if(r.wary&&!t&&(r.wary=!1),!r.fleeing&&!r.wary&&r.rest<=0&&o.binoculars<=0&&t){let t=sn(on(e,n),r.perch,a);if(t>=0){let[i,a]=on(e,n)[t];r.perch=t,r.hx=i,r.hy=a,r.fleeing=!0,r.wary=!0,r.going=!1,s.push({kind:`flee`,i:n,thing:c.kind})}}if(r.fleeing){let e=Ut*i;if(u===`flutter`){let t=r.hx-r.cx,n=r.hy-r.cy,i=Math.hypot(t,n);i<=e?(r.cx=r.hx,r.cy=r.hy,r.fleeing=!1,r.rest=Wt):(r.cx+=t/i*e,r.cy+=n/i*e),r.x=r.cx+Gt*Math.cos(r.angle),r.y=r.cy+Gt*.6*Math.sin(r.angle),Math.abs(t)>1e-6&&(r.flip=t<0)}else pn(r,r.hx,r.hy,e)&&(r.fleeing=!1,r.rest=Wt,r.tx=r.hx,r.ty=r.hy);return}}switch(u){case`drive`:{let e=c.route===void 0?void 0:t.get(c.route);if(!e||e.length<=0||d)return;let n=$t(e,r.s);if(fn(r,n.hx*r.dir,n.hy*r.dir,l.foot[0],l.foot[1],a)){r.waiting=!0;return}r.waiting=!1,r.s+=2*i*r.dir,e.loop?r.s=(r.s%e.length+e.length)%e.length:r.s>e.length?(r.s=2*e.length-r.s,r.dir=-1):r.s<0&&(r.s=-r.s,r.dir=1);let o=$t(e,r.s),s=o.x-r.x;r.x=o.x,r.y=o.y,Math.abs(s)>1e-6&&(r.flip=s<0);return}case`hop`:case`wander`:case`swim`:{let t=u===`hop`?zt:2,n=u===`hop`?Bt:u===`wander`?Vt:Ht;if(r.going){pn(r,r.tx,r.ty,n*i)&&(r.going=!1,r.timer=u===`hop`?Rt[0]+tn(r)*(Rt[1]-Rt[0]):u===`wander`?1+tn(r)*3:.5+tn(r)*1.5);return}if(r.timer-=i,r.timer>0)return;let a=nn(nt(e,r.hx,r.hy));for(let n=0;n<6;n++){let n=tn(r)*Math.PI*2,i=(u===`hop`?.4+.6*tn(r):Math.sqrt(tn(r)))*t,o=r.hx+Math.cos(n)*i,s=r.hy+Math.sin(n)*i;if(rn(e,a,o,s)&&an(e,a,r.x,r.y,o,s)){r.tx=o,r.ty=s,r.going=!0;return}}r.timer=.5;return}case`flutter`:{r.angle=(r.angle+i*Math.PI*2/Xt.flutter)%(Math.PI*2);let e=r.cx+Gt*Math.cos(r.angle),t=r.cy+Gt*.6*Math.sin(r.angle);Math.abs(e-r.x)>1e-6&&(r.flip=e<r.x),r.x=e,r.y=t;return}default:return}}function hn(e,t){let n=e.world,r=Qt(n),i=[],a=n=>{let r=un(e,n);return Math.hypot(r.x-t.x,r.y-t.y)<=48};for(let e of it(n,t.x-48-Yt,t.y-48-Yt,t.x+48+Yt,t.y+48+Yt))!r.isFar[e]&&a(e)&&i.push(e);let o=!1;for(let e of r.far)e.x1<t.x-48||e.x0>t.x+48||e.y1<t.y-48||e.y0>t.y+48||a(e.i)&&(i.push(e.i),o=!0);return o&&i.sort((e,t)=>e-t),i}function gn(e,t,n,r,i){let a=e.world,o=Qt(a),s=Math.min(t,r),c=Math.max(t,r),l=Math.min(n,i),u=Math.max(n,i),d=[],f=t=>{let n=un(e,t);return n.x>=s&&n.x<=c&&n.y>=l&&n.y<=u};for(let e of it(a,s-Yt,l-Yt,c+Yt,u+Yt))!o.isFar[e]&&f(e)&&d.push(e);let p=!1;for(let e of o.far)e.x1<s||e.x0>c||e.y1<l||e.y0>u||f(e.i)&&(d.push(e.i),p=!0);return p&&d.sort((e,t)=>e-t),d}function _n(e,t,n,r,i){let a=[],o=Math.max(0,n),s=Math.min(qt,Math.max(1,Math.ceil(o/Kt))),c=o/s,l=t.t+o,u=t.blocks;if(c>0){let n=Qt(e).routes,o=hn(t,r);if(o.length){let l=u.slice(),d=new Set;for(let u of o){let o=Math.floor(u/Jt);d.has(o)||(l[o]=l[o]?l[o].slice():[],d.add(o));let f={...un(t,u)};for(let t=0;t<s;t++)mn(e,n,u,f,c,r,i,a);l[o][u%Jt]=f}u=l}}let d=t.picked;if(d.some(e=>e.until<=l)){for(let t of d)t.until<=l&&a.push({kind:`back`,i:t.i,thing:e.map.things[t.i].kind});d=d.filter(e=>e.until>l)}return{life:{t:l,seed:t.seed,world:t.world,blocks:u,picked:d},events:a}}function vn(e,t){return e.picked.some(n=>n.i===t&&n.until>e.t)}function yn(e,t){let n=un(e,t),r=_[e.world.map.things[t].kind],i=vn(e,t);return{x:n.x,y:n.y,phase:n.phase,flip:n.flip,hidden:i&&r.pick===`shell`,fruit:r.pick!==void 0&&!i}}function bn(e,t){let n=e.world.map.things[t];return!n||!_[n.kind].pick||vn(e,t)?e:{...e,picked:[...e.picked,{i:t,until:e.t+60}]}}var xn=.1,Sn=.02,Cn=1.2,wn=.8,Tn=.2,En=.85;function Dn(e,n,r=!1){let i=Math.max(0,Math.min(o.length-1,Math.floor(e.speed)));return o[i]*(n?t:r?En:1)}function On(e,t,n,r,i){if(r===0&&i===0)return;if(Ie(e,n.x+r,n.y+i,t,.3)){n.x+=r,n.y+=i,n.moved+=Math.hypot(r,i);return}let a=0,o=1;for(let s=0;s<5;s++){let s=(a+o)/2;Ie(e,n.x+r*s,n.y+i*s,t,.3)?a=s:o=s}a>0&&(n.x+=r*a,n.y+=i*a,n.moved+=Math.hypot(r,i)*a)}function kn(e,t,n,r,i){let a=Math.hypot(r,i);if(a<1e-12)return;let o=Math.max(1,Math.ceil(a/xn)),s=r/o,c=i/o;for(let r=0;r<o;r++)On(e,t,n,s,0),On(e,t,n,0,c)}function An(e,t,n,r,i){let a=ke(r),o=t.x,s=t.y;if(!Ie(e,o,s,a,.3)){let t=Xe(e,o,s,a);t&&(o=t.x,s=t.y)}let c={x:o,y:s,moved:0},l=Ne(e,o,s),u=Dn(r,l===`deep`,l===`marsh`),d=Math.max(0,n)*u,f=t.path;if(i){f=[];let t=Math.hypot(i.x,i.y);if(t>Sn&&d>0){let n=Math.min(1,t)/t;kn(e,a,c,i.x*n*d,i.y*n*d)}}else if(f.length&&d>0){let t=d,n=0;for(;t>1e-9&&n<f.length;){let r=f[n],i=r.x-c.x,o=r.y-c.y,s=Math.hypot(i,o);if(s<1e-9){n++;continue}let l=c.moved,u=Math.min(1,t/s);kn(e,a,c,i*u,o*u);let d=c.moved-l;if(t-=d,Math.hypot(r.x-c.x,r.y-c.y)<1e-6){n++;continue}if(d<1e-9){n=f.length;break}if(u<1||d<s*u-1e-9)break}f=n>=f.length?[]:f.slice(n)}let p=c.x-t.x,m=c.y-t.y,h=c.moved>1e-9,g=t.view,_=t.flip;if(h){let e=-m,n=Math.abs(p);g=t.view===`back`?e>n*wn?`back`:`front`:e>n*Cn?`back`:`front`,n>Math.hypot(p,m)*Tn&&(_=p<0)}return{x:c.x,y:c.y,view:g,flip:_,moving:h,path:f,walked:t.walked+c.moved}}var jn=1.4,Mn=.006,Nn=16,Pn=.75,Fn=Math.SQRT2,In=1.001,Ln=1.25,Rn=64,zn=192,V=3e5,H=16e4,U={g:new Float64Array,parent:new Int32Array,seen:new Uint32Array,closed:new Uint32Array,heapNode:new Int32Array(1024),heapF:new Float64Array(1024),stamp:0};function Bn(e){if(U.g.length<e){let t=Math.max(e,U.g.length*2);U.g=new Float64Array(t),U.parent=new Int32Array(t),U.seen=new Uint32Array(t),U.closed=new Uint32Array(t),U.stamp=0}return U.stamp++,U.stamp>=4294967295&&(U.seen.fill(0),U.closed.fill(0),U.stamp=1),U}function Vn(e){return e.ww*(e.y1-e.y0+1)>H}function Hn(){U.g.length<=H||(U.g=new Float64Array,U.parent=new Int32Array,U.seen=new Uint32Array,U.closed=new Uint32Array,U.heapNode=new Int32Array(1024),U.heapF=new Float64Array(1024),U.stamp=0)}function Un(){let e=new Int32Array(U.heapNode.length*2),t=new Float64Array(U.heapF.length*2);e.set(U.heapNode),t.set(U.heapF),U.heapNode=e,U.heapF=t}function Wn(e,t,n,r=48){let i=t=>Math.max(0,Math.min(e.w-1,Math.floor(t))),a=t=>Math.max(0,Math.min(e.h-1,Math.floor(t))),o=i(Math.min(t.x,n.x)-r),s=i(Math.max(t.x,n.x)+r);return{x0:o,y0:a(Math.min(t.y,n.y)-r),x1:s,y1:a(Math.max(t.y,n.y)+r),ww:s-o+1}}function Gn(e,t,n){return t>=e.x0&&t<=e.x1&&n>=e.y0&&n<=e.y1}function Kn(e,t,n){let r=n%e.w;return((n-r)/e.w-t.y0)*t.ww+(r-t.x0)}function qn(e,t){return Math.hypot(e.x-t.x,e.y-t.y)>Rn?Ln:In}function Jn(e,t,n,r,i,a,o=In,s=1/0){let c=0,{g:l,parent:u,seen:d,closed:f,stamp:p}=Bn(n.ww*(n.y1-n.y0+1)),m=0,h=(e,t)=>{m>=U.heapNode.length&&Un();let n=U.heapNode,r=U.heapF,i=m++;for(;i>0;){let e=i-1>>1;if(r[e]<=t)break;n[i]=n[e],r[i]=r[e],i=e}n[i]=e,r[i]=t},g=()=>{let e=U.heapNode,t=U.heapF,n=e[0];m--;let r=e[m],i=t[m],a=0;for(;;){let n=2*a+1;if(n>=m||(n+1<m&&t[n+1]<t[n]&&n++,t[n]>=i))break;e[a]=e[n],t[a]=t[n],a=n}return e[a]=r,t[a]=i,n};for(let t of r){let r=Kn(e,n,t.cell);d[r]===p&&l[r]<=t.g||(d[r]=p,l[r]=t.g,u[r]=-1,h(t.cell,t.g+a(t.cell)*o))}let _=e.w;for(;m>0;){let r=g(),m=Kn(e,n,r);if(f[m]===p)continue;if(f[m]=p,i(r))return Yn(e,n,r);if(++c>s)return null;let v=Ge(e,t,r);if(!v)continue;let y=l[m],b=r%_,x=(r-b)/_;for(let t=0;t<8;t++){if(!(v&1<<t))continue;let i=b+yt[t][0],s=x+yt[t][1];if(!Gn(n,i,s))continue;let c=s*_+i,m=(s-n.y0)*n.ww+(i-n.x0);if(f[m]===p)continue;let g=y+(t&1?Fn:1)*(e.terrain[c]===Be?jn:1);d[m]===p&&l[m]<=g||(d[m]=p,l[m]=g,u[m]=r,h(c,g+a(c)*o))}}return null}function Yn(e,t,n){let r=[];for(let i=n;i!==-1;i=U.parent[Kn(e,t,i)])r.push(i);return r.reverse()}function Xn(e,t){return{x:t%e.w+.5,y:Math.floor(t/e.w)+.5}}function Zn(e,t,n,r,i=!1){return B(e,t,n.x,n.y,r.x,r.y,i)}function Qn(e,t,n){let r=Math.floor(n.x),i=Math.floor(n.y);for(let a of[1,2]){let o=[];for(let s=-a;s<=a;s++)for(let c=-a;c<=a;c++){let a=r+c,l=i+s;if(a<0||l<0||a>=e.w||l>=e.h)continue;let u=l*e.w+a;if(!Lt(e,t,u))continue;let d=Xn(e,u);Zn(e,t,n,d)&&o.push({cell:u,g:Math.hypot(d.x-n.x,d.y-n.y)})}if(o.length)return o}return[]}function $n(e,t,n){if(Ie(e,n.x,n.y,t.mask,.305))return n;for(let r=Mn;r<=.120000001;r+=Mn)for(let i=0;i<Nn;i++){let a=i*Math.PI*2/Nn,o=n.x+Math.cos(a)*r,s=n.y+Math.sin(a)*r;if(Ie(e,o,s,t.mask,.305))return{x:o,y:s}}return n}function er(e,t,n){return t===e?n:[t,...n]}function tr(e,t,n){let r=Math.abs(t%e.w-n%e.w),i=Math.abs(Math.floor(t/e.w)-Math.floor(n/e.w));return Math.max(r,i)+(Fn-1)*Math.min(r,i)}function nr(e,t){let n=Math.floor(t.x),r=Math.floor(t.y);return n>=0&&r>=0&&n<e.w&&r<e.h&&e.terrain[r*e.w+n]===Be}function rr(e,t,n){let r=[n[0]],i=n.length-1,a=0;for(;a<i;){let o=a+1,s=nr(e,n[a])||nr(e,n[o]);for(;o+1<=i;){let r=s||nr(e,n[o+1]);if(!Zn(e,t,n[a],n[o+1],!r))break;o++,s=r}r.push(n[o]),a=o}return r}function ir(e,t,n,r){if(Zn(e,t,n,r))return r;let i=0,a=1;for(let o=0;o<12;o++){let o=(i+a)/2;Zn(e,t,n,{x:n.x+(r.x-n.x)*o,y:n.y+(r.y-n.y)*o})?i=o:a=o}return{x:n.x+(r.x-n.x)*i,y:n.y+(r.y-n.y)*i}}function ar(e,t,n,r){let i=1/0;for(let e of n)i=Math.min(i,e.d);let a=null,o=1/0;for(let s of n){if(s.d>i+Pn)continue;let n=ir(e,t,Xn(e,s.cell),r),c=Math.hypot(n.x-r.x,n.y-r.y);c<o-1e-9&&(o=c,a={cell:s.cell,end:n})}return a}function or(e,t,n,r){let i=Math.min(n.x1,Math.max(n.x0,Math.floor(r.x))),a=Math.min(n.y1,Math.max(n.y0,Math.floor(r.y))),o=[],s=1/0,c=Math.max(n.x1-n.x0,n.y1-n.y0)+1;for(let l=0;l<=c&&!(l-1>s+1);l++)for(let c=-l;c<=l;c++){let u=a+c;if(u<n.y0||u>n.y1)continue;let d=Math.abs(c)===l?1:2*l;for(let a=-l;a<=l;a+=Math.max(1,d)){let c=i+a;if(c<n.x0||c>n.x1)continue;let l=u*e.w+c;if(!Lt(e,t,l))continue;let d=Xn(e,l),f=Math.hypot(d.x-r.x,d.y-r.y);o.push({cell:l,d:f}),f<s&&(s=f)}}return ar(e,t,o,r)}function sr(e,t,n,r){let{closed:i,stamp:a}=U,o=[],s=1/0;for(let t=n.y0;t<=n.y1;t++){let c=(t-n.y0)*n.ww;for(let l=n.x0;l<=n.x1;l++){if(i[c+l-n.x0]!==a)continue;let u=Math.hypot(l+.5-r.x,t+.5-r.y);u>s+Pn||(o.push({cell:t*e.w+l,d:u}),u<s&&(s=u))}}return ar(e,t,o,r)}function cr(e){if(e.length<3)return[...e];let t=[e[0]];for(let n=1;n<e.length-1;n++)e[n]-e[n-1]!==e[n+1]-e[n]&&t.push(e[n]);return t.push(e[e.length-1]),t}function lr(e,t,n,r,i){return rr(e,t,[n,...cr(r).map(t=>Xn(e,t)),i]).slice(1)}function ur(e,t,n,r){let i=new Set;if(!(r.x>=0&&r.y>=0&&r.x<e.w&&r.y<e.h)||!Ie(e,r.x,r.y,t.mask,.305))return i;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let s=Math.floor(r.x)+o,c=Math.floor(r.y)+a;if(!Gn(n,s,c))continue;let l=c*e.w+s;Lt(e,t,l)&&Zn(e,t,Xn(e,l),r)&&i.add(l)}return i}function dr(e,t,n,r,i){for(let a of[zn,Math.max(e.w,e.h)]){let o=Wn(e,t,n,a);if(o.x0===r.x0&&o.y0===r.y0&&o.x1===r.x1&&o.y1===r.y1)continue;let s=i(o,Math.max(Ln,qn(t,n)),V);if(s)return{cells:s,win:o};r=o}return{cells:null,win:r}}function fr(e,t,n){let r=t.comp;if(!r)return null;let i=new Set;for(let e of n){let t=r[e.cell];if(t===65535)return null;i.add(t)}return i}function pr(e,t,n,r,i){let a=t.comp,o=Math.min(n.x1,Math.max(n.x0,Math.floor(r.x))),s=Math.min(n.y1,Math.max(n.y0,Math.floor(r.y))),c=[],l=1/0,u=Math.max(n.x1-n.x0,n.y1-n.y0)+1;for(let d=0;d<=u&&!(d-1>l+1);d++)for(let u=-d;u<=d;u++){let f=s+u;if(f<n.y0||f>n.y1)continue;let p=Math.abs(u)===d?1:2*d;for(let s=-d;s<=d;s+=Math.max(1,p)){let u=o+s;if(u<n.x0||u>n.x1)continue;let d=f*e.w+u;if(!i.has(a[d])||!Lt(e,t,d))continue;let p=Xn(e,d),m=Math.hypot(p.x-r.x,p.y-r.y);c.push({cell:d,d:m}),m<l&&(l=m)}}return ar(e,t,c,r)}function mr(e,t,n,r,i,a){let o=sr(e,t,i,a);if(!o)return null;let s=Yn(e,i,o.cell);return s.length===1&&Zn(e,t,r,o.end)?er(n,r,[o.end]):er(n,r,lr(e,t,r,s,o.end))}function hr(e,t,n){for(let r of t){let t=e.comp[r];if(t===65535||n.has(t))return!0}return!1}function gr(e,t,n,r,i,a,o,s,c=1/0){let l=Math.max(o.y0,Math.min(o.y1,Math.floor(i.y)))*e.w+Math.max(o.x0,Math.min(o.x1,Math.floor(i.x))),u=a.size===1?[...a][0]:l,d=a.size===1?0:1.5;return Jn(e,t,o,r,e=>a.has(e),t=>Math.max(0,tr(e,t,u)-d),s,c)}function _r(e,t,n,r,i,a,o){let s=gr(e,t,n,r,i,a,o,qn(n,i),V);return s?{cells:s,win:o}:dr(e,n,i,o,(o,s,c)=>gr(e,t,n,r,i,a,o,s,c))}function vr(e,t,n,r,i,a,o,s){let c=pr(e,t,s,a,o);if(!c)return null;if(Zn(e,t,r,c.end,!nr(e,r)&&!nr(e,c.end)))return er(n,r,[c.end]);let l=_r(e,t,r,i,c.end,new Set([c.cell]),s);return l.cells?er(n,r,lr(e,t,r,l.cells,c.end)):mr(e,t,n,r,l.win,a)}function yr(e,t,n,r){let i=Ze(e,ke(r)),a=$n(e,i,t),o=Qn(e,i,a);if(!o.length)return null;let s=Wn(e,a,n),c=ur(e,i,s,n),l=n;if(c.size===0){let t=or(e,i,s,n);if(!t)return null;l=t.end,c.add(t.cell)}if(Zn(e,i,a,l,!nr(e,a)&&!nr(e,l)))return er(t,a,[l]);Vn(s)&&F(e,i);let u=fr(e,i,o);if(u&&!hr(i,c,u))return vr(e,i,t,a,o,n,u,s);let d=gr(e,i,a,o,l,c,s,qn(a,n),V);if(d)return er(t,a,lr(e,i,a,d,l));if(!u&&(F(e,i),u=fr(e,i,o),u&&!hr(i,c,u)))return vr(e,i,t,a,o,n,u,s);let f=dr(e,a,l,s,(t,n,r)=>gr(e,i,a,o,l,c,t,n,r));return f.cells?er(t,a,lr(e,i,a,f.cells,l)):mr(e,i,t,a,f.win,n)}function br(e,t,n,r){let i=yr(e,t,n,r);return Hn(),i}function xr(e,t,n){let r=nt(e,t.x,t.y);return(r===He||r===Te)&&!et(r,n)}function Sr(e,t,n,r,i){let a=fr(e,t,n);if(!a)return!0;let o=t.comp,s=Math.ceil(i);for(let t=Math.max(0,Math.floor(r.y)-s);t<=Math.min(e.h-1,Math.floor(r.y)+s);t++)for(let n=Math.max(0,Math.floor(r.x)-s);n<=Math.min(e.w-1,Math.floor(r.x)+s);n++){if(Math.hypot(n+.5-r.x,t+.5-r.y)>i)continue;let s=t*e.w+n;if(o[s]===65535||a.has(o[s]))return!0}return!1}function Cr(e,t,n,r,i){let a=ke(i);if(xr(e,n,a))return null;if(Math.hypot(t.x-n.x,t.y-n.y)<=r)return[];let o=Ze(e,a),s=$n(e,o,t),c=Qn(e,o,s);if(!c.length)return null;let l=Wn(e,s,n,48+Math.ceil(r));if(Vn(l)&&F(e,o),!Sr(e,o,c,n,r))return null;let u=Math.max(0,r-.001),d=t=>{let r=Xn(e,t);return Math.hypot(r.x-n.x,r.y-n.y)<=u},f=t=>{let i=Xn(e,t);return Math.max(0,Math.hypot(i.x-n.x,i.y-n.y)-r)},p=Jn(e,o,l,c,d,f,qn(s,n),V);if(!p&&!o.comp&&(F(e,o),!Sr(e,o,c,n,r))||(p||=dr(e,s,n,l,(t,n,r)=>Jn(e,o,t,c,d,f,n,r)).cells,!p))return null;let m=Xn(e,p[p.length-1]),h=Tr(p.length>1?Xn(e,p[p.length-2]):s,m,n,u);return er(t,s,rr(e,o,[s,...cr(p.slice(0,-1)).map(t=>Xn(e,t)),h]).slice(1))}function wr(e,t,n,r,i){let a=Cr(e,t,n,r,i);return Hn(),a}function Tr(e,t,n,r){let i=t.x-e.x,a=t.y-e.y,o=e.x-n.x,s=e.y-n.y,c=i*i+a*a,l=2*(o*i+s*a),u=o*o+s*s-r*r;if(c<1e-12||u<=0)return u<=0?e:t;let d=l*l-4*c*u;if(d<0)return t;let f=(-l-Math.sqrt(d))/(2*c);return f<0||f>1?t:{x:e.x+i*f,y:e.y+a*f}}var Er={1:[`count`,`colors`,`shapes`,`pattern`,`shadow`,`home`,`sizes`],2:[`count`,`colors`,`shapes`,`pattern`,`shadow`,`home`,`sizes`,`letter`,`odd`],3:[`count`,`colors`,`shapes`,`pattern`,`shadow`,`home`,`sizes`,`letter`,`odd`,`memory`,`sum`]},Dr={1:[2,5],2:[3,8],3:[5,10]},Or={1:3,2:3,3:4},kr={1:2,2:3,3:4},Ar={1:[0,1],2:[0,0,1],3:[0,1,2]},jr={1:[4,5],2:[5,6,7],3:[6,7,8]},Mr=3,Nr=3,Pr=3,Fr=new Set([`olive`,`cherry`,`date`]),Ir=w.filter(e=>!Fr.has(e)),Lr=[[`middle`,`small`,`big`],[`small`,`big`,`middle`],[`middle`,`big`,`small`],[`big`,`small`,`middle`]],Rr=[[`red`,`orange`],[`blue`,`purple`],[`yellow`],[`green`]],zr=[`bird`,`bug`,`animal`,`flower`,`tree`,`wheels`,`boat`,`building`],Br={bird:`creature`,bug:`creature`,animal:`creature`,flower:`plant`,tree:`plant`,wheels:`vehicle`,boat:`vehicle`,building:`building`},Vr=new Set([`crosswalk`,`drip-irrigation`,`wave`,`pier`,`fishing-net`,`spring`,`oasis`,`bottle-cage`,`matkot`,`solar-panels`,`well`,`waterfall`,`cable-car`,`wind-turbine`,`icicle`,`bus-stop`,`broom-bush`,`lavender`,`seaweed`,`stalactite`]),Hr=[{thing:`crab`,home:`sea`},{thing:`starfish`,home:`sea`},{thing:`sea-urchin`,home:`sea`},{thing:`seagull`,home:`sea`,never:[`town`,`park`]},{thing:`cow`,home:`farm`},{thing:`sheep`,home:`farm`},{thing:`hen`,home:`farm`},{thing:`rooster`,home:`farm`},{thing:`horse`,home:`farm`},{thing:`donkey`,home:`farm`,never:[`desert`]},{thing:`cat`,home:`town`,never:[`farm`]},{thing:`rose`,home:`park`},{thing:`sunflower`,home:`park`},{thing:`anemone`,home:`park`},{thing:`butterfly`,home:`park`},{thing:`pigeon`,home:`park`},{thing:`sparrow`,home:`park`},{thing:`bulbul`,home:`park`},{thing:`camel`,home:`desert`,never:[`farm`]},{thing:`ostrich`,home:`desert`,never:[`farm`]},{thing:`acacia`,home:`desert`,never:[`park`]},{thing:`desert-hedgehog`,home:`desert`,never:[`park`,`farm`,`town`]},{thing:`penguin`,home:`snow`,never:[`sea`,`lake`]},{thing:`snowman`,home:`snow`,never:[`town`,`park`]},{thing:`water-lily`,home:`lake`},{thing:`papyrus`,home:`lake`},{thing:`pond-turtle`,home:`lake`},{thing:`nutria`,home:`lake`},{thing:`pelican`,home:`lake`}],Ur=[[`sea`,`lake`],[`park`,`farm`],[`park`,`town`],[`park`,`lake`]],Wr=[`tree`,`plant`,`truck`,`car`,`boat`],Gr=/^(ch|sh|th|ph|kn|wr|eu|c[eiy]|g[eiy])/,Kr=[...`ABCDEFGHIJKLMNOPRSTUVWYZ`],qr=`AEIOU`,Jr=[...`אבגדהוזחטיכלמנסעפצקרשת`],Yr=`A`,Xr=`N`,Zr=new Set([`pelican`,`catfish`]),Qr={en:[`CKQ`,`GJ`,`BP`,`DT`,`FV`,`MN`,`SZ`,`CS`],he:[`אהע`,`טת`,`כחק`,`בו`,`סש`]},$r={en:[`OQCGD`,`EF`,`MNW`,`PRB`,`UV`,`VW`,`ILJT`,`KX`,`HN`],he:[`וזןי`,`בכפ`,`דרך`,`החת`,`הק`,`גנ`,`סםט`,`טמ`,`עצ`]};function ei(e){let t=e>>>0;return t=Math.imul(t^t>>>16,2246822507),t=Math.imul(t^t>>>13,3266489909),(t^t>>>16)>>>0}function ti(e){let t=2166136261;for(let n=0;n<e.length;n++)t=Math.imul(t^e.charCodeAt(n),16777619);return t>>>0}function ni(...e){let t=2654435769;for(let n of e)t=ei(t^ei(n+1831565813));return e=>(t=t+1831565813>>>0,ei(t)%e)}var ri=(e,t)=>t[e(t.length)];function ii(e,t){let n=[...t];for(let t=n.length-1;t>0;t--){let r=e(t+1);[n[t],n[r]]=[n[r],n[t]]}return n}var ai=(e,t,n)=>ii(e,t).slice(0,n);function oi(e,t,n){let r=ii(e,[t,...n]);return{choices:r,answer:[r.indexOf(t)]}}function si(e){let t=zr.filter(t=>e.tags.includes(t)),n=new Set(t.map(e=>Br[e]));return e.tags.includes(`vehicle`)&&n.add(`vehicle`),t.length&&n.size===1?t[0]:null}var ci=ee.map(e=>_[e]).filter(e=>!e.needs&&!Vr.has(e.id)),li=ci.flatMap(e=>{let t=si(e);return t?[[e.id,t]]:[]}),ui=li.filter(([,e])=>e!==`building`),di=new Map(li),fi=new Map([[`giraffe`,`long-neck`],[`camel`,`hump`],[`elephant`,`trunk`],[`horse`,`horse`],[`donkey`,`horse`],[`deer`,`antlers`],[`rhino`,`horn`],[`lion`,`mane`],[`ostrich`,`tall-bird`],[`flamingo`,`tall-bird`],[`penguin`,`penguin`],[`rooster`,`rooster`],[`butterfly`,`wings`],[`dragonfly`,`wings`],[`starfish`,`star`],[`sea-urchin`,`spikes`],[`cat`,`cat`],[`palm`,`palm`],[`date-palm`,`palm`],[`acacia`,`umbrella`],[`pine`,`cone`],[`oak`,`round-tree`],[`bicycle`,`bicycle`],[`motor-scooter`,`scooter`],[`sailboat`,`sail`],[`fishing-boat`,`ship`],[`tractor`,`tractor`],[`excavator`,`digger`],[`car`,`car`],[`lighthouse`,`lighthouse`],[`lifeguard-tower`,`tower`]].filter(([e])=>di.has(e))),pi=li.filter(([,e])=>Br[e]===`creature`).map(([e])=>e),mi=new Map(Hr.filter(e=>!_[e.thing].needs&&!Vr.has(e.thing)).map(e=>[e.thing,e]));function hi(e,t){let n=_[e];if(n.needs||Vr.has(e))return null;if(t===`he`)return/^[א-ת]+$/.test(n.he)&&!`ךםןףץ`.includes(n.he[0])&&!Zr.has(e)?n.he[0]:null;let r=n.en.toLowerCase().split(` `);return r.some(e=>!/^[a-z]+$/.test(e))||r.length>2||r.length===2&&!Wr.includes(r[1])||Gr.test(r[0])?null:r[0][0].toUpperCase()}var gi={en:ci.map(e=>e.id).filter(e=>hi(e,`en`)),he:ci.map(e=>e.id).filter(e=>hi(e,`he`))},_i=(e,t,n)=>e.some(e=>e.includes(t)&&e.includes(n));function vi(e,t,n,r){return n===r||_i(Qr[e],n,r)?!0:t<3&&_i($r[e],n,r)}function yi(e,t,n){if(e!==`en`)return!1;let r=qr.includes(t);return n===Yr||r&&(qr.includes(n)||n===Xr)}function bi(e,t){if(!t?.length)return e;let n=new Set(t),r=e.filter(e=>n.has(e));return r.length>=Nr?r:e}var xi=e=>({kind:`thing`,thing:e}),Si=e=>({kind:`number`,n:e}),Ci=e=>({kind:`pick`,pick:e}),wi=e=>({kind:`shape`,shape:e}),Ti=e=>({kind:`color`,color:e}),Ei=e=>({kind:`size`,size:e});function Di(e,t,n){let r=Math.max(1,Math.min(Math.min(10,n)-Pr+1,t-e(Pr))),i=Array.from({length:Pr},(e,t)=>r+t);return{choices:i.map(Si),answer:[i.indexOf(t)]}}function Oi(e,t){return ai(e,Rr,t).map(t=>ri(e,t))}function ki(e,t,n,r){let i=[];for(let a of ii(e,n))if(!i.some(([,e])=>!r(e,a[1]))&&(i.push(a),i.length===t))break;return i.map(([e])=>e)}var Ai=(e,t)=>e!==t,ji={1:(e,t)=>Br[e]!==Br[t],2:Ai,3:()=>!0};function Mi(e,t){let[n,r]=Dr[t],i=n+e(r-n+1),a=e(3)===0?xi(ri(e,pi)):Ci(ri(e,Ir));return{say:[`puzzle-count`],shown:Array.from({length:i},()=>a),...Di(e,i,10),ordered:!1}}function Ni(e){let t=2+e(5),n=1+e(t-1),r=Ci(ri(e,Ir));return{say:[`puzzle-sum`],shown:[...Array.from({length:n},()=>r),{kind:`plus`},...Array.from({length:t-n},()=>r)],...Di(e,t,7),ordered:!1}}function Pi(e,t){let n=Oi(e,Or[t]),r=ai(e,n.map((e,t)=>t),kr[t]);return{say:[`puzzle-colors`],shown:[],choices:n.map(Ti),answer:r,ordered:!0}}function Fi(e){let[t,...n]=ai(e,N,Pr),{choices:r,answer:i}=oi(e,t,n);return{say:[`puzzle-shapes`],shown:[wi(t)],choices:r.map(wi),answer:i,ordered:!1}}function Ii(e){let t=e(3);return t===0?ai(e,N,Pr).map(wi):t===1?Oi(e,Pr).map(Ti):ki(e,Pr,ui,Ai).map(xi)}function Li(e,t){let n=Ar[t],r=ri(e,jr[t]),i=Ii(e),a=Array.from({length:r},(e,t)=>i[n[t%n.length]]),o=i[n[r%n.length]],{choices:s,answer:c}=oi(e,o,i.filter(e=>e!==o));return{say:[`puzzle-pattern`],shown:[...a,{kind:`gap`}],choices:s,answer:c,ordered:!1}}function Ri(e,t,n,r){let i=ri(e,bi(gi[n],r)),a=hi(i,n),o=[];for(let r of ii(e,n===`en`?Kr:Jr))if(!(yi(n,a,r)||[a,...o].some(e=>vi(n,t,e,r)))&&(o.push(r),o.length===2))break;let{choices:s,answer:c}=oi(e,a,o);return{say:[`puzzle-letter`,`name-${i}`],shown:[xi(i)],choices:s.map(e=>({kind:`letter`,letter:e})),answer:c,ordered:!1}}function zi(e){let t=new Map;for(let[e,n]of li)t.set(n,[...t.get(n)??[],e]);let n=ri(e,zr.filter(e=>(t.get(e)?.length??0)>=Pr)),r=ai(e,t.get(n),Pr),i=ri(e,li.filter(([,e])=>Br[e]!==Br[n]))[0],{choices:a,answer:o}=oi(e,i,r);return{say:[`puzzle-odd`],shown:[],choices:a.map(xi),answer:o,ordered:!1}}function Bi(e,t,n){let r=ri(e,bi([...fi.keys()],n)),i=ji[t],a=(e,t)=>fi.get(e)!==fi.get(t)&&i(di.get(e),di.get(t)),o=[];for(let t of ii(e,[...fi.keys()]))if([r,...o].every(e=>a(e,t))&&(o.push(t),o.length===2))break;let{choices:s,answer:c}=oi(e,r,o);return{say:[`puzzle-shadow`],shown:[{kind:`thing`,thing:r,dark:!0}],choices:s.map(xi),answer:c,ordered:!1}}var Vi=(e,t)=>Ur.some(([n,r])=>n===e&&r===t||n===t&&r===e);function Hi(e,t){let n=ri(e,bi([...mi.keys()],t)),{home:r,never:i=[]}=mi.get(n),{choices:a,answer:o}=oi(e,r,ai(e,se.filter(e=>e!==r&&!Vi(e,r)&&!i.includes(e)),2));return{say:[`puzzle-home`,`name-${n}`],shown:[xi(n)],choices:a.map(e=>({kind:`home`,home:e})),answer:o,ordered:!1}}function Ui(e,t){let n=ri(e,Lr),r=n.map(Ei);if(t)return{say:[`puzzle-sizes-order`],shown:[],choices:r,answer:O.map(e=>n.indexOf(e)),ordered:!0};let i=ri(e,[`small`,`big`]);return{say:[`puzzle-sizes`,`size-${i}`],shown:[],choices:r,answer:[n.indexOf(i)],ordered:!1}}function Wi(e){let t=ki(e,Mr,ui,Ai),n=ii(e,[...t,...t]),r=t.flatMap(e=>n.flatMap((t,n)=>t===e?[n]:[]));return{say:[`puzzle-memory`],shown:[],choices:n.map(xi),answer:r,ordered:!1}}function Gi(e,t){return t>=8?Math.min(3,e.tier+1):e.tier}function Ki(e,t,n,r,i){let a=Gi(e,n),o=Math.floor(Number.isFinite(t)?t:0)>>>0,s=ti(e.id),c=Er[a],l=e.puzzle??c[(o+s)%c.length],u=ni(o,s,ti(l),a);return{kind:l,tier:a,lang:r,...(()=>{switch(l){case`count`:return Mi(u,a);case`colors`:return Pi(u,a);case`shapes`:return Fi(u);case`pattern`:return Li(u,a);case`letter`:return Ri(u,a,r,i);case`odd`:return zi(u);case`shadow`:return Bi(u,a,i);case`home`:return Hi(u,i);case`sizes`:return Ui(u,a>1||e.puzzle===`sizes`);case`memory`:return Wi(u);case`sum`:return Ni(u)}})()}}function qi(e,t){let n=new Map;for(let t=0;t+1<e.answer.length;t+=2)n.set(e.answer[t],e.answer[t+1]),n.set(e.answer[t+1],e.answer[t]);let r=new Set,i=Math.floor(t.length/2);for(let e=0;e<i;e++){let a=t[2*e],o=t[2*e+1],s=!r.has(a)&&!r.has(o)&&n.get(a)===o;if(!s&&e===i-1&&t.length%2==0)return`wrong`;s&&r.add(a).add(o)}if(t.length%2==1){let e=t[t.length-1];return n.has(e)&&!r.has(e)?`more`:`wrong`}return r.size>=n.size?`done`:`more`}function Ji(e,t){return t.length?e.kind===`memory`?qi(e,t):e.ordered?t.some((t,n)=>t!==e.answer[n])?`wrong`:t.length>=e.answer.length?`done`:`more`:e.answer.includes(t[t.length-1])?`done`:`wrong`:`more`}function Yi(e){switch(e.kind){case`thing`:return e.dark?null:`name-${e.thing}`;case`number`:return e.n>=1&&e.n<=10?`number-${e.n}`:null;case`color`:return`color-${e.color}`;case`shape`:return`shape-${e.shape}`;case`size`:return`size-${e.size}`;case`home`:return`home-${e.home}`;default:return null}}var Xi=.12;function Zi(e,t,n){return t>=n?n/2:Math.min(n-t/2,Math.max(t/2,e))}function Qi(e,t,n,r,i){return{x:Zi(e.x,t,r),y:Zi(e.y,n,i)}}function $i(e,t,n,r=180){let i=1-Math.exp(-Math.max(0,n)/r);return{x:e.x+(t.x-e.x)*i,y:e.y+(t.y-e.y)*i}}function ea(e,t,n,r=Xi){if(n<=0)return null;let i=Math.hypot(e,t)/n;if(i<r)return null;let a=Math.min(1,i)/i/n,o=Math.min(1,(Math.min(1,i)-r)/(1-r)+.25);return{x:e*a*o,y:t*a*o}}function ta(e,t){if(!e.length)return null;let n=t;for(let t=e.length-1;t>0;t--){let r=e[t],i=e[t-1],a=Math.hypot(r.x-i.x,r.y-i.y);if(a>=n&&a>0){let e=n/a;return{x:r.x+(i.x-r.x)*e,y:r.y+(i.y-r.y)*e}}n-=a}return e[0]}function na(e,t,n,r,i,a=0){return{x0:Math.floor((e-n/2-a)/i),x1:Math.floor((e+n/2+a)/i),y0:Math.floor((t-r/2-a)/i),y1:Math.floor((t+r/2+a)/i)}}function ra(e,t,n,r,i,a,o=2){let s=(Math.ceil((e+2*o)/n)+1)*(Math.ceil((t+2*o)/n)+1),c=Math.sqrt(Math.max(0,a)/(s*4))/Math.max(1,r);return Math.max(1,Math.min(Math.max(1,Math.min(2,i)),Math.floor(c*4)/4))}var ia=a(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path d="M20 2 L24.5 15.5 L38 20 L24.5 24.5 L20 38 L15.5 24.5 L2 20 L15.5 15.5 Z" fill="#FFD54A" stroke="#E8A317" stroke-width="2" stroke-linejoin="round"/></svg>`),aa=new Map;function oa(e){let t=aa.get(e);return t||(t=a(ie(e,`exi-${e}`)),aa.set(e,t)),t}var sa=new Map;function ca(e,t){let n=`${e}:${t??``}`,r=sa.get(n);return r||(r=a(bt(e).sprite(0,t).svg(`ext-${e}`)),sa.set(n,r)),r}var la=new Map;function ua(e){let t=la.get(e);return t||(t=a(A(e,`exf-${e}`)),la.set(e,t)),t}var da=new Map;function fa(e,t){let n=da.get(e);return n||(n=a(t().svg(`exq-${e.replace(/[^a-z0-9-]/g,`-`)}`)),da.set(e,n)),n}var pa=e=>fa(`pk-${e}`,()=>Et(e)),ma=e=>fa(`fl-${e}`,()=>ot(e,0)),ha=e=>fa(`cy-${e}`,()=>gt(e));function ga(e){if(e.kind===`new`)return{things:[],icon:`new`};if(e.kind===`gather`)return{things:[],srcs:[pa(e.pickup??`pebble`)]};if(e.kind===`herd`)return{things:[],srcs:[ma(e.follower??`lamb`)]};if(e.kind===`deliver`)return{things:[],srcs:[ha(e.carry??`parcel`)]};if(e.kind===`visit`)return e.to?{things:[],srcs:[ua(e.to)]}:{things:[],icon:`mission`};if(e.kind===`door`)return{things:[],icon:`door`};if(e.kind===`any`||!e.things.length&&e.tag){let t=e.things.length?e.things:e.tag?ee.filter(t=>_[t].tags.includes(e.tag)):[],n=k[e.giver].place,r=t=>!_[t].needs||_[t].needs===e.needs,i=e=>(r(e)?0:2)+(_[e].place===n?0:1),a=[...new Set(t)].sort((e,t)=>i(e)-i(t)).slice(0,3);return a.length?{things:a}:{things:[],icon:`mission`}}return e.things.length?{things:[e.things[0]],...e.variant?{variant:e.variant}:{}}:{things:[],icon:`mission`}}var _a=(e,t)=>{e.style.left=`${t.left}px`,e.style.top=`${t.top}px`,e.style.width=`${t.width}px`,e.style.height=`${t.height}px`};function va(t,n,r){let i=Math.max(0,Math.min(12,r));t.childElementCount!==i&&t.replaceChildren(...Array.from({length:i},()=>e(`i`,{class:`ex-dot`}))),[...t.children].forEach((e,t)=>e.classList.toggle(`on`,t<n))}var ya=class{el;fx;coinsN;coins;level;levelN;ring;mission;face;targetBox;mdots;basket;bdots;bpick;bicon;bitems;basketKey=``;buttons;reduced;L=null;shownCoins=-1;missionKey=``;flyers=new Set;constructor(t){this.reduced=t.reduced,this.coinsN=e(`span`,{class:`ex-coins-n`},`0`),this.coins=e(`div`,{class:`ex-chip ex-coins`},e(`img`,{class:`ex-icon`,src:oa(`coin`),alt:``}),this.coinsN);let n=`http://www.w3.org/2000/svg`,r=document.createElementNS(n,`svg`);r.setAttribute(`viewBox`,`0 0 100 100`),r.setAttribute(`class`,`ex-level-ring`);let i=document.createElementNS(n,`circle`);for(let[e,t]of Object.entries({cx:`50`,cy:`50`,r:`42`,class:`ex-ring-track`}))i.setAttribute(e,t);this.ring=document.createElementNS(n,`circle`);for(let[e,t]of Object.entries({cx:`50`,cy:`50`,r:`42`,class:`ex-ring-fill`,pathLength:`100`,transform:`rotate(-90 50 50)`}))this.ring.setAttribute(e,t);r.append(i,this.ring),this.levelN=e(`span`,{class:`ex-level-n`},`1`),this.level=e(`div`,{class:`ex-chip ex-level`}),this.level.append(r,this.levelN),this.face=e(`img`,{class:`ex-face`,alt:``}),this.targetBox=e(`div`,{class:`ex-target-box`}),this.mdots=e(`div`,{class:`ex-dots`}),this.mission=e(`div`,{class:`ex-chip ex-mission`,role:`button`,"aria-label":`Mission`},this.face,this.targetBox,this.mdots),this.bdots=e(`div`,{class:`ex-dots`}),this.bpick=e(`img`,{class:`ex-basket-pick`,alt:``}),this.bpick.hidden=!0,this.bicon=e(`img`,{class:`ex-icon`,src:oa(`basket`),alt:``}),this.bitems=e(`div`,{class:`ex-basket-items`}),this.basket=e(`div`,{class:`ex-chip ex-basket`},e(`div`,{class:`ex-basket-icon`},this.bicon,this.bpick),this.bitems,this.bdots);let a=n=>{let r=e(`div`,{class:`ex-btn`,role:`button`,"aria-label":n,"data-open":n},e(`img`,{class:`ex-icon`,src:oa(n),alt:``}));return P(r,()=>t.open(n)),r};this.buttons={book:a(`book`),map:a(`map`),wardrobe:a(`wardrobe`)},P(this.mission,()=>t.mission()),this.fx=e(`div`,{class:`ex-fx`}),this.el=e(`div`,{class:`ex-hud`},this.coins,this.level,this.mission,this.basket,this.buttons.book,this.buttons.map,this.buttons.wardrobe),this.mission.hidden=!0,this.basket.hidden=!0}layout(e){this.L=e,this.el.style.setProperty(`--cm`,`${e.cm}px`),this.fx.style.setProperty(`--cm`,`${e.cm}px`),_a(this.coins,e.coins),_a(this.level,e.level),_a(this.mission,e.mission),_a(this.basket,e.basket),_a(this.buttons.book,e.book),_a(this.buttons.map,e.map),_a(this.buttons.wardrobe,e.wardrobe)}rect(e){return this.L?this.L[e]:null}setCoins(e,t=!1){e!==this.shownCoins&&(this.shownCoins=e,this.coinsN.textContent=String(e),t&&!this.reduced&&this.coins.animate([{transform:`scale(1)`},{transform:`scale(1.12)`},{transform:`scale(1)`}],{duration:260}))}setLevel(e,t,n){this.levelN.textContent=String(e);let r=n>0?Math.max(0,Math.min(1,t/n)):0;this.ring.setAttribute(`stroke-dasharray`,`${(r*100).toFixed(1)} 100`)}setMission(t){if(this.mission.hidden=!t,!t){this.missionKey=``;return}let n=ga(t.mission),r=t.mission.level>=6&&!t.revealed&&n.things.length>0,i=t.face??t.mission.giver,a=`${t.mission.id}:${i}:${n.things.join(`,`)||n.icon||n.srcs?.join(`,`)}:${r}`;if(a!==this.missionKey){this.missionKey=a,this.face.src=ua(i);let o=n.things.length?n.things.map(e=>ca(e,n.variant)):n.srcs?.length?n.srcs:[oa(n.icon??`mission`)];this.targetBox.replaceChildren(...o.map(t=>e(`img`,{class:`ex-target${r?` gray`:``}`,src:t,alt:``}))),this.targetBox.classList.toggle(`many`,o.length>1),this.mission.dataset.mission=t.mission.id}let o=t.mission.kind===`gather`||t.mission.kind===`herd`;va(this.mdots,o?0:t.got,o?0:t.n)}tick(){this.reduced||this.mission.animate([{transform:`scale(1)`},{transform:`scale(1.06)`},{transform:`scale(1)`}],{duration:300})}setBasket(t){let n=t?.items??[];if(this.basket.hidden=!n.length,!t||!n.length){this.basketKey=``;return}let r=!!t.carry,i=!r&&n.length>1,a=`${r?`c`:i?`m`:`s`}|${n.map(e=>e.src).join(`|`)}`;if(this.basket.classList.toggle(`carry`,r),this.basket.classList.toggle(`many`,i),this.basket.dataset.items=n.map(e=>`${e.got}/${e.n}`).join(` `),a!==this.basketKey){this.basketKey=a;let t=r?n[0].src:oa(`basket`);this.bicon.getAttribute(`src`)!==t&&(this.bicon.src=t),this.bitems.replaceChildren(...i?n.map(t=>e(`div`,{class:`ex-basket-item`},e(`img`,{class:`ex-basket-thing`,src:t.src,alt:``}),e(`div`,{class:`ex-dots`}))):[])}this.bpick.hidden=r||i,!r&&!i&&this.bpick.getAttribute(`src`)!==n[0].src&&(this.bpick.src=n[0].src),i?([...this.bitems.children].forEach((e,t)=>{let r=n[t],i=e.lastElementChild;r&&i&&va(i,r.got,r.n)}),va(this.bdots,0,0)):r?va(this.bdots,0,0):va(this.bdots,n[0].got,n[0].n)}pulseBasket(){this.reduced||this.basket.hidden||this.basket.animate([{transform:`scale(1)`},{transform:`scale(1.1)`},{transform:`scale(1)`}],{duration:300})}fly(t,n,r,i=0,a=.7){let o=this.L;if(!o)return;let s=o[r],c=a*o.cm,l=s.left+Math.min(s.width,s.height)/2,u=s.top+s.height/2,d=e(`img`,{class:`ex-flyer`,src:t,alt:``});Object.assign(d.style,{left:`${n.x-c/2}px`,top:`${n.y-c/2}px`,width:`${c}px`,height:`${c}px`}),this.fx.append(d),this.flyers.add(d);let f=l-n.x,p=u-n.y,m=this.reduced?[{opacity:0,transform:`translate(${f}px, ${p}px)`},{opacity:1,transform:`translate(${f}px, ${p}px)`},{opacity:0,transform:`translate(${f}px, ${p}px)`}]:[{transform:`translate(0, 0) scale(0.6)`,opacity:0},{transform:`translate(${f*.1}px, ${p*.1-o.cm}px) scale(1.1)`,opacity:1,offset:.25},{transform:`translate(${f}px, ${p}px) scale(0.8)`,opacity:1}],h=d.animate(m,{duration:this.reduced?500:750,delay:i,easing:`ease-in-out`,fill:`both`});h.onfinish=()=>{d.remove(),this.flyers.delete(d)}}sparkle(t){let n=this.L;if(!n)return;let r=this.reduced?1:7;for(let i=0;i<r;i++){let a=(i===0?.6:.35)*n.cm,o=e(`img`,{class:`ex-spark`,src:ia,alt:``});Object.assign(o.style,{left:`${t.x-a/2}px`,top:`${t.y-a/2}px`,width:`${a}px`,height:`${a}px`}),this.fx.append(o),this.flyers.add(o);let s=i/Math.max(1,r-1)*Math.PI*2,c=i===0?0:.9*n.cm,l=this.reduced?[{opacity:0},{opacity:1},{opacity:0}]:[{transform:`translate(0, 0) scale(0.3)`,opacity:1},{transform:`translate(${Math.cos(s)*c}px, ${Math.sin(s)*c}px) scale(1)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(s)*c*1.2}px, ${Math.sin(s)*c*1.2}px) scale(0.6)`,opacity:0}],u=o.animate(l,{duration:700,easing:`ease-out`,fill:`both`});u.onfinish=()=>{o.remove(),this.flyers.delete(o)}}}present(t,n,r,i=`wardrobe`){if(i===`house`){this.presentHome(t,n,r);return}let a=this.L;if(!a)return;let o=a.star,s=e(`img`,{class:`ex-present`,src:t,alt:``,"data-to":`wardrobe`});_a(s,o),this.fx.append(s),this.flyers.add(s);let c=o.left+o.width/2,l=o.top+o.height/2,u=a.wardrobe,d=u.left+u.width/2-c,f=u.top+u.height/2-l,p=u.width/o.width,m=450+r+650,h=e=>e/m,g=this.reduced?[{opacity:0},{opacity:1,offset:h(300)},{opacity:1,offset:h(300+r)},{opacity:0}]:[{transform:`translate(${n.x-c}px, ${n.y-l}px) scale(0.15)`,opacity:0},{transform:`translate(0, 0) scale(1.08)`,opacity:1,offset:h(380)},{transform:`translate(0, 0) scale(1)`,opacity:1,offset:h(450)},{transform:`translate(0, 0) scale(1)`,opacity:1,offset:h(450+r)},{transform:`translate(${d}px, ${f}px) scale(${p})`,opacity:.9}],_=s.animate(g,{duration:m,easing:`ease-in-out`,fill:`both`});_.onfinish=()=>{s.remove(),this.flyers.delete(s),this.reduced||this.buttons.wardrobe.animate([{transform:`scale(1)`},{transform:`scale(1.15)`},{transform:`scale(1)`}],{duration:300})}}presentHome(t,n,r){let i=this.L;if(!i)return;let a=i.star,o=e(`img`,{class:`ex-present`,src:t,alt:``,"data-to":`house`});_a(o,a);let s=Math.min(a.width,a.height)*.42,c=e(`img`,{class:`ex-present ex-present-home`,src:oa(`house`),alt:``});Object.assign(c.style,{left:`${a.left+a.width-s*.9}px`,top:`${a.top+a.height-s*.9}px`,width:`${s}px`,height:`${s}px`}),this.fx.append(o,c),this.flyers.add(o),this.flyers.add(c);let l=a.left+a.width/2,u=a.top+a.height/2,d=a.left+a.width-s*.4-l,f=a.top+a.height-s*.4-u,p=450+r+900,m=e=>e/p,h=this.reduced?[{opacity:0},{opacity:1,offset:m(300)},{opacity:1,offset:m(300+r)},{opacity:0}]:[{transform:`translate(${n.x-l}px, ${n.y-u}px) scale(0.15)`,opacity:0},{transform:`translate(0, 0) scale(1.08)`,opacity:1,offset:m(380)},{transform:`translate(0, 0) scale(1)`,opacity:1,offset:m(450)},{transform:`translate(0, 0) scale(1)`,opacity:1,offset:m(450+r)},{transform:`translate(${d}px, ${f}px) scale(0.12)`,opacity:0,offset:m(450+r+600)},{transform:`translate(${d}px, ${f}px) scale(0.12)`,opacity:0}],g=this.reduced?[{opacity:0},{opacity:1,offset:m(300)},{opacity:1,offset:m(300+r)},{opacity:0}]:[{transform:`scale(0.4)`,opacity:0},{transform:`scale(0.4)`,opacity:0,offset:m(300)},{transform:`scale(1)`,opacity:1,offset:m(450)},{transform:`scale(1)`,opacity:1,offset:m(450+r+500)},{transform:`scale(1.25)`,opacity:1,offset:m(450+r+650)},{transform:`scale(1)`,opacity:0}],_=e=>()=>{e.remove(),this.flyers.delete(e)};o.animate(h,{duration:p,easing:`ease-in-out`,fill:`both`}).onfinish=_(o),c.animate(g,{duration:p,easing:`ease-in-out`,fill:`both`}).onfinish=_(c)}bigStar(){let e=this.L;if(!e)return;let t=_e(`ex-big-star`);_a(t,e.star),this.fx.append(t),this.flyers.add(t);let n=this.reduced?[{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.8},{opacity:0}]:[{transform:`scale(0.2) rotate(-20deg)`,opacity:0},{transform:`scale(1.1) rotate(4deg)`,opacity:1,offset:.25},{transform:`scale(1) rotate(0deg)`,opacity:1,offset:.75},{transform:`scale(0.6)`,opacity:0}],r=t.animate(n,{duration:1700,easing:`ease-out`,fill:`both`});r.onfinish=()=>{t.remove(),this.flyers.delete(t)}}get busy(){return this.flyers.size>0}clear(){for(let e of this.flyers)e.remove();this.flyers.clear()}},ba=class{el;pic;frame;name;sentence;ribbon;ride;tick;lang;reduced;L=null;shown=null;constructor(t){this.lang=t.lang,this.reduced=t.reduced,this.pic=e(`img`,{class:`ex-tcard-pic`,alt:``}),this.frame=e(`div`,{class:`ex-tcard-frame`},this.pic),this.name=e(`div`,{class:`ex-tcard-name`}),this.sentence=e(`div`,{class:`ex-tcard-sentence`}),this.ribbon=e(`div`,{class:`ex-tcard-new`},e(`img`,{src:oa(`new`),alt:``})),this.ride=e(`div`,{class:`ex-tcard-ride`,role:`button`,"aria-label":`Ride the bus`},e(`img`,{src:oa(`bus`),alt:``})),this.tick=e(`div`,{class:`ex-tcard-tick`},e(`img`,{src:oa(`done`),alt:``}));let n=e(`div`,{class:`ex-tcard-text`,dir:t.lang===`he`?`rtl`:`ltr`,lang:t.lang},this.name,this.sentence);this.el=e(`div`,{class:`ex-tcard`,"aria-live":`polite`},this.frame,n,this.ribbon,this.ride,this.tick),this.el.hidden=!0,this.ride.addEventListener(`pointerdown`,e=>e.stopPropagation()),P(this.ride,()=>t.ride()),this.el.addEventListener(`pointerdown`,e=>e.preventDefault()),P(this.el,()=>t.again())}layout(e){this.L=e;let t=e.card;Object.assign(this.el.style,{left:`${t.left}px`,top:`${t.top}px`,width:`${t.width}px`,height:`${t.height}px`}),this.el.style.setProperty(`--cm`,`${e.cm}px`),this.frame.style.width=this.frame.style.height=`${e.cardPic}px`,this.shown&&this.fit(this.name.textContent??``,this.sentence.textContent??``)}fit(e,t){let n=this.L;if(!n)return;let r=Ke(n.cardText,n.cm,e,t,!this.ride.hidden);this.name.style.fontSize=`${r.nameCm*n.cm}px`,this.sentence.style.fontSize=`${r.sentenceCm*n.cm}px`,this.sentence.style.setProperty(`-webkit-line-clamp`,String(Math.max(1,r.sentenceLines,r.roomLines))),this.el.dataset.fits=String(r.fits)}show(e){let t=ct(e.thing,this.lang);this.shown=e.thing,this.pic.src=ca(e.thing,e.variant),this.frame.className=`ex-tcard-frame${e.lens?` ${e.lens}`:``}`,this.name.textContent=t.name,this.sentence.textContent=t.sentence,this.ribbon.hidden=!e.first,this.ride.hidden=!e.ride,this.el.classList.toggle(`has-ride`,e.ride),this.fit(t.name,t.sentence),this.tick.hidden=!e.tick,this.el.dataset.thing=e.thing;let n=this.el.hidden;this.el.hidden=!1,n&&this.el.animate(this.reduced?[{opacity:0},{opacity:1}]:[{transform:`translateY(30%)`,opacity:0},{transform:`none`,opacity:1}],{duration:260,easing:`ease-out`})}hide(){this.el.hidden||(this.el.hidden=!0,this.shown=null,delete this.el.dataset.thing)}get open(){return!this.el.hidden}},xa=120,Sa=160,Ca=Sa/100,wa=60,Ta=154,Ea=T*.75,Da=T*.48,Oa=e=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${xa} ${Sa}" width="${xa}" height="${Sa}">${e}</svg>`;function ka(e,t,n,r){return e.fill(d(t-3,n+2,t-16,n+20,t-9,n+21,t-4,n+14,t,n+4),`gold`,r)+e.fill(d(t+3,n+2,t+16,n+20,t+9,n+21,t+4,n+14,t,n+4),`gold`,r)+e.fill(c(t-15,n-7,16,11,-22),`gold`,r)+e.fill(c(t+15,n-7,16,11,22),`gold`,r)+e.flat(c(t-15,n-7,6.5,4,-22),`pumpkin`,.55)+e.flat(c(t+15,n-7,6.5,4,22),`pumpkin`,.55)+e.fill(b(t,n,7.5),`gold`,r)+e.flat(c(t-2.5,n-2.5,2.6,1.8,-30),`white`,.8)}function Aa(e,t){let n=[[30,112],[46,134],[78,116],[92,136],[36,140],[86,106]].map(([t,n])=>e.flat(b(t,n,3.4),`light-pink`,.95)).join(``);return e.fill(fe(20,94,80,58,7),`cerise`,Ea)+n+e.fill(fe(53,94,14,58,2),`gold`,t)+e.flat(fe(56,98,3.5,50,1.5),`white`,.45)+e.flat(fe(25,99,6,40,3),`white`,.25)}function ja(e,t){return e.fill(fe(13,76,94,22,7),`raspberry`,Ea)+e.fill(fe(53,76,14,22,2),`gold`,t)+e.flat(fe(19,79,30,4,2),`white`,.35)+ka(e,60,68,t)}function Ma(e){let t=e%2==1;return{w:xa,h:Sa,ax:wa,ay:Ta,cells:Ca,svg:e=>{let r=new n(e),i=Da;if(!t){let e=Aa(r,i)+ja(r,i);return Oa(r.defs()+e)}let a=[d(60,96,30,22,46,18),d(60,96,74,18,90,22),d(60,96,104,46,108,60),d(60,96,12,60,16,46)].map(e=>r.flat(e,`yellow`,.55)).join(``),o=Aa(r,i),s=r.plain(fe(26,90,68,12,5),`plum`,i)+r.flat(c(60,93,26,5),`yellow`,.75)+r.flat(c(60,93,14,3),`cream`,.95),l=`<g transform="translate(10 -40) rotate(-14 60 87) scale(0.86)">${ja(r,i)}</g>`,u=[[12,82,7],[108,76,8],[104,34,5]].map(([e,t,n])=>r.flat(C(e,t,n),`yellow`,1)).join(``),f=a+o+s+u+l;return Oa(r.defs()+f)}}}var Na=(e,t)=>Object.assign(e.style,{left:`${t.left}px`,top:`${t.top}px`,width:`${t.width}px`,height:`${t.height}px`}),Pa=class{el;panel;cards;offers=[];reduced;constructor(t){this.reduced=t.reduced,this.panel=e(`div`,{class:`ex-levelup-panel`},e(`img`,{class:`ex-levelup-star`,src:oa(`xp`),alt:``}));let n=n=>{let r=e(`div`,{class:`ex-power`,role:`button`});return P(r,()=>{let e=this.offers[n];e&&!this.el.hidden&&t.pick(e)}),r};this.cards=[n(0),n(1)],this.el=e(`div`,{class:`ex-levelup`},this.panel,...this.cards),this.el.hidden=!0}layout(e){if(this.el.style.setProperty(`--cm`,`${e.cm}px`),Na(this.panel,e.levelup),this.offers.length===1){let t=e.powers[0];Na(this.cards[0],{...t,left:e.levelup.left+(e.levelup.width-t.width)/2})}else Na(this.cards[0],e.powers[0]);Na(this.cards[1],e.powers[1])}show(t,n,r){this.offers=t.slice(0,2),this.cards.forEach((t,r)=>{let i=this.offers[r];if(t.hidden=!i,!i)return;t.dataset.power=i;let a=ge.includes(i)?e(`div`,{class:`ex-power-steps`},...Array.from({length:5},(t,r)=>e(`i`,{class:`ex-dot${r<n[i]+1?` on`:``}`}))):null;t.replaceChildren(e(`img`,{class:`ex-power-icon`,src:oa(i),alt:``}),...a?[a]:[])}),r&&this.layout(r);let i=this.el.hidden;if(this.el.hidden=!1,i){let e=this.reduced?[{opacity:0},{opacity:1}]:[{opacity:0,transform:`scale(0.85)`},{opacity:1,transform:`none`}];for(let t of[this.panel,...this.cards])t.animate(e,{duration:300,easing:`ease-out`})}}hide(){this.el.hidden=!0,this.offers=[]}get open(){return!this.el.hidden}get shownOffers(){return[...this.offers]}},Fa=.3,Ia=.35,La=.25,Ra=1.4,za=1.3,Ba=.7,Va=3.2,Ha=2.4,Ua=1.1,Wa=2.2,Ga=10.5,Ka=[.52,.46,.4,.35,.3],qa=.6,Ja=2.6,Ya=(e,t,n,r)=>({left:e,top:t,width:n,height:r});function Xa(e){let t=e.shown.length,n=e.choices.length,r=e.kind===`count`&&t>5?Math.ceil(t/2):Math.max(1,t),i=n>=6?[3,2]:n===4?[4,2]:[Math.max(1,n)];return{shown:t,perRow:r,big:t===1,steps:e.ordered&&e.kind!==`memory`?e.answer.length:0,choices:n,cols:i}}var Za=(e,t)=>t.left>=e.left+e.width||t.left+t.width<=e.left||t.top>=e.top+e.height||t.top+t.height<=e.top;function Qa(e){let t=Fa*e.cm;return Ya(e.safe.left+t,e.safe.top+t,e.safe.width-2*t,e.safe.height-2*t)}function $a(e){let t=Fa*e.cm,n=e.house;return n?Ya(n.left-t,n.top-t,n.width+2*t,n.height+2*t):null}function eo(e){let t=Qa(e),n=$a(e);if(!n||Za(t,n))return[t];let r=t.left+t.width,i=t.top+t.height;return[Ya(t.left,t.top,n.left-t.left,t.height),Ya(n.left+n.width,t.top,r-(n.left+n.width),t.height),Ya(t.left,t.top,t.width,n.top-t.top),Ya(t.left,n.top+n.height,t.width,i-(n.top+n.height))].filter(e=>e.width>0&&e.height>0)}function to(e,t,n){let r=Ia*t,i=La*t,a=Math.min(e.width,15*t),o=Math.min(e.height,12*t),s=a-2*r,c=Ra*t+i,l=n.steps?Ba*t+i:0,u=o-2*r-c-l-(n.shown?i:0);if(s<=0||u<=0)return null;let d=null;for(let e of n.cols){let f=Math.ceil(n.choices/e),p=Math.min(n.perRow,Math.max(1,n.shown)),m=n.shown?Math.ceil(n.shown/p):0,h=Math.min(Va*t,(s-(e-1)*i)/e),g=n.big?4*t:Ha*t,_=n.big?Wa*t:Ua*t,v=n.shown?Math.min(g,(s-(p-1)*i)/p):0,y=(e,t)=>f*e+(f-1)*i+(m?m*t+(m-1)*i:0);if(y(h,v)>u&&m&&(v=Math.max(Math.min(v,_),(u-y(h,0)-(m-1)*i)/m)),y(h,v)>u){let e=(u-(m?m*v+(m-1)*i:0)-(f-1)*i)/f;h=Math.min(h,Math.max(e,0))}if(y(h,v)>u+.01&&m){let e=u/y(h,v);h*=e,v*=e}if(h<=0)continue;let b=e*h+(e-1)*i,x=n.shown?p*v+(p-1)*i:0,S=n.steps?n.steps*Ba*t+(n.steps-1)*i:0,C=Math.min(a,Math.max(Ga*t,b+2*r,x+2*r,S+2*r)),w=2*r+c+l+(n.shown?i:0)+y(h,v),T={s:h,t:v,cols:e,w:C,h:Math.min(w,o)};(!d||T.s>d.s+.5||Math.abs(T.s-d.s)<=.5&&T.t>d.t)&&(d=T)}return d}function no(e,t,n,r,i,a,o){let s=[],c=Math.ceil(e/t);for(let l=0;l<c;l++){let c=Math.min(t,e-l*t),u=a-(c*n+(c-1)*r)/2;for(let e=0;e<c;e++){let t=o?c-1-e:e;s.push(Ya(u+t*(n+r),i+l*(n+r),n,n))}}return s}function ro(e,t,n=!1){let r=e.cm,i=La*r,a=Ia*r,o=Qa(e),s=$a(e),c=eo(e),l=(e,t,n)=>Ya(e.left+(e.width-t)/2,e.top+(e.height-n)/2,t,n),u=null;for(let e of c.includes(o)?c:[o,...c]){let n=to(e,r,t);if(!n)continue;let i=l(o,n.w,n.h),a=!s||Za(i,s)?i:e===o?null:l(e,n.w,n.h);if(!a)continue;let c=u?.fit;(!c||n.s>c.s+.5||Math.abs(n.s-c.s)<=.5&&n.t>c.t+.5)&&(u={fit:n,panel:a})}let d=c[0],f=u?.fit??{s:1.2*r,t:t.shown?1.1*r:0,cols:t.cols[0]??3,w:Math.min(d.width,10.5*r),h:d.height},p=u?.panel??l(d,f.w,f.h),m=p.left+p.width/2,h=za*r,g=Ya(p.left+p.width-a-h+a*.4,p.top+a*.6,h,h),_=Math.max(h,p.width-2*(a+h+i)),v=Ya(m-_/2,p.top+a,_,Ra*r),y=v.top+v.height+i,b=[];if(t.shown){let e=Math.min(t.perRow,t.shown),r=Math.ceil(t.shown/e),a=r*f.t+(r-1)*i;b=no(t.shown,e,f.t,i,y,m,n),y+=a+i}let x=[];if(t.steps){let e=Ba*r;x=no(t.steps,t.steps,e,i,y,m,n),y+=e+i}let S=no(t.choices,f.cols,f.s,i,y,m,n);return{cm:r,panel:p,prompt:v,close:g,shown:b,shownCm:f.t/r,steps:x,choices:S,choiceCm:f.s/r}}function io(e,t,n){let r=Ra*n*.9,i={fontCm:Ka[0],lines:0,fits:!0};for(let a of Ka){let o=Nt(e,t,a*n*qa);if(i={fontCm:a,lines:o,fits:o<=2&&o*a*n*1.15<=r},i.fits)return i}return i}var ao=`#3A3631`,oo=(e,t=`0 0 200 200`)=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${t}">${e}</svg>`,so=(e,t)=>ne.get(e)?.hex??t,co=e=>+e.toFixed(1),lo={red:{main:so(`red`,`#E53935`),dark:so(`dark-red`,`#A52830`)},blue:{main:so(`blue`,`#2F6FE0`),dark:so(`navy`,`#2B4199`)},yellow:{main:so(`yellow`,`#FFE234`),dark:so(`gold`,`#EDAD08`)},green:{main:so(`green`,`#3EAA48`),dark:so(`dark-green`,`#22703A`)},purple:{main:so(`purple`,`#8E4FC7`),dark:so(`plum`,`#6B2C83`)},orange:{main:so(`orange`,`#FF8F1F`),dark:so(`pumpkin`,`#D95F14`)}},uo={circle:`M16 100 A84 84 0 1 0 184 100 A84 84 0 1 0 16 100 Z`,square:`M44 24 H156 Q176 24 176 44 V156 Q176 176 156 176 H44 Q24 176 24 156 V44 Q24 24 44 24 Z`,triangle:`M100 20 Q106 20 110 27 L183 160 Q187 172 174 172 H26 Q13 172 17 160 L90 27 Q94 20 100 20 Z`,star:`M${Array.from({length:10},(e,t)=>{let n=t*Math.PI/5-Math.PI/2,r=t%2==0?94:40;return`${co(100+r*Math.cos(n))} ${co(108+r*Math.sin(n))}`}).join(` L`)} Z`,heart:`M100 176 C64 150 14 116 14 70 C14 40 36 20 62 20 C80 20 94 30 100 46 C106 30 120 20 138 20 C164 20 186 40 186 70 C186 116 136 150 100 176 Z`,moon:`M156.3 21.1 A84 84 0 1 0 156.3 178.9 A95 95 0 0 1 156.3 21.1 Z`},fo={star:lo.yellow.main,heart:lo.red.main,moon:so(`sky-blue`,`#5CB8F2`),circle:lo.purple.main,square:lo.blue.main,triangle:lo.green.main},po={moon:[84,60]};function mo(e){let[t,n]=po[e]??[66,62];return oo(`<path d="${uo[e]}" fill="${fo[e]}" stroke="${ao}" stroke-width="9" stroke-linejoin="round"/><ellipse cx="${t}" cy="${n}" rx="16" ry="9" fill="#fff" opacity="0.7" transform="rotate(-40 ${t} ${n})"/>`)}var ho=RegExp(`<path [^>]*fill="${ye}" stroke="${ye}" stroke-width="[^"]*"[^>]*/>`,`g`),go=RegExp(`stroke="${ye}" stroke-width="([\\d.]+)"`,`g`),_o=e=>e.replace(ho,``).replace(go,(e,t)=>`stroke="${ye}" stroke-width="${co(Number(t)*.5)}"`),vo=`#F5C542`,yo=`#8C6A14`;function bo(e){return oo(`<rect x="89" y="96" width="22" height="94" rx="7" fill="${vo}" stroke="${yo}" stroke-width="6"/><path d="M111 146 H134 V160 H111 M111 170 H142 V186 H111" fill="${vo}" stroke="${yo}" stroke-width="6" stroke-linejoin="round"/><g transform="translate(48 2) scale(0.52)"><path d="${uo[e]}" fill="${vo}" stroke="${yo}" stroke-width="12" stroke-linejoin="round"/><ellipse cx="68" cy="64" rx="18" ry="10" fill="#FFF6D0" opacity="0.85" transform="rotate(-40 68 64)"/></g>`)}function xo(e){let t=(e,t)=>`<circle cx="${e}" cy="${t}" r="7" fill="#D9AE48" stroke="${yo}" stroke-width="3"/><path d="M${e-4} ${t} H${e+4}" stroke="${yo}" stroke-width="2.5"/>`;return oo(`<defs><linearGradient id="pz-brass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3D27A"/><stop offset="1" stop-color="#C9962E"/></linearGradient></defs><rect x="10" y="10" width="180" height="180" rx="30" fill="url(#pz-brass)" stroke="${yo}" stroke-width="6"/><rect x="20" y="20" width="160" height="160" rx="22" fill="none" stroke="#FFF1C2" stroke-width="3" opacity="0.7"/>`+t(34,34)+t(166,34)+t(34,166)+t(166,166)+`<g transform="translate(43 43) scale(0.57)"><path d="${uo[e]}" fill="#3A2C1C" stroke="#5E4317" stroke-width="10" stroke-linejoin="round"/><path d="${uo[e]}" fill="none" stroke="#000" stroke-width="22" opacity="0.18" transform="translate(0 8)"/></g>`)}function So(e){let t=lo[e];return oo(`<circle cx="100" cy="30" r="15" fill="none" stroke="${t.dark}" stroke-width="9"/><circle cx="100" cy="172" r="15" fill="${t.dark}" stroke="${ao}" stroke-width="5"/><path d="M100 42 C62 42 52 74 50 110 C48 136 40 146 28 156 H172 C160 146 152 136 150 110 C148 74 138 42 100 42 Z" fill="${t.main}" stroke="${ao}" stroke-width="7" stroke-linejoin="round"/><rect x="22" y="150" width="156" height="20" rx="10" fill="${t.dark}" stroke="${ao}" stroke-width="6"/><path d="M74 64 C66 76 64 96 64 120" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="0.55"/>`)}var Co=`#2F6FE0`;function wo(e){let t=[],n=e<=5?[e]:[5,e-5];return n.forEach((e,r)=>{let i=n.length===1?166:150+r*30;for(let n=0;n<e;n++){let r=100+(n-(e-1)/2)*30;t.push(`<circle cx="${co(r)}" cy="${i}" r="11" fill="${Co}" stroke="#1E4A9E" stroke-width="3"/>`)}}),oo(g(String(e),{x:100,y:66,size:118,fill:ao,kind:`upper`})+t.join(``))}var To=oo(`<path d="M100 40 V160 M40 100 H160" stroke="#7A5C3A" stroke-width="26" stroke-linecap="round"/>`),Eo=oo(`<rect x="18" y="18" width="164" height="164" rx="30" fill="#FFFFFF" fill-opacity="0.55" stroke="#B08A4A" stroke-width="7" stroke-dasharray="20 14" stroke-linecap="round"/><path d="M76 80 C76 50 124 50 124 80 C124 102 100 102 100 124" fill="none" stroke="#C9A468" stroke-width="15" stroke-linecap="round"/><circle cx="100" cy="150" r="9" fill="#C9A468"/>`);function Do(e){return oo(`<g transform="translate(100 186) scale(${co(e)}) translate(-100 -186)"><ellipse cx="100" cy="184" rx="60" ry="8" fill="#000" opacity="0.12"/><path d="M132 112 L170 52" stroke="#A9A9B5" stroke-width="12" stroke-linecap="round"/><path d="M22 112 Q24 182 100 182 Q176 182 178 112 Z" fill="#E07B39" stroke="#7A3E16" stroke-width="7" stroke-linejoin="round"/><path d="M40 132 Q60 168 100 170" fill="none" stroke="#F6A66A" stroke-width="8" stroke-linecap="round"/><ellipse cx="100" cy="112" rx="78" ry="18" fill="#F6E2B0" stroke="#7A3E16" stroke-width="7"/><ellipse cx="128" cy="110" rx="16" ry="7" fill="#C7C7D2" stroke="#7D7D8C" stroke-width="3"/></g>`)}var Oo=oo(`<rect x="8" y="8" width="184" height="184" rx="26" fill="#58B08C"/><rect x="22" y="22" width="156" height="156" rx="18" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="4 12" stroke-linecap="round" opacity="0.8"/><circle cx="100" cy="100" r="50" fill="#fff" opacity="0.92"/><path d="M80 86 C80 60 120 60 120 86 C120 104 100 104 100 120" fill="none" stroke="#3E8E6C" stroke-width="13" stroke-linecap="round"/><circle cx="100" cy="137" r="8" fill="#3E8E6C"/>`),ko=oo(`<path d="M22 76 H52 L92 42 V158 L52 124 H22 Z" fill="#7A5C3A" stroke="#7A5C3A" stroke-width="8" stroke-linejoin="round"/><path d="M118 70 Q138 100 118 130 M140 50 Q172 100 140 150" fill="none" stroke="#7A5C3A" stroke-width="14" stroke-linecap="round"/>`),Ao=oo(`<path d="M60 60 L140 140 M140 60 L60 140" stroke="${ao}" stroke-width="22" stroke-linecap="round"/>`),jo=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" class="ex-puzzle-lock-svg"><circle cx="100" cy="100" r="96" fill="#FFF3C9" stroke="#E8C467" stroke-width="6"/><g class="ex-puzzle-shackle"><path d="M66 98 V72 C66 30 134 30 134 72 V98" fill="none" stroke="#8C6A14" stroke-width="22" stroke-linecap="round"/><path d="M66 98 V72 C66 30 134 30 134 72 V98" fill="none" stroke="#C9CCD6" stroke-width="12" stroke-linecap="round"/></g><rect x="46" y="90" width="108" height="80" rx="16" fill="${vo}" stroke="${yo}" stroke-width="7"/><rect x="56" y="98" width="30" height="10" rx="5" fill="#FFF1C2" opacity="0.8"/><circle cx="100" cy="122" r="12" fill="#5E4317"/><path d="M100 128 V150" stroke="#5E4317" stroke-width="11" stroke-linecap="round"/></svg>`,Mo=(e,t)=>`<defs><linearGradient id="pz-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${e}"/><stop offset="1" stop-color="${t}"/></linearGradient><clipPath id="pz-clip"><rect x="6" y="6" width="188" height="188" rx="28"/></clipPath></defs>`,No=(e,t=`#9FD8FF`,n=`#DDF2FF`)=>oo(`${Mo(t,n)}<g clip-path="url(#pz-clip)"><rect width="200" height="200" fill="url(#pz-sky)"/>${e}</g><rect x="6" y="6" width="188" height="188" rx="28" fill="none" stroke="${ao}" stroke-width="5" opacity="0.5"/>`),Po=(e,t,n=20)=>`<circle cx="${e}" cy="${t}" r="${n}" fill="#FFD54A" stroke="#F2A900" stroke-width="4"/>`,Fo=(e,t,n,r=!1)=>`<g transform="translate(${e} ${t}) scale(${n})"><rect x="-6" y="0" width="12" height="18" fill="#7A4A26"/><path d="M0 -70 L30 -26 H16 L38 6 H-38 L-16 -26 H-30 Z" fill="#2E8B4E" stroke="#1C5C33" stroke-width="4" stroke-linejoin="round"/>`+(r?`<path d="M0 -70 L14 -50 Q0 -44 -14 -50 Z M-22 -20 Q0 -10 22 -20 L28 -12 Q0 -2 -28 -12 Z" fill="#fff"/>`:``)+`</g>`,Io={sea:No(Po(150,46)+`<path d="M0 104 H200 V200 H0 Z" fill="#2F8FD8"/><path d="M0 104 Q25 94 50 104 T100 104 T150 104 T200 104 V120 H0 Z" fill="#5CB8F2"/><path d="M14 150 Q30 140 46 150 M84 170 Q100 160 116 170 M140 140 Q156 130 172 140" fill="none" stroke="#BFE6FF" stroke-width="6" stroke-linecap="round"/><path d="M58 108 H118 L108 124 H68 Z" fill="#E53935" stroke="${ao}" stroke-width="4" stroke-linejoin="round"/><path d="M88 106 V44 L120 100 Z" fill="#fff" stroke="${ao}" stroke-width="4" stroke-linejoin="round"/>`),farm:No(Po(40,40,16)+`<path d="M0 128 Q100 108 200 128 V200 H0 Z" fill="#8BC34A"/><path d="M0 160 H200 M0 182 H200" stroke="#6FA23A" stroke-width="5"/><path d="M96 70 L140 44 L184 70 V140 H96 Z" fill="#D9442B" stroke="${ao}" stroke-width="5" stroke-linejoin="round"/><path d="M90 74 L140 40 L190 74" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/><rect x="122" y="96" width="36" height="44" fill="#fff" stroke="${ao}" stroke-width="4"/><path d="M122 96 L158 140 M158 96 L122 140" stroke="#D9442B" stroke-width="5"/><path d="M10 150 V122 M36 150 V122 M62 150 V122 M4 130 H70 M4 142 H70" stroke="#C49A6C" stroke-width="6" stroke-linecap="round"/>`),town:No(`<rect x="0" y="160" width="200" height="40" fill="#8A8F98"/><path d="M16 180 H46 M76 180 H106 M136 180 H166" stroke="#fff" stroke-width="5"/><rect x="12" y="86" width="54" height="74" fill="#F2B66D" stroke="${ao}" stroke-width="4"/><path d="M6 90 L39 58 L72 90 Z" fill="#C0533A" stroke="${ao}" stroke-width="4" stroke-linejoin="round"/><rect x="72" y="56" width="58" height="104" fill="#7FB3E6" stroke="${ao}" stroke-width="4"/><rect x="136" y="96" width="54" height="64" fill="#F5D76E" stroke="${ao}" stroke-width="4"/><path d="M130 100 L163 70 L196 100 Z" fill="#7C5FB0" stroke="${ao}" stroke-width="4" stroke-linejoin="round"/>`+[[24,104],[44,104],[82,70],[108,70],[82,100],[108,100],[148,112],[170,112]].map(([e,t])=>`<rect x="${e}" y="${t}" width="14" height="16" fill="#FFF8D6" stroke="${ao}" stroke-width="3"/>`).join(``)+`<rect x="92" y="130" width="18" height="30" fill="#7A4A26" stroke="${ao}" stroke-width="3"/>`),park:No(Po(160,40,16)+`<path d="M0 126 Q100 112 200 126 V200 H0 Z" fill="#7CC456"/><rect x="62" y="100" width="16" height="50" fill="#8B5A2B" stroke="${ao}" stroke-width="4"/><circle cx="70" cy="76" r="40" fill="#3FA34D" stroke="#1F6B2D" stroke-width="5"/><circle cx="56" cy="64" r="10" fill="#6FCB6A"/><rect x="112" y="136" width="66" height="10" rx="4" fill="#B5763A" stroke="${ao}" stroke-width="3"/><path d="M118 146 V164 M172 146 V164" stroke="${ao}" stroke-width="5"/><rect x="112" y="118" width="66" height="10" rx="4" fill="#B5763A" stroke="${ao}" stroke-width="3"/>`+[[24,170,`#E53935`],[44,180,`#FFE234`],[150,182,`#8E4FC7`],[96,176,`#FF8F1F`]].map(([e,t,n])=>`<circle cx="${e}" cy="${t}" r="7" fill="${n}" stroke="${ao}" stroke-width="2"/>`).join(``)),desert:No(Po(150,48,24)+`<path d="M0 120 Q60 90 120 118 T200 110 V200 H0 Z" fill="#F2C46D"/><path d="M0 156 Q70 128 140 154 T200 150 V200 H0 Z" fill="#E3A94F"/><path d="M58 150 Q54 110 62 76" fill="none" stroke="#8B5A2B" stroke-width="10" stroke-linecap="round"/><path d="M62 76 Q40 64 22 78 M62 76 Q48 54 30 52 M62 76 Q76 52 96 54 M62 76 Q86 66 100 82 M62 76 Q62 56 68 44" fill="none" stroke="#3E9B4F" stroke-width="10" stroke-linecap="round"/><path d="M120 176 Q140 158 160 176" fill="none" stroke="#C98B3A" stroke-width="5" stroke-linecap="round"/>`,`#FFD9A0`,`#FFF1D6`),snow:No(`<path d="M0 130 L50 62 L84 104 L124 48 L200 136 V200 H0 Z" fill="#E8F1FA" stroke="#9DB7D1" stroke-width="5" stroke-linejoin="round"/><path d="M0 150 Q100 126 200 150 V200 H0 Z" fill="#FFFFFF"/>`+Fo(40,168,.8,!0)+Fo(160,172,.95,!0)+[[100,30],[30,30],[176,60],[76,140],[120,120]].map(([e,t])=>`<circle cx="${e}" cy="${t}" r="5" fill="#fff" stroke="#B5CBE0" stroke-width="2"/>`).join(``),`#B9D7F2`,`#EEF6FF`),lake:No(`<path d="M0 92 Q100 76 200 92 V200 H0 Z" fill="#79C35A"/>`+Fo(30,96,.5)+Fo(176,92,.55)+Fo(150,90,.4)+`<ellipse cx="100" cy="146" rx="86" ry="42" fill="#3FA7B8" stroke="#2C7F8C" stroke-width="5"/><path d="M50 140 Q66 134 82 140 M110 158 Q126 152 142 158" fill="none" stroke="#9FE0EA" stroke-width="5" stroke-linecap="round"/><ellipse cx="120" cy="134" rx="14" ry="6" fill="#4CAF50" stroke="#2E7D32" stroke-width="2"/><circle cx="124" cy="130" r="5" fill="#F8BBD0"/><path d="M18 168 Q16 130 22 110 M28 172 Q30 136 36 118 M182 166 Q184 132 178 114" fill="none" stroke="#4E8F2E" stroke-width="5" stroke-linecap="round"/><ellipse cx="22" cy="110" rx="4" ry="10" fill="#7A4A26"/><ellipse cx="36" cy="118" rx="4" ry="10" fill="#7A4A26"/><ellipse cx="178" cy="114" rx="4" ry="10" fill="#7A4A26"/>`)},Lo=1100,Ro=620,zo=1800,Bo=1100,Vo=900,Ho=420,Uo=140,Wo={small:.52,middle:.75,big:1},Go=new Map,Ko=(e,t)=>{let n=Go.get(e);return n||(n=a(t()),Go.set(e,n)),n};function qo(e,t,n){switch(e.kind){case`thing`:return e.dark?ca(e.thing,e.variant):Ko(`thing:${e.thing}:${e.variant??``}`,()=>_o(bt(e.thing).sprite(0,e.variant).svg(`pzt-${e.thing}`)));case`pick`:return Ko(`pick:${e.pick}`,()=>_o(ut(e.pick).svg(`pzp-${e.pick}`)));case`number`:return Ko(`n:${e.n}`,()=>wo(e.n));case`color`:return Ko(`bell:${e.color}`,()=>So(e.color));case`shape`:return t.kind===`shapes`?n===`shown`?Ko(`hole:${e.shape}`,()=>xo(e.shape)):Ko(`key:${e.shape}`,()=>bo(e.shape)):Ko(`shape:${e.shape}`,()=>mo(e.shape));case`size`:return Ko(`bowl`,()=>Do(1));case`letter`:return``;case`home`:return Ko(`home:${e.home}`,()=>Io[e.home]);case`gap`:return Ko(`gap`,()=>Eo);case`plus`:return Ko(`plus`,()=>To)}}var Jo=(e,t)=>Object.assign(e.style,{left:`${t.left}px`,top:`${t.top}px`,width:`${t.width}px`,height:`${t.height}px`});function Yo(t,n,r){if(t.kind===`letter`)return e(`span`,{class:`ex-puzzle-letter`,lang:n.lang,dir:n.lang===`he`?`rtl`:`ltr`},t.letter);let i=e(`img`,{class:`ex-puzzle-pic`,src:qo(t,n,r),alt:``});return t.kind===`size`&&(i.style.scale=String(Wo[t.size])),i}function Xo(e){let t=document.querySelector(`.pbtn.house`);if(!t||t.offsetParent===null)return null;let n=(e.parentElement??e).getBoundingClientRect(),r=t.getBoundingClientRect();return r.width?{left:r.left-n.left,top:r.top-n.top,width:r.width,height:r.height}:null}var Zo=class{el;reduced;panel;prompt;lock;question;closer;fx;shownEls=[];stepEls=[];choices=[];puzzle=null;cb=null;taps=[];got=0;wrongs=0;done=!1;playing=!1;waiting=!1;shining=!1;timers=[];size=null;L=null;constructor(t){this.reduced=t.reduced;let n=t.lang===`he`?`rtl`:`ltr`;this.lock=m(jo,`ex-puzzle-lock`),this.question=e(`div`,{class:`ex-puzzle-q`,dir:n,lang:t.lang}),this.prompt=e(`div`,{class:`ex-puzzle-prompt`,role:`button`,dir:n,lang:t.lang,"aria-label":t.lang===`he`?`שוב`:`Again`},this.lock,this.question,e(`img`,{class:`ex-puzzle-ear`,src:Ko(`ear`,()=>ko),alt:``})),P(this.prompt,()=>this.again()),this.closer=e(`div`,{class:`ex-puzzle-close`,role:`button`,"aria-label":t.lang===`he`?`סגור`:`Close`},e(`img`,{src:Ko(`close`,()=>Ao),alt:``})),P(this.closer,()=>{this.done||this.close()}),this.panel=e(`div`,{class:`ex-puzzle-panel`}),this.fx=e(`div`,{class:`ex-puzzle-fx`}),this.el=e(`div`,{class:`ex-puzzle${t.reduced?` reduced`:``}`,lang:t.lang},this.panel,this.prompt,this.closer,this.fx),this.el.addEventListener(`pointerdown`,e=>{e.preventDefault(),e.stopPropagation()}),this.el.hidden=!0}get isOpen(){return this.puzzle!==null}state(){return{kind:this.puzzle?.kind??null,got:this.got,wrong:this.wrongs,solved:this.done,playing:this.playing,choiceCm:this.L?.choiceCm??0}}layout(e,t,n,r){this.size={width:e,height:t,cm:n,...r},this.el.style.setProperty(`--cm`,`${n}px`),this.place()}open(t,n){this.clearTimers(),this.puzzle=t,this.cb=n,this.taps=[],this.got=0,this.wrongs=0,this.done=!1,this.el.dataset.kind=t.kind,this.el.dataset.solved=`false`,this.el.classList.remove(`solved`),this.fx.replaceChildren();let r=t.say[0]?ft(t.say[0]):void 0;this.question.textContent=r?I(t.lang===`he`?r.he:r.en):``;for(let e of[...this.shownEls,...this.stepEls,...this.choices])e.remove();this.shownEls=t.shown.map((n,r)=>e(`div`,{class:`ex-puzzle-shown pic-${n.kind}${n.kind===`thing`&&n.dark?` dark`:``}`,"data-shown":r},Yo(n,t,`shown`))),this.stepEls=Array.from({length:Xa(t).steps},(t,n)=>e(`i`,{class:`ex-puzzle-step`,"data-step":n})),this.choices=t.choices.map((e,n)=>this.choiceEl(t,e,n)),this.panel.after(...this.shownEls,...this.stepEls,...this.choices);let i=this.el.hidden;if(this.el.hidden=!1,this.place(),i){let e=this.reduced?[{opacity:0},{opacity:1}]:[{opacity:0,transform:`scale(0.86)`},{opacity:1,transform:`none`}];for(let t of[this.panel,this.prompt,this.closer,...this.shownEls,...this.stepEls,...this.choices])t.animate(e,{duration:300,easing:`ease-out`})}n.say(t.say),t.kind===`colors`&&this.replay(zo)}close(){let e=this.cb;this.hide(),e?.closed()}stop(){let e=this.puzzle!==null&&this.done;return this.hide(),e}choose(e){let t=this.puzzle,n=this.cb;if(!t||!n||this.done||this.playing||this.waiting)return;let r=this.choices[e];if(!r||r.classList.contains(`got`))return;let i=t.kind===`memory`;if(i&&this.taps.length%2==1&&this.taps[this.taps.length-1]===e)return;let a=Yi(t.choices[e]);a&&n.say([a]),this.taps.push(e);let o=Ji(t,this.taps);if(i&&this.turn(e,!0),o===`wrong`){if(this.wrongs++,n.wrong(e),i){let e=this.taps.splice(-2);this.waiting=!0,this.later(()=>{for(let t of e)this.turn(t,!1);this.waiting=!1},Vo);return}this.taps.pop(),p(r,this.reduced?`ex-puzzle-nudge`:`ex-puzzle-wiggle`,Ho),t.kind===`colors`&&this.replay(Bo);return}if(i){if(this.taps.length%2==0){for(let e of this.taps.slice(-2))this.choices[e].classList.add(`got`),p(this.choices[e],this.reduced?`ex-puzzle-fade`:`ex-puzzle-pop`,480);this.got=this.taps.length/2}}else t.ordered?(this.got=this.taps.length,this.stepEls[this.got-1]?.classList.add(`on`),t.kind===`colors`?this.light(e):(r.classList.add(`got`),r.dataset.order=String(this.got),p(r,this.reduced?`ex-puzzle-fade`:`ex-puzzle-pop`,480))):this.got=1;o===`done`&&this.win(e)}choiceEl(t,n,r){let i=e(`div`,{class:`ex-puzzle-choice pic-${n.kind}`,role:`button`,"data-choice":r});return n.kind===`size`&&(i.dataset.size=n.size),t.kind===`memory`?(i.classList.add(`card`),i.append(e(`div`,{class:`ex-puzzle-flip`},e(`div`,{class:`ex-puzzle-face`},Yo(n,t,`choice`)),e(`img`,{class:`ex-puzzle-back`,src:Ko(`back`,()=>Oo),alt:``})))):i.append(Yo(n,t,`choice`)),P(i,()=>this.choose(r)),i}turn(e,t){let n=this.choices[e],r=n?.querySelector(`.ex-puzzle-flip`);if(!n||!r)return;if(this.reduced){n.classList.toggle(`up`,t);return}let i={duration:Uo,easing:`ease-in`};r.animate([{transform:`scaleX(1)`},{transform:`scaleX(0)`}],i).onfinish=()=>{n.classList.toggle(`up`,t),r.animate([{transform:`scaleX(0)`},{transform:`scaleX(1)`}],{duration:Uo,easing:`ease-out`})}}hide(){this.clearTimers(),this.puzzle=null,this.cb=null,this.el.hidden=!0}again(){let e=this.puzzle;e&&this.cb&&!this.done&&(this.cb.say(e.say),e.kind===`colors`&&!this.shining&&this.replay(zo))}replay(e){this.clearTimers(),this.taps=[],this.got=0;for(let e of this.stepEls)e.classList.remove(`on`);for(let e of this.choices)e.classList.remove(`lit`);this.playing=!0,this.el.classList.add(`playing`),this.later(()=>this.playLights(),e)}playLights(){let e=this.puzzle;e&&!this.done&&(this.playing=!0,this.shining=!0,this.el.classList.add(`playing`),e.answer.forEach((e,t)=>this.later(()=>this.light(e),t*900)),this.later(()=>{this.playing=!1,this.shining=!1,this.el.classList.remove(`playing`)},e.answer.length*900))}light(e){let t=this.choices[e];t&&(t.classList.remove(`lit`),t.offsetWidth,t.classList.add(`lit`),this.later(()=>t.classList.remove(`lit`),Ro))}win(e){this.done=!0,this.el.dataset.solved=`true`,this.el.classList.add(`solved`);let t=this.puzzle;t&&t.kind!==`memory`&&!t.ordered&&this.choices[e]?.classList.add(`right`);let n=this.L;if(n){let t=this.lock.getBoundingClientRect(),r=this.el.getBoundingClientRect(),i=t.width?{x:t.left-r.left+t.width/2,y:t.top-r.top+t.height/2}:{x:n.prompt.left+n.prompt.width/2,y:n.prompt.top+n.prompt.height/2};this.sparkle(i,n.cm,8);let a=n.choices[e];a&&this.sparkle({x:a.left+a.width/2,y:a.top+a.height/2},n.cm,6)}this.later(()=>{let e=this.cb,n=()=>{this.puzzle===t&&(this.hide(),e?.solved())},r=this.el.animate([{opacity:1},{opacity:0}],{duration:240,easing:`ease-in`});r.onfinish=n,r.oncancel=n},Lo)}sparkle(t,n,r){let i=this.reduced?1:r;for(let r=0;r<i;r++){let a=.55*n,o=e(`img`,{class:`ex-puzzle-spark`,src:ia,alt:``});Jo(o,{left:t.x-a/2,top:t.y-a/2,width:a,height:a}),this.fx.append(o);let s=r/i*Math.PI*2+.3,c=1.3*n,l=this.reduced?[{opacity:0},{opacity:1},{opacity:0}]:[{transform:`translate(0, 0) scale(0.4)`,opacity:1},{transform:`translate(${Math.cos(s)*c}px, ${Math.sin(s)*c}px) scale(1.1)`,opacity:1,offset:.7},{transform:`translate(${Math.cos(s)*c*1.15}px, ${Math.sin(s)*c*1.15}px) scale(0.6)`,opacity:0}],u=o.animate(l,{duration:this.reduced?900:800,easing:`ease-out`});u.onfinish=()=>o.remove()}}place(){let e=this.puzzle,t=this.size;if(!e||!t)return;let n=ro({width:t.width,height:t.height,cm:t.cm,safe:t.safe??{left:0,top:0,width:t.width,height:t.height},house:t.house===void 0?Xo(this.el):t.house},Xa(e),e.lang===`he`);this.L=n,this.el.style.setProperty(`--cm`,`${n.cm}px`),Jo(this.panel,n.panel),Jo(this.prompt,n.prompt),Jo(this.closer,n.close);let r=this.question.textContent??``;this.question.hidden=!r,this.question.style.fontSize=`${io(r,n.prompt.width-Ja*n.cm,n.cm).fontCm*n.cm}px`,this.shownEls.forEach((e,t)=>n.shown[t]&&Jo(e,n.shown[t])),this.stepEls.forEach((e,t)=>n.steps[t]&&Jo(e,n.steps[t])),this.choices.forEach((e,t)=>n.choices[t]&&Jo(e,n.choices[t]))}later(e,t){let n=window.setTimeout(()=>{this.timers=this.timers.filter(e=>e!==n),e()},t);this.timers.push(n)}clearTimers(){for(let e of this.timers)clearTimeout(e);this.timers=[],this.playing=!1,this.waiting=!1,this.shining=!1,this.el?.classList.remove(`playing`)}},Qo=class{cols;rows;cells;constructor(e,t,n){this.cols=Math.max(1,Math.ceil(t/8)),this.rows=Math.max(1,Math.ceil(n/8)),this.cells=Array.from({length:this.cols*this.rows},()=>[]),e.forEach((e,t)=>this.cells[this.cellOf(e.x,e.y)].push(t))}clampCol(e){return Math.max(0,Math.min(this.cols-1,Math.floor(e/8)))}clampRow(e){return Math.max(0,Math.min(this.rows-1,Math.floor(e/8)))}cellOf(e,t){return this.clampRow(t)*this.cols+this.clampCol(e)}near(e,t,n,r){let i=[],a=this.clampCol(Math.min(e,n)),o=this.clampCol(Math.max(e,n)),s=this.clampRow(Math.min(t,r)),c=this.clampRow(Math.max(t,r));for(let e=s;e<=c;e++)for(let t=a;t<=o;t++)i.push(...this.cells[e*this.cols+t]);return i.sort((e,t)=>e-t)}},$o=new WeakMap;function es(e,t,n){let r=$o.get(e);return r||(r=new Qo(e,t,n),$o.set(e,r)),r}var ts=.9,ns=.08,rs=.9,is=1.6,as=1.8,os=1.3,ss=`#d4ead0`,cs=`31, 31, 31`,ls=`238, 243, 232`;function us(e,t,n,r,i=!1,a=1){let o=e.cells*r*a/e.h;return{l:t-(i?e.w-e.ax:e.ax)*o,t:n-e.ay*o,w:e.w*o,h:e.h*o}}function ds(e,t,n,r,i=1){let a=Math.max(4,Math.ceil(Math.min(e.cells*i*128,e.cells*i*n*r))),o=Math.max(4,Math.ceil(a*e.w/e.h));return{key:`${t}@${a}`,w:o,h:a}}var fs=new Map;function W(e,t){let n=fs.get(e);return n||(n=t(),fs.set(e,n)),n}var ps=new WeakMap;function ms(e,t){let n=ps.get(t);return n===void 0&&(n=ht(t.id,t.x,t.y,Dt(e,t.x,t.y)),ps.set(t,n)),n}function hs(e){return k[e].cells??2.7}function gs(e){return W(`m|${e}`,()=>e===`receiver`?kt():pe(e))}function _s(e,t,n,r){let i=bt(e),a=i.frames>0?t%i.frames:0,o=r&&!!i.bare,s=`t|${e}|${n??``}|${a}|${+!!o}`;return{key:s,sp:W(s,()=>o?i.bare(a):i.sprite(a,n))}}function vs(e,t,n){let r=Math.max(1,bt(e).frames);return n?0:Math.min(r-1,Math.floor(t*r))}function ys(e,t,n,r){return r?0:n&&(t+e*.7)%3.2<1.1?2:+((t+e*1.37)%3.7<.16)}var bs=class{store;reduced;shadow=null;constructor(e,t){this.store=e,e.use(`canvas`),this.reduced=t}free(){this.shadow&&(this.shadow.width=this.shadow.height=0),this.shadow=null}shadowCanvas(){if(this.shadow)return this.shadow;let e=document.createElement(`canvas`);e.width=64,e.height=32;let t=e.getContext(`2d`);if(t){t.setTransform(1,0,0,.5,0,0);let e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,`rgba(${cs}, 0.30)`),e.addColorStop(.6,`rgba(${cs}, 0.20)`),e.addColorStop(1,`rgba(${cs}, 0)`),t.fillStyle=e,t.fillRect(0,0,64,64)}return this.shadow=e,e}sx(e,t){return(t-e.camX)*e.cell+e.w/2}sy(e,t){return(t-e.camY)*e.cell+e.h/2}drawSprite(e,t,n,r,i,a,o,s=1,c=1,l=!1){let u=us(n,i,a,t.cell,o,c),d=u.l<t.w&&u.t<t.h&&u.l+u.w>0&&u.t+u.h>0,f=ds(n,r,t.cell,t.dpr,c),p=this.store.sprite(f.key,f.w,f.h,()=>n.svg(`ex${(r.length*7919+f.h)%1e5}`),d,l),m=p?.canvas;if(!p||!m||!d||s<=0)return!1;let h=e.globalAlpha;return s<1&&(e.globalAlpha=h*s),o?(e.save(),e.translate(i,0),e.scale(-1,1),e.drawImage(m,p.x,p.y,p.w,p.h,-(u.l+u.w-i),u.t,u.w,u.h),e.restore()):e.drawImage(m,p.x,p.y,p.w,p.h,u.l,u.t,u.w,u.h),e.globalAlpha=h,!0}draw(e,t){let{cell:n,w:r,h:a}=t;e.setTransform(t.dpr,0,0,t.dpr,0,0),e.fillStyle=ss,e.fillRect(0,0,r,a),this.ground(e,t);let o=t.world.map,s=t.camX-r/2/n-1,c=t.camX+r/2/n+1,l=t.camY-a/2/n-1,u=t.camY+a/2/n+9,d=(e,t)=>e>s-4&&e<c+4&&t>l&&t<u,f=[],p=[],m=[],h=[],g=[],v=[],y=t.sight;for(let n of es(o.structures,o.w,o.h).near(s-6,l,c+6,u)){let r=o.structures[n];if(!d(r.x,r.y))continue;let a=i[r.id],s=dt[r.id]??1,c=this.reduced||s<=1?0:Math.floor(t.t/.7)%s,l=ms(o,r),u=`s|${r.id}|${c}|${l}`,m=W(u,()=>St(r.id,c,l)),h=this.sx(t,r.x),_=this.sy(t,r.y),v=()=>this.drawSprite(e,t,m,u,h,_,!1);a.layer===`ground`?p.push(v):(f.push({y:r.y,draw:v}),a.foot[0]>0&&g.push({x:r.x,y:r.y,wc:Math.min(a.foot[0]*1.05,m.w/m.h*m.cells)}))}for(let n of t.near(s-4,l,c+4,u)){let r=o.things[n],i=_[r.kind];if(!Ue(i,t.powers))continue;let a=t.thing(n);if(a.hidden||!d(a.x,a.y))continue;let s=t.fades.get(n),c=s===void 0?1:Math.max(0,Math.min(1,(t.t-s-1.2)/.4)),l=vs(r.kind,a.phase,this.reduced),u=!a.fruit&&i.pick!==void 0,{sp:b,key:x}=_s(r.kind,l,r.variant,u),S=this.sx(t,a.x),C=this.sy(t,a.y),w=()=>{if(this.drawSprite(e,t,b,x,S,C,a.flip,c,1,l>0)||l===0||!this.store.tight)return;let n=_s(r.kind,0,r.variant,u);this.drawSprite(e,t,n.sp,n.key,S,C,a.flip,c)};if(i.layer===`ground`)p.push(w);else if(i.layer===`water`)m.push(w);else if(i.layer===`air`)h.push(w);else{f.push({y:a.y,draw:w});let e=b.w/b.h*b.cells;g.push({x:a.x,y:a.y,wc:Math.max(.35,Math.min(e*.8,i.foot[0]>0?Math.max(i.foot[0],e*.5):e*.7))})}if(!t.found.has(r.kind)&&c>=1&&Math.hypot(a.x-t.hero.x,a.y-t.hero.y)<=y&&v.length<14){let e=i.layer===`stand`||i.layer===`ground`?a.y-b.cells:a.y-b.cells/2;v.push({x:a.x+xs(b)*.35,y:e,k:n})}}let b=t.t;t.drops.forEach((n,r)=>{if(!d(n.x,n.y))return;let i=_[n.kind],a=_s(n.kind,this.reduced?0:Math.floor((b+r*.37)/.6),n.variant,!1),o=this.sx(t,n.x),s=this.sy(t,n.y),c=()=>this.drawSprite(e,t,a.sp,a.key,o,s,n.flip,n.alpha);if(i.layer===`ground`)p.push(c);else if(i.layer===`water`)m.push(c);else if(i.layer===`air`)h.push(c);else{f.push({y:n.y,draw:c});let e=xs(a.sp);g.push({x:n.x,y:n.y,wc:Math.max(.35,Math.min(e*.8,i.foot[0]>0?Math.max(i.foot[0],e*.5):e*.7))})}n.alpha>=1&&v.length<16&&v.push({x:n.x+xs(a.sp)*.35,y:i.layer===`stand`||i.layer===`ground`?n.y-a.sp.cells:n.y-a.sp.cells/2,k:7e3+r})}),t.gifts.forEach(n=>{if(!d(n.x,n.y))return;let r=n.opened!==null,i=`gift|${+!!r}`,a=W(i,()=>Ma(+!!r)),o=this.reduced||r?0:-Math.abs(Math.sin((b-n.born)*2.4))*ns,s=r?Math.max(0,Math.min(1,1-(b-n.opened-rs*.6)/(rs*.4)))*n.alpha:n.alpha,c=this.sx(t,n.x),l=this.sy(t,n.y+o);f.push({y:n.y,draw:()=>this.drawSprite(e,t,a,i,c,l,!1,s)}),g.push({x:n.x,y:n.y,wc:1})});for(let n of t.props??[]){if(!d(n.x,n.y))continue;let r=W(n.key,n.sprite),i=this.sx(t,n.x),a=this.sy(t,n.y-(n.hop??0));f.push({y:n.sortY??n.y,draw:()=>this.drawSprite(e,t,r,n.key,i,a,!!n.flip,n.alpha??1)}),n.shadow&&g.push({x:n.x,y:n.y,wc:n.shadow}),n.glint&&!this.reduced&&(n.alpha??1)>=1&&v.push({x:n.x+xs(r)*.3,y:n.y-r.cells*.8,k:9e3+n.id})}for(let n of es(o.people,o.w,o.h).near(s-2,l,c+2,u)){let r=o.people[n];if(!d(r.x,r.y))continue;let i=Math.hypot(r.x-t.hero.x,r.y-t.hero.y)<4,a=ys(n,t.t,i,this.reduced),s=`p|${r.id}|${a}`,c=W(s,()=>re(r.id,a)),l=this.sx(t,r.x),u=this.sy(t,r.y),p=`p|${r.id}|0`;f.push({y:r.y,draw:()=>this.drawSprite(e,t,c,s,l,u,!1)||a>0&&this.drawSprite(e,t,W(p,()=>re(r.id,0)),p,l,u,!1)}),g.push({x:r.x,y:r.y,wc:.9})}let x=t.hero;if(!x.hidden){let n=x.moving?1+Math.floor(x.walked/.45)%2:0,r=x.blink&&x.view===`front`&&!this.reduced,i=`h|${x.key}|${x.view}|${n}|${+!!r}`,a=W(i,()=>x.sprite(x.view,n,r)),o=x.moving&&!this.reduced&&!x.swim?-Math.abs(Math.sin(x.walked/.45*Math.PI))*.07:0;f.push({y:x.y,draw:()=>this.drawHero(e,t,a,i,o)}),x.swim||g.push({x:x.x,y:x.y,wc:1});let s=t.pet;if(s&&!x.swim){let n=`pet|${s.name}|${s.view}|${s.frame}`,r=W(n,()=>j(s.name,s.view,s.frame)),i=this.sx(t,s.x),a=this.sy(t,s.y);f.push({y:s.y,draw:()=>this.drawSprite(e,t,r,n,i,a,s.flip)}),g.push({x:s.x,y:s.y,wc:.6})}}for(let e of p)e();let S=this.shadowCanvas();for(let r of g){let i=r.wc*n,a=i*.36;e.drawImage(S,this.sx(t,r.x)-i/2,this.sy(t,r.y)-a/2,i,a)}for(let e of m)e();f.sort((e,t)=>e.y-t.y);for(let e of f)e.draw();for(let e of h)e();t.lens!==null&&this.lens(e,t,t.lens),t.inCave&&this.cave(e,t),this.giftSparks(e,t),this.dropSparks(e,t),this.bursts(e,t),this.mist(e,t),this.marks(e,t),this.twinkles(e,t,v),this.particles(e,t),this.footprints(e,t),this.ring(e,t),t.ride!==null&&this.ride(e,t,t.ride)}ground(e,t){let{cell:n}=t,r=t.world.map,i=8*n,a=Math.max(8,Math.round(i*t.groundScale)),o=na(t.camX,t.camY,t.w/n,t.h/n,8),s=na(t.camX,t.camY,t.w/n,t.h/n,8,2),c=Math.ceil(r.w/8),l=Math.ceil(r.h/8);for(let n=s.y0;n<=s.y1;n++)for(let u=s.x0;u<=s.x1;u++){if(u<0||n<0||u>=c||n>=l)continue;let s=u>=o.x0&&u<=o.x1&&n>=o.y0&&n<=o.y1,d=this.store.chunk(`g|${u},${n}@${a}`,u,n,a,()=>mt(r,u,n,`exg${u}x${n}`),s);d&&s&&e.drawImage(d,0,0,d.width,d.height,this.sx(t,u*8),this.sy(t,n*8),i+.5,i+.5)}this.store.dropChunks((e,t)=>e>=s.x0&&e<=s.x1&&t>=s.y0&&t<=s.y1)}drawHero(e,t,n,r,i){let a=t.hero,o=this.sx(t,a.x),s=this.sy(t,a.y);if(!a.swim){this.drawSprite(e,t,n,r,o,s+i*t.cell,a.flip);return}let c=`ring|${a.look.body}`,u=W(c,()=>f(a.look)),d=s;e.save(),e.beginPath(),e.rect(0,0,t.w,d),e.clip(),this.drawSprite(e,t,n,r,o,s+l(a.look)*t.cell,a.flip),e.restore(),this.drawSprite(e,t,u,c,o,d,!1);let p=this.reduced?0:Math.sin(t.t*3)*.04*t.cell;e.strokeStyle=`rgba(255, 255, 255, 0.75)`,e.lineWidth=Math.max(1,.06*t.cell),e.beginPath(),e.ellipse(o,d+p,.75*t.cell,.2*t.cell,0,0,Math.PI*2),e.stroke()}lens(e,t,n){let r=t.world.map.things[n];if(!r)return;let i=t.thing(n),a=_[r.kind],{sp:o,key:s}=_s(r.kind,0,r.variant,!1),c=a.layer===`stand`?i.y-o.cells/2:i.y,l=this.sx(t,i.x),u=this.sy(t,c)-os*.6*t.cell,d=os*t.cell;e.save(),e.beginPath(),e.arc(l,u,d,0,Math.PI*2),e.fillStyle=`rgba(255, 253, 244, 0.96)`,e.fill(),e.clip();let f=(o.ay-o.h/2)*(o.cells*t.cell*4)/o.h;this.drawSprite(e,t,o,s,l,u+f,i.flip,1,4),e.restore(),e.lineWidth=.14*t.cell,e.strokeStyle=`#6b4a2b`,e.beginPath(),e.moveTo(l+d*.72,u+d*.72),e.lineTo(l+d*1.25,u+d*1.25),e.stroke(),e.lineWidth=.1*t.cell,e.strokeStyle=`rgb(${cs})`,e.beginPath(),e.arc(l,u,d,0,Math.PI*2),e.stroke()}cave(e,t){let n=this.sx(t,t.hero.x),r=this.sy(t,t.hero.y-1),i=e.createRadialGradient(n,r,1.8*t.cell,n,r,4.2*t.cell);i.addColorStop(0,`rgba(14, 12, 24, 0)`),i.addColorStop(1,`rgba(14, 12, 24, 0.88)`),e.fillStyle=i,e.fillRect(0,0,t.w,t.h);let a=e.createRadialGradient(n,r,0,n,r,2.6*t.cell);a.addColorStop(0,`rgba(255, 206, 110, 0.22)`),a.addColorStop(1,`rgba(255, 206, 110, 0)`),e.fillStyle=a,e.fillRect(n-2.6*t.cell,r-2.6*t.cell,5.2*t.cell,5.2*t.cell)}mist(e,t){let n=this.sx(t,t.hero.x),r=this.sy(t,t.hero.y-.8),i=Math.max(.5,t.sight)*t.cell,a=(t.sight+as)*t.cell;if(i>=Math.max(Math.hypot(n,r),Math.hypot(t.w-n,r),Math.hypot(n,t.h-r),Math.hypot(t.w-n,t.h-r)))return;let o=e.createRadialGradient(n,r,i,n,r,a);o.addColorStop(0,`rgba(${ls}, 0)`),o.addColorStop(.3,`rgba(${ls}, 0.22)`),o.addColorStop(.65,`rgba(${ls}, 0.64)`),o.addColorStop(1,`rgba(${ls}, 0.92)`),e.fillStyle=o,e.fillRect(0,0,t.w,t.h)}giftSparks(e,t){for(let n of t.gifts){let r=this.sx(t,n.x),i=this.sy(t,n.y-.75);if(n.opened!==null){let a=(t.t-n.opened)/rs;if(a<0||a>=1)continue;for(let n=0;n<10;n++){let o=n/10*Math.PI*2+.3,s=(this.reduced?1:.3+1.5*a)*t.cell,c=(this.reduced?.18:.22-.12*a)*t.cell;Ss(e,r+Math.cos(o)*s,i-.2*t.cell+Math.sin(o)*s*.8,c,`rgba(255, 214, 74, ${(1-a).toFixed(3)})`)}continue}if(!(this.reduced||n.alpha<1))for(let n=0;n<3;n++){let a=Math.sin(t.t*2.2+n*2.1);if(a<.1)continue;let o=n*2.1+t.t*.4;Ss(e,r+Math.cos(o)*.62*t.cell,i+Math.sin(o)*.5*t.cell,(.08+.1*a)*t.cell,`rgba(255, 236, 150, ${(.4+.6*a).toFixed(3)})`)}}}bursts(e,t){for(let n of t.bursts??[]){let r=(t.t-n.t0)/rs;if(r<0||r>=1)continue;let i=this.sx(t,n.x),a=this.sy(t,n.y-n.up);for(let n=0;n<10;n++){let o=n/10*Math.PI*2+.3,s=(this.reduced?1:.3+1.5*r)*t.cell,c=(this.reduced?.18:.22-.12*r)*t.cell;Ss(e,i+Math.cos(o)*s,a+Math.sin(o)*s*.8,c,`rgba(255, 214, 74, ${(1-r).toFixed(3)})`)}}}dropSparks(e,t){for(let n of t.drops){let r=(t.t-n.born)/is;if(r<0||r>=1)continue;let i=this.sx(t,n.x),a=this.sy(t,n.y-.5);for(let n=0;n<6;n++){let o=n/6*Math.PI*2+(this.reduced?0:r*1.2),s=(this.reduced?.75:.5+.5*r)*t.cell,c=Math.sin(Math.PI*r);Ss(e,i+Math.cos(o)*s,a+Math.sin(o)*s*.7,(.12+.06*c)*t.cell,`rgba(255, 236, 150, ${(.85*c).toFixed(3)})`)}}}marks(e,t){let n=t.world.map,r=t.w/2/t.cell+2,i=t.h/2/t.cell+2;for(let a of es(n.people,n.w,n.h).near(t.camX-r,t.camY-i,t.camX+r,t.camY+i+S)){let r=n.people[a],i=t.marks.get(r.id);if(!i)continue;let o=`m|${i}`,s=gs(i),c=this.reduced?0:Math.sin(t.t*3.2)*.08;this.drawSprite(e,t,s,o,this.sx(t,r.x),this.sy(t,r.y-hs(r.id)-.15+c),!1)}}twinkles(e,t,n){if(!this.reduced)for(let r of n){let n=Math.sin(t.t*2.6+r.k*1.7);if(n<.2)continue;let i=(.1+.12*n)*t.cell;Ss(e,this.sx(t,r.x),this.sy(t,r.y),i,`rgba(255, 236, 150, ${(.5+.5*n).toFixed(3)})`)}}particles(e,t){if(t.trail&&t.particles.length)for(let n of t.particles){let r=(t.t-n.t0)/ts;if(r<0||r>=1)continue;let i=this.reduced?0:r*.6,a=n.frame%2,o=`tr|${t.trail}|${a}`,s=t.trail,c=W(o,()=>de(s,a));this.drawSprite(e,t,c,o,this.sx(t,n.x),this.sy(t,n.y-.4-i),!1,1-r)}}footprints(e,t){let n=t.footprints;if(!n)return;let r=t.t-t.footT0;n.forEach((n,i)=>{let a=this.reduced?1:Math.max(0,Math.min(1,(r-i*.12)/.3));if(a<=0)return;let o=this.reduced?.85:.65+.35*Math.sin(t.t*4-i*.6),s=this.sx(t,n.x+Math.cos(n.a+Math.PI/2)*.13*n.side),c=this.sy(t,n.y+Math.sin(n.a+Math.PI/2)*.13*n.side),l=e.createRadialGradient(s,c,0,s,c,.34*t.cell);l.addColorStop(0,`rgba(255, 224, 120, ${(.55*a*o).toFixed(3)})`),l.addColorStop(1,`rgba(255, 224, 120, 0)`),e.fillStyle=l,e.fillRect(s-.34*t.cell,c-.34*t.cell,.68*t.cell,.68*t.cell),e.fillStyle=`rgba(232, 163, 23, ${(.9*a*o).toFixed(3)})`,e.beginPath(),e.ellipse(s,c,.09*t.cell,.15*t.cell,n.a+Math.PI/2,0,Math.PI*2),e.fill()})}ring(e,t){let n=t.ring;if(!n)return;let r=(t.t*1e3-n.t0)/650;if(r<0||r>=1)return;let i=(this.reduced?.45:.25+.4*r)*t.cell;e.strokeStyle=`rgba(255, 255, 255, ${(.9*(1-r)).toFixed(3)})`,e.lineWidth=.08*t.cell,e.beginPath(),e.ellipse(this.sx(t,n.x),this.sy(t,n.y),i,i*.55,0,0,Math.PI*2),e.stroke()}ride(e,t,n){if(this.reduced){e.fillStyle=`rgba(255, 255, 255, ${Math.sin(Math.PI*Math.min(1,Math.max(0,n))).toFixed(3)})`,e.fillRect(0,0,t.w,t.h);return}e.fillStyle=`rgba(255, 255, 255, ${(Math.sin(Math.PI*Math.min(1,Math.max(0,n)))*.35).toFixed(3)})`,e.fillRect(0,0,t.w,t.h);let{sp:r,key:i}=_s(`bus`,0,void 0,!1),a=us(r,0,0,t.cell),o=-a.w+(t.w+2*a.w)*n;this.drawSprite(e,t,r,i,o,t.h*.62,!1)}};function xs(e){return e.w/e.h*e.cells}function Ss(e,t,n,r,i){e.fillStyle=i,e.beginPath();for(let i=0;i<8;i++){let a=i*Math.PI/4,o=i%2==0?r:r*.32;e.lineTo(t+Math.cos(a)*o,n+Math.sin(a)*o)}e.closePath(),e.fill()}var Cs=class{el;knob;id=null;cx=0;cy=0;radius=1;v=null;heard=0;on;constructor(t,n){this.on=n,this.knob=e(`div`,{class:`ex-stick-knob`}),this.el=e(`div`,{class:`ex-stick`,"aria-label":`Walk`},e(`div`,{class:`ex-stick-base`}),this.knob),t.listen(this.el,`pointerdown`,e=>this.down(e)),t.listen(this.el,`pointermove`,e=>this.move(e)),t.listen(this.el,`pointerup`,e=>this.up(e)),t.listen(this.el,`pointercancel`,e=>this.up(e)),t.listen(this.el,`lostpointercapture`,e=>this.up(e))}get active(){return this.id!==null}get vector(){return this.id===null?null:this.v}quietFor(e){return this.id===null?0:e-this.heard}layout(e){Object.assign(this.el.style,{left:`${e.left}px`,top:`${e.top}px`,width:`${e.width}px`,height:`${e.height}px`}),this.radius=e.width/2,this.release()}release(){this.id!==null&&(this.id=null,this.v=null,this.knob.style.transform=``,this.el.classList.remove(`held`),this.on.end())}down(e){if(e.preventDefault(),e.stopPropagation(),!this.on.can())return;if(this.id!==null){let e=this.id;this.release();try{this.el.releasePointerCapture(e)}catch{this.id=null}}let t=this.el.getBoundingClientRect();this.cx=t.left+t.width/2,this.cy=t.top+t.height/2,this.radius=t.width/2,this.id=e.pointerId,this.heard=performance.now();try{this.el.setPointerCapture(e.pointerId)}catch{this.id=e.pointerId}this.el.classList.add(`held`),this.aim(e.clientX,e.clientY),this.on.start()}move(e){if(e.pointerId!==this.id)return;this.heard=performance.now();let t=typeof e.getCoalescedEvents==`function`?e.getCoalescedEvents():[],n=t.length?t[t.length-1]:e;this.aim(n.clientX,n.clientY)}up(e){e.pointerId===this.id&&this.release()}aim(e,t){let n=e-this.cx,r=t-this.cy;this.v=ea(n,r,this.radius*.8);let i=Math.hypot(n,r),a=this.radius*.55,o=i>a?a/i:1;this.knob.style.transform=`translate(${(n*o).toFixed(1)}px, ${(r*o).toFixed(1)}px)`}},ws=8,Ts=2,Es=class{sheets=[];homes=new Map;w;h;max;constructor(e,t,n){this.w=e,this.h=t,this.max=n}get count(){return this.sheets.length}get size(){return this.homes.size}has(e){return this.homes.has(e)}touch(e,t){let n=this.homes.get(e);n&&(n.cell.used=t)}clear(){this.sheets.length=0,this.homes.clear()}remove(e){let t=this.homes.get(e);if(!t)return;this.homes.delete(e);let{sheet:n,shelf:r,cell:i}=t;r.cells.splice(r.cells.indexOf(i),1),r.cells.length||n.shelves.splice(n.shelves.indexOf(r),1)}place(e,t,n,r,i,a=0){this.remove(e);let o=t+4,s=n+4,c=[];if(o>this.w||s>this.h)return{spot:null,evicted:c};let l=this.fit(e,o,s,r,a);if(l)return{spot:l,evicted:c};let u=e=>e.used+e.held,d=[...this.homes.entries()].filter(([,e])=>u(e.cell)<i).sort((e,t)=>u(e[1].cell)-u(t[1].cell));for(let[t]of d)if(this.remove(t),c.push(t),l=this.fit(e,o,s,r,a),l)break;return{spot:l,evicted:c}}fit(e,t,n,r,i){let a=null;for(let e of this.sheets)for(let r of e.shelves){if(r.h<n||a&&r.h>=a.shelf.h)continue;let i=this.gapIn(r,t);i>=0&&(a={sheet:e,shelf:r,x:i})}if(a&&a.shelf.h<=n*Ts)return this.put(e,a.sheet,a.shelf,a.x,t,r,i);for(let a of this.sheets){let o=this.newShelf(a,n);if(o)return this.put(e,a,o,0,t,r,i)}if(this.sheets.length<this.max){let a={shelves:[]};this.sheets.push(a);let o=this.newShelf(a,n);if(o)return this.put(e,a,o,0,t,r,i)}return a?this.put(e,a.sheet,a.shelf,a.x,t,r,i):null}gapIn(e,t){let n=0;for(let r of e.cells){if(r.x-n>=t)return n;n=r.x+r.w}return this.w-n>=t?n:-1}newShelf(e,t){let n=0,r=0;for(let i of e.shelves){if(i.y-n>=t)break;n=i.y+i.h,r++}let i=(r<e.shelves.length?e.shelves[r].y:this.h)-n;if(i<t)return null;let a={y:n,h:Math.min(i,Math.ceil(t/ws)*ws),cells:[]};return e.shelves.splice(r,0,a),a}put(e,t,n,r,i,a,o){let s={key:e,x:r,w:i,used:a,held:o},c=0;for(;c<n.cells.length&&n.cells[c].x<r;)c++;return n.cells.splice(c,0,s),this.homes.set(e,{sheet:t,shelf:n,cell:s}),{sheet:this.sheets.indexOf(t),x:r+2,y:n.y+2}}},Ds=2048,Os=1024,ks=33554432,As=Ds*Os*4,js=1e8,Ms=2,Ns=4,Ps=[[1,30],[1,Ms],[2,Ms],[4,Ms]];function Fs(e,t,n){return e.replace(/^(\s*<svg\b)([^>]*)>/,(e,r,i)=>{let a=/\/\s*$/.test(i),o=i.replace(/\/\s*$/,``).replace(/\s(width|height|preserveAspectRatio)="[^"]*"/g,``);return`${r}${/\sxmlns=/.test(o)?``:` xmlns="http://www.w3.org/2000/svg"`}${o} width="${t}" height="${n}" preserveAspectRatio="none"${a?`/`:``}>`})}function Is(e,t,n,r=64,i=t,a=0,o=0){let s=Math.max(1,Math.min(t,r)),c=Math.max(1,Math.min(n,r)),l=new Uint8Array(s*c);for(let r=0;r<c;r++){let u=Math.min(n-1,Math.floor((r+.5)*n/c));for(let n=0;n<s;n++){let c=Math.min(t-1,Math.floor((n+.5)*t/s));l[r*s+n]=e[((u+o)*i+c+a)*4+3]??0}}return{a:l,w:s,h:c}}function Ls(e,t,n){let r=Math.min(e.w-1,Math.max(0,Math.floor(t*e.w))),i=Math.min(e.h-1,Math.max(0,Math.floor(n*e.h)));return e.a[i*e.w+r]/255}var Rs=class{slots=new Map;chunks=new Map;pictures=new Map;scratch=null;modeNow=`canvas`;jobs=new Map;failed=new Set;blocked=new Map;tightAt=-1/0;chunkBudget=ks;sheets=[];atlas=new Es(Ds,Os,5);tick=0;loading=0;closed=!1;onReady=()=>{};frame(){this.tick++}get mode(){return this.modeNow}use(e){e!==this.modeNow&&(this.dropSprites(),this.modeNow=e)}dropSprites(){for(let e of this.sheets)e.page.live=!1,e.canvas&&(e.canvas.width=e.canvas.height=0);this.sheets.length=0,this.atlas.clear(),this.slots.clear(),this.blocked.clear(),this.tightAt=-1/0;for(let[e,t]of this.jobs)!t.chunk&&!t.picture&&t.state!==`loading`&&this.jobs.delete(e)}sprite(e,t,n,r,i,a=!1,o=!1){let s=this.slots.get(e);if(s)return this.atlas.touch(e,this.tick),s;let c=i&&!a,l=this.blocked.get(e),u=l&&(l.must||!c)?l.at:-1/0;if(u>this.tick-30||this.tight&&!o&&!c&&(a||u>this.tick-240))return null;let d=Math.min(1,(Ds-4)/Math.max(1,t),(Os-4)/Math.max(1,n));return this.want(e,Math.max(1,Math.floor(t*d)),Math.max(1,Math.floor(n*d)),r,null,i,!1,o,c),null}has(e){return this.slots.has(e)}picture(e,t,n,r){let i=this.pictures.get(e);if(i)return i.used=this.tick,i.canvas;let a=Math.min(1,Ds/Math.max(1,t),Ds/Math.max(1,n));return this.want(e,Math.max(1,Math.floor(t*a)),Math.max(1,Math.floor(n*a)),r,null,!0,!0,!0),null}alphaAt(e,t,n){let r=this.slots.get(e);if(r?.mask)return Ls(r.mask,t,n);let i=r?.sheet.g;if(!r||!i)return null;let a=Math.min(r.w-1,Math.max(0,Math.floor(t*r.w))),o=Math.min(r.h-1,Math.max(0,Math.floor(n*r.h)));try{return i.getImageData(r.x+a,r.y+o,1,1).data[3]/255}catch{return null}}chunk(e,t,n,r,i,a){let o=this.chunks.get(e);return o?(o.used=this.tick,o.canvas):(this.want(e,r,r,i,{cx:t,cy:n},a,!1,!1),null)}dropChunks(e){for(let[t,n]of this.chunks)e(n.cx,n.cy)||(n.canvas.width=n.canvas.height=0,this.chunks.delete(t));for(let[t,n]of this.jobs)n.chunk&&n.state===`queued`&&!e(n.chunk.cx,n.chunk.cy)&&this.jobs.delete(t)}get tight(){return this.tick-this.tightAt<240}get pending(){return this.jobs.size}get pendingInView(){let e=0;for(let t of this.jobs.values())t.view&&this.tick-t.wanted<3&&e++;return e}get bytes(){let e=0;for(let t of this.sheets)t.canvas&&(e+=t.canvas.width*t.canvas.height*4);for(let t of this.chunks.values())e+=t.canvas.width*t.canvas.height*4;for(let t of this.pictures.values())e+=t.canvas.width*t.canvas.height*4;for(let t of this.slots.values())t.pixels&&(e+=t.pixels.data.length);return e}get counts(){return{sprites:this.slots.size,sheets:this.sheets.length,chunks:this.chunks.size}}pump(e=8){if(this.closed||!this.jobs.size)return;let t=performance.now(),n=[...this.jobs.values()].sort((e,t)=>Number(t.first)-Number(e.first)||Number(t.view)-Number(e.view)||t.wanted-e.wanted),r=0;for(let i of n){if(performance.now()-t>e)break;i.state===`ready`&&(i.chunk&&r++>0||this.place(i))}for(let e of n){if(this.loading>=Ns)break;e.state===`queued`&&this.tick-e.wanted<120&&this.load(e)}for(let[e,t]of this.jobs)t.state===`queued`&&this.tick-t.wanted>=120&&this.jobs.delete(e)}free(){this.closed=!0,this.dropSprites();for(let e of this.chunks.values())e.canvas.width=e.canvas.height=0;for(let e of this.pictures.values())e.canvas.width=e.canvas.height=0;for(let e of this.jobs.values())e.img&&(e.img.src=``);this.scratch&&(this.scratch.canvas.width=this.scratch.canvas.height=0),this.scratch=null,this.chunks.clear(),this.pictures.clear(),this.jobs.clear()}want(e,t,n,r,i,a,o,s,c=!1){if(this.closed||this.failed.has(e))return;let l=this.jobs.get(e);if(l){l.wanted=this.tick,l.view=l.view||a,l.first=l.first||s,l.must=l.must||c;return}this.jobs.set(e,{key:e,svg:r,w:t,h:n,chunk:i,picture:o,first:s,must:c,wanted:this.tick,view:a,img:null,state:`queued`})}load(e){e.state=`loading`,this.loading++;let t=new Image;t.decoding=`async`,e.img=t;let n=``;try{n=Fs(e.svg(),e.w,e.h)}catch{n=``}let r=t=>{if(this.loading--,!(this.closed||this.jobs.get(e.key)!==e)){if(!t){this.failed.add(e.key),this.jobs.delete(e.key);return}e.state=`ready`,this.onReady()}};if(!n){r(!1);return}t.src=a(n),t.decode().then(()=>r(!0),()=>r(t.complete&&t.naturalWidth>0))}place(e){let t=e.img;if(this.jobs.delete(e.key),t){if(e.chunk){this.makeRoomForChunk(e.w*e.h*4);let n=this.paint(t,e.w,e.h);this.chunks.set(e.key,{canvas:n,used:this.tick,cx:e.chunk.cx,cy:e.chunk.cy})}else if(e.picture){if(this.pictures.size>=6){let[e,t]=[...this.pictures.entries()].reduce((e,t)=>t[1].used<e[1].used?t:e);t.canvas.width=t.canvas.height=0,this.pictures.delete(e)}this.pictures.set(e.key,{canvas:this.paint(t,e.w,e.h),used:this.tick})}else{let n=e.first||e.must,r=this.alloc(e.key,e.w,e.h,n,e.first),i=r&&this.modeNow===`pixels`?this.pixelsOf(t,r.w,r.h):null;if(!r)this.blocked.set(e.key,{at:this.tick,must:n});else if(this.modeNow===`pixels`&&!i)this.atlas.remove(e.key),this.failed.add(e.key);else{this.blocked.delete(e.key);let n=r.sheet.g;n?.clearRect(r.x-2,r.y-2,r.w+4,r.h+4),n?.drawImage(t,r.x,r.y,r.w,r.h);let a=i?2:0;this.slots.set(e.key,{page:r.sheet.page,canvas:r.sheet.canvas,x:r.x,y:r.y,w:r.w,h:r.h,pad:a,pixels:i,sheet:r.sheet,mask:i?Is(i.data,r.w,r.h,64,r.w+2*a,a,a):null})}}t.src=``,e.img=null}}paint(e,t,n){let r=document.createElement(`canvas`);r.width=t,r.height=n;let i=this.modeNow===`pixels`,a=i?r.getContext(`2d`,{willReadFrequently:!0}):r.getContext(`2d`);if(a?.drawImage(e,0,0,t,n),i)try{a?.getImageData(0,0,1,1)}catch{return r}return r}pixelsOf(e,t,n){let r=this.scratch;if(!r){if(r=document.createElement(`canvas`).getContext(`2d`,{willReadFrequently:!0}),!r)return null;this.scratch=r}let i=r.canvas,a=t+4,o=n+4;i.width<a||i.height<o?(i.width=Math.max(i.width,a),i.height=Math.max(i.height,o)):r.clearRect(0,0,a,o);try{return r.drawImage(e,2,2,t,n),r.getImageData(0,0,a,o)}catch{return null}}makeRoomForChunk(e){let t=0;for(let e of this.chunks.values())t+=e.canvas.width*e.canvas.height*4;if(t+e<=this.chunkBudget)return;let n=[...this.chunks.entries()].sort((e,t)=>e[1].used-t[1].used);for(let[r,i]of n){if(t+e<=this.chunkBudget)break;t-=i.canvas.width*i.canvas.height*4,i.canvas.width=i.canvas.height=0,this.chunks.delete(r)}}alloc(e,t,n,r,i){for(let a=0;a<(r?Ps.length:1);a++){let[r,o]=Ps[a],s=Math.max(1,Math.ceil(t/r)),c=Math.max(1,Math.ceil(n/r)),{spot:l,evicted:u}=this.atlas.place(e,s,c,this.tick,this.tick-o,i?30:0);for(let e of u)this.slots.delete(e);if(l)return{sheet:this.sheetAt(l.sheet),x:l.x,y:l.y,w:s,h:c};a===1&&(this.tightAt=this.tick)}return null}sheetAt(e){for(;this.sheets.length<=e;){let e=null;this.modeNow===`canvas`&&(e=document.createElement(`canvas`),e.width=Ds,e.height=Os),this.sheets.push({page:{live:!0},canvas:e,g:e?.getContext(`2d`)??null})}return this.sheets[e]}},zs=1e3,Bs=1001,Vs=1002,Hs=1003,Us=1004,Ws=1005,Gs=1006,Ks=1007,qs=1008,Js=1009,Ys=1010,Xs=1011,Zs=1012,Qs=1013,$s=1014,ec=1015,tc=1016,nc=1017,rc=1018,ic=1020,ac=35902,oc=35899,sc=1021,cc=1022,lc=1023,uc=1026,dc=1027,fc=1028,pc=1029,mc=1030,hc=1031,gc=1033,_c=33776,vc=33777,yc=33778,bc=33779,xc=35840,Sc=35841,Cc=35842,wc=35843,Tc=36196,Ec=37492,Dc=37496,Oc=37488,kc=37489,Ac=37490,jc=37491,Mc=37808,Nc=37809,Pc=37810,Fc=37811,Ic=37812,Lc=37813,Rc=37814,zc=37815,Bc=37816,Vc=37817,Hc=37818,Uc=37819,Wc=37820,Gc=37821,Kc=36492,qc=36494,Jc=36495,Yc=36283,Xc=36284,Zc=36285,Qc=36286,$c=2300,el=2301,tl=2302,nl=2303,rl=2400,il=2401,al=2402,ol=3200,sl=`srgb`,cl=`srgb-linear`,ll=`linear`,ul=`srgb`,dl=7680,fl=35044,pl=35048,ml=2e3;function hl(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function gl(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function _l(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function vl(){let e=_l(`canvas`);return e.style.display=`block`,e}var yl={};function bl(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function xl(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function G(...e){e=xl(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function K(...e){e=xl(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Sl(...e){let t=e.join(` `);t in yl||(yl[t]=!0,G(...e))}function Cl(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var wl={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},Tl=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},El=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Dl=1234567,Ol=Math.PI/180,kl=180/Math.PI;function Al(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(El[e&255]+El[e>>8&255]+El[e>>16&255]+El[e>>24&255]+`-`+El[t&255]+El[t>>8&255]+`-`+El[t>>16&15|64]+El[t>>24&255]+`-`+El[n&63|128]+El[n>>8&255]+`-`+El[n>>16&255]+El[n>>24&255]+El[r&255]+El[r>>8&255]+El[r>>16&255]+El[r>>24&255]).toLowerCase()}function q(e,t,n){return Math.max(t,Math.min(n,e))}function jl(e,t){return(e%t+t)%t}function Ml(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function Nl(e,t,n){return e===t?0:(n-e)/(t-e)}function Pl(e,t,n){return(1-n)*e+n*t}function Fl(e,t,n,r){return Pl(e,t,1-Math.exp(-n*r))}function Il(e,t=1){return t-Math.abs(jl(e,t*2)-t)}function Ll(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Rl(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function zl(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Bl(e,t){return e+Math.random()*(t-e)}function Vl(e){return e*(.5-Math.random())}function Hl(e){e!==void 0&&(Dl=e);let t=Dl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Ul(e){return e*Ol}function Wl(e){return e*kl}function Gl(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Kl(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function ql(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Jl(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:G(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Yl(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xl(e,t){if(t.constructor===Float32Array)return e;let n=Yl(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Zl(e,t){if(t.constructor===Float32Array)return e;let n=Yl(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var Ql={DEG2RAD:Ol,RAD2DEG:kl,generateUUID:Al,clamp:q,euclideanModulo:jl,mapLinear:Ml,inverseLerp:Nl,lerp:Pl,damp:Fl,pingpong:Il,smoothstep:Ll,smootherstep:Rl,randInt:zl,randFloat:Bl,randFloatSpread:Vl,seededRandom:Hl,degToRad:Ul,radToDeg:Wl,isPowerOfTwo:Gl,ceilPowerOfTwo:Kl,floorPowerOfTwo:ql,setQuaternionFromProperEuler:Jl,normalize:Zl,denormalize:Xl},$l=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=q(this.x,e.x,t.x),this.y=q(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=q(this.x,e,t),this.y=q(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(q(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},eu=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:G(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(q(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=q(this.x,e.x,t.x),this.y=q(this.y,e.y,t.y),this.z=q(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=q(this.x,e,t),this.y=q(this.y,e,t),this.z=q(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tu.copy(this).projectOnVector(e),this.sub(tu)}reflect(e){return this.sub(tu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(q(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},tu=new J,nu=new eu,Y=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Sl(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ru.makeScale(e,t)),this}rotate(e){return Sl(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ru.makeRotation(-e)),this}translate(e,t){return Sl(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ru.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ru=new Y,iu=new Y().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new Y().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ou(){let e={enabled:!0,workingColorSpace:cl,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=su(e.r),e.g=su(e.g),e.b=su(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=cu(e.r),e.g=cu(e.g),e.b=cu(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ll:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[cl]:{primaries:t,whitePoint:r,transfer:ll,toXYZ:iu,fromXYZ:au,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:sl},outputColorSpaceConfig:{drawingBufferColorSpace:sl}},[sl]:{primaries:t,whitePoint:r,transfer:ul,toXYZ:iu,fromXYZ:au,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:sl}}}),e}var X=ou();function su(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function cu(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var lu,uu=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{lu===void 0&&(lu=_l(`canvas`)),lu.width=e.width,lu.height=e.height;let t=lu.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=lu}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=_l(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=su(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(su(t[e]/255)*255):t[e]=su(t[e]);return{data:t,width:e.width,height:e.height}}return G(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},du=0,fu=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=Al(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(pu(r[t].image)):e.push(pu(r[t]))}else e=pu(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function pu(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?uu.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(G(`Texture: Unable to serialize Texture.`),{})}var mu=0,hu=new J,gu=class e extends Tl{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Bs,i=Bs,a=Gs,o=qs,s=lc,c=Js,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mu++}),this.uuid=Al(),this.name=``,this.source=new fu(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new $l(0,0),this.repeat=new $l(1,1),this.center=new $l(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Y,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hu).x}get height(){return this.source.getSize(hu).y}get depth(){return this.source.getSize(hu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){G(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){G(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zs:e.x-=Math.floor(e.x);break;case Bs:e.x=e.x<0?0:1;break;case Vs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case zs:e.y-=Math.floor(e.y);break;case Bs:e.y=e.y<0?0:1;break;case Vs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gu.DEFAULT_IMAGE=null,gu.DEFAULT_MAPPING=300,gu.DEFAULT_ANISOTROPY=1;var _u=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=q(this.x,e.x,t.x),this.y=q(this.y,e.y,t.y),this.z=q(this.z,e.z,t.z),this.w=q(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=q(this.x,e,t),this.y=q(this.y,e,t),this.z=q(this.z,e,t),this.w=q(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(q(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vu=class extends Tl{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gs,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new _u(0,0,e,t),this.scissorTest=!1,this.viewport=new _u(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new gu({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gs,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new fu(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},yu=class extends vu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},bu=class extends gu{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Hs,this.minFilter=Hs,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},xu=class extends gu{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Hs,this.minFilter=Hs,this.wrapR=Bs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Su=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Cu.setFromMatrixColumn(e,0).length(),i=1/Cu.setFromMatrixColumn(e,1).length(),a=1/Cu.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tu,e,Eu)}lookAt(e,t,n){let r=this.elements;return ku.subVectors(e,t),ku.lengthSq()===0&&(ku.z=1),ku.normalize(),Du.crossVectors(n,ku),Du.lengthSq()===0&&(Math.abs(n.z)===1?ku.x+=1e-4:ku.z+=1e-4,ku.normalize(),Du.crossVectors(n,ku)),Du.normalize(),Ou.crossVectors(ku,Du),r[0]=Du.x,r[4]=Ou.x,r[8]=ku.x,r[1]=Du.y,r[5]=Ou.y,r[9]=ku.y,r[2]=Du.z,r[6]=Ou.z,r[10]=ku.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],N=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*ee+c*P,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*ee+f*P,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*ee+g*P,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*ee+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Cu.set(r[0],r[1],r[2]).length(),o=Cu.set(r[4],r[5],r[6]).length(),s=Cu.set(r[8],r[9],r[10]).length();i<0&&(a=-a),wu.copy(this);let c=1/a,l=1/o,u=1/s;return wu.elements[0]*=c,wu.elements[1]*=c,wu.elements[2]*=c,wu.elements[4]*=l,wu.elements[5]*=l,wu.elements[6]*=l,wu.elements[8]*=u,wu.elements[9]*=u,wu.elements[10]*=u,t.setFromRotationMatrix(wu),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ml,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ml,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Cu=new J,wu=new Su,Tu=new J(0,0,0),Eu=new J(1,1,1),Du=new J,Ou=new J,ku=new J,Au=new Su,ju=new eu,Mu=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(q(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-q(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(q(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-q(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(q(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-q(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:G(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ju.setFromEuler(this),this.setFromQuaternion(ju,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mu.DEFAULT_ORDER=`XYZ`;var Nu=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&(1<<e|0))}},Pu=0,Fu=new J,Iu=new eu,Lu=new Su,Ru=new J,zu=new J,Bu=new J,Vu=new eu,Hu=new J(1,0,0),Uu=new J(0,1,0),Wu=new J(0,0,1),Gu={type:`added`},Ku={type:`removed`},qu={type:`childadded`,child:null},Ju={type:`childremoved`,child:null},Yu=class e extends Tl{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Al(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new J,n=new Mu,r=new eu,i=new J(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Su},normalMatrix:{value:new Y}}),this.matrix=new Su,this.matrixWorld=new Su,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Iu.setFromAxisAngle(e,t),this.quaternion.multiply(Iu),this}rotateOnWorldAxis(e,t){return Iu.setFromAxisAngle(e,t),this.quaternion.premultiply(Iu),this}rotateX(e){return this.rotateOnAxis(Hu,e)}rotateY(e){return this.rotateOnAxis(Uu,e)}rotateZ(e){return this.rotateOnAxis(Wu,e)}translateOnAxis(e,t){return Fu.copy(e).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hu,e)}translateY(e){return this.translateOnAxis(Uu,e)}translateZ(e){return this.translateOnAxis(Wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Lu.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ru.copy(e):Ru.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),zu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Lu.lookAt(zu,Ru,this.up):Lu.lookAt(Ru,zu,this.up),this.quaternion.setFromRotationMatrix(Lu),r&&(Lu.extractRotation(r.matrixWorld),Iu.setFromRotationMatrix(Lu),this.quaternion.premultiply(Iu.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(K(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Gu),qu.child=e,this.dispatchEvent(qu),qu.child=null):K(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ku),Ju.child=e,this.dispatchEvent(Ju),Ju.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Lu.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Lu.multiply(e.parent.matrixWorld)),e.applyMatrix4(Lu),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Gu),qu.child=e,this.dispatchEvent(qu),qu.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zu,e,Bu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zu,Vu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Yu.DEFAULT_UP=new J(0,1,0),Yu.DEFAULT_MATRIX_AUTO_UPDATE=!0,Yu.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xu=class extends Yu{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Zu={type:`move`},Qu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xu,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xu,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xu,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zu)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Xu;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ed={h:0,s:0,l:0},td={h:0,s:0,l:0};function nd(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var rd=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sl){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,X.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=X.workingColorSpace){return this.r=e,this.g=t,this.b=n,X.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=X.workingColorSpace){if(e=jl(e,1),t=q(t,0,1),n=q(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=nd(i,r,e+1/3),this.g=nd(i,r,e),this.b=nd(i,r,e-1/3)}return X.colorSpaceToWorking(this,r),this}setStyle(e,t=sl){function n(t){t!==void 0&&parseFloat(t)<1&&G(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:G(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);G(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sl){let n=$u[e.toLowerCase()];return n===void 0?G(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=su(e.r),this.g=su(e.g),this.b=su(e.b),this}copyLinearToSRGB(e){return this.r=cu(e.r),this.g=cu(e.g),this.b=cu(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sl){return X.workingToColorSpace(id.copy(this),e),Math.round(q(id.r*255,0,255))*65536+Math.round(q(id.g*255,0,255))*256+Math.round(q(id.b*255,0,255))}getHexString(e=sl){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=X.workingColorSpace){X.workingToColorSpace(id.copy(this),t);let n=id.r,r=id.g,i=id.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=X.workingColorSpace){return X.workingToColorSpace(id.copy(this),t),e.r=id.r,e.g=id.g,e.b=id.b,e}getStyle(e=sl){X.workingToColorSpace(id.copy(this),e);let t=id.r,n=id.g,r=id.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ed),this.setHSL(ed.h+e,ed.s+t,ed.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ed),e.getHSL(td);let n=Pl(ed.h,td.h,t),r=Pl(ed.s,td.s,t),i=Pl(ed.l,td.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},id=new rd;rd.NAMES=$u;var ad=class extends Yu{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mu,this.environmentIntensity=1,this.environmentRotation=new Mu,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},od=new J,sd=new J,cd=new J,ld=new J,ud=new J,dd=new J,fd=new J,pd=new J,md=new J,hd=new J,gd=new _u,_d=new _u,vd=new _u,yd=class e{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),od.subVectors(e,t),r.cross(od);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){od.subVectors(r,t),sd.subVectors(n,t),cd.subVectors(e,t);let a=od.dot(od),o=od.dot(sd),s=od.dot(cd),c=sd.dot(sd),l=sd.dot(cd),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ld)!==null&&ld.x>=0&&ld.y>=0&&ld.x+ld.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ld)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ld.x),s.addScaledVector(a,ld.y),s.addScaledVector(o,ld.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return gd.setScalar(0),_d.setScalar(0),vd.setScalar(0),gd.fromBufferAttribute(e,t),_d.fromBufferAttribute(e,n),vd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(gd,i.x),a.addScaledVector(_d,i.y),a.addScaledVector(vd,i.z),a}static isFrontFacing(e,t,n,r){return od.subVectors(n,t),sd.subVectors(e,t),od.cross(sd).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return od.subVectors(this.c,this.b),sd.subVectors(this.a,this.b),od.cross(sd).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ud.subVectors(r,n),dd.subVectors(i,n),pd.subVectors(e,n);let s=ud.dot(pd),c=dd.dot(pd);if(s<=0&&c<=0)return t.copy(n);md.subVectors(e,r);let l=ud.dot(md),u=dd.dot(md);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ud,a);hd.subVectors(e,i);let f=ud.dot(hd),p=dd.dot(hd);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(dd,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return fd.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(fd,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ud,a).addScaledVector(dd,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bd=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sd.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sd.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sd.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Sd):Sd.fromBufferAttribute(r,t),Sd.applyMatrix4(e.matrixWorld),this.expandByPoint(Sd);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Cd.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Cd.copy(e.boundingBox)),Cd.applyMatrix4(e.matrixWorld),this.union(Cd)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sd),Sd.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ad),jd.subVectors(this.max,Ad),wd.subVectors(e.a,Ad),Td.subVectors(e.b,Ad),Ed.subVectors(e.c,Ad),Dd.subVectors(Td,wd),Od.subVectors(Ed,Td),kd.subVectors(wd,Ed);let t=[0,-Dd.z,Dd.y,0,-Od.z,Od.y,0,-kd.z,kd.y,Dd.z,0,-Dd.x,Od.z,0,-Od.x,kd.z,0,-kd.x,-Dd.y,Dd.x,0,-Od.y,Od.x,0,-kd.y,kd.x,0];return!Pd(t,wd,Td,Ed,jd)||(t=[1,0,0,0,1,0,0,0,1],!Pd(t,wd,Td,Ed,jd))?!1:(Md.crossVectors(Dd,Od),t=[Md.x,Md.y,Md.z],Pd(t,wd,Td,Ed,jd))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sd).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sd).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xd[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xd[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xd[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xd[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xd[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xd[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xd[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xd[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xd),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xd=[new J,new J,new J,new J,new J,new J,new J,new J],Sd=new J,Cd=new bd,wd=new J,Td=new J,Ed=new J,Dd=new J,Od=new J,kd=new J,Ad=new J,jd=new J,Md=new J,Nd=new J;function Pd(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Nd.fromArray(e,a);let o=i.x*Math.abs(Nd.x)+i.y*Math.abs(Nd.y)+i.z*Math.abs(Nd.z),s=t.dot(Nd),c=n.dot(Nd),l=r.dot(Nd);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Fd=new J,Id=new $l,Ld=0,Rd=class extends Tl{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ld++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=fl,this.updateRanges=[],this.gpuType=ec,this.version=0,this._normalizationScale=e===void 0?void 0:Yl(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Id.fromBufferAttribute(this,t),Id.applyMatrix3(e),this.setXY(t,Id.x,Id.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Fd.fromBufferAttribute(this,t),Fd.applyMatrix3(e),this.setXYZ(t,Fd.x,Fd.y,Fd.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Fd.fromBufferAttribute(this,t),Fd.applyMatrix4(e),this.setXYZ(t,Fd.x,Fd.y,Fd.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Fd.fromBufferAttribute(this,t),Fd.applyNormalMatrix(e),this.setXYZ(t,Fd.x,Fd.y,Fd.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Fd.fromBufferAttribute(this,t),Fd.transformDirection(e),this.setXYZ(t,Fd.x,Fd.y,Fd.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Xl(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Zl(e,this.array):Math.round(e*t)}},zd=class extends Rd{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Bd=class extends Rd{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Vd=class extends Rd{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hd=new bd,Ud=new J,Wd=new J,Gd=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Hd.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ud.subVectors(e,this.center);let t=Ud.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Ud,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ud.copy(e.center).add(Wd)),this.expandByPoint(Ud.copy(e.center).sub(Wd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kd=0,qd=new Su,Jd=new Yu,Yd=new J,Xd=new bd,Zd=new bd,Qd=new J,$d=class e extends Tl{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Al(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(hl(e)?Bd:zd)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Y().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qd.makeRotationFromQuaternion(e),this.applyMatrix4(qd),this}rotateX(e){return qd.makeRotationX(e),this.applyMatrix4(qd),this}rotateY(e){return qd.makeRotationY(e),this.applyMatrix4(qd),this}rotateZ(e){return qd.makeRotationZ(e),this.applyMatrix4(qd),this}translate(e,t,n){return qd.makeTranslation(e,t,n),this.applyMatrix4(qd),this}scale(e,t,n){return qd.makeScale(e,t,n),this.applyMatrix4(qd),this}lookAt(e){return Jd.lookAt(e),Jd.updateMatrix(),this.applyMatrix4(Jd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yd).negate(),this.translate(Yd.x,Yd.y,Yd.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Vd(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&G(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bd);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){K(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Xd.setFromBufferAttribute(n),this.morphTargetsRelative?(Qd.addVectors(this.boundingBox.min,Xd.min),this.boundingBox.expandByPoint(Qd),Qd.addVectors(this.boundingBox.max,Xd.max),this.boundingBox.expandByPoint(Qd)):(this.boundingBox.expandByPoint(Xd.min),this.boundingBox.expandByPoint(Xd.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&K(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gd);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){K(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new J,1/0);return}if(e){let n=this.boundingSphere.center;if(Xd.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Zd.setFromBufferAttribute(n),this.morphTargetsRelative?(Qd.addVectors(Xd.min,Zd.min),Xd.expandByPoint(Qd),Qd.addVectors(Xd.max,Zd.max),Xd.expandByPoint(Qd)):(Xd.expandByPoint(Zd.min),Xd.expandByPoint(Zd.max))}Xd.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Qd.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Qd));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Qd.fromBufferAttribute(a,t),o&&(Yd.fromBufferAttribute(e,t),Qd.add(Yd)),r=Math.max(r,n.distanceToSquared(Qd))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&K(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){K(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Rd(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new J,s[e]=new J;let l=new J,u=new J,d=new J,f=new $l,p=new $l,m=new $l,h=new J,g=new J;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new J,b=new J,x=new J,S=new J;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Rd(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new J,i=new J,a=new J,o=new J,s=new J,c=new J,l=new J,u=new J;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qd.fromBufferAttribute(e,t),Qd.normalize(),e.setXYZ(t,Qd.x,Qd.y,Qd.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Rd(a,r,i)}if(this.index===null)return G(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ef=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=fl,this.updateRanges=[],this.version=0,this.uuid=Al()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=tf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function tf(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Al()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var nf=new J,rf=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Yl(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nf.fromBufferAttribute(this,t),nf.applyMatrix4(e),this.setXYZ(t,nf.x,nf.y,nf.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nf.fromBufferAttribute(this,t),nf.applyNormalMatrix(e),this.setXYZ(t,nf.x,nf.y,nf.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nf.fromBufferAttribute(this,t),nf.transformDirection(e),this.setXYZ(t,nf.x,nf.y,nf.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){bl(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Rd(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){bl(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Xl(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Zl(e,this.data.array):Math.round(e*t)}},af=new J,of=new J,sf=new Y,cf=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=af.subVectors(n,t).cross(of.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(af),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sf.getNormalMatrix(e),r=this.coplanarPoint(af).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lf=0,uf=class extends Tl{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=Al(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rd(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dl,this.stencilZFail=dl,this.stencilZPass=dl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){G(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){G(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rd().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new cf().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new $l().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $l().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},df=new J,ff=new J,pf=new J,mf=new J,hf=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,df)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=df.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(df.copy(this.origin).addScaledVector(this.direction,t),df.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ff.copy(e).add(t).multiplyScalar(.5),pf.copy(t).sub(e).normalize(),mf.copy(this.origin).sub(ff);let i=e.distanceTo(t)*.5,a=-this.direction.dot(pf),o=mf.dot(this.direction),s=-mf.dot(pf),c=mf.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ff).addScaledVector(pf,d),f}intersectSphere(e,t){if(e.radius<0)return null;df.subVectors(e.center,this.origin);let n=df.dot(this.direction),r=df.dot(df)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,df)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,N=C/w,P=1/w,ne=T-te*D,re=E-N*D,ie=O-te*A,ae=k-N*A,oe=j-te*M,se=ee-N*M,ce=oe*ae-se*ie,le=ne*se-re*oe,ue=ie*re-ae*ne;if(r){if(ce<0||le<0||ue<0)return null}else if((ce<0||le<0||ue<0)&&(ce>0||le>0||ue>0))return null;let de=ce+le+ue;if(de===0)return null;let fe=P*(ce*D+le*A+ue*M);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gf=class extends uf{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new rd(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mu,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_f=new Su,vf=new hf,yf=new Gd,bf=new J,xf=new J,Sf=new J,Cf=new J,wf=new J,Tf=new J,Ef=new J,Df=new J,Of=class extends Yu{constructor(e=new $d,t=new gf){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Tf.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(wf.fromBufferAttribute(s,e),a?Tf.addScaledVector(wf,r):Tf.addScaledVector(wf.sub(t),r))}t.add(Tf)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yf.copy(n.boundingSphere),yf.applyMatrix4(i),vf.copy(e.ray).recast(e.near),!(yf.containsPoint(vf.origin)===!1&&(vf.intersectSphere(yf,bf)===null||vf.origin.distanceToSquared(bf)>(e.far-e.near)**2))&&(_f.copy(i).invert(),vf.copy(e.ray).applyMatrix4(_f),(n.boundingBox===null||vf.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,vf)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Af(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Af(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Af(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Af(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function kf(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Df.copy(s),Df.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Df);return l<n.near||l>n.far?null:{distance:l,point:Df.clone(),object:e}}function Af(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,xf),e.getVertexPosition(c,Sf),e.getVertexPosition(l,Cf);let u=kf(e,t,n,r,xf,Sf,Cf,Ef);if(u){let e=new J;yd.getBarycoord(Ef,xf,Sf,Cf,e),i&&(u.uv=yd.getInterpolatedAttribute(i,s,c,l,e,new $l)),a&&(u.uv1=yd.getInterpolatedAttribute(a,s,c,l,e,new $l)),o&&(u.normal=yd.getInterpolatedAttribute(o,s,c,l,e,new J),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new J,materialIndex:0};yd.getNormal(xf,Sf,Cf,t.normal),u.face=t,u.barycoord=e}return u}var jf=class extends gu{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Hs,l=Hs,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Mf=new Gd,Nf=new $l(.5,.5),Pf=new J,Ff=class{constructor(e=new cf,t=new cf,n=new cf,r=new cf,i=new cf,a=new cf){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ml,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mf.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mf)}intersectsSprite(e){return Mf.center.set(0,0,0),Mf.radius=.7071067811865476+Nf.distanceTo(e.center),Mf.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mf)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Pf.x=r.normal.x>0?e.max.x:e.min.x,Pf.y=r.normal.y>0?e.max.y:e.min.y,Pf.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Pf)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},If=new Su,Lf=class e{constructor(){this.coordinateSystem=ml,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];If.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new Ff),n[e].setFromProjectionMatrix(If,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ff),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Rf=class extends gu{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zf=class extends gu{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Bf=class extends gu{constructor(e,t,n=$s,r,i,a,o=Hs,s=Hs,c,l=uc,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new fu(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vf=class extends Bf{constructor(e,t=$s,n=301,r,i,a=Hs,o=Hs,s,c=uc){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Hf=class extends gu{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Uf=class e extends $d{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Vd(c,3)),this.setAttribute(`normal`,new Vd(l,3)),this.setAttribute(`uv`,new Vd(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new J;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wf=class e extends $d{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Vd(p,3)),this.setAttribute(`normal`,new Vd(m,3)),this.setAttribute(`uv`,new Vd(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function Gf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(qf(i))i.isRenderTargetTexture?(G(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(qf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Kf(e){let t={};for(let n=0;n<e.length;n++){let r=Gf(e[n]);for(let e in r)t[e]=r[e]}return t}function qf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Jf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Yf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:X.workingColorSpace}var Xf={clone:Gf,merge:Kf},Zf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$f=class extends uf{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zf,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gf(e.uniforms),this.uniformsGroups=Jf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new rd().setHex(r.value);break;case`v2`:this.uniforms[n].value=new $l().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new _u().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Su().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ep=class extends $f{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},tp=class extends uf{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ol,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},np=class extends uf{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ip(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var ap=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},op=class extends ap{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rl,endingEnd:rl}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case il:i=e,o=2*t-n;break;case al:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case il:a=e,s=2*n-t;break;case al:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},sp=class extends ap{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},cp=class extends ap{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},lp=class extends ap{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=fp(n,t,g,y,r);i[p]=up(x,o,_,b,m)}return i}};function up(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function dp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function fp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=up(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=dp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var pp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=rp(t,this.TimeBufferType),this.values=rp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rp(e.times,Array),values:rp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),ip(e.settings)&&(n.settings={inTangents:rp(e.settings.inTangents,Array),outTangents:rp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new cp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new op(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $c:t=this.InterpolantFactoryMethodDiscrete;break;case el:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth;break;case nl:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return G(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $c;case this.InterpolantFactoryMethodLinear:return el;case this.InterpolantFactoryMethodSmooth:return tl;case this.InterpolantFactoryMethodBezier:return nl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;ip(this.settings)&&(mp(this.settings.inTangents,e),mp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;ip(this.settings)&&(hp(this.settings.inTangents,e),hp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(K(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(K(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){K(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){K(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&gl(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){K(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===tl,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,ip(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function mp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function hp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}pp.prototype.ValueTypeName=``,pp.prototype.TimeBufferType=Float32Array,pp.prototype.ValueBufferType=Float32Array,pp.prototype.DefaultInterpolation=el;var gp=class extends pp{constructor(e,t,n){super(e,t,n)}};gp.prototype.ValueTypeName=`bool`,gp.prototype.ValueBufferType=Array,gp.prototype.DefaultInterpolation=$c,gp.prototype.InterpolantFactoryMethodLinear=void 0,gp.prototype.InterpolantFactoryMethodSmooth=void 0;var _p=class extends pp{constructor(e,t,n,r){super(e,t,n,r)}};_p.prototype.ValueTypeName=`color`;var vp=class extends pp{constructor(e,t,n,r){super(e,t,n,r)}};vp.prototype.ValueTypeName=`number`;var yp=class extends ap{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)eu.slerpFlat(i,0,a,c-o,a,c,s);return i}},bp=class extends pp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new yp(this.times,this.values,this.getValueSize(),e)}};bp.prototype.ValueTypeName=`quaternion`,bp.prototype.InterpolantFactoryMethodSmooth=void 0;var xp=class extends pp{constructor(e,t,n){super(e,t,n)}};xp.prototype.ValueTypeName=`string`,xp.prototype.ValueBufferType=Array,xp.prototype.DefaultInterpolation=$c,xp.prototype.InterpolantFactoryMethodLinear=void 0,xp.prototype.InterpolantFactoryMethodSmooth=void 0;var Sp=class extends pp{constructor(e,t,n,r){super(e,t,n,r)}};Sp.prototype.ValueTypeName=`vector`;var Cp=new J,wp=new eu,Tp=new J,Ep=class extends Yu{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Su,this.projectionMatrix=new Su,this.projectionMatrixInverse=new Su,this.coordinateSystem=ml,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cp,wp,Tp),Tp.x===1&&Tp.y===1&&Tp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cp,wp,Tp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Cp,wp,Tp),Tp.x===1&&Tp.y===1&&Tp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cp,wp,Tp.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Dp=new J,Op=new $l,kp=new $l,Ap=class extends Ep{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=kl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ol*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kl*2*Math.atan(Math.tan(Ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Dp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Dp.x,Dp.y).multiplyScalar(-e/Dp.z),Dp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Dp.x,Dp.y).multiplyScalar(-e/Dp.z)}getViewSize(e,t){return this.getViewBounds(e,Op,kp),t.subVectors(kp,Op)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ol*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},jp=class extends Ep{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mp=class extends $d{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Np=-90,Pp=1,Fp=class extends Yu{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ap(Np,Pp,e,t);r.layers=this.layers,this.add(r);let i=new Ap(Np,Pp,e,t);i.layers=this.layers,this.add(i);let a=new Ap(Np,Pp,e,t);a.layers=this.layers,this.add(a);let o=new Ap(Np,Pp,e,t);o.layers=this.layers,this.add(o);let s=new Ap(Np,Pp,e,t);s.layers=this.layers,this.add(s);let c=new Ap(Np,Pp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ip=class extends Ap{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Lp=`\\[\\]\\.:\\/`,Rp=RegExp(`[\\[\\]\\.:\\/]`,`g`),zp=`[^\\[\\]\\.:\\/]`,Bp=`[^`+Lp.replace(`\\.`,``)+`]`,Vp=`((?:WC+[\\/:])*)`.replace(`WC`,zp),Hp=`(WCOD+)?`.replace(`WCOD`,Bp),Up=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,zp),Wp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,zp),Gp=RegExp(`^`+Vp+Hp+Up+Wp+`$`),Kp=[`material`,`materials`,`bones`,`map`],qp=class{constructor(e,t,n){let r=n||Jp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Jp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Rp,``)}static parseTrackName(e){let t=Gp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Kp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){G(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){K(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){K(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){K(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){K(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){K(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){K(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){K(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;K(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){K(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){K(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jp.Composite=qp,Jp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Jp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Jp.prototype.GetterByBindingType=[Jp.prototype._getValue_direct,Jp.prototype._getValue_array,Jp.prototype._getValue_arrayElement,Jp.prototype._getValue_toArray],Jp.prototype.SetterByBindingTypeAndVersioning=[[Jp.prototype._setValue_direct,Jp.prototype._setValue_direct_setNeedsUpdate,Jp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jp.prototype._setValue_array,Jp.prototype._setValue_array_setNeedsUpdate,Jp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jp.prototype._setValue_arrayElement,Jp.prototype._setValue_arrayElement_setNeedsUpdate,Jp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jp.prototype._setValue_fromArray,Jp.prototype._setValue_fromArray_setNeedsUpdate,Jp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Yp=class extends ef{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function Xp(e,t,n,r){let i=Zp(r);switch(n){case sc:return e*t;case fc:return e*t/i.components*i.byteLength;case pc:return e*t/i.components*i.byteLength;case mc:return e*t*2/i.components*i.byteLength;case hc:return e*t*2/i.components*i.byteLength;case cc:return e*t*3/i.components*i.byteLength;case lc:return e*t*4/i.components*i.byteLength;case gc:return e*t*4/i.components*i.byteLength;case _c:case vc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case yc:case bc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Sc:case wc:return Math.max(e,16)*Math.max(t,8)/4;case xc:case Cc:return Math.max(e,8)*Math.max(t,8)/2;case Tc:case Ec:case Oc:case kc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Dc:case Ac:case jc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Pc:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Fc:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case zc:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Vc:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Wc:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Kc:case qc:case Jc:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Yc:case Xc:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Zc:case Qc:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Zp(e){switch(e){case Js:case Ys:return{byteLength:1,components:1};case Zs:case Xs:case tc:return{byteLength:2,components:1};case nc:case rc:return{byteLength:2,components:4};case $s:case Qs:case ec:return{byteLength:4,components:1};case ac:case oc:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?G(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function Qp(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function $p(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Q={common:{diffuse:{value:new rd(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Y}},envmap:{envMap:{value:null},envMapRotation:{value:new Y},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Y}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Y}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Y},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Y},normalScale:{value:new $l(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Y},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Y}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Y}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Y}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rd(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new rd(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0},uvTransform:{value:new Y}},sprite:{diffuse:{value:new rd(16777215)},opacity:{value:1},center:{value:new $l(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Y},alphaMap:{value:null},alphaMapTransform:{value:new Y},alphaTest:{value:0}}},em={basic:{uniforms:Kf([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:Kf([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new rd(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:Kf([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new rd(0)},specular:{value:new rd(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:Kf([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new rd(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:Kf([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new rd(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:Kf([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:Kf([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:Kf([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:Kf([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:Kf([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:Kf([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new Y},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Y}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:Kf([Q.common,Q.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:Kf([Q.lights,Q.fog,{color:{value:new rd(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};em.physical={uniforms:Kf([em.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Y},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Y},clearcoatNormalScale:{value:new $l(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Y},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Y},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Y},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Y},sheen:{value:0},sheenColor:{value:new rd(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Y},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Y},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Y},transmissionSamplerSize:{value:new $l},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Y},attenuationDistance:{value:0},attenuationColor:{value:new rd(0)},specularColor:{value:new rd(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Y},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Y},anisotropyVector:{value:new $l},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Y}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var tm={r:0,b:0,g:0},nm=new Su,rm=new Y;rm.set(-1,0,0,0,1,0,0,0,1);function im(e,t,n,r,i,a){let o=new rd(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Of(new Uf(1,1,1),new $f({name:`BackgroundCubeMaterial`,uniforms:Gf(em.backgroundCube.uniforms),vertexShader:em.backgroundCube.vertexShader,fragmentShader:em.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(nm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rm),l.material.toneMapped=X.getTransfer(i.colorSpace)!==ul,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Of(new Wf(2,2),new $f({name:`BackgroundMaterial`,uniforms:Gf(em.background.uniforms),vertexShader:em.background.vertexShader,fragmentShader:em.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=X.getTransfer(i.colorSpace)!==ul,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(tm,Yf(e)),n.buffers.color.setClear(tm.r,tm.g,tm.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function am(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function om(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function sm(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(G(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&G(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&G(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function cm(e){let t=this,n=null,r=0,i=!1,a=!1,o=new cf,s=new Y,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var lm=class extends yu{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Rf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Uf(5,5,5),i=new $f({name:`CubemapFromEquirect`,uniforms:Gf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Of(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Gs),new Fp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},um=256,dm=3,fm=20,pm=256,mm=16,hm=3,gm=new J,_m=new rd,vm=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Fp(1,10,null),this._boxMesh=new Of(new Uf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=gm}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(_m));let h=new Fp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(um,ql(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?um:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ym(e,!1,!1),n=Math.log2(e)-dm;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ym(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=xm(),this._integrationMaterial=Sm());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/mm);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-hm)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(pm*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cm());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ym(e,t,n){return new lm(e,{minFilter:qs,generateMipmaps:t,type:tc,colorSpace:cl,depthBuffer:n})}function bm(e,t,n){return new $f({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function xm(){return bm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${pm}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Sm(){return bm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:mm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Cm(){return bm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fm}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function wm(){return bm(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Tm(){return bm(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Em(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new lm(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new vm(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new vm(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Dm(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Sl(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Om(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0?(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++,t):t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Bd:zd)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function km(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Am(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:K(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function jm(e,t,n){let r=new WeakMap,i=new _u;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new bu(h,p,m,u);g.type=ec,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new $l(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Mm(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Nm={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Pm(e,t,n,r,i,a){let o=new yu(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new $d;u.setAttribute(`position`,new Vd([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Vd([0,2,0,0,2,0],2));let d=new ep({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Of(u,d),p=new jp(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new yu(t,n,{type:tc,depthBuffer:!1,stencilBuffer:!1}),c=new yu(t,n,{type:tc,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Bf(t,n),a===!0&&(l.format=dc,l.type=ic)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},X.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Nm[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Fm=new gu,Im=new Bf(1,1),Lm=new Vf(1),Rm=new bu,zm=new xu,Bm=new Rf,Vm=[],Hm=[],Um=new Float32Array(16),Wm=new Float32Array(9),Gm=new Float32Array(4);function Km(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Vm[i];if(a===void 0&&(a=new Float32Array(i),Vm[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function qm(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Jm(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ym(e,t){let n=Hm[t];n===void 0&&(n=new Int32Array(t),Hm[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Xm(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Zm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(qm(n,t))return;e.uniform2fv(this.addr,t),Jm(n,t)}}function Qm(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(qm(n,t))return;e.uniform3fv(this.addr,t),Jm(n,t)}}function $m(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(qm(n,t))return;e.uniform4fv(this.addr,t),Jm(n,t)}}function eh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(qm(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Jm(n,t)}else{if(qm(n,r))return;Gm.set(r),e.uniformMatrix2fv(this.addr,!1,Gm),Jm(n,r)}}function th(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(qm(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Jm(n,t)}else{if(qm(n,r))return;Wm.set(r),e.uniformMatrix3fv(this.addr,!1,Wm),Jm(n,r)}}function nh(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(qm(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Jm(n,t)}else{if(qm(n,r))return;Um.set(r),e.uniformMatrix4fv(this.addr,!1,Um),Jm(n,r)}}function rh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function ih(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(qm(n,t))return;e.uniform2iv(this.addr,t),Jm(n,t)}}function ah(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(qm(n,t))return;e.uniform3iv(this.addr,t),Jm(n,t)}}function oh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(qm(n,t))return;e.uniform4iv(this.addr,t),Jm(n,t)}}function sh(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ch(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(qm(n,t))return;e.uniform2uiv(this.addr,t),Jm(n,t)}}function lh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(qm(n,t))return;e.uniform3uiv(this.addr,t),Jm(n,t)}}function uh(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(qm(n,t))return;e.uniform4uiv(this.addr,t),Jm(n,t)}}function dh(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function fh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?dh(Im):Fm,n.setTexture2D(t||a,i)}function ph(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||zm,i)}function mh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?dh(Lm):Bm,n.setTextureCube(t||a,i)}function hh(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Rm,i)}function gh(e){switch(e){case 5126:return Xm;case 35664:return Zm;case 35665:return Qm;case 35666:return $m;case 35674:return eh;case 35675:return th;case 35676:return nh;case 5124:case 35670:return rh;case 35667:case 35671:return ih;case 35668:case 35672:return ah;case 35669:case 35673:return oh;case 5125:return sh;case 36294:return ch;case 36295:return lh;case 36296:return uh;case 35678:case 36198:case 36298:case 36306:case 35682:return fh;case 35679:case 36299:case 36307:return ph;case 35680:case 36300:case 36308:case 36293:return mh;case 36289:case 36303:case 36311:case 36292:return hh}}function _h(e,t){e.uniform1fv(this.addr,t)}function vh(e,t){let n=Km(t,this.size,2);e.uniform2fv(this.addr,n)}function yh(e,t){let n=Km(t,this.size,3);e.uniform3fv(this.addr,n)}function bh(e,t){let n=Km(t,this.size,4);e.uniform4fv(this.addr,n)}function xh(e,t){let n=Km(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Sh(e,t){let n=Km(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Ch(e,t){let n=Km(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function wh(e,t){e.uniform1iv(this.addr,t)}function Th(e,t){e.uniform2iv(this.addr,t)}function Eh(e,t){e.uniform3iv(this.addr,t)}function Dh(e,t){e.uniform4iv(this.addr,t)}function Oh(e,t){e.uniform1uiv(this.addr,t)}function kh(e,t){e.uniform2uiv(this.addr,t)}function Ah(e,t){e.uniform3uiv(this.addr,t)}function jh(e,t){e.uniform4uiv(this.addr,t)}function Mh(e,t,n){let r=this.cache,i=t.length,a=Ym(n,i);qm(r,a)||(e.uniform1iv(this.addr,a),Jm(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?dh(Im):Fm;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Nh(e,t,n){let r=this.cache,i=t.length,a=Ym(n,i);qm(r,a)||(e.uniform1iv(this.addr,a),Jm(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||zm,a[e])}function Ph(e,t,n){let r=this.cache,i=t.length,a=Ym(n,i);qm(r,a)||(e.uniform1iv(this.addr,a),Jm(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?dh(Lm):Bm;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Fh(e,t,n){let r=this.cache,i=t.length,a=Ym(n,i);qm(r,a)||(e.uniform1iv(this.addr,a),Jm(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Rm,a[e])}function Ih(e){switch(e){case 5126:return _h;case 35664:return vh;case 35665:return yh;case 35666:return bh;case 35674:return xh;case 35675:return Sh;case 35676:return Ch;case 5124:case 35670:return wh;case 35667:case 35671:return Th;case 35668:case 35672:return Eh;case 35669:case 35673:return Dh;case 5125:return Oh;case 36294:return kh;case 36295:return Ah;case 36296:return jh;case 35678:case 36198:case 36298:case 36306:case 35682:return Mh;case 35679:case 36299:case 36307:return Nh;case 35680:case 36300:case 36308:case 36293:return Ph;case 36289:case 36303:case 36311:case 36292:return Fh}}var Lh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gh(t.type)}},Rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ih(t.type)}},zh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;function Vh(e,t){e.seq.push(t),e.map[t.id]=t}function Hh(e,t,n){let r=e.name,i=r.length;for(Bh.lastIndex=0;;){let a=Bh.exec(r),o=Bh.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Vh(n,l===void 0?new Lh(s,e,t):new Rh(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new zh(s),Vh(n,e)),n=e}}}var Uh=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Hh(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Wh(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Gh=37297,Kh=0;function qh(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Jh=new Y;function Yh(e){X._getMatrix(Jh,X.workingColorSpace,e);let t=`mat3( ${Jh.elements.map(e=>e.toFixed(4))} )`;switch(X.getTransfer(e)){case ll:return[t,`LinearTransferOETF`];case ul:return[t,`sRGBTransferOETF`];default:return G(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Xh(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+qh(e.getShaderSource(t),r)}return i}function Zh(e,t){let n=Yh(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Qh={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function $h(e,t){let n=Qh[t];return n===void 0?(G(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var eg=new J;function tg(){return X.getLuminanceCoefficients(eg),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${eg.x.toFixed(4)}, ${eg.y.toFixed(4)}, ${eg.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function ng(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ag).join(`
`)}function rg(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ig(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ag(e){return e!==``}function og(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sg(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cg=/^[ \t]*#include +<([\w\d./]+)>/gm;function lg(e){return e.replace(cg,ug)}function ug(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return lg(n)}var dg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fg(e){return e.replace(dg,pg)}function pg(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function mg(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var hg={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function gg(e){return hg[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var _g={302:`ENVMAP_MODE_REFRACTION`};function vg(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:_g[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var yg={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function bg(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:yg[e.combine]||`ENVMAP_BLENDING_NONE`}function xg(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=gg(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=vg(n),d=bg(n),f=ng(n),p=rg(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ag).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ag).join(`
`),g.length>0&&(g+=`
`)):(h=[mg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ag).join(`
`),g=[mg(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:$h(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,Zh(`linearToOutputTexel`,n.outputColorSpace),tg(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ag).join(`
`)),o=lg(o),o=og(o,n),o=sg(o,n),s=lg(s),s=og(s,n),s=sg(s,n),o=fg(o),s=fg(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Wh(i,i.VERTEX_SHADER,v),x=Wh(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Xh(i,b,`vertex`),n=Xh(i,x,`fragment`);K(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):G(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Uh(i,m),w=ig(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Gh)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Kh++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Sg=0,Cg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new wg(e),t.set(e,n)),n}},wg=class{constructor(e){this.id=Sg++,this.code=e,this.usedTimes=0}};function Tg(e){return e===1030||e===37490||e===36285}function Eg(e,t,n,r,i,a){let o=new Nu,s=new Cg,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&G(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=em[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,N=!!i.matcap,P=!!b,ne=P&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,ue=!!i.roughnessMap,de=i.anisotropy>0,fe=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=de&&!!i.anisotropyMap,be=fe&&!!i.clearcoatMap,xe=fe&&!!i.clearcoatNormalMap,Se=fe&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,F=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,I=_e&&!!i.sheenColorMap,Te=_e&&!!i.sheenRoughnessMap,L=!!i.specularMap,Ee=!!i.specularColorMap,R=!!i.specularIntensityMap,z=ve&&!!i.transmissionMap,De=ve&&!!i.thicknessMap,Oe=!!i.gradientMap,ke=!!i.alphaMap,Ae=i.alphaTest>0,je=!!i.alphaHash,Me=!!i.extensions,Ne=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ne=e.toneMapping);let Pe=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,B={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:X.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:N,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?Pe.length-1:null,envMapSize:ne?Pe[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&Tg(i.normalMap.format),metalnessMap:le,roughnessMap:ue,anisotropy:de,anisotropyMap:ye,clearcoat:fe,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:F,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:I,sheenRoughnessMap:Te,specularMap:L,specularColorMap:Ee,specularIntensityMap:R,transmission:ve,transmissionMap:z,thicknessMap:De,gradientMap:Oe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ke,alphaTest:Ae,alphaHash:je,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:ue&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:F&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:I&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:L&&p(i.specularMap.channel),specularColorMapUv:Ee&&p(i.specularColorMap.channel),specularIntensityMapUv:R&&p(i.specularIntensityMap.channel),transmissionMapUv:z&&p(i.transmissionMap.channel),thicknessMapUv:De&&p(i.thicknessMap.channel),alphaMapUv:ke&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||de),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||ke),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ne,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&X.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&X.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Me&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Me&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return B.vertexUv1s=c.has(1),B.vertexUv2s=c.has(2),B.vertexUv3s=c.has(3),c.clear(),B}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=em[t];n=Xf.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new xg(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Dg(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Og(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function kg(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ag(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Og),r.length>1&&r.sort(t||kg),i.length>1&&i.sort(t||kg)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function jg(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ag,e.set(t,[i])):n>=r.length?(i=new Ag,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Mg(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new rd};break;case`SpotLight`:n={position:new J,direction:new J,color:new rd,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new rd,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new rd,groundColor:new rd};break;case`RectAreaLight`:n={color:new rd,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}function Ng(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $l};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $l};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $l,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Pg=0;function Fg(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ig(e){let t=new Mg,n=Ng(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new J);let i=new J,a=new Su,o=new Su;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Fg);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Pg++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Lg(e){let t=new Ig(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Rg(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Lg(e),t.set(n,[a])):r>=i.length?(a=new Lg(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var zg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Vg=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Hg=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Ug=new Su,Wg=new J,Gg=new J;function Kg(e,t,n){let r=new Ff,i=new $l,a=new $l,o=new _u,s=new tp,c=new np,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new $f({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $l},radius:{value:4}},vertexShader:zg,fragmentShader:Bg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new $d;m.setAttribute(`position`,new Rd(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Of(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(G(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){G(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){G(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new yu(i.x,i.y,{format:mc,type:tc,minFilter:Gs,magFilter:Gs,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Bf(i.x,i.y,ec),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=uc,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Hs,d.map.depthTexture.magFilter=Hs}else l.isPointLight?(d.map=new lm(i.x),d.map.depthTexture=new Vf(i.x,$s)):(d.map=new yu(i.x,i.y),d.map.depthTexture=new Bf(i.x,i.y,$s)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=uc,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Gs,d.map.depthTexture.magFilter=Gs):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Hs,d.map.depthTexture.magFilter=Hs);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&4294967294?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Wg.setFromMatrixPosition(l.matrixWorld),e.position.copy(Wg),Gg.copy(e.position),Gg.add(Vg[t]),e.up.copy(Hg[t]),e.lookAt(Gg),e.updateMatrixWorld(),n.makeTranslation(-Wg.x,-Wg.y,-Wg.z),Ug.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Ug,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new yu(i.x,i.y,{format:mc,type:tc}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function qg(e,t){function n(){let t=!1,n=new _u,r=null,i=new _u(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=wl[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new rd(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(N)[1]),M=te>=1);let P=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new _u().fromArray(re),oe=new _u().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),le(e.CULL_FACE),ge(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(ue(e.BLEND),g=!1);return}if(g===!1&&(le(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:K(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:K(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:K(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:K(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(M&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+ee-1),P!==t&&(e.activeTexture(t),P=t)}function F(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+ee-1:P);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function we(){let t=ne[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function I(){try{e.compressedTexImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function Te(){try{e.compressedTexImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function L(){try{e.texSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function R(){try{e.compressedTexSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function z(){try{e.compressedTexSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function De(){try{e.texStorage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function Oe(){try{e.texStorage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function ke(){try{e.texImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function Ae(){try{e.texImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function Me(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ne(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function Pe(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function B(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Fe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Ie(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new rd(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:F,unbindTexture:we,compressedTexImage2D:I,compressedTexImage3D:Te,texImage2D:ke,texImage3D:Ae,pixelStorei:Me,getParameter:je,updateUBOMapping:B,uniformBlockBinding:Fe,texStorage2D:De,texStorage3D:Oe,texSubImage2D:L,texSubImage3D:Ee,compressedTexSubImage2D:R,compressedTexSubImage3D:z,scissor:Ne,viewport:Pe,reset:Ie}}function Jg(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $l,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):_l(`canvas`)}function v(e,t,n){let r=1,i=De(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),G(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&G(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];G(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||G(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ll:X.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,G(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),ee(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),te(e)}function j(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}function ee(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function te(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let N=0;function P(){N=0}function ne(){return N}function re(e){N=e}function ie(){let e=N;return e>=i.maxTextures&&G(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),N+=1,e}function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(t,i){let a=r.get(t);if(t.isVideoTexture&&R(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)G(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)G(`WebGLRenderer: Texture marked for update but image is incomplete`);else{_e(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function se(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){_e(a,t,i);return}t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){_e(a,t,i);return}n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function le(t,i){let a=r.get(t);if(t.version>0&&a.__version!==t.version){ve(a,t,i);return}n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ue={[zs]:e.REPEAT,[Bs]:e.CLAMP_TO_EDGE,[Vs]:e.MIRRORED_REPEAT},de={[Hs]:e.NEAREST,[Us]:e.NEAREST_MIPMAP_NEAREST,[Ws]:e.NEAREST_MIPMAP_LINEAR,[Gs]:e.LINEAR,[Ks]:e.LINEAR_MIPMAP_NEAREST,[qs]:e.LINEAR_MIPMAP_LINEAR},fe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function pe(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&G(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ue[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ue[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ue[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,de[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,de[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,fe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function me(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ae(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function _e(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=me(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=X.getPrimaries(X.workingColorSpace),r=o.colorSpace===``?null:X.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=z(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);pe(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===dc,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ge(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Xp(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Xp(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=De(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=De(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ve(t,o,s){if(o.image.length!==6)return;let c=me(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=X.getPrimaries(X.workingColorSpace),r=o.colorSpace===``?null:X.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=z(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);pe(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===dc,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=De(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,L(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,L(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,L(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Ee(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,L(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,L(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;(!c.__webglTexture||l.width!==i.width||l.height!==i.height)&&(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?le(i.depthTexture,0):oe(i.depthTexture,0);let u=c.__webglTexture,d=L(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ee(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)xe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?xe(i.__webglFramebuffer[0],t,0):xe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),be(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),be(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(t,n,i){let a=r.get(t);n!==void 0&&ye(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Se(t)}function F(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ee(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=L(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),be(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),pe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ye(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ye(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),pe(c,a),ye(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),pe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ye(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ye(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Se(t)}function we(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}}let I=[];function Te(t){if(t.samples>0){if(Ee(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(I.length=0,I.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&I.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,I))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function L(e){return Math.min(i.maxSamples,e.samples)}function Ee(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function R(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function z(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(X.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&G(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):K(`WebGLTextures: Unsupported texture color space:`,n)),t}function De(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=ie,this.resetTextureUnits=P,this.getTextureUnits=ne,this.setTextureUnits=re,this.setTexture2D=oe,this.setTexture2DArray=se,this.setTexture3D=ce,this.setTextureCube=le,this.rebindTextures=Ce,this.setupRenderTarget=F,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Ee,this.dispose=j}function Yg(e,t){function n(n,r=``){let i,a=X.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Qg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Hf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $f({vertexShader:Xg,fragmentShader:Zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Of(new Wf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$g=class extends Tl{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Qg,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new $l,C=null,w=null,T=new Ap;T.viewport=new _u;let E=new Ap;E.viewport=new _u;let D=[T,E],O=new Ip,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Qu,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Qu,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Qu,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?dc:uc,a=_.stencil?ic:$s);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new yu(d.textureWidth,d.textureHeight,{format:lc,type:Js,depthTexture:new Bf(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new yu(f.framebufferWidth,f.framebufferHeight,{format:lc,type:Js,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),N(e,O,i)};function N(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=kl*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let P=null;function ne(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Ap,o.layers.enable(n),o.viewport=new _u,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Hf,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let re=new Qp;re.setAnimationLoop(ne),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},e_=new Su,t_=new Y;t_.set(-1,0,0,0,1,0,0,0,1);function n_(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Yf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(e_.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(t_),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function r_(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?G(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):G(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var i_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),a_=null;function o_(){return a_===null&&(a_=new jf(i_,16,16,mc,tc),a_.name=`DFG_LUT`,a_.minFilter=Gs,a_.magFilter=Gs,a_.wrapS=Bs,a_.wrapT=Bs,a_.generateMipmaps=!1,a_.needsUpdate=!0),a_}var s_=class{constructor(e={}){let{canvas:t=vl(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Js}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([gc,hc,pc]),g=new Set([Js,$s,Zs,ic,nc,rc]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=sl;let j=0,ee=0,M=null,te=-1,N=null,P=new _u,ne=new _u,re=null,ie=new rd(0),ae=0,oe=t.width,se=t.height,ce=1,le=null,ue=null,de=new _u(0,0,oe,se),fe=new _u(0,0,oe,se),pe=!1,me=new Ff,he=new Lf,ge=!1,_e=!1,ve=new Su,ye=new J,be=new _u,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return M===null?ce:1}let F=n;function we(e,n){return t.getContext(e,n)}let I,Te,L,Ee,R,z,De,Oe,ke,Ae,je,Me,Ne,Pe,B,Fe,Ie,Le,Re,ze,Be,Ve,He;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Ge,!1),t.addEventListener(`webglcontextrestored`,Ke,!1),t.addEventListener(`webglcontextcreationerror`,qe,!1),F===null){let t=`webgl2`;if(F=we(t,e),F===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ue()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ge,!1),t.removeEventListener(`webglcontextrestored`,Ke,!1),t.removeEventListener(`webglcontextcreationerror`,qe,!1),K(`WebGLRenderer: `+e.message),e}function Ue(){I=new Dm(F),I.init(),Be=new Yg(F,I),Te=new sm(F,I,e,Be),L=new qg(F,I),Te.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),Ee=new Am(F),R=new Dg,z=new Jg(F,I,L,R,Te,Be,Ee),De=new Em(T),Oe=new $p(F),Ve=new am(F,Oe),ke=new Om(F,Oe,Ee,Ve),Ae=new Mm(F,ke,Oe,Ve,Ee),Le=new jm(F,Te,z),B=new cm(R),je=new Eg(T,De,I,Te,Ve,B),Me=new n_(T,R),Ne=new jg,Pe=new Rg(I),Ie=new im(T,De,L,Ae,p,s),Fe=new Kg(T,Ae,Te),He=new r_(F,Ee,Te,L),Re=new om(F,I,Ee),ze=new km(F,I,Ee),Ee.programs=je.programs,T.capabilities=Te,T.extensions=I,T.properties=R,T.renderLists=Ne,T.shadowMap=Fe,T.state=L,T.info=Ee}m!==1009&&(w=new Pm(m,t.width,t.height,o,r,i));let We=new $g(T,F);this.xr=We,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=I.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=I.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&(ce=e,this.setSize(oe,se,!1))},this.getSize=function(e){return e.set(oe,se)},this.setSize=function(e,n,r=!0){if(We.isPresenting){G(`WebGLRenderer: Can't change size while VR device is presenting.`);return}oe=e,se=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(oe*ce,se*ce).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,se=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009){K(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){G(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(P)},this.getViewport=function(e){return e.copy(de)},this.setViewport=function(e,t,n,r){e.isVector4?de.set(e.x,e.y,e.z,e.w):de.set(e,t,n,r),L.viewport(P.copy(de).multiplyScalar(Ce()).round())},this.getScissor=function(e){return e.copy(fe)},this.setScissor=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),L.scissor(ne.copy(fe).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){L.setScissorTest(pe=e)},this.setOpaqueSort=function(e){le=e},this.setTransparentSort=function(e){ue=e},this.getClearColor=function(e){return e.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Ie.getClearColor(),r=Ie.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ge,!1),t.removeEventListener(`webglcontextrestored`,Ke,!1),t.removeEventListener(`webglcontextcreationerror`,qe,!1),Ie.dispose(),Ne.dispose(),Pe.dispose(),z.dispose(),R.dispose(),De.dispose(),Ae.dispose(),ke.dispose(),Ve.dispose(),He.dispose(),je.dispose(),We.dispose(),We.removeEventListener(`sessionstart`,et),We.removeEventListener(`sessionend`,tt),nt.stop()};function Ge(e){e.preventDefault(),bl(`WebGLRenderer: Context Lost.`),E=!0}function Ke(){bl(`WebGLRenderer: Context Restored.`),E=!1;let e=Ee.autoReset,t=Fe.enabled,n=Fe.autoUpdate,r=Fe.needsUpdate,i=Fe.type;Ue(),Ee.autoReset=e,Fe.enabled=t,Fe.autoUpdate=n,Fe.needsUpdate=r,Fe.type=i}function qe(e){K(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function Je(e){let t=e.target;t.removeEventListener(`dispose`,Je),Ye(t)}function Ye(e){Xe(e),R.remove(e)}function Xe(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){je.releaseProgram(e)}),e.isShaderMaterial&&je.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=xe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=pt(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ke.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ve.setup(i,r,s,n,c);let h,g=Re;if(c!==null&&(h=Oe.get(c),g=ze,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(I.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Oe.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function Ze(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ge===!0&&B.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,lt(e,t,r),e.side=0,e.needsUpdate=!0,lt(e,t,r),e.side=2):lt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Pe.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,ge=B.init(this.clippingPlanes,_e),ge===!0&&B.setGlobalState(this.clippingPlanes,t),D!==null&&Fe.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Ze(o,n,t,e),r.add(o)}else Ze(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}I.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Qe=null;function $e(e){Qe&&Qe(e)}function et(){nt.stop()}function tt(){nt.start()}let nt=new Qp;nt.setAnimationLoop($e),typeof self<`u`&&nt.setContext(self),this.setAnimationLoop=function(e){Qe=e,We.setAnimationLoop(e),e===null?nt.stop():nt.start()},We.addEventListener(`sessionstart`,et),We.addEventListener(`sessionend`,tt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){K(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=We.enabled===!0&&We.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),We.enabled===!0&&We.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(We.cameraAutoUpdate===!0&&We.updateCamera(t),t=We.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Pe.get(e,C.length),x.init(t),x.state.textureUnits=z.getTextureUnits(),C.push(x),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?he.setFromArrayCamera(t):me.setFromProjectionMatrix(ve,ml,t.reversedDepth),_e=this.localClippingEnabled,ge=B.init(this.clippingPlanes,_e),b=Ne.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,We.enabled===!0&&We.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&rt(e,t,-1/0,T.sortObjects)}rt(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(le,ue),Se=We.enabled===!1||We.isPresenting===!1||We.hasDepthSensing()===!1,Se&&Ie.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ge===!0&&B.beginShadows();let i=x.state.shadowsArray;if(Fe.render(i,e,t),ge===!0&&B.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];at(n,r,e,a)}Se&&Ie.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];it(b,e,n,n.viewport)}}else r.length>0&&at(n,r,e,t),Se&&Ie.render(e),it(b,e,t)}M!==null&&ee===0&&(z.updateMultisampleRenderTarget(M),z.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Ve.resetDefaultState(),te=-1,N=null,C.pop(),C.length>0?(x=C[C.length-1],z.setTextureUnits(x.state.textureUnits),ge===!0&&B.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function rt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ve);let i=Ae.update(e),a=e.material;a.visible&&b.push(e,i,a,n,be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ae.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(ve)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,be.z,s,t)}}else a.visible&&b.push(e,i,a,n,be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rt(i[e],t,n,r)}function it(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ge===!0&&B.setGlobalState(T.clippingPlanes,n),r&&L.viewport(P.copy(r)),i.length>0&&ot(i,t,n),a.length>0&&ot(a,t,n),o.length>0&&ot(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function at(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=I.has(`EXT_color_buffer_half_float`)||I.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new yu(1,1,{generateMipmaps:!0,type:e?tc:Js,minFilter:qs,samples:Math.max(4,Te.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:X.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||P;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),ae=T.getClearAlpha(),ae<1&&T.setClearColor(16777215,.5),T.clear(),Se&&Ie.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ge===!0&&B.setGlobalState(T.clippingPlanes,r),ot(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),I.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,st(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function ot(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&st(o,t,n,s,l,c)}}function st(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function lt(e,t,n){t.isScene!==!0&&(t=xe);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=je.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=je.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=De.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,Je),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return ft(e,s),d}else s.uniforms=je.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=je.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=B.uniform),ft(e,s),r.needsLights=ht(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ct(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function ut(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=lt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Uh.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function ft(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function pt(e,t,n,r,i){t.isScene!==!0&&(t=xe),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:X.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=De.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(ge===!0&&(_e===!0||e!==N)){let t=e===N&&r.id===te;B.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==B.numPlanes||v.numIntersection!==B.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===ct(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?ut(r,t,i,s,h):lt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==te&&(te=r.id,O=!0),E||N!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,ye.setFromMatrixPosition(e.matrixWorld)),Te.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),N!==e&&(N=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,z),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,z),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,z),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,z)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,z),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,z),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,z));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Le.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=o_()),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&mt(j,k),a&&r.fog===!0&&Me.refreshFogUniforms(j,a),Me.refreshMaterialUniforms(j,r,ce,se,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}Uh.upload(F,dt(v),j,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Uh.upload(F,dt(v),j,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];He.update(n,w),He.bind(n,w)}}return w}function mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function ht(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),P.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,L.viewport(P),L.scissor(ne),L.setScissorTest(re),te=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,P.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else P.copy(de).multiplyScalar(ce).floor(),ne.copy(fe).multiplyScalar(ce).floor(),re=pe;if(n!==0&&(r=O),L.bindFramebuffer(F.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(P),L.scissor(ne),L.setScissorTest(re),i){let r=R.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}te=-1};function gt(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Te.textureFormatReadable(e.format),t.__typeReadable=Te.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(F.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=gt(o);if(u.__formatReadable===!1){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,Be.convert(c),Be.convert(l),a)}finally{let e=M===null?null:R.get(M).__webglFramebuffer;L.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(F.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let d=gt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,Be.convert(l),Be.convert(u),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let p=M===null?null:R.get(M).__webglFramebuffer;L.bindFramebuffer(F.FRAMEBUFFER,p);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Cl(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,f),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(f),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Be.convert(t.format),_=Be.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=F.TEXTURE_2D),L.activeTexture(F.TEXTURE0),L.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(F.UNPACK_ROW_LENGTH),b=L.getParameter(F.UNPACK_IMAGE_HEIGHT),x=L.getParameter(F.UNPACK_SKIP_PIXELS),S=L.getParameter(F.UNPACK_SKIP_ROWS),C=L.getParameter(F.UNPACK_SKIP_IMAGES);L.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(F.UNPACK_SKIP_PIXELS,l),L.pixelStorei(F.UNPACK_SKIP_ROWS,u),L.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);L.bindFramebuffer(F.READ_FRAMEBUFFER,null),L.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(F.READ_FRAMEBUFFER,k),L.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);L.bindFramebuffer(F.READ_FRAMEBUFFER,null),L.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(F.UNPACK_ROW_LENGTH,y),L.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(F.UNPACK_SKIP_PIXELS,x),L.pixelStorei(F.UNPACK_SKIP_ROWS,S),L.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,L.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ml}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=X._getDrawingBufferColorSpace(e),t.unpackColorSpace=X._getUnpackColorSpace()}},c_=[64,128,256,512,1024],l_=[0,0,-1],u_={shadow:0,ring:1,dot:2};function d_(e,t){return[0,t,-e]}function f_(e,t,n,r,i=1,a={u0:0,vTop:0,u1:0,vBottom:0}){let o=.5,s=(e.x+o)/t,c=(e.x+e.w-o)/t,l=Math.min(1,Math.max(0,i));return a.u0=r?c:s,a.u1=r?s:c,a.vTop=(e.y+o)/n,a.vBottom=(e.y+Math.max(o*2,e.h*l-o))/n,a}function p_(e,t,n){let r=t*16;e[r]=n.x,e[r+1]=n.y,e[r+2]=n.z,e[r+3]=n.mist,e[r+4]=n.w,e[r+5]=n.h,e[r+6]=n.axf,e[r+7]=n.ayf,e[r+8]=n.u0,e[r+9]=n.vTop,e[r+10]=n.u1,e[r+11]=n.vBottom,e[r+12]=n.alpha,e[r+13]=n.sheet,e[r+14]=0,e[r+15]=0}function m_(e,t,n){let r=t*12;e[r]=n.x,e[r+1]=n.z,e[r+2]=n.rx,e[r+3]=n.rz,e[r+4]=n.rot,e[r+5]=u_[n.kind],e[r+6]=n.width,e[r+7]=n.mist,e[r+8]=n.r,e[r+9]=n.g,e[r+10]=n.b,e[r+11]=n.a}function h_(e,t,n){let r=t*12;e[r]=n.x,e[r+1]=n.y,e[r+2]=n.z,e[r+3]=n.r,e[r+4]=n.cr*n.a,e[r+5]=n.cg*n.a,e[r+6]=n.cb*n.a,e[r+7]=n.a,e[r+8]=+!!n.top,e[r+9]=0,e[r+10]=0,e[r+11]=0}var g_=(e,t)=>t.depth-e.depth;function __(e){return e.sort(g_)}function v_(e,t,n){if(e.length>=t*n)return e;let r=Math.max(64,e.length/n);for(;r<t;)r*=2;let i=new Float32Array(r*n);return i.set(e),i}function y_(e,t,n=null){let r=e*t;if(n!==null&&n>=r*.6&&n<=r*2.2)return n;for(let e of c_)if(e>=r*.85)return e;return c_[c_.length-1]}var b_=[1,.8,.64,.5,.4,.32,.25,.2,.16,.125];function x_(e,t,n,r){let i=0;for(let a=0;a<t;a++){let t=y_(e[a].px*n,1,r?e[a].have:null);i+=t*t*4}return i}function S_(e,t,n=0,r=.8,i=[],a=e.length){i.length=a;for(let o=0;o<b_.length;o++){let s=b_[o],c=t*r*(o<n?.85:1),l=x_(e,a,s,!0)<=c;if(!(!l&&x_(e,a,s,!1)>c)){for(let t=0;t<a;t++)i[t]=y_(e[t].px*s,1,l?e[t].have:null);return{sizes:i,q:o}}}for(let e=0;e<a;e++)i[e]=c_[0];return{sizes:i,q:b_.length-1}}function C_(e,t,n){return Math.round(e*t*4*(n?4/3:1))}var w_=.3,T_=1.6,E_=.7,D_=.5,O_=1.8,k_=[[0,0],[.3,.22],[.65,.64],[1,.92]],A_=e=>Math.min(T_,Math.max(w_,Number.isFinite(e)?e:1));function j_(e,t,n,r=140){let i=1-Math.exp(-Math.max(0,n)/r),a=Math.log(A_(e)),o=Math.log(A_(t));return Math.exp(a+(o-a)*i)}function M_(e){return{x:e.x,y:e.y-1}}function N_(e){return e>=.75?1.3:e>=.5?.9:e>=.36?.6:.45}function P_(e,t,n){return t>e*1.25?!1:t*1.25>=e||n}var F_=1.2,I_=1.5;function L_(e,t,n,r,i,a=1){let o=128*(i>=1.2?I_:1),s=n*N_(i)*r,c=Math.max(4,Math.ceil(Math.min(e.cells*a*o,e.cells*a*s))),l=Math.max(4,Math.ceil(c*e.w/e.h));return{key:`${t}@${c}`,w:l,h:c}}function R_(e){return e===`air`?E_:0}var z_=.92;function B_(e){return z_-.32000000000000006*Math.min(1,Math.max(0,(1-A_(e))/.7))}function V_(e,t,n=z_){let r=(e-Math.max(.5,t))/O_,i=n/z_;if(r<=0)return 0;if(r>=1)return k_[k_.length-1][1]*i;for(let e=1;e<k_.length;e++){let[t,n]=k_[e];if(r<=t){let[a,o]=k_[e-1];return(o+(r-a)/(t-a)*(n-o))*i}}return k_[k_.length-1][1]*i}var H_=e=>Number.isInteger(e)?e.toFixed(1):String(e);function U_(){let e=k_[k_.length-1][1],t=[];for(let e=1;e<k_.length;e++){let[n,r]=k_[e-1],[i,a]=k_[e];t.push(`  if (t <= ${H_(i)}) return (${H_(r)} + (t - ${H_(n)}) / ${H_(i-n)} * ${H_(a-r)}) * k;`)}return[`uniform vec2 uHero;`,`uniform float uR0;`,`uniform float uSoft;`,`uniform float uCap;`,`float mistAt(float d) {`,`  float t = (d - uR0) / uSoft;`,`  float k = uCap / ${H_(z_)};`,`  if (t <= 0.0) return 0.0;`,`  if (t >= 1.0) return ${H_(e)} * k;`,...t,`  return ${H_(e)} * k;`,`}`].join(`
`)}var W_=class{camera=new Ap(32,1,D_,1e3);sinP=Math.sin(Ql.degToRad(54));cosP=Math.cos(Ql.degToRad(54));w=1;h=1;cell=64;zoom=1;fx=0;fy=0;f=1;dist=1;pos=new J;look=new J;ray=new hf;plane=new cf(new J(0,1,0),0);hit=new J;px=0;py=0;set(e,t,n,r,i,a){this.w=Math.max(1,r),this.h=Math.max(1,i),this.cell=Math.max(1,a),this.zoom=A_(n),this.fx=e,this.fy=t,this.f=this.h/2/Math.tan(Ql.degToRad(32)/2),this.dist=this.f/(this.cell*this.zoom),this.look.set(e,1*this.cosP,t+1-1*this.sinP),this.pos.set(this.look.x,this.look.y+this.dist*this.sinP,this.look.z+this.dist*this.cosP);let o=this.camera;return o.aspect=this.w/this.h,o.near=D_,o.far=this.dist*4+200,o.position.copy(this.pos),o.up.set(0,1,0),o.lookAt(this.look),o.updateProjectionMatrix(),o.updateMatrixWorld(!0),this}depthOf(e,t,n=0){let r=n-this.pos.y,i=t-this.pos.z;return-r*this.sinP-i*this.cosP}scaleAt(e,t,n=0){let r=this.depthOf(e,t,n);return r>0?this.f/r:0}project(e,t,n){let r=e-this.pos.x,i=n-this.pos.y,a=t-this.pos.z,o=-i*this.sinP-a*this.cosP,s=o>1e-6?o:1e-6,c=i*this.cosP-a*this.sinP;this.px=this.w/2+this.f*r/s,this.py=this.h/2-this.f*c/s}toScreen(e,t,n=0){return this.project(e,t,n),{x:this.px,y:this.py}}inView(e,t,n,r,i,a,o=1){let s=e.cells*o/e.h,c=r?e.w-e.ax:e.ax,l,u,d,f;if(a){let r=t-c*s,i=t+(e.w-c)*s,a=n-e.ay*s,o=n+(e.h-e.ay)*s;this.project(r,a,0),l=d=this.px,u=this.py,this.project(i,a,0),l=Math.min(l,this.px),d=Math.max(d,this.px),this.project(r,o,0),l=Math.min(l,this.px),d=Math.max(d,this.px),f=this.py,this.project(i,o,0),l=Math.min(l,this.px),d=Math.max(d,this.px)}else{this.project(t,n,i);let r=this.scaleAt(t,n,i)*s;l=this.px-c*r,u=this.py-e.ay*r,d=l+e.w*r,f=u+e.h*r}return l<this.w&&u<this.h&&d>0&&f>0}toGround(e,t){let n=(e-this.w/2)/this.f,r=-(t-this.h/2)/this.f;if(this.ray.direction.set(n,-this.sinP+r*this.cosP,-this.cosP-r*this.sinP).normalize().y>=-1e-9)return null;this.ray.origin.copy(this.pos);let i=this.ray.intersectPlane(this.plane,this.hit);return i?{x:i.x,y:i.z}:null}spriteBox(e,t,n,r={}){let i=r.scale??1,a=e.cells*i/e.h,o=r.flip?e.w-e.ax:e.ax;if(r.flat){let r=t-o*a,i=t+(e.w-o)*a,s=n-e.ay*a,c=n+(e.h-e.ay)*a,l=[this.toScreen(r,s),this.toScreen(i,s),this.toScreen(r,c),this.toScreen(i,c)],u=Math.min(...l.map(e=>e.x)),d=Math.min(...l.map(e=>e.y));return{l:u,t:d,w:Math.max(...l.map(e=>e.x))-u,h:Math.max(...l.map(e=>e.y))-d}}let s=r.up??0,c=this.toScreen(t,n,s),l=this.scaleAt(t,n,s)*a;return{l:c.x-o*l,t:c.y-e.ay*l,w:e.w*l,h:e.h*l}}layerBox(e,t,n,r,i=!1){return r===`ground`?this.spriteBox(e,t,n,{flip:i,flat:!0}):this.spriteBox(e,t,n,{flip:i,up:R_(r)})}visibleRect(){let e=[this.toGround(0,0),this.toGround(this.w,0),this.toGround(0,this.h),this.toGround(this.w,this.h)],t=1/0,n=1/0,r=-1/0,i=-1/0;for(let a of e)a&&(t=Math.min(t,a.x),n=Math.min(n,a.y),r=Math.max(r,a.x),i=Math.max(i,a.y));return{x0:t,y0:n,x1:r,y1:i}}nearScale(){let e=this.toGround(this.w/2,this.h);return e?this.scaleAt(e.x,e.y):this.f/this.dist}clampFocus(e,t,n){let r=this.visibleRect(),i=this.fx-r.x0,a=r.x1-this.fx,o=this.fy-r.y0,s=r.y1-this.fy;return{x:Zi(e.x+(a-i)/2,i+a,t)-(a-i)/2,y:Zi(e.y+(s-o)/2,o+s,n)-(s-o)/2}}};function G_(e){let t=parseInt(e.replace(`#`,``),16);return[(t>>16&255)/255,(t>>8&255)/255,(t&255)/255]}var K_=`#EEF3E8`,q_=G_(K_),J_=G_(`#D4EAD0`),Y_=G_(`#1F1F1F`),X_=G_(`#FFE078`),Z_=G_(`#E8A317`),Q_=G_(`#FFEC96`),$_=G_(`#FFD64A`),ev=8,tv=.55,nv=.75,rv=900,iv=300,av=600,ov=.4,sv=.15,cv=.2,lv=x+.1,uv=.3,dv=.62,fv=1e7,pv=2e7,mv=3e7,hv=0,gv=1,_v=2,vv=[[`iPosMist`,0],[`iSize`,4],[`iUv`,8],[`iExtra`,12]],yv=[[`iBox`,0],[`iMore`,4],[`iColor`,8]],bv=[[`iPos`,0],[`iColor`,4],[`iMore`,8]],xv={blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201},Sv=new Float32Array([0,0,0,1,0,0,0,1,0,1,1,0]),Cv=[0,1,2,2,1,3],wv=new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0]),Tv=`
attribute vec4 iPosMist;
attribute vec4 iSize;
attribute vec4 iUv;
attribute vec4 iExtra;
uniform vec3 uUp;
varying vec2 vUv;
varying float vMist;
varying float vAlpha;
varying float vSheet;
void main() {
  vec2 c = position.xy;
  float ox = (c.x - iSize.z) * iSize.x;
  float oy = (c.y - (1.0 - iSize.w)) * iSize.y;
  vec3 p = iPosMist.xyz + vec3(ox, 0.0, 0.0) + uUp * oy;
  vUv = vec2(mix(iUv.x, iUv.z, c.x), mix(iUv.w, iUv.y, c.y));
  vMist = iPosMist.w;
  vAlpha = iExtra.x;
  vSheet = iExtra.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,Ev=`
uniform sampler2D map0;
uniform sampler2D map1;
uniform sampler2D map2;
uniform sampler2D map3;
uniform sampler2D map4;
uniform sampler2D map5;
uniform sampler2D map6;
uniform sampler2D map7;
uniform vec3 uMist;
varying vec2 vUv;
varying float vMist;
varying float vAlpha;
varying float vSheet;
vec4 sheetAt(vec2 uv) {
  int k = int(vSheet + 0.5);
  if (k == 0) return texture2D(map0, uv);
  if (k == 1) return texture2D(map1, uv);
  if (k == 2) return texture2D(map2, uv);
  if (k == 3) return texture2D(map3, uv);
  if (k == 4) return texture2D(map4, uv);
  if (k == 5) return texture2D(map5, uv);
  if (k == 6) return texture2D(map6, uv);
  return texture2D(map7, uv);
}
void main() {
  vec4 c = sheetAt(vUv);
  float f = vAlpha;
#ifdef GHOST
  f *= ${tv.toFixed(2)};
#endif
  float a = c.a * f;
  if (a < 0.004) discard;
  gl_FragColor = vec4((c.rgb * (1.0 - vMist) + uMist * (vMist * c.a)) * f, a);
}
`,Dv=`
uniform vec2 uOrigin;
uniform vec2 uSize;
varying vec2 vUv;
varying vec2 vXZ;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vXZ = wp.xz;
  vUv = (wp.xz - uOrigin) / uSize;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Ov=`
uniform sampler2D map;
uniform vec3 uMist;
${U_()}
varying vec2 vUv;
varying vec2 vXZ;
void main() {
  vec4 c = texture2D(map, vUv);
  gl_FragColor = vec4(mix(c.rgb, uMist, mistAt(distance(vXZ, uHero))), 1.0);
}
`,kv=`
attribute vec4 iBox;
attribute vec4 iMore;
attribute vec4 iColor;
varying vec2 vC;
varying float vKind;
varying float vWidth;
varying float vMist;
varying vec4 vColor;
void main() {
  vec2 c = position.xy;
  float s = sin(iMore.x);
  float k = cos(iMore.x);
  vec2 l = vec2(c.x * iBox.z, c.y * iBox.w);
  vec2 r = vec2(l.x * k - l.y * s, l.x * s + l.y * k);
  vC = c;
  vKind = iMore.y;
  vWidth = iMore.z;
  vMist = iMore.w;
  vColor = iColor;
  gl_Position = projectionMatrix * viewMatrix * vec4(iBox.x + r.x, 0.0, iBox.y + r.y, 1.0);
}
`,Av=`
uniform vec3 uMist;
varying vec2 vC;
varying float vKind;
varying float vWidth;
varying float vMist;
varying vec4 vColor;
void main() {
  float r = length(vC);
  float fw = max(fwidth(r), 1e-4);
  float a = 0.0;
  if (vKind < 0.5) {
    a = r < 0.6 ? mix(1.0, 0.667, r / 0.6) : mix(0.667, 0.0, clamp((r - 0.6) / 0.4, 0.0, 1.0));
  } else if (vKind < 1.5) {
    float half_ = vWidth * 0.5;
    a = 1.0 - smoothstep(half_ - fw, half_ + fw, abs(r - (1.0 - half_)));
  } else {
    a = 1.0 - smoothstep(1.0 - fw * 1.5, 1.0, r);
  }
  a *= vColor.a;
  if (a < 0.003) discard;
  gl_FragColor = vec4(mix(vColor.rgb, uMist, vMist) * a, a);
}
`,jv=`
attribute vec4 iPos;
attribute vec4 iColor;
attribute vec4 iMore;
uniform vec3 uUp;
varying vec2 vC;
varying vec4 vColor;
void main() {
  vC = position.xy;
  vec3 p = iPos.xyz + vec3(position.x * iPos.w, 0.0, 0.0) + uUp * (position.y * iPos.w);
  vColor = iColor;
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
  if (iMore.x > 0.5) gl_Position.z = -gl_Position.w * 0.99999;
}
`,Mv=`
varying vec2 vC;
varying vec4 vColor;
void main() {
  vec2 p = abs(vC);
  if (p.y > p.x) p = p.yx;
  float d = dot(p - vec2(1.0, 0.0), vec2(0.2807, 0.9598));
  float fw = max(fwidth(d), 1e-4);
  float a = 1.0 - smoothstep(-fw, fw, d);
  if (a < 0.003) discard;
  gl_FragColor = vColor * a;
}
`;function Nv(e,t){let n=e.w/e.h*e.cells;return Math.max(.35,Math.min(n*.8,t[0]>0?Math.max(t[0],n*.5):n*.7))}function Pv(e){return e.w/e.h*e.cells}var Fv=class{el;canvas;overlay;view=new W_;changed=!1;store;reduced;og;gl=null;scene=new ad;sheets=new Map;sheetUniforms;blank;upright;flat;ghost;top;decals;sparks;decalMat;sparkMat;unitGeo;chunks=new Map;rasters=new Map;regionMat;regionMesh;regionTex=null;region={map:null,x0:0,y0:0,w:0,h:0};uniforms={uMist:{value:new J(q_[0],q_[1],q_[2])},uHero:{value:new $l},uR0:{value:5},uSoft:{value:O_},uCap:{value:z_}};upUniform={value:new J(0,1,0)};flatUp={value:new J(l_[0],l_[1],l_[2])};clear=new rd(K_);uploads=0;uploadT0=0;missing=0;missed=0;drawn={hero:!1,people:0,peopleInView:0,marks:0,missing:0};drawing={hero:!1,people:0,peopleInView:0,marks:0};size={w:0,h:0,dpr:0};cap=z_;hx=0;hy=0;sight=5;chunkQ=0;tick=0;items=[];itemN=0;order=[];decalPool=[];decalN=0;sparkPool=[];sparkN=0;wants=[];wantCx=[];wantCy=[];wantView=[];sizes=[];done=new Set;retired=[];chunkRange={x0:0,y0:0,x1:-1,y1:-1,cols:1};overlayOn=!1;instances=0;veils=new Map;guards=[];guardN=0;front=[];cand=[];cover=[];alphas=new Map;ghosts=new Set;structs=[];onChange=()=>void 0;guardRect={x0:0,y0:0,x1:-1,y1:-1};lastT=-1;veilDt=0;lostNow=!1;freed=!1;onLost=e=>{e.preventDefault(),this.lostNow=!0,this.onChange()};onRestored=()=>{this.lostNow=!1,this.rebuildTextures(),this.onChange()};keepChunk=(e,t)=>{let n=this.chunkRange;return e>=n.x0-1&&e<=n.x1+1&&t>=n.y0-1&&t<=n.y1+1&&!this.done.has(t*n.cols+e)};constructor(e,t){this.store=e,e.use(`pixels`),this.reduced=t,this.el=document.createElement(`div`),this.el.className=`ex-world3d`,this.el.style.cssText=`position:absolute;inset:0;overflow:hidden;`,this.canvas=document.createElement(`canvas`),this.canvas.style.cssText=`position:absolute;left:0;top:0;width:100%;height:100%;display:block;`,this.overlay=document.createElement(`canvas`),this.overlay.width=this.overlay.height=1,this.overlay.style.cssText=`position:absolute;left:0;top:0;width:100%;height:100%;display:none;pointer-events:none;`,this.el.append(this.canvas,this.overlay),this.og=this.overlay.getContext(`2d`),this.canvas.addEventListener(`webglcontextlost`,this.onLost,!1),this.canvas.addEventListener(`webglcontextrestored`,this.onRestored,!1);try{this.gl=new s_({canvas:this.canvas,antialias:!1,alpha:!1,powerPreference:`high-performance`,stencil:!1}),this.gl.setClearColor(new rd(K_),1)}catch{this.gl=null}this.unitGeo=new Wf(1,1),this.unitGeo.rotateX(-Math.PI/2),this.unitGeo.translate(.5,0,.5),this.blank=new jf(new Uint8Array([0,0,0,0]),1,1),this.blank.needsUpdate=!0,this.regionMat=this.groundMaterial(this.blank),this.regionMesh=new Of(this.unitGeo,this.regionMat),this.regionMesh.renderOrder=-6,this.regionMesh.frustumCulled=!1,this.regionMesh.visible=!1,this.scene.add(this.regionMesh),this.decalMat=new $f({vertexShader:kv,fragmentShader:Av,uniforms:{uMist:this.uniforms.uMist},...xv,depthTest:!1,depthWrite:!1,side:2}),this.decals=this.makeBatch(12,yv,wv,this.decalMat,-2),this.sheetUniforms=Array.from({length:ev},()=>({value:this.blank})),this.flat=this.makeBatch(16,vv,Sv,this.spriteMaterial(`flat`),-3),this.upright=this.makeBatch(16,vv,Sv,this.spriteMaterial(`upright`),0),this.ghost=this.makeBatch(16,vv,Sv,this.spriteMaterial(`ghost`),2),this.top=this.makeBatch(16,vv,Sv,this.spriteMaterial(`top`),3),this.sparkMat=new $f({vertexShader:jv,fragmentShader:Mv,uniforms:{uUp:this.upUniform},...xv,depthTest:!0,depthWrite:!1,side:2}),this.sparks=this.makeBatch(12,bv,wv,this.sparkMat,4)}get lost(){return this.lostNow}get webgl(){return this.gl!==null}groundMaterial(e){return new $f({vertexShader:Dv,fragmentShader:Ov,uniforms:{map:{value:e},uOrigin:{value:new $l},uSize:{value:new $l(1,1)},...this.uniforms},depthTest:!1,depthWrite:!1})}spriteMaterial(e){let t={};for(let e=0;e<ev;e++)t[`map${e}`]=this.sheetUniforms[e];let n=e===`upright`?{depthTest:!0,depthWrite:!0,depthFunc:1}:e===`ghost`?{defines:{GHOST:1},depthTest:!0,depthWrite:!1,depthFunc:6}:{depthTest:!1,depthWrite:!1};return new $f({vertexShader:Tv,fragmentShader:Ev,uniforms:{...t,uUp:e===`flat`?this.flatUp:this.upUniform,uMist:this.uniforms.uMist},...xv,...n})}makeBatch(e,t,n,r,i){let a=new Float32Array(64*e),{geo:o,buf:s}=this.batchGeometry(a,e,t,n),c=new Of(o,r);return c.frustumCulled=!1,c.renderOrder=i,c.visible=!1,this.scene.add(c),{geo:o,buf:s,mesh:c,arr:a,n:0,stride:e,attrs:t,quad:n}}batchGeometry(e,t,n,r){let i=new Mp;i.setAttribute(`position`,new Rd(r,3)),i.setIndex(Cv);let a=new Yp(e,t,1);a.setUsage(pl);for(let[e,t]of n)i.setAttribute(e,new rf(a,4,t));return i.instanceCount=0,{geo:i,buf:a}}flush(e){if(e.buf.array!==e.arr){let t=e.geo,{geo:n,buf:r}=this.batchGeometry(e.arr,e.stride,e.attrs,e.quad);e.geo=n,e.buf=r,e.mesh.geometry=n,t.dispose()}e.geo.instanceCount=e.n,e.mesh.visible=e.n>0,e.n>0&&(e.buf.clearUpdateRanges(),e.buf.addUpdateRange(0,e.n*e.stride),e.buf.needsUpdate=!0)}sheetOf(e){let t=this.sheets.get(e);if(t)return t;for(let[e,t]of this.sheets)e.live||(this.dropSheet(t),this.sheets.delete(e));let n=0;for(;n<ev;n++){let e=!1;for(let t of this.sheets.values())t.k===n&&(e=!0);if(!e)break}if(n>=ev||!e.live)return null;let r=new jf(null,Ds,Os);r.source.dataReady=!1,r.needsUpdate=!0,r.colorSpace=``,r.flipY=!1,r.premultiplyAlpha=!0,r.generateMipmaps=!0,r.minFilter=qs,r.magFilter=Gs,r.wrapS=r.wrapT=Bs,r.anisotropy=1,this.gl?.initTexture(r);let i={page:e,tex:r,k:n,dirty:!1};return this.sheetUniforms[n].value=r,this.sheets.set(e,i),this.changed=!0,i}rasterKeyOf(e,t,n,r){return this.rasters.get(t)?.rkey??L_(e,t,n,r,this.view.zoom).key}raster(e,t,n,r){let i=this.view.zoom,a=n*N_(i)*r,o=i>=F_,s=this.rasters.get(t);if(s&&s.per===a&&s.sharp===o)return s.used=this.tick,s;let c=L_(e,t,n,r,i);if(s&&P_(s.h,c.h,this.store.has(s.rkey)))return s.per=a,s.sharp=o,s.used=this.tick,s;if(!s){let n={per:a,sharp:o,rkey:c.key,w:c.w,h:c.h,prevKey:null,prevW:0,prevH:0,svg:()=>e.svg(`ex${(t.length*7919+n.h)%1e5}`),used:this.tick};return this.rasters.set(t,n),n}return s.rkey!==c.key&&(s.prevKey=s.rkey,s.prevW=s.w,s.prevH=s.h),s.per=a,s.sharp=o,s.rkey=c.key,s.w=c.w,s.h=c.h,s.used=this.tick,s}slotFor(e,t,n,r,i,a=!1,o=!1){let s=this.raster(e,t,n,r),c=this.sent(this.store.sprite(s.rkey,s.w,s.h,s.svg,i,a,o),o);if(c)return s.prevKey=null,c;let l=s.prevKey===null?null:this.sent(this.store.sprite(s.prevKey,s.prevW,s.prevH,s.svg,!1,!0),o);return!l&&i&&!a&&!this.store.tight&&this.missing++,l}sent(e,t){if(!e||!e.pixels)return e;let n=this.sheetOf(e.page),r=this.gl;if(!n||!r||this.uploads>0&&!t&&performance.now()-this.uploadT0>4)return null;let i=r.properties.get(n.tex).__webglTexture;if(!i)return null;let a=r.getContext(),o=r.state;return o.activeTexture(a.TEXTURE0),o.bindTexture(a.TEXTURE_2D,i),o.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),o.pixelStorei(a.UNPACK_ALIGNMENT,4),a.texSubImage2D(a.TEXTURE_2D,0,e.x-e.pad,e.y-e.pad,a.RGBA,a.UNSIGNED_BYTE,e.pixels),o.unbindTexture(),e.pixels=null,n.dirty=!0,this.uploads++,this.changed=!0,e}prune(){if(this.tick%iv!==0)return;let e=this.tick-av;for(let[t,n]of this.rasters)n.used<e&&this.rasters.delete(t)}mistOf(e,t){return V_(Math.hypot(e-this.hx,t-this.hy),this.sight,this.cap)}mistCut(e,t,n,r){let i=Math.max(0,Math.abs(e-this.hx)-n*uv),a=t-r*dv,o=this.hy>t?this.hy-t:this.hy<a?a-this.hy:0;return V_(Math.hypot(i,o),this.sight,this.cap)}nextItem(){let e=this.items[this.itemN];return e||(e={x:0,y:0,z:0,w:0,h:0,axf:0,ayf:0,u0:0,vTop:0,u1:0,vBottom:0,alpha:1,mist:0,sheet:0,pass:0,ghost:!1,depth:0},this.items.push(e)),this.itemN++,e}put(e,t,n,r,i,a=!1,o=1,s=0,c=0,l=0,u=1,d=!1){let f=this.sheetOf(e.page);if(!f||o<=0)return;let p=this.view,m=t.cells/t.h,h=this.nextItem();h.x=n,h.y=s+c*p.cosP+l*p.sinP,h.z=r-c*p.sinP+l*p.cosP,h.w=t.w*m,h.h=t.h*m*(u<1?u:1),h.axf=(a?t.w-t.ax:t.ax)/t.w,h.ayf=u<1?1:t.ay/t.h,f_(e,Ds,Os,a,u,h),h.alpha=o,h.mist=i!==gv&&t.cells>=lv?this.mistCut(n,r,h.w,h.h):this.mistOf(n,r),h.sheet=f.k,h.pass=i,h.ghost=d,h.depth=-(h.y-p.pos.y)*p.sinP-(h.z-p.pos.z)*p.cosP}decal(e,t,n,r,i,a,o,s,c,l){let u=this.decalPool[this.decalN];u||(u={x:0,z:0,rx:0,rz:0,rot:0,kind:`shadow`,width:0,mist:0,r:0,g:0,b:0,a:0},this.decalPool.push(u)),this.decalN++,u.x=e,u.z=t,u.rx=n,u.rz=r,u.rot=i,u.kind=a,u.width=o,u.mist=s,u.r=c[0],u.g=c[1],u.b=c[2],u.a=l}shadow(e,t,n,r=.3){let i=n/2;this.decal(e,t,i,i*.45,0,`shadow`,0,this.mistOf(e,t),Y_,r)}spark(e,t,n,r,i,a,o,s,c){if(s<=.003)return;let l=this.sparkPool[this.sparkN];l||(l={x:0,y:0,z:0,r:0,cr:0,cg:0,cb:0,a:0,top:!1},this.sparkPool.push(l)),this.sparkN++;let u=this.view,d=n-i,f=.05;l.x=e+r,l.y=d*u.cosP+f*u.sinP,l.z=t-d*u.sinP+f*u.cosP,l.r=a,l.cr=o[0],l.cg=o[1],l.cb=o[2],l.a=s*(1-this.mistOf(e,t)),l.top=c}resize(e,t,n){(this.size.w!==e||this.size.h!==t||this.size.dpr!==n)&&(this.size={w:e,h:t,dpr:n},this.gl?.setPixelRatio(n),this.gl?.setSize(e,t,!1),this.overlayOn&&this.sizeOverlay())}sizeOverlay(){let{w:e,h:t,dpr:n}=this.size,r=Math.max(1,Math.round(e*n)),i=Math.max(1,Math.round(t*n));this.overlay.width!==r&&(this.overlay.width=r),this.overlay.height!==i&&(this.overlay.height=i)}draw(e){if(this.freed||this.lostNow)return;let t=Math.min(2,Math.max(1,e.dpr));this.resize(e.w,e.h,t),this.tick++,this.changed=!1,this.uploads=0,this.uploadT0=performance.now(),this.missing=0,this.drawing.hero=!1,this.drawing.people=this.drawing.peopleInView=this.drawing.marks=0;let n=this.view.set(e.camX,e.camY,e.zoom??1,e.w,e.h,e.cell),r=d_(n.sinP,n.cosP);if(this.upUniform.value.set(r[0],r[1],r[2]),this.hx=e.hero.x,this.hy=e.hero.y,this.sight=e.sight,this.uniforms.uHero.value.set(e.hero.x,e.hero.y),this.uniforms.uR0.value=Math.max(.5,e.sight),this.uniforms.uCap.value=this.cap=B_(n.zoom),this.gl){let e=this.clear;e.setRGB(J_[0]+(q_[0]-J_[0])*this.cap,J_[1]+(q_[1]-J_[1])*this.cap,J_[2]+(q_[2]-J_[2])*this.cap,sl),this.gl.setClearColor(e,1)}this.itemN=0,this.decalN=0,this.sparkN=0;let a=e.cell,o=n.visibleRect(),s=o.x0-4,c=o.x1+4,l=o.y0-1,u=o.y1+8;this.ground(e,o);let d=e.world.map;this.veilDt=this.lastT<0?0:Math.min(.1,Math.max(0,e.t-this.lastT)),this.lastT=e.t,this.guard(e),this.planVeils(e,s,l,c,u);let f=0;for(let r of es(d.structures,d.w,d.h).near(s-2,l,c+2,u)){let o=d.structures[r];if(o.x<s-2||o.x>c+2||o.y<l||o.y>u)continue;let f=i[o.id],{sp:p,key:m}=this.structureArt(d,o,e.t),h=f.layer===`ground`,g=this.slotFor(p,m,a,t,n.inView(p,o.x,o.y,!1,0,h)),_=this.alphas.get(r)??1;g&&this.put(g,p,o.x,o.y,h?gv:hv,!1,_),!h&&f.foot[0]>0&&this.shadow(o.x,o.y,Math.min(f.foot[0]*1.05,Pv(p)))}for(let n of e.near(s,l,c,u)){let r=d.things[n],i=_[r.kind];if(!Ue(i,e.powers))continue;let o=e.thing(n);if(o.hidden||o.x<s||o.x>c||o.y<l||o.y>u)continue;if(r.kind===`crosswalk`){let t=Ne(e.world,o.x,o.y);if(t===`crosswalk`||t===`road`)continue}let p=e.fades.get(n),m=p===void 0?1:Math.max(0,Math.min(1,(e.t-p-1.2)/.4)),h=vs(r.kind,o.phase,this.reduced),g=!o.fruit&&i.pick!==void 0,v=this.alphas.get(-1-n)??1,y=this.thing(r.kind,r.variant,h,g,o.x,o.y,o.flip,m*v,i.layer,a,t,h>0,this.ghosts.has(n));!this.reduced&&!e.found.has(r.kind)&&m>=1&&f<14&&Math.hypot(o.x-e.hero.x,o.y-e.hero.y)<=e.sight&&(this.twinkle(e,o.x,o.y,y,i.layer,n),f++)}e.drops.forEach((n,r)=>{if(n.x<s||n.x>c||n.y<l||n.y>u)return;let i=_[n.kind],o=this.reduced?0:Math.floor((e.t+r*.37)/.6),d=this.thing(n.kind,n.variant,o,!1,n.x,n.y,n.flip,n.alpha,i.layer,a,t,!1,this.ghosts.has(pv+r));!this.reduced&&n.alpha>=1&&f<16&&(this.twinkle(e,n.x,n.y,d,i.layer,7e3+r),f++)}),e.gifts.forEach((r,i)=>{if(r.x<s||r.x>c||r.y<l||r.y>u)return;let o=r.opened!==null,d=`gift|${+!!o}`,f=W(d,()=>Ma(+!!o)),p=this.reduced||o?0:Math.abs(Math.sin((e.t-r.born)*2.4))*ns,m=o?Math.max(0,Math.min(1,1-(e.t-r.opened-rs*.6)/(rs*.4)))*r.alpha:r.alpha,h=this.slotFor(f,d,a,t,n.inView(f,r.x,r.y,!1,0,!1));h&&this.put(h,f,r.x,r.y,hv,!1,m,0,p,0,1,this.ghosts.has(fv+i)),this.shadow(r.x,r.y,1)});for(let r of e.props??[]){if(r.x<s||r.x>c||r.y<l||r.y>u)continue;let i=W(r.key,r.sprite),o=!!r.flip,d=n.inView(i,r.x,r.y,o,0,!1),f=this.slotFor(i,r.key,a,t,d,!1,!!r.first&&d),p=r.base?this.baseVeil(e,r.base):1;if(f&&this.put(f,i,r.x,r.y,hv,o,(r.alpha??1)*p,0,r.hop??0,r.sortY===void 0?0:(r.sortY-r.y)*this.view.cosP,1,this.ghosts.has(mv+r.id)),r.shadow&&this.shadow(r.x,r.y,r.shadow),r.glint&&!this.reduced&&(r.alpha??1)>=1){let t=Math.sin(e.t*2.6+r.id*1.7);t>.2&&this.spark(r.x+Pv(i)*.3,r.y,i.cells*.8+(r.hop??0),0,0,(.08+.1*t)*r.glint,Q_,.5+.5*t,!1)}}this.giftSparks(e),this.dropSparks(e),this.bursts(e);for(let r of es(d.people,d.w,d.h).near(s-2,l,c+2,u)){let i=d.people[r];if(i.x<s-2||i.x>c+2||i.y<l||i.y>u)continue;let o=Math.hypot(i.x-e.hero.x,i.y-e.hero.y)<4,f=ys(r,e.t,o,this.reduced),p=`p|${i.id}|${f}`,m=W(p,()=>re(i.id,f)),h=n.inView(m,i.x,i.y,!1,0,!1),g=this.slotFor(m,p,a,t,h,!1,h),_=m;if(!g&&f>0){let e=`p|${i.id}|0`;_=W(e,()=>re(i.id,0)),g=this.slotFor(_,e,a,t,h,!1,h)}h&&this.drawing.peopleInView++,g&&h&&this.drawing.people++,g&&this.put(g,_,i.x,i.y,hv,!1,1,0,0,0,1,this.ghosts.has(-2-r)),this.shadow(i.x,i.y,.9),this.mark(e,i,a,t)}this.hero(e,a,t),this.particles(e,a,t),this.footprints(e),this.ring(e),this.upload(),this.chunkSweep(),this.overlayDraw(e,a,t),this.gl&&(this.gl.render(this.scene,n.camera),this.opaque(this.gl)),this.afterRender(),this.missed=this.missing,Object.assign(this.drawn,this.drawing,{missing:this.missing}),this.prune();for(let[e,t]of this.veils)t.tick!==this.tick&&this.veils.delete(e)}guard(e){let t=this.view,n=e.world.map,r=this.guardRect;r.x0=r.y0=1/0,r.x1=r.y1=-1/0,this.guardN=0;let i=(e,t,n,i,a=!1)=>{let o=this.guards[this.guardN];o||(o={l:0,t:0,r:0,b:0,y:0,tall:!1,key:0},this.guards.push(o)),this.guardN++,o.l=e.l+e.w*.25,o.r=e.l+e.w*.75,o.t=e.t+e.h*.15,o.b=e.t+e.h*.85,o.y=n,o.tall=a,o.key=i,r.x0=Math.min(r.x0,t),r.x1=Math.max(r.x1,t),r.y0=Math.min(r.y0,n),r.y1=Math.max(r.y1,n)},a=e.hero,o=a.x,s=a.y;if(!a.hidden){let e=W(`h|${a.key}|${a.view}|0|0`,()=>a.sprite(a.view,0,!1));i(t.spriteBox(e,o,s,{flip:a.flip}),o,s,-1)}let c=e.sight+.5;for(let r of e.near(o-c,s-c,o+c,s+c)){let a=n.things[r],l=_[a.kind];if(!Ue(l,e.powers))continue;let u=e.thing(r);if(u.hidden||Math.hypot(u.x-o,u.y-s)>c)continue;let{sp:d}=_s(a.kind,0,a.variant,!u.fruit&&l.pick!==void 0);i(t.layerBox(d,u.x,u.y,l.layer,u.flip),u.x,u.y,r,d.cells>=lv)}for(let e of es(n.people,n.w,n.h).near(o-c-1,s-c-1,o+c+1,s+c+1)){let r=n.people[e];Math.hypot(r.x-o,r.y-s)>c+1||i(t.spriteBox(W(`p|${r.id}|0`,()=>re(r.id,0)),r.x,r.y),r.x,r.y,-2-e)}e.gifts.forEach((e,n)=>{e.opened===null&&i(t.spriteBox(W(`gift|0`,()=>Ma(0)),e.x,e.y),e.x,e.y,fv+n)}),e.drops.forEach((e,n)=>{if(e.alpha<=0)return;let r=_[e.kind];i(t.layerBox(_s(e.kind,0,e.variant,!1).sp,e.x,e.y,r.layer,e.flip),e.x,e.y,pv+n)});for(let n of e.props??[])(n.alpha??1)<=0||n.sortY!==void 0||Math.hypot(n.x-o,n.y-s)>c+1||i(t.spriteBox(W(n.key,n.sprite),n.x,n.y,{flip:!!n.flip}),n.x,n.y,mv+n.id)}guarded(e,t){let n=this.guardRect;return this.guardN>0&&e>=n.x0-6&&e<=n.x1+6&&t>n.y0&&t<=n.y1+9}structureArt(e,t,n){let r=dt[t.id]??1,i=this.reduced||r<=1?0:Math.floor(n/.7)%r,a=ms(e,t),o=`s|${t.id}|${i}|${a}`;return{sp:W(o,()=>St(t.id,i,a)),key:o}}planVeils(e,t,n,r,a){if(this.alphas.clear(),this.ghosts.clear(),this.structs=e.world.map.structures,this.guardN===0)return;let o=this.guardRect,s=Math.max(t-2,o.x0-6),c=Math.min(r+2,o.x1+6),l=Math.max(n,o.y0),u=Math.min(a,o.y1+9);if(s>c||l>u)return;for(let e=0;e<this.guardN;e++)this.front[e]=-1/0;this.cover.length=0;let d=0,f=this.view,p=e.world.map;for(let t of es(p.structures,p.w,p.h).near(s,l,c,u)){let n=p.structures[t];if(n.x<s||n.x>c||n.y<l||n.y>u||!this.guarded(n.x,n.y)||i[n.id].layer===`ground`)continue;let{sp:r}=this.structureArt(p,n,e.t);r.cells>=lv&&(d=this.candidate(d,t,f.spriteBox(r,n.x,n.y),n.y,!1))}for(let t of e.near(s,l,c,u)){let n=p.things[t],r=_[n.kind];if(r.layer!==`stand`||!Ue(r,e.powers))continue;let i=e.thing(t);if(i.hidden||i.x<s||i.x>c||i.y<l||i.y>u||!this.guarded(i.x,i.y))continue;let{sp:a}=_s(n.kind,vs(n.kind,i.phase,this.reduced),n.variant,!i.fruit&&r.pick!==void 0);a.cells>=lv&&(d=this.candidate(d,-1-t,f.spriteBox(a,i.x,i.y,{flip:i.flip}),i.y,!0))}for(let e=0;e<d;e++){let t=this.cand[e],n=!1;for(let e=t.from;e<t.to;e++)this.front[this.cover[e]]<=t.y&&(n=!0);let r=t.to===t.from?1:n?ov:sv;if(r<1)for(let e=t.from;e<t.to;e++)this.ghosts.add(this.guards[this.cover[e]].key);let i=this.fade(t.key,r);i<1&&this.alphas.set(t.key,i)}}candidate(e,t,n,r,i){let a=n.l+n.w*.12,o=n.l+n.w*.88,s=n.t+n.h*.06,c=n.t+n.h,l=this.cover.length;for(let e=0;e<this.guardN;e++){let t=this.guards[e];if(t.y>=r||i&&t.tall)continue;let n=Math.min(o,t.r)-Math.max(a,t.l),l=Math.min(c,t.b)-Math.max(s,t.t);n>0&&l>0&&n*l>=(t.r-t.l)*(t.b-t.t)*.3&&(this.cover.push(e),this.front[e]=Math.max(this.front[e],r))}let u=this.cover.length;if(u===l&&!this.veils.has(t))return e;let d=this.cand[e];return d||(d={key:0,y:0,from:0,to:0},this.cand.push(d)),d.key=t,d.y=r,d.from=l,d.to=u,e+1}baseVeil(e,t){let n=1;for(let[r,i]of this.alphas){let a=r>=0?this.structs[r]:e.thing(-1-r);a&&Math.abs(a.x-t.x)<.05&&Math.abs(a.y-t.y)<.05&&(n=Math.min(n,i))}return n}fade(e,t){let n=this.veils.get(e);if(!n){if(t>=1)return 1;n={a:1,tick:this.tick,goal:t},this.veils.set(e,n)}if(n.tick=this.tick,n.goal=t,this.reduced)n.a=t;else{let e=this.veilDt*.6/cv;n.a=n.a<t?Math.min(t,n.a+e):Math.max(t,n.a-e)}return t>=1&&n.a>=1?(this.veils.delete(e),1):(n.a!==t&&(this.changed=!0),n.a)}get waiting(){return this.missed}veiledThing(e){return(this.veils.get(-1-e)?.goal??1)<1}faded(){let e=[];for(let[t,n]of this.veils){let r=t>=0&&n.a<.99?this.structs[t]:void 0;r&&e.push({x:r.x,y:r.y})}return e}opaque(e){let t=e.getContext();t.colorMask(!1,!1,!1,!0),t.clearColor(0,0,0,1),t.clear(t.COLOR_BUFFER_BIT),t.colorMask(!0,!0,!0,!0),e.resetState()}twinkle(e,t,n,r,i,a){let o=Math.sin(e.t*2.6+a*1.7);if(o<.2)return;let s=i===`ground`,c=s?.3:i===`stand`?r.cells:r.cells/2+R_(i),l=s?n-r.cells*.5:n;this.spark(t+Pv(r)*.35,l,c,0,0,.1+.12*o,Q_,.5+.5*o,i===`air`)}giftSparks(e){for(let t of e.gifts){if(t.opened!==null){let n=(e.t-t.opened)/rs;if(n<0||n>=1)continue;for(let e=0;e<10;e++){let r=e/10*Math.PI*2+.3,i=this.reduced?1:.3+1.5*n,a=this.reduced?.18:.22-.12*n;this.spark(t.x,t.y,.75,Math.cos(r)*i,.2+Math.sin(r)*i*.8,a,$_,1-n,!0)}continue}if(!(this.reduced||t.alpha<1))for(let n=0;n<3;n++){let r=Math.sin(e.t*2.2+n*2.1);if(r<.1)continue;let i=n*2.1+e.t*.4;this.spark(t.x,t.y,.75,Math.cos(i)*.62,Math.sin(i)*.5,.08+.1*r,Q_,.4+.6*r,!0)}}}bursts(e){for(let t of e.bursts??[]){let n=(e.t-t.t0)/rs;if(!(n<0||n>=1))for(let e=0;e<10;e++){let r=e/10*Math.PI*2+.3,i=this.reduced?1:.3+1.5*n,a=this.reduced?.18:.22-.12*n;this.spark(t.x,t.y,t.up,Math.cos(r)*i,Math.sin(r)*i*.8,a,$_,1-n,!0)}}}dropSparks(e){for(let t of e.drops){let n=(e.t-t.born)/is;if(n<0||n>=1)continue;let r=Math.sin(Math.PI*n);for(let e=0;e<6;e++){let i=e/6*Math.PI*2+(this.reduced?0:n*1.2),a=this.reduced?.75:.5+.5*n;this.spark(t.x,t.y,.5,Math.cos(i)*a,Math.sin(i)*a*.7,.12+.06*r,Q_,.85*r,!0)}}}mark(e,t,n,r){let i=e.marks.get(t.id);if(!i)return;let a=`m|${i}`,o=gs(i),s=this.reduced?0:Math.sin(e.t*3.2)*.08,c=this.slotFor(o,a,n,r,!0,!1,!0);c&&this.drawing.marks++,c&&this.put(c,o,t.x,t.y,_v,!1,1,0,hs(t.id)+.15-s,.05)}thing(e,t,n,r,i,a,o,s,c,l,u,d,f=!1){let p=_[e],{sp:m,key:h}=_s(e,n,t,r),g=c===`ground`,v=R_(c),y=this.view.inView(m,i,a,o,v,g),b=this.slotFor(m,h,l,u,y,d),x=m;if(!b&&n>0){let n=_s(e,0,t,r);b=this.slotFor(n.sp,n.key,l,u,y),x=n.sp}return b&&this.put(b,x,i,a,g?gv:c===`air`?_v:hv,o,s,v,0,0,1,f&&!g),c===`stand`?this.shadow(i,a,Nv(m,p.foot)):c===`air`&&this.shadow(i,a,Math.min(.6,Pv(m)*.6),.14),m}hero(e,t,n){let r=e.hero;if(r.hidden)return;let i=r.moving?1+Math.floor(r.walked/.45)%2:0,a=r.blink&&r.view===`front`&&!this.reduced,o=`h|${r.key}|${r.view}|${i}|${+!!a}`,s=W(o,()=>r.sprite(r.view,i,a)),c=this.slotFor(s,o,t,n,!0,!1,!0);if(!c&&(i>0||a)){let e=`h|${r.key}|${r.view}|0|0`;s=W(e,()=>r.sprite(r.view,0,!1)),c=this.slotFor(s,e,t,n,!0,!1,!0)}if(this.drawing.hero=!!c,r.swim){let i=`ring|${r.look.body}`,a=W(i,()=>f(r.look)),o=l(r.look),u=Math.max(.05,s.ay/s.h-o/s.cells);c&&this.put(c,s,r.x,r.y,hv,r.flip,1,0,0,0,u);let d=this.slotFor(a,i,t,n,!0,!1,!0);d&&this.put(d,a,r.x,r.y,hv,!1,1,0,0,.03);let p=this.reduced?0:Math.sin(e.t*3)*.04;this.decal(r.x,r.y+p,.78,.3,0,`ring`,.12,0,[1,1,1],.75)}else{let e=r.moving&&!this.reduced?Math.abs(Math.sin(r.walked/.45*Math.PI))*.07:0;c&&this.put(c,s,r.x,r.y,hv,r.flip,1,0,e,0,1,!0),this.shadow(r.x,r.y,1)}let u=e.pet;if(u&&!r.swim){let e=`pet|${u.name}|${u.view}|${u.frame}`,r=W(e,()=>j(u.name,u.view,u.frame)),i=this.view.inView(r,u.x,u.y,u.flip,0,!1),a=this.slotFor(r,e,t,n,i,!1,i);a&&this.put(a,r,u.x,u.y,hv,u.flip),this.shadow(u.x,u.y,.6)}}particles(e,t,n){let r=e.trail;if(r&&e.particles.length)for(let i of e.particles){let a=(e.t-i.t0)/ts;if(a<0||a>=1)continue;let o=this.reduced?0:a*.6,s=i.frame%2,c=`tr|${r}|${s}`,l=W(c,()=>de(r,s)),u=this.slotFor(l,c,t,n,!0);u&&this.put(u,l,i.x,i.y,_v,!1,1-a,0,.4+o)}}footprints(e){let t=e.footprints;if(!t)return;let n=e.t-e.footT0;for(let r=0;r<t.length;r++){let i=t[r],a=this.reduced?1:Math.max(0,Math.min(1,(n-r*.12)/.3));if(a<=0)continue;let o=this.reduced?.85:.65+.35*Math.sin(e.t*4-r*.6),s=i.x+Math.cos(i.a+Math.PI/2)*.13*i.side,c=i.y+Math.sin(i.a+Math.PI/2)*.13*i.side,l=this.mistOf(s,c);this.decal(s,c,.34,.34,0,`shadow`,0,l,X_,.55*a*o),this.decal(s,c,.15,.09,i.a,`dot`,0,l,Z_,.9*a*o)}}ring(e){let t=e.ring;if(!t)return;let n=(e.t*1e3-t.t0)/650;if(n<0||n>=1)return;let r=this.reduced?.45:.25+.4*n;this.decal(t.x,t.y,r,r,0,`ring`,Math.min(.9,.09/r),0,[1,1,1],.9*(1-n))}upload(){let e=this.order;e.length=this.itemN;for(let t=0;t<this.itemN;t++)e[t]=this.items[t];__(e);let t=this.upright,n=this.flat,r=this.top,i=this.ghost;t.n=n.n=r.n=i.n=0;for(let a of e){let e=a.pass===gv?n:a.pass===_v?r:t;e.arr=v_(e.arr,e.n+1,e.stride),p_(e.arr,e.n++,a),a.ghost&&(i.arr=v_(i.arr,i.n+1,i.stride),p_(i.arr,i.n++,a))}this.instances=this.itemN,this.flush(t),this.flush(n),this.flush(r),this.flush(i);let a=this.decals;a.n=0,a.arr=v_(a.arr,this.decalN,a.stride);for(let e=0;e<this.decalN;e++)m_(a.arr,a.n++,this.decalPool[e]);this.flush(a);let o=this.sparks;o.n=0,o.arr=v_(o.arr,this.sparkN,o.stride);for(let e=0;e<this.sparkN;e++)h_(o.arr,o.n++,this.sparkPool[e]);this.flush(o),this.mipmaps()}mipmaps(){let e=this.gl;for(let t of this.sheets.values()){if(!t.dirty)continue;t.dirty=!1;let n=e?e.properties.get(t.tex).__webglTexture:void 0;if(!e||!n)continue;let r=e.getContext();e.state.activeTexture(r.TEXTURE0),e.state.bindTexture(r.TEXTURE_2D,n),r.generateMipmap(r.TEXTURE_2D),e.state.unbindTexture()}}ensureRegion(e,t){let n=this.region,r=Math.max(0,t.x0),i=Math.max(0,t.y0),a=Math.min(e.w,t.x1),o=Math.min(e.h,t.y1);if(a<=r||o<=i){this.regionMesh.visible=!1;return}if(n.map===e&&r>=n.x0&&i>=n.y0&&a<=n.x0+n.w&&o<=n.y0+n.h)return;let s=t.x1-t.x0,c=t.y1-t.y0,l=(t.x0+t.x1)/2,u=(t.y0+t.y1)/2,d=e=>Math.min(rv,Math.ceil(e*1.6)+2)/2,f=Math.max(0,Math.floor(l-d(s))),p=Math.max(0,Math.floor(u-d(c))),m=Math.min(e.w,Math.ceil(l+d(s)))-f,h=Math.min(e.h,Math.ceil(u+d(c)))-p,g=lt(e.rows,e.w,e.h,f,p,m,h,[],Tt),_=new Uint8Array(g.buffer,g.byteOffset,g.byteLength),v=m*4,y=h*4,b=this.regionTex;b&&b.image.width===v&&b.image.height===y?(b.image.data=_,b.needsUpdate=!0):(b?.dispose(),b=new jf(_,v,y),b.colorSpace=``,b.flipY=!1,b.generateMipmaps=!0,b.minFilter=qs,b.magFilter=Gs,b.wrapS=b.wrapT=Bs,b.anisotropy=Math.min(4,this.gl?.capabilities.getMaxAnisotropy()??1),b.needsUpdate=!0,this.regionTex=b),this.region={map:e,x0:f,y0:p,w:m,h};let x=this.regionMat.uniforms;x.map.value=b,x.uOrigin.value.set(f,p),x.uSize.value.set(m,h),this.regionMesh.position.set(f,-.01,p),this.regionMesh.scale.set(m,1,h),this.changed=!0}chunkBudget(){return this.store.chunkBudget*nv}ground(e,t){let n=e.world.map,r=this.view;this.ensureRegion(n,t);let i=Math.ceil(n.w/8),a=Math.ceil(n.h/8),o=this.chunkRange;if(o.cols=i,r.zoom<.5){o.x0=o.y0=0,o.x1=o.y1=-1,this.regionMesh.visible=!0;return}let s=Math.max(0,Math.floor((t.x0-2)/8)),c=Math.min(i-1,Math.floor((t.x1+2)/8)),l=Math.max(0,Math.floor((t.y0-2)/8)),u=Math.min(a-1,Math.floor((t.y1+2)/8));o.x0=s,o.x1=c,o.y0=l,o.y1=u;let d=this.size.dpr||1,f=(t.x0+t.x1)/2,p=t.y1,m=0;for(let e=l;e<=u;e++)for(let n=s;n<=c;n++){let a=Math.min(Math.max(f,n*8),n*8+8),o=Math.min(Math.max(p,e*8),e*8+8),s=this.chunks.get(e*i+n),c=this.wants[m];c||(c={px:0,have:null},this.wants.push(c)),c.px=r.scaleAt(a,o)*d*8,c.have=s?.tex?s.size:null,this.wantCx[m]=n,this.wantCy[m]=e,this.wantView[m]=n*8<t.x1&&n*8+8>t.x0&&e*8<t.y1&&e*8+8>t.y0,m++}let h=S_(this.wants,this.chunkBudget(),this.chunkQ,.8,this.sizes,m);this.chunkQ=h.q;let g=!0;for(let e=0;e<m;e++){let t=this.wantCx[e],r=this.wantCy[e],a=r*i+t,o=h.sizes[e],s=this.wantView[e],c=this.chunks.get(a);if(!c){let e=this.groundMaterial(this.blank);e.uniforms.uOrigin.value.set(t*8,r*8),e.uniforms.uSize.value.set(8,8);let n=new Of(this.unitGeo,e);n.position.set(t*8,0,r*8),n.scale.set(8,1,8),n.renderOrder=-5,n.frustumCulled=!1,n.visible=!1,this.scene.add(n),c={mesh:n,mat:e,tex:null,size:0,used:this.tick},this.chunks.set(a,c)}if(c.used=this.tick,c.size!==o||!c.tex){let e=this.store.chunk(`g|${t},${r}@${o}`,t,r,o,()=>mt(n,t,r,`exg${t}x${r}`),s);if(e&&e.width>0){c.tex&&this.retired.push(c.tex);let t=new zf(e);t.colorSpace=``,t.flipY=!1,t.generateMipmaps=!0,t.minFilter=qs,t.magFilter=Gs,t.wrapS=t.wrapT=Bs,t.anisotropy=Math.min(8,this.gl?.capabilities.getMaxAnisotropy()??1),c.tex=t,c.size=o,c.mat.uniforms.map.value=t,this.changed=!0}}c.tex&&c.size===o&&this.done.add(a),c.mesh.visible=!!c.tex,s&&!c.tex&&(g=!1,this.missing++)}this.regionMesh.visible=!g}afterRender(){for(let e of this.retired)e.dispose();this.retired.length=0,this.store.dropChunks(this.keepChunk),this.done.clear()}chunkSweep(){for(let[e,t]of this.chunks)t.used!==this.tick&&(this.scene.remove(t.mesh),t.tex?.dispose(),t.mat.dispose(),this.chunks.delete(e))}dropSheet(e){e.tex.dispose();let t=this.sheetUniforms[e.k];t&&t.value===e.tex&&(t.value=this.blank)}rebuildTextures(){for(let e of this.sheetUniforms)e.value=this.blank;this.sheets.clear(),this.store.dropSprites();for(let e of this.chunks.values())e.tex=null,e.size=0,e.mat.uniforms.map.value=this.blank,e.mesh.visible=!1;this.retired.length=0,this.done.clear(),this.store.dropChunks(()=>!1),this.blank.needsUpdate=!0,this.regionTex&&(this.regionTex.needsUpdate=!0)}overlayDraw(e,t,n){let r=this.og;if(!(e.inCave||e.lens!==null||e.ride!==null)||!r){this.overlayOn&&(this.overlayOn=!1,this.overlay.width=this.overlay.height=1,this.overlay.style.display=`none`);return}this.overlayOn||(this.overlayOn=!0,this.overlay.style.display=`block`),this.sizeOverlay(),r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,this.overlay.width,this.overlay.height),r.setTransform(n,0,0,n,0,0),e.lens!==null&&this.lens(r,e,e.lens,t,n),e.inCave&&this.cave(r,e),e.ride!==null&&this.ride(r,e,e.ride,t,n)}blit(e,t,n,r,i,a,o,s=1){let c=n.cells*a*s/n.h,l=r-(o?n.w-n.ax:n.ax)*c,u=i-n.ay*c,d=n.w*c,f=n.h*c;o?(e.save(),e.translate(l+d,u),e.scale(-1,1),e.drawImage(t,0,0,t.width,t.height,0,0,d,f),e.restore()):e.drawImage(t,0,0,t.width,t.height,l,u,d,f)}pictureOf(e,t,n,r,i){let a=L_(e,t,n,r,this.view.zoom,i);return this.store.picture(a.key,a.w,a.h,()=>e.svg(`ex${(t.length*7919+a.h)%1e5}`))}lens(e,t,n,r,i){let a=t.world.map.things[n];if(!a)return;let o=this.view,s=t.thing(n),c=_[a.kind],{sp:l,key:u}=_s(a.kind,0,a.variant,!1),d=o.scaleAt(s.x,s.y),f=c.layer===`stand`?l.cells/2:0,p=o.toScreen(s.x,s.y-f*o.sinP,f*o.cosP+R_(c.layer)),m=p.x,h=p.y-os*.6*d,g=os*d;e.save(),e.beginPath(),e.arc(m,h,g,0,Math.PI*2),e.fillStyle=`rgba(255, 253, 244, 0.96)`,e.fill(),e.clip();let v=this.pictureOf(l,u,Math.max(r,d),i,4),y=(l.ay-l.h/2)*(l.cells*d*4)/l.h;v&&this.blit(e,v,l,m,h+y,d,s.flip,4),e.restore(),e.lineWidth=.14*d,e.strokeStyle=`#6b4a2b`,e.beginPath(),e.moveTo(m+g*.72,h+g*.72),e.lineTo(m+g*1.25,h+g*1.25),e.stroke(),e.lineWidth=.1*d,e.strokeStyle=`#1f1f1f`,e.beginPath(),e.arc(m,h,g,0,Math.PI*2),e.stroke()}cave(e,t){let n=this.view,r=n.scaleAt(t.hero.x,t.hero.y),i=n.toScreen(t.hero.x,t.hero.y-n.sinP,n.cosP),a=e.createRadialGradient(i.x,i.y,1.8*r,i.x,i.y,4.2*r);a.addColorStop(0,`rgba(14, 12, 24, 0)`),a.addColorStop(1,`rgba(14, 12, 24, 0.88)`),e.fillStyle=a,e.fillRect(0,0,t.w,t.h);let o=e.createRadialGradient(i.x,i.y,0,i.x,i.y,2.6*r);o.addColorStop(0,`rgba(255, 206, 110, 0.22)`),o.addColorStop(1,`rgba(255, 206, 110, 0)`),e.fillStyle=o,e.fillRect(i.x-2.6*r,i.y-2.6*r,5.2*r,5.2*r)}ride(e,t,n,r,i){if(this.reduced){e.fillStyle=`rgba(255, 255, 255, ${Math.sin(Math.PI*Math.min(1,Math.max(0,n))).toFixed(3)})`,e.fillRect(0,0,t.w,t.h);return}e.fillStyle=`rgba(255, 255, 255, ${(Math.sin(Math.PI*Math.min(1,Math.max(0,n)))*.35).toFixed(3)})`,e.fillRect(0,0,t.w,t.h);let{sp:a,key:o}=_s(`bus`,0,void 0,!1),s=t.cell,c=Pv(a)*s,l=-c+(t.w+2*c)*n,u=this.pictureOf(a,o,Math.max(r,s),i,1);u&&this.blit(e,u,a,l,t.h*.62,s,!1)}stats(){let e=0;e+=this.sheets.size*C_(Ds,Os,!0);let t=0;for(let n of this.chunks.values())n.tex&&(e+=C_(n.size,n.size,!0),t++);this.regionTex&&(e+=C_(this.regionTex.image.width,this.regionTex.image.height,!0));let n=Math.round(this.size.w*this.size.dpr)*Math.round(this.size.h*this.size.dpr)*12+this.overlay.width*this.overlay.height*4,r=this.gl?.info.render;return{calls:r?.calls??0,triangles:r?.triangles??0,instances:this.instances,sheets:this.sheets.size,chunks:t,textureBytes:e,frameBytes:n,gpuBytes:e+n,lost:this.lostNow,seeThrough:[...this.veils.values()].filter(e=>e.a<.99).length,drawn:{...this.drawn}}}free(){if(!this.freed){this.freed=!0;for(let e of this.sheets.values())this.dropSheet(e);this.sheets.clear();for(let e of[this.upright,this.flat,this.ghost,this.top,this.decals,this.sparks])this.scene.remove(e.mesh),e.geo.dispose(),e.mesh.material.dispose();for(let e of this.chunks.values())this.scene.remove(e.mesh),e.tex?.dispose(),e.mat.dispose();this.chunks.clear();for(let e of this.retired)e.dispose();this.retired.length=0,this.scene.remove(this.regionMesh),this.regionMat.dispose(),this.regionTex?.dispose(),this.regionTex=null,this.unitGeo.dispose(),this.blank.dispose(),this.rasters.clear(),this.items=[],this.order.length=0,this.decalPool=[],this.sparkPool=[],this.wants=[],this.canvas.removeEventListener(`webglcontextlost`,this.onLost,!1),this.canvas.removeEventListener(`webglcontextrestored`,this.onRestored,!1),this.gl?.forceContextLoss(),this.gl?.dispose(),this.gl=null,this.canvas.width=this.canvas.height=0,this.overlay.width=this.overlay.height=0,this.el.remove()}}},Iv=class{kind=`3d`;zoomMin=w_;zoomMax=T_;el;r;dpr=1;constructor(e){this.r=e,this.el=e.el,e.canvas.classList.add(`ex-world-canvas`),e.canvas.setAttribute(`aria-label`,`The world`)}get lost(){return this.r.lost}place(e,t,n,r,i,a,o){this.dpr=o,this.r.view.set(e,t,n,r,i,a)}toScreen(e,t,n=0){return this.r.view.toScreen(e,t,n)}toGround(e,t){let n=this.r.view;return n.toGround(e,t)??{x:n.fx,y:n.fy}}box(e,t,n,r=!1){return this.r.view.spriteBox(e,t,n,{flip:r})}layerBox(e,t,n,r,i){return this.r.view.layerBox(e,t,n,r,i)}rasterKey(e,t){return this.r.rasterKeyOf(e,t,this.r.view.cell,this.dpr)}clamp(e,t,n){return this.r.view.clampFocus(e,t,n)}visible(){return this.r.view.visibleRect()}draw(e,t){this.r.draw({...e,zoom:t})}pixels(){return this.r.canvas.width*this.r.canvas.height}stats(){let e=this.r.stats();return{...e,textureMB:Math.round(e.textureBytes/1e6*10)/10,gpuMB:Math.round(e.gpuBytes/1e6*10)/10}}veiled(e){return this.r.veiledThing(e)}faded(){return this.r.faded()}waiting(){return this.r.waiting}watch(e){this.r.onChange=e}free(){this.r.free()}},Lv=class{kind=`2d`;zoomMin=1;zoomMax=1;lost=!1;el;canvas;g;r;camX=0;camY=0;w=1;h=1;cell=64;dpr=1;constructor(t,n){this.canvas=e(`canvas`,{class:`ex-world-canvas`,"aria-label":`The world`}),this.g=this.canvas.getContext(`2d`),this.el=e(`div`,{class:`ex-world2d`},this.canvas),this.el.style.cssText=`position:absolute;inset:0;overflow:hidden;`,this.r=new bs(t,n)}place(e,t,n,r,i,a,o){this.camX=e,this.camY=t,this.cell=a,this.dpr=o,(this.w!==r||this.h!==i||this.canvas.width!==Math.max(1,Math.round(r*o)))&&(this.w=r,this.h=i,this.canvas.width=Math.max(1,Math.round(r*o)),this.canvas.height=Math.max(1,Math.round(i*o)))}toScreen(e,t){return{x:(e-this.camX)*this.cell+this.w/2,y:(t-this.camY)*this.cell+this.h/2}}toGround(e,t){return{x:this.camX+(e-this.w/2)/this.cell,y:this.camY+(t-this.h/2)/this.cell}}box(e,t,n,r=!1){let i=this.toScreen(t,n);return us(e,i.x,i.y,this.cell,r)}layerBox(e,t,n,r,i){return this.box(e,t,n,i)}rasterKey(e,t){return ds(e,t,this.cell,this.dpr).key}clamp(e,t,n){return Qi(e,this.w/this.cell,this.h/this.cell,t,n)}visible(){let e=this.toGround(0,0),t=this.toGround(this.w,this.h);return{x0:e.x,y0:e.y,x1:t.x,y1:t.y}}draw(e){this.g&&this.r.draw(this.g,e)}pixels(){return this.canvas.width*this.canvas.height}stats(){return{}}veiled(){return!1}faded(){return[]}waiting(){return 0}watch(){}free(){this.r.free(),this.canvas.width=this.canvas.height=0,this.el.remove()}};function Rv(e,t,n){if(n===`3d`){let n=new Fv(e,t);if(n.webgl)return new Iv(n);n.free()}return new Lv(e,t)}var zv=2e4,Bv=12e4,Vv=32,Hv=50,Uv=3e3,Wv=3,Gv=1200,Kv=2500,qv=2500,Jv=6e4,Yv=1.2,Xv=.4,Zv=5e3,Qv=34,$v=3e3,ey=4,ty=.25,ny=15,ry=.9,iy=[3,6],ay=40,oy=1300,sy=1.2,cy=.35,ly=70*Math.PI/180,uy=3e3,dy=350,fy=.35,py=40,my=.9,hy=.6,gy=.22,_y=3.3,vy=.45,yy=3.2,by=.8,xy=6,Sy=1600,Cy=220,wy=.5,Ty=1.2,Ey=1,Dy=30,Oy=2,ky=3,Ay=le+.4,jy=.005,My=.0025,Ny=.55,Py=.15,Fy=.45,Iy=2.2,Ly=.9,Ry=[],zy=[],By=1e4,Vy=2e4,Hy=3e4,Uy=(e,t)=>t===1?e:{...e,cells:e.cells*t},Wy=e=>e.w*e.cells/e.h,Gy={deep:`swim`,rock:`boots`,cave:`lantern`},Ky=[`swim`,`boots`,`lantern`],$=e=>Math.round(e*100)/100,qy=()=>W(`gift|0`,()=>Ma(0)),Jy=new Map;function Yy(e){let t=e.things[0]?_[e.things[0]].pick:void 0;if(!t)return null;let n=Jy.get(t);return n||(n=a(ut(t).svg(`exk-${t}`)),Jy.set(t,n)),n}function Xy(e){let t=6221086^Math.floor(e.createdAt)>>>0;return t=Math.imul(t^t>>>16,73244475)>>>0,t}var Zy=e=>JSON.stringify([e.look,{...e.worn,pet:void 0,trail:void 0}]),Qy=e=>e.worn.pet?e.worn.pet.slice(4):null,$y=e=>e.worn.trail?e.worn.trail.slice(6):null,eb=()=>{try{return v&&new URLSearchParams(location.search).has(`explore2d`)}catch{return!1}};function tb(t,n,a,o){let c=a.map,l=t.reduced,d=new Rs,f=Rv(d,l,eb()?`2d`:`3d`);f.watch(()=>tr(!1));let p=e(`div`,{class:`ex-stage`},f.el);p.style.cssText=`position:absolute;inset:0;touch-action:none;`;let m=new ya({reduced:l,open:e=>Xi(e),mission:()=>Si()}),g=new ba({lang:t.lang,reduced:l,ride:()=>t.open(`map`,{bus:!0}),again:()=>yi()}),v=new Pa({reduced:l,pick:e=>Yi(e)}),b=new Cs(t,{start:xa,end:Sa,can:()=>!Ke&&!Ze&&!Ht&&!On()}),x=new Zo({lang:t.lang,reduced:l}),S=e(`div`,{class:`ex-world${l?` reduced`:``}`},p,m.el,g.el,b.el,m.fx,v.el,x.el);Ot(a,t.hero().opened??[]),n.append(S);let C=()=>c.doors??Ry,w=null,T=e=>{let t=C();return(!w||w.of!==t||w.n!==t.length)&&(w={of:t,n:t.length,by:new Map(t.map((e,t)=>[e.id,t]))}),w.by.get(e)??-1},O=e=>{let t=e.door?C()[T(e.door)]:void 0;return t&&t.behind!==`yard`?t:null},k=(e,t)=>{let n=O(t);return!n||Mt(e,n.id)},A=()=>c.chests??zy,j=()=>es(C(),c.w,c.h),ee=()=>es(A(),c.w,c.h),N=t.hero(),P={x:N.at.x,y:N.at.y,view:N.at.view,flip:N.at.flip,moving:!1,path:[],walked:0};if(!je(a,P.x,P.y,N.powers)){let e=Xe(a,P.x,P.y,ke(N.powers),6);e&&(P={...P,x:e.x,y:e.y})}let ne=dn(a,Xy(N)),ie=l?a.map.things.map((e,t)=>{let n=yn(ne,t);return{x:n.x,y:n.y,flip:n.flip}}):[],se=new Map,de=l?new Qo(ie,c.w,c.h):null,fe=(e,t,n,r)=>{if(!de)return gn(ne,e,t,n,r);let i=new Set(de.near(e,t,n,r));for(let[a,o]of se)o.x>=e&&o.x<=n&&o.y>=t&&o.y<=r&&i.add(a);return[...i]},pe=M_(P),ge=1,_e=1,ye={x:0,y:0},F=null,I=new Map,Te=null,z=0,B=0,Ie=0,Re=1,Be=1,He=t.ptPerCm()*1,Ge=null,Ke=!1,Ze=!1,et=0,nt=0,it=0,ct=performance.now(),lt=!1,ut=1,dt={frames:0,long:0,worst:0,sum:0,work:0},ft=null,mt=!1,ht=0,gt=null,yt=null,bt=0,Tt=null,Dt=[],kt=Xv,Nt=0,Lt=[{x:P.x-Yv,y:P.y},{x:P.x,y:P.y}],Rt={x:P.x-Yv,y:P.y,view:`front`,flip:!1,walked:0,moving:!1},zt=new Map,Bt=new Map,Vt=null,Ht=null,Ut=new Map,Wt=Qe(a,P.x,P.y),Gt=new Map,Kt=-1,qt=null,Jt=new Set,Yt=null,Xt=null,Zt=!1,Qt=Zy(N),$t=ke(N.powers),en=new Set,tn=!1,nn=N.mission?.giver??null,rn=!1,an=!1,on=0,sn=0,cn=-1,ln=[],fn=[],pn=[],mn=[],hn=[],vn=0,xn=()=>1+(Math.random()*2-1)*ty,Sn=0,Cn=320*xn(),wn=0,Tn=140*xn(),En=0,Dn=null,On=()=>v.open||x.isOpen,kn=null,jn=null,Mn=null,Nn=new Map,Pn=``,Fn=null,In=0,Ln=0,Rn=null;t.listen(S,`pointerdown`,()=>tr(),{capture:!0});let zn=me(p,{can:()=>!Ke&&!Ze&&!Ht&&!On()&&!Te,at:(e,t)=>{let n=p.getBoundingClientRect(),r=e-n.left,i=t-n.top;return{px:r,py:i,at:Un(r,i),hit:mi(r,i)}},tap:e=>si(e),listen:(e,n,r)=>t.listen(e,n,r)}),V=()=>t.hero(),H=()=>V().powers,U=()=>Me(H()),Bn=()=>performance.now(),Vn=(e,t)=>f.toScreen(e,t),Hn=e=>{let t=yn(ne,e);if(!l)return t;let n=se.get(e)??ie[e];return n?{...t,x:n.x,y:n.y,flip:n.flip}:t},Un=(e,t)=>f.toGround(e,t),Wn=()=>f.place(pe.x,pe.y,ge,B,Ie,He,Re),Gn=()=>{let e=M_(P);return f.clamp({x:e.x+ye.x,y:e.y+ye.y},c.w,c.h)};function Kn(){return!Ke&&!Ze&&B>0&&Ie>0}function qn(){let e=b.vector;if(!e||f.kind===`2d`)return e;let t=Math.hypot(e.x,e.y);if(t<=0)return e;let n=f.toScreen(P.x,P.y),r=f.toGround(n.x,n.y),i=f.toGround(n.x+e.x/t*40,n.y+e.y/t*40),a=i.x-r.x,o=i.y-r.y,s=Math.hypot(a,o);return s>0?{x:a/s*t,y:o/s*t}:e}function Jn(e){if(ge=f.kind===`3d`?Math.abs(Math.log(ge/_e))<.001?_e:j_(ge,_e,e):_e=1,P.moving||b.active){F=null;let t=Math.exp(-Math.max(0,e)/350);ye=Math.hypot(ye.x,ye.y)*t<.01?{x:0,y:0}:{x:ye.x*t,y:ye.y*t}}if(Wn(),F){let e=f.toGround(F.c.x,F.c.y);pe={x:pe.x+F.g.x-e.x,y:pe.y+F.g.y-e.y},Wn();let t=M_(P),n=f.visible(),r=(n.x1-n.x0)/2*fy,i=(n.y1-n.y0)/2*fy;ye={x:Math.max(-r,Math.min(r,pe.x-t.x)),y:Math.max(-i,Math.min(i,pe.y-t.y))},pe=Gn(),!Te&&Math.abs(Math.log(ge/_e))<.002&&(F=null)}else pe=$i(pe,Gn(),e);Wn()}function Yn(e){if(e.isPrimary&&I.clear(),I.set(e.pointerId,{x:e.clientX,y:e.clientY}),I.size<2||Te||f.kind===`2d`||Ke||Ze||Ht||On())return;zn.release();let[n,r]=[...I.values()];Te={d0:Math.max(8,Math.hypot(n.x-r.x,n.y-r.y)),z0:_e},F=null,Xn(),t.log(`explore:zoom`,{phase:`start`,zoom:$(ge)}),tr()}function Xn(){let[e,t]=[...I.values()],n=p.getBoundingClientRect(),r={x:(e.x+t.x)/2-n.left,y:(e.y+t.y)/2-n.top};F={g:F?F.g:f.toGround(r.x,r.y),c:r}}function Zn(e){if(!I.has(e.pointerId)||(I.set(e.pointerId,{x:e.clientX,y:e.clientY}),!Te||I.size<2))return;let[t,n]=[...I.values()],r=Math.hypot(t.x-n.x,t.y-n.y);_e=Math.max(f.zoomMin,Math.min(f.zoomMax,Te.z0*(r/Te.d0))),Xn(),tr()}function Qn(e){!I.delete(e.pointerId)||!Te||I.size>=2||(Te=null,t.log(`explore:zoom`,{phase:`end`,zoom:$(_e)}),tr())}t.listen(p,`pointerdown`,e=>Yn(e)),t.listen(p,`pointermove`,e=>Zn(e)),t.listen(p,`pointerup`,e=>Qn(e)),t.listen(p,`pointercancel`,e=>Qn(e)),t.listen(p,`lostpointercapture`,e=>Qn(e)),t.listen(window,`pointerup`,e=>Qn(e)),t.listen(window,`pointercancel`,e=>Qn(e));function $n(e,n){f.free(),f=Rv(d,l,e),f.watch(()=>tr(!1)),p.prepend(f.el),ge=_e=1,ye={x:0,y:0},F=null,Te=null,z=0,t.log(`explore:renderer`,{kind:f.kind,why:n}),Wn(),pe=Gn(),tr(!1)}let er=!1;function tr(e=!0){e&&(ct=Bn()),!et&&!er&&Kn()&&(et=requestAnimationFrame(nr))}function nr(e){et=0,er=!0;let t=performance.now();try{rr(e)}finally{er=!1,dt.work=Math.max(dt.work,performance.now()-t)}}function rr(e){if(!Kn())return;if(f.lost){if(z||=e,e-z>3e3)$n(`2d`,`lost`);else{et=requestAnimationFrame(nr);return}}else z=0;let t=e-ct;if(t>2e4&&it&&e-it<32){et=requestAnimationFrame(nr);return}if(nt){let t=e-nt;dt.frames++,dt.sum+=t,t>34&&dt.long++,dt.worst=Math.max(dt.worst,t)}let n=nt?Math.min(50,Math.max(0,e-nt)):16;nt=e,it=e,d.frame(),cr(n*ut,e),Nr(e),rn||ar(e),!an&&(ir()||e-on>2500)&&(an=!0,o.ready()),sr();let r=!an||P.moving||b.active||!!Ht||!!Te||!!F||ge!==_e||d.pending>0||m.busy||!!yt||ln.some(e=>e.opened!==null)||hn.some(e=>e.gone!==null)||fn.some(e=>e.moving||e.gone!==null)||mn.some(t=>e/1e3-t.t0<.9);t<12e4||r?et=requestAnimationFrame(nr):nt=0}function ir(){return d.pendingInView===0&&f.waiting()===0}function ar(e){rn=!0,on=e,sn=Math.round(performance.now()-o.t0),t.later(0,()=>{if(Ze)return;let e=performance.now();xe(a,H()),cn=Math.round(performance.now()-e)})}let or=0;function sr(){!or&&d.pending&&(or=window.setTimeout(()=>{or=0,Ze||d.pump()},0))}function cr(e,t){let n=e/1e3,r=V();if(b.active&&!P.moving&&b.quietFor(Bn())>3e3&&b.release(),Ht)Er(t);else{let e=P;P=An(a,P,n,r.powers,qn()),P.moving&&(ct=t);let i=P.walked-e.walked;i>0&&ur(i,t),ft&&!P.path.length&&!P.moving&&!b.active?Hr():tn&&!P.moving&&!P.path.length&&!ft&&!b.active&&va(),tn=P.moving}if(!lt){let e=_n(a,ne,n,P,r.powers);ne=e.life;for(let n of e.events)Ar(n,t)}for(lr(t),Sr(n),Cr(n,t/1e3);Dt.length&&t/1e3-Dt[0].t0>.9;)Dt.shift();Jn(e),Yt&&Math.hypot(P.x-Yt.x,P.y-Yt.y)>3&&Ti();for(let[e,n]of Bt)t>n&&(Bt.delete(e),fa())}function lr(e){let t=e/1e3;for(let n=ln.length-1;n>=0;n--){let r=ln[n];(r.opened===null&&Math.hypot(r.x-P.x,r.y-P.y)>40||(r.opened===null?e-r.bornMs>181e3:t-r.opened>.9))&&ln.splice(n,1)}for(let e=hn.length-1;e>=0;e--){let n=hn[e];n.gone===null&&Math.hypot(n.x-P.x,n.y-P.y)>40&&(n.gone=t),n.gone!==null&&t-n.gone>1.2&&hn.splice(e,1)}}function ur(e,n){e>0&&!Ht&&pr(e,n);let r=Lt[Lt.length-1];Math.hypot(P.x-r.x,P.y-r.y)>.08&&(Lt.push({x:P.x,y:P.y}),Lt.length>220&&Lt.shift()),$y(V())&&!l&&Ne(a,P.x,P.y)!==`deep`&&(kt-=e,kt<=0&&(kt=Xv,Dt.push({x:P.x,y:P.y,t0:n/1e3,frame:Nt++})));let i=Qe(a,P.x,P.y);i!==Wt&&dr(i,n);for(let e of c.stops){let n=V();n.stops.includes(e.id)||Math.hypot(e.x-P.x,e.y-P.y)>2||t.update(jt(n,e.id),`stop`)}for(let e of pn)!e.taken&&Math.hypot(e.x-P.x,e.y-P.y)<=.9&&Li(e.spot);e>0&&Oi();let o=Math.floor(P.y/8)*1e3+Math.floor(P.x/8);if(o!==Kt){Kt=o;let e=V(),n=Pe(e,a,P.x,P.y);n!==e&&t.update(n,`seen`)}}function dr(e,n){if(Wt=e,e===`home`)return;fr(e);let r=Gt.get(e);r!==void 0&&n-r<6e4||(Gt.set(e,n),t.log(`explore:place`,{place:e}),!mt&&!On()&&_i([`place-${e}`]))}function fr(e){if(!E.includes(e))return;let n=[];for(let t of Object.values(_))t.place===e&&n.push(`about-${t.id}`);for(let t of he)te(t.giver)===e&&n.push(`mission-${t.id}`);r.preloadClips(n.map(e=>At(t.lang,e)))}function pr(e,t){En+=e,Sn+=e,wn+=e,Sn>=Cn&&(ln.filter(e=>e.opened===null).length>=1||yr(t)?(Sn=0,Cn=320*xn()):Cn=Sn+15),wn>=Tn&&(xr(t)?(wn=0,Tn=140*xn()):Tn=wn+15)}function mr(e,t,n){for(let r of fe(e-n-1,t-n-1,e+n+1,t+n+1)){let i=Hn(r);if(Math.hypot(i.x-e,i.y-t)<n)return!1}for(let r of es(c.people,c.w,c.h).near(e-2,t-2,e+2,t+2)){let i=c.people[r];if(Math.hypot(i.x-e,i.y-t)<n+.4)return!1}for(let r of ln)if(Math.hypot(r.x-e,r.y-t)<n+.5)return!1;for(let r of hn)if(Math.hypot(r.x-e,r.y-t)<n+.5)return!1;return!0}function hr(e,t,n,r){let a=f.box(n,e,t),o=a.w*a.h,s=0,l=(e,t,n,r=!1)=>{let i=f.box(e,t,n,r),o=Math.min(a.l+a.w,i.l+i.w)-Math.max(a.l,i.l),c=Math.min(a.t+a.h,i.t+i.h)-Math.max(a.t,i.t);o>0&&c>0&&(s+=o*c)},u=e=>r||e>t;for(let n of es(c.structures,c.w,c.h).near(e-6,t-1,e+6,t+10)){let e=c.structures[n];if(i[e.id].layer===`ground`||!u(e.y))continue;let t=ms(c,e);l(W(`s|${e.id}|0|${t}`,()=>St(e.id,0,t)),e.x,e.y)}for(let n of fe(e-4,t-1,e+4,t+8)){let e=c.things[n];if(_[e.kind].layer!==`stand`||!Ue(_[e.kind],H()))continue;let t=Hn(n);!t.hidden&&u(t.y)&&l(_s(e.kind,0,e.variant,!1).sp,t.x,t.y,t.flip)}for(let n of es(c.people,c.w,c.h).near(e-2,t-1,e+2,t+4)){let e=c.people[n];u(e.y)&&l(W(`p|${e.id}|0`,()=>re(e.id,0)),e.x,e.y)}return s>o*cy}function gr(){let e=Lt[Lt.length-1],t=Lt[Math.max(0,Lt.length-8)],n=e.x-t.x,r=e.y-t.y;return Math.hypot(n,r)>.2?Math.atan2(r,n):null}function _r(e,t,n){let r=gr();for(let i=0;i<40;i++){let a=r!==null&&i<24?r+(Math.random()*2-1)*ly:Math.random()*Math.PI*2,o=e+Math.random()*Math.max(0,t-e),s=Math.round((P.x+Math.cos(a)*o)*100)/100,l=Math.round((P.y+Math.sin(a)*o)*100)/100;if(!(s<1||l<1||s>c.w-1||l>c.h-1)&&n(s,l))return{x:s,y:l}}return null}function vr(e){let t=br(a,P,e,H());if(!t)return!1;let n=t[t.length-1]??P;return Math.hypot(n.x-e.x,n.y-e.y)<.35}function yr(e){let n=H(),r=_r(4,Math.max(4.5,U()-.5),(e,t)=>je(a,e,t,n)&&mr(e,t,.9)&&!hr(e,t,qy(),!1)&&vr({x:e,y:t}));if(!r)return!1;let i=++vn;return ln.push({id:i,x:r.x,y:r.y,born:e/1e3,bornMs:e,opened:null}),t.log(`explore:gift`,{phase:`show`}),hi(`ui-gift`,()=>ln.some(e=>e.id===i&&e.opened===null)),tr(!1),!0}function xr(e){let n=V(),r=Ye(n,a,P.x,P.y,Math.floor(Math.random()*4294967296));if(!r)return!0;let i=_[r],o=Oe(i),s=i.layer===`water`||o.every(e=>e===`shallow`||e===`deep`),c=_r(iy[0],Math.min(iy[1],U()),(e,t)=>!o.includes(Ne(a,e,t))||!mr(e,t,.8)||!(s||je(a,e,t,n.powers))?!1:!hr(e,t,_s(r,0,void 0,!1).sp,i.layer===`ground`||i.layer===`water`));if(!c)return!1;let l=i.variants?i.variants[Math.floor(Math.random()*i.variants.length)]:void 0,u=++vn;return hn.push({id:u,drop:n.drops,kind:r,...l?{variant:l}:{},x:c.x,y:c.y,born:e/1e3,gone:null,flip:Math.random()<.5}),t.update({...n,drops:n.drops+1},`drop`),t.log(`explore:rare`,{thing:r}),hi(`ui-rare`,()=>hn.some(e=>e.id===u&&e.gone===null)),tr(!1),!0}function Sr(e){if(!Qy(V()))return;let t=ta(Lt,1.2)??{x:P.x-1.2,y:P.y},n=1-Math.exp(-e/.12),r=Rt.x+(t.x-Rt.x)*n,i=Rt.y+(t.y-Rt.y)*n,a=r-Rt.x,o=i-Rt.y,s=Math.hypot(a,o),c=s>.002;Rt={x:r,y:i,walked:Rt.walked+s,moving:c,view:c?-o>Math.abs(a)*1.2?`back`:`front`:Rt.view,flip:c&&Math.abs(a)>s*.2?a<0:Rt.flip}}function Cr(e,t){for(let n=fn.length-1;n>=0;n--){let r=fn[n];if(r.gone!==null){t-r.gone>.8&&fn.splice(n,1);continue}let i={x:r.hx,y:r.hy};r.home?i=r.home:r.slot>=0&&(i=Fi(r.slot));let a=i.x-r.x,o=i.y-r.y,s=Math.hypot(a,o),c=r.slot>=0&&!r.home?s*(1-Math.exp(-e/.14)):s,l=Math.min(c,(r.home?yy:8)*e);l>.002&&s>0?(r.x+=a/s*l,r.y+=o/s*l,r.walked+=l,r.moving=!0,Math.abs(a)>s*.2&&(r.flip=a<0)):r.moving=!1,r.home&&s<.3&&(r.gone=t)}}function Tr(e,t){if(l)return 0;if(e.moving)return Math.abs(Math.sin(e.walked/.5*Math.PI))*gy;if(e.slot>=0)return 0;let n=(t+e.seed)%_y;return n<.45?Math.sin(n/vy*Math.PI)*gy:0}function Er(e){let n=Ht,r=(e-n.t0)/Gv;r>=.5&&!n.moved&&(n.moved=!0,Dr(n.at)),n.moved&&r>=.5&&(n.held||=e,e-n.held<2500&&(n.frames++<2||!ir())&&(n.t0=e-Gv/2,r=.5)),r>=1&&(Ht=null,t.update(jt(V(),n.to),`stop`),t.log(`explore:arrive`,{x:$(P.x),y:$(P.y)}),va())}function Dr(e){let t=Xe(a,e.x,e.y,ke(H()),6)??e;P={...P,x:t.x,y:t.y,path:[],moving:!1},ft=null,Or(),kr(),Dt.length=0,ye={x:0,y:0},F=null,Wn(),pe=Gn(),Wn(),Wt=Qe(a,t.x,t.y),Kt=-1,ur(0,Bn())}function Or(){let{x:e,y:t}=P,n=H(),r=Pi(5),i=P.flip?1:-1,o={dx:i,dy:0,run:0};for(let[s,c]of[[i,0],[0,-1],[0,1],[-i,0]]){let i=0;for(;i<r&&je(a,e+s*(i+.5),t+c*(i+.5),n);)i+=wy;if(i>o.run&&(o={dx:s,dy:c,run:i}),i>=r)break}let s=Math.max(Yv,o.run);Lt.length=0,Lt.push({x:e+o.dx*s,y:t+o.dy*s},{x:e,y:t});let c=ta(Lt,1.2)??Lt[0];Rt={...Rt,x:c.x,y:c.y,moving:!1}}function kr(){for(let e of fn){if(e.slot<0||e.home||e.gone!==null)continue;let t=Fi(e.slot);e.x=t.x,e.y=t.y,e.moving=!1}}function Ar(e,n){if(e.kind===`flee`){if(t.log(`explore:flee`,{thing:e.thing,i:e.i}),l){let t=un(ne,e.i);se.set(e.i,{x:t.hx,y:t.hy,flip:t.flip}),Ut.set(e.i,n/1e3)}ft&&ft.kind===`thing`&&ft.i===e.i&&(ft=null,P={...P,path:[]},_i([`ui-flew-away`]))}}let jr=null,Mr=new Set;function Nr(e){let t=V();jr!==t&&(jr=t,Mr=new Set(t.found));let n={world:a,life:ne,powers:t.powers,found:Mr,w:B,h:Ie,cell:He,dpr:Re,camX:pe.x,camY:pe.y,t:e/1e3,sight:U(),inCave:Ne(a,P.x,P.y)===`cave`,hero:{x:P.x,y:P.y,view:P.view,flip:P.flip,moving:P.moving,walked:P.walked,key:Qt,sprite:(e,n,r)=>s(t.look,t.worn,e,n,r),look:t.look,swim:Ne(a,P.x,P.y)===`deep`,hidden:!!Ht&&(e-Ht.t0)/1200>.25&&(e-Ht.t0)/1200<.75,blink:e/1e3%4.1<.15},pet:Qy(t)?{name:Qy(t),x:Rt.x,y:Rt.y,view:Rt.view,flip:Rt.flip,frame:Rt.moving&&!l?1+Math.floor(Rt.walked/.35)%2:0}:null,particles:Dt,trail:$y(t),footprints:yt,footT0:bt,ring:gt,marks:zt,lens:Vt,ride:Ht?Math.min(1,(e-Ht.t0)/Gv):null,fades:Ut,thing:Hn,near:fe,groundScale:Be,gifts:ln.map(t=>({x:t.x,y:t.y,born:t.born,opened:t.opened,alpha:Br(t,e)})),drops:hn.map(t=>({kind:t.kind,...t.variant?{variant:t.variant}:{},x:t.x,y:t.y,born:t.born,flip:t.flip,alpha:Vr(t,e/1e3)})),props:zr(t,e/1e3),bursts:mn};f.draw(n,ge)}function Pr(e,t){let n=`door|${e.kind}|${+!!t}`;return{key:n,sp:W(n,()=>Ee(e.kind,t))}}function Fr(e,t=1){let n=t===1?`chest|${+!!e}`:`chest|${+!!e}|${t.toFixed(3)}`;return{key:n,sp:W(n,()=>Uy(Je(e),t))}}function Ir(e,t){let n=st(e,t.id),r=O(t);if(!r||r.y<t.y)return{...Fr(n),x:t.x,y:t.y,way:null};let i=Math.min(1,Ny*ue[r.kind].foot[0]/Wy(Fr(!1).sp));return{...Fr(n,Math.round(i*1e3)/1e3),x:t.x,y:r.y-Py,way:r}}function Lr(e){let t=`pk|${e}`;return{key:t,sp:W(t,()=>Et(e))}}function Rr(e,t){let n=Math.min(Ct-1,t),r=`fl|${e}|${n}`;return{key:r,sp:W(r,()=>ot(e,n))}}function zr(e,t){let n=[],r=f.visible(),i=r.x0-6,a=r.x1+6,o=r.y0-2,s=r.y1+8;for(let t of j().near(i,o,a,s)){let r=C()[t],{key:i,sp:a}=Pr(r,Mt(e,r.id));n.push({id:t,key:i,sprite:()=>a,x:r.x,y:r.y,sortY:r.y+jy,base:r})}for(let t of ee().near(i,o,a,s)){let r=A()[t];if(!k(e,r))continue;let i=Ir(e,r),a=i.way?{sortY:i.way.y+jy+My,base:i.way}:{};n.push({id:By+t,key:i.key,sprite:()=>i.sp,x:i.x,y:i.y,shadow:i.sp.cells,...a})}for(let e of pn){if(e.taken||e.x<i||e.x>a||e.y<o||e.y>s)continue;let{key:t,sp:r}=Lr(e.kind);n.push({id:Vy+e.spot,key:t,sprite:()=>r,x:e.x,y:e.y,shadow:.4,glint:1})}for(let e of fn){if(e.x<i||e.x>a||e.y<o||e.y>s)continue;let r=Tr(e,t),{key:c,sp:l}=Rr(e.kind,+(r>.04)),u=e.gone===null?1:Math.max(0,1-(t-e.gone)/by);n.push({id:Hy+e.id,key:c,sprite:()=>l,x:e.x,y:e.y,hop:r,flip:e.flip,alpha:u,shadow:.55,first:e.slot>=0})}return n}function Br(e,t){let n=t-e.bornMs,r=l?1:Math.min(1,n/400);return Math.max(0,Math.min(r,(oe+1e3-n)/1e3))}function Vr(e,t){let n=l?1:Math.min(1,(t-e.born)/.6);return e.gone===null?n:Math.max(0,Math.min(n,1-(t-e.gone)/sy))}function Hr(){let e=ft;ft=null,t.log(`explore:arrive`,{x:$(P.x),y:$(P.y)}),va(),e&&Ur(e)}function Ur(e){switch(e.kind){case`ground`:Ji();return;case`thing`:{let t=Hn(e.i);if(Math.hypot(t.x-P.x,t.y-P.y)>e.reach+.8&&e.tries<2){ai(e.i,e.tries+1);return}if(_[c.things[e.i].kind].needs===`binoculars`&&H().binoculars<=0){_i([`ui-flew-away`]);return}wi(e.i,ii(e.i));return}case`near`:{let t=Hn(e.i);Math.hypot(t.x-P.x,t.y-P.y)<=4.5?wi(e.i,ii(e.i)):Ji();return}case`blocked`:t.log(`explore:blocked`,{need:e.need}),_i([`ui-need-${e.need}`]);return;case`person`:Ei(e.k);return;case`door`:t.open(e.enter===`home`?`house`:`shop`);return;case`gift`:{let t=ln.find(t=>t.id===e.id&&t.opened===null);t&&Math.hypot(t.x-P.x,t.y-P.y)<=1.5?Zr(t):Ji();return}case`drop`:{let t=hn.find(t=>t.id===e.id&&t.gone===null);if(!t)return;let n=ni(t.kind);Math.hypot(t.x-P.x,t.y-P.y)<=n+.8?Qr(t,ri(t.kind)):Ji();return}case`lock`:{let t=C()[e.k];t&&!Mt(V(),t.id)&&Math.hypot(t.x-P.x,t.y-.5-P.y)<=1.2+ue[t.kind].foot[0]/2?Ui(t):Ji();return}case`chest`:{let t=A()[e.k];t&&Math.hypot(t.x-P.x,t.y-P.y)<=1.8?zi(t):Ji();return}case`pickup`:{let t=pn.find(t=>t.spot===e.k&&!t.taken);t&&Math.hypot(t.x-P.x,t.y-P.y)<=.9+.8?Li(t.spot):Ji();return}case`critter`:{let t=fn.find(t=>t.spot===e.k&&t.slot<0&&!t.home&&t.gone===null);t&&Math.hypot(t.x-P.x,t.y-P.y)<=U()+.5?Ri(t.spot):Ji();return}}}function Wr(e){let t=ia(e),n={x:e.x,y:e.y-1.6};return P.y>=e.y-.5?[t,n]:[n,t]}function Gr(e){let t=C()[e];if(Math.abs(P.x-t.x)<=ue[t.kind].foot[0]/2+1.2&&Math.abs(P.y-(t.y-.5))<=1.7){Ta(),Ui(t);return}for(let n of Wr(t)){let t=br(a,P,n,H()),r=t?.[t.length-1]??P;if(t&&Math.hypot(r.x-n.x,r.y-n.y)<.6){ei(t,{kind:`lock`,k:e},n);return}}let n=Wr(t)[0];ei(br(a,P,n,H())??[],{kind:`lock`,k:e},n)}function Kr(e){let t=A()[e];if(Math.hypot(t.x-P.x,t.y-P.y)<=1){Ta(),zi(t);return}let n=wr(a,P,t,1,H())??br(a,P,t,H());n&&!n.length?(Ta(),zi(t)):ei(n??[],{kind:`chest`,k:e},t)}function qr(e){if(Math.hypot(e.x-P.x,e.y-P.y)<=.9){Ta(),Li(e.spot);return}ei(br(a,P,e,H())??[],{kind:`pickup`,k:e.spot},e)}function Jr(e){if(Math.hypot(e.x-P.x,e.y-P.y)<=U()+.5){Ri(e.spot);return}ei(wr(a,P,e,1.6,H())??br(a,P,e,H())??[],{kind:`critter`,k:e.spot},e)}function Yr(e){if(Math.hypot(e.x-P.x,e.y-P.y)<=.9){Ta(),Zr(e);return}let t=wr(a,P,e,.9,H())??br(a,P,e,H());t&&!t.length?(Ta(),Zr(e)):ei(t??[],{kind:`gift`,id:e.id},e)}function Xr(e){let t=_[e.kind],n=H();if(t.needs===`binoculars`&&n.binoculars>0&&Math.hypot(e.x-P.x,e.y-P.y)<=U()+.5){Ta(),Qr(e,`binoculars`);return}let r=ni(e.kind),i=wr(a,P,e,r,n);if(i===null){let r=(t.needs&&t.needs!==`binoculars`&&t.needs!==`magnifier`&&n[t.needs]<=0?t.needs:null)??ti(e.x,e.y),i=br(a,P,e,n);r?ei(i??[],{kind:`blocked`,need:r},e):ei(i??[],{kind:`drop`,id:e.id},e);return}if(!i.length){Ta(),Qr(e,ri(e.kind));return}ei(i,{kind:`drop`,id:e.id},e)}function Zr(e){let n=V(),r=Fe(n,De(n,Math.floor(Math.random()*4294967296))),i=r.events.find(e=>e.kind===`gift`);if(!i||i.kind!==`gift`)return;e.opened=Bn()/1e3;let a=Vn(e.x,e.y-.75);t.sound(`pop`,2);let o=i.gift;o.kind===`coins`&&(Zt=!0),t.update(r.save,`gift`);for(let e of r.events)e.kind===`coins`&&t.log(`explore:coins`,{delta:e.delta,total:e.total});if(o.kind===`coins`){t.log(`explore:gift`,{phase:`open`,coins:o.coins});let e=oa(`coin`),n=Math.min(6,Math.max(1,Math.round(o.coins/5)));for(let t=0;t<n;t++)m.fly(e,{x:a.x+(t-n/2)*8,y:a.y},`coins`,380+t*90);t.later(1400+n*90,()=>{Zt=!1,m.setCoins(V().coins,!0)}),_i([`ui-gift-coins`])}else t.log(`explore:gift`,{phase:`open`,item:o.item}),m.present(xt(o.item),a,oy,ve.get(o.item)?.slot?`wardrobe`:`house`),_i([`ui-gift-item`]);tr()}function Qr(e,n){let r=V();nn=r.mission?.giver??nn;let i=L(r,a,e.kind,e.drop,e.variant),o=i.events.some(e=>e.kind===`found`&&e.first);t.log(`explore:explain`,{thing:e.kind,first:o,i:c.things.length+e.drop});let{sp:s}=_s(e.kind,0,e.variant,!1),l=f.layerBox(s,e.x,e.y,_[e.kind].layer,e.flip),u={x:l.l+l.w/2,y:l.t+l.h/2};o&&m.sparkle(u),Ci(i.save,`explain`,i.events,u);let d=i.events.find(e=>e.kind===`progress`);$r(e.kind,e.variant,o,n,d&&d.kind===`progress`?{got:d.got,n:d.n}:null),Vt=null,e.gone=Bn()/1e3+2;let p=o&&n?[`ui-${n}`,`about-${e.kind}`]:[`about-${e.kind}`];p.push(...Ni(i.events)),_i(p)}function $r(e,t,n,r,i){g.show({thing:e,...t?{variant:t}:{},first:n,ride:e===`bus-stop`,lens:r,tick:i}),Yt={x:P.x,y:P.y},Xt?.(),Xt=null}function ei(e,n,r){P={...P,path:e},ft=n;let i=e[e.length-1]??P,a=n.kind===`thing`||n.kind===`person`||n.kind===`door`||Math.hypot(i.x-r.x,i.y-r.y)<.35;t.log(`explore:walk`,{to:{x:$(r.x),y:$(r.y)},steps:e.length,reach:a}),tr()}function ti(e,t){let n=Gy[Ne(a,e,t)];return n&&H()[n]<=0?n:null}function ni(e){let t=_[e];return t.layer===`water`?4:le+Math.max(0,t.foot[0]/2-.3)}function ri(e){let t=_[e].needs;return t===`magnifier`?`magnifier`:t===`binoculars`?`binoculars`:null}function ii(e){return ri(c.things[e].kind)}function ai(e,t=0){let n=Hn(e),r=_[c.things[e].kind],i={x:n.x,y:n.y},o=ni(r.id),s=H(),l=wr(a,P,i,o,s);if(l===null){let t=(r.needs&&r.needs!==`binoculars`&&r.needs!==`magnifier`&&s[r.needs]<=0?r.needs:null)??ti(i.x,i.y),n=br(a,P,i,s);t?ei(n??[],{kind:`blocked`,need:t},i):n?ei(n,{kind:`near`,i:e},i):Ur({kind:`near`,i:e});return}if(!l.length){P={...P,path:[]},ft=null,Ur({kind:`thing`,i:e,reach:o,tries:t});return}ei(l,{kind:`thing`,i:e,reach:o,tries:t},i)}function oi(){zn.release(),I.clear(),Te&&(Te=null,F=null,t.log(`explore:zoom`,{phase:`end`,zoom:$(_e)}))}function si(e){if(Ke||Ze||Ht||On())return;tr(),Zi();let{at:n,hit:r}=e;g.open&&(r.what!==`thing`||g.shown!==c.things[r.i].kind)&&Ti();let i={x:$(n.x),y:$(n.y)};switch(r.what){case`thing`:{let e=c.things[r.i];t.log(`explore:tap`,{what:e.kind===`bus-stop`?`stop`:`thing`,id:e.kind,i:r.i,...i}),ci(r.i);return}case`person`:{t.log(`explore:tap`,{what:`person`,id:r.id,...i});let e=c.people[r.k],n=wr(a,P,e,le+.4,H());n&&!n.length?(P={...P,path:[]},ft=null,Ei(r.k)):ei(n??br(a,P,e,H())??[],{kind:`person`,k:r.k},e);return}case`gift`:{let e=ln.find(e=>e.id===r.id);t.log(`explore:tap`,{what:`thing`,id:`gift`,...i}),e&&Yr(e);return}case`drop`:{let e=hn.find(e=>e.id===r.id);if(!e)return;t.log(`explore:tap`,{what:`thing`,id:e.kind,i:c.things.length+e.drop,...i}),Xr(e);return}case`door`:t.log(`explore:tap`,{what:`door`,id:r.id,...i}),Gr(r.k);return;case`chest`:t.log(`explore:tap`,{what:`chest`,id:r.id,...i}),Kr(r.k);return;case`pickup`:{let e=pn.find(e=>e.spot===r.k&&!e.taken);t.log(`explore:tap`,{what:`pickup`,id:e?.kind??null,i:r.k,...i}),e&&qr(e);return}case`critter`:{let e=fn.find(e=>e.spot===r.k&&e.gone===null&&!e.home);t.log(`explore:tap`,{what:`follower`,id:e?.kind??null,i:r.k,...i}),e&&Jr(e);return}case`structure`:{t.log(`explore:tap`,{what:`structure`,id:r.id,...i});let e={x:r.x,y:r.y+.6},n=br(a,P,e,H());!n||Math.hypot(P.x-e.x,P.y-e.y)<.9?(P={...P,path:[]},ft=null,Ur({kind:`door`,enter:r.enter})):ei(n,{kind:`door`,enter:r.enter},e);return}default:{t.log(`explore:tap`,{what:`ground`,...i}),gt={x:n.x,y:n.y,t0:Bn()};let e=ti(n.x,n.y),r=br(a,P,n,H());r?ei(r,e?{kind:`blocked`,need:e}:{kind:`ground`},n):e?ei([],{kind:`blocked`,need:e},n):Ta()}}}function ci(e){if(_[c.things[e].kind].needs===`binoculars`&&H().binoculars>0){let t=Hn(e);if(Math.hypot(t.x-P.x,t.y-P.y)<=U()+.5){P={...P,path:[]},ft=null,wi(e,`binoculars`);return}}ai(e)}function li(e){let t=c.things[e],n=_[t.kind];if(!Ue(n,H()))return null;let r=Hn(e);if(r.hidden)return null;let i=Ut.get(e);if(i!==void 0&&Bn()/1e3-i<1.2)return null;let{sp:a,key:o}=_s(t.kind,vs(t.kind,r.phase,l),t.variant,!r.fruit&&n.pick!==void 0);return{box:f.layerBox(a,r.x,r.y,n.layer,r.flip),sp:a,key:o,flip:r.flip}}function ui(e){return li(e)?.box??null}function di(e,t,n){let r=(t-e.box.l)/e.box.w,i=(n-e.box.t)/e.box.h,a=d.alphaAt(f.rasterKey(e.sp,e.key),e.flip?1-r:r,i);return a===null||a>.15}function fi(e){let t=c.people[e];if(!t)return null;let n=t.id,r=W(`p|${n}|0`,()=>re(n,0));return f.box(r,t.x,t.y)}function pi(e,t,n){let r=c.people[e],i=fi(e);if(!r||!i)return!1;let a=r.id,o=`p|${a}|0`;return di({box:i,sp:W(o,()=>re(a,0)),key:o,flip:!1},t,n)}function mi(e,t){let n=u*He,r=e=>{let t=Math.max(e.w,n),r=Math.max(e.h,n);return{l:e.l+e.w/2-t/2,t:e.t+e.h/2-r/2,w:t,h:r}},a=n=>e>=n.l&&e<=n.l+n.w&&t>=n.t&&t<=n.t+n.h,o=U()+.5;for(let e of ln)if(e.opened===null&&a(r(f.box(qy(),e.x,e.y))))return{what:`gift`,id:e.id};for(let e of hn){if(e.gone!==null||!Ue(_[e.kind],H()))continue;let{sp:t}=_s(e.kind,0,e.variant,!1);if(a(r(f.layerBox(t,e.x,e.y,_[e.kind].layer,e.flip))))return{what:`drop`,id:e.id}}for(let e of pn)if(!e.taken&&a(r(f.box(Lr(e.kind).sp,e.x,e.y))))return{what:`pickup`,k:e.spot};for(let e of fn)if(!(e.slot>=0||e.home||e.gone!==null)&&a(r(f.box(Rr(e.kind,0).sp,e.x,e.y,e.flip))))return{what:`critter`,k:e.spot};let s=V(),l=Un(e,t);for(let e of ee().near(l.x-3,l.y-2,l.x+3,l.y+4)){let t=A()[e];if(st(s,t.id)||!k(s,t))continue;let n=Ir(s,t);if(!a(r(f.box(n.sp,n.x,n.y))))continue;if(Pt(s,t))return{what:`chest`,id:t.id,k:e};let i=t.door?T(t.door):-1,o=C()[i];if(o&&!Mt(s,o.id))return{what:`door`,id:o.id,k:i}}let d=null;for(let e of j().near(l.x-4,l.y-2,l.x+4,l.y+8)){let t=C()[e];Mt(s,t.id)||d&&d.y>=t.y||a(f.box(Pr(t,!1).sp,t.x,t.y))&&(d={id:t.id,k:e,y:t.y})}let p=null,m=o+1,h=f.visible(),g=Math.min(h.x0-2,P.x-m),v=Math.min(h.y0-1,P.y-m),y=Math.max(h.x1+2,P.x+m),b=Math.max(h.y1+8,P.y+m);for(let n of fe(g,v,y,b)){let i=c.things[n],s=Hn(n),l=li(n);if(!l)continue;let u=l.box;if(!a(r(u)))continue;let d=_[i.kind].layer,m=d===`air`?s.y+1e3:d===`water`||d===`ground`?s.y-1e3:s.y,h=a(u)&&di(l,e,t);if(!h&&Math.hypot(s.x-P.x,s.y-P.y)>o)continue;let g=h?+!!f.veiled(n):2,v=h?-m:Math.hypot(e-(u.l+u.w/2),t-(u.t+u.h/2))/Math.max(1,Math.min(u.w,u.h));(!p||g<p.rank||g===p.rank&&v<p.score)&&(p={i:n,rank:g,score:v,front:m})}let x=p,S=es(c.people,c.w,c.h).near(g,v,y,b),w=null;for(let e of S){let t=c.people[e],n=fi(e);n&&a(n)&&(!w||t.y>w.front)&&(w={id:t.id,k:e,front:t.y})}if(d){let n=!!x&&x.rank<2&&x.front>d.y,r=!!w&&w.front>d.y&&pi(w.k,e,t);if(!n&&!r)return{what:`door`,id:d.id,k:d.k}}if(w&&(!x||x.rank>0||-x.score<w.front))return{what:`person`,id:w.id,k:w.k};if(x)return{what:`thing`,i:x.i};for(let e of S){let t=c.people[e];if(Math.hypot(t.x-P.x,t.y-P.y)>o+1)continue;let n=fi(e);if(n&&a(r(n)))return{what:`person`,id:t.id,k:e}}let E=Un(e,t);for(let e of j().near(E.x-4,E.y-2,E.x+4,E.y+8)){let t=C()[e];if(!Mt(s,t.id)&&a(r(f.box(Pr(t,!1).sp,t.x,t.y))))return{what:`door`,id:t.id,k:e}}for(let e of es(c.structures,c.w,c.h).near(E.x-8,E.y-2,E.x+8,E.y+10)){let t=c.structures[e],n=i[t.id].enter;if(!n)continue;let r=ms(c,t),o=W(`s|${t.id}|0|${r}`,()=>St(t.id,0,r));if(a(f.box(o,t.x,t.y)))return{what:`structure`,id:t.id,x:t.x,y:t.y,enter:n}}return{what:`ground`}}function hi(e,t){mt||On()?Dn={id:e,ok:t}:_i([e])}function gi(){let e=Dn;return e&&On()&&!Ke&&!Ze||(Dn=null,!e||mt||Ke||Ze||!e.ok())?!1:(_i([e.id]),!0)}function _i(e,n){let r=++ht;mt=!0;let i=a=>{if(!(r!==ht||Ze)){if(a>=e.length){if(mt=!1,n?.(),gi())return;vi();return}t.say(e[a],()=>i(a+1))}};i(0)}function vi(){g.open&&!Xt&&(Xt=t.later(Uv,Ti)),Ji()}function yi(){let e=g.shown;!e||Ke||Ze||On()||(tr(),Xt?.(),Xt=null,_i([`about-${e}`]))}function bi(){return`praise-${(V().done.length+V().repeats)%8+1}`}function xi(e){return e.id.startsWith(`repeat-`)?[`ui-again`,`name-${e.things[0]}`]:[`mission-${e.id}`]}function Si(){let e=we(V());e&&!x.isOpen&&_i(xi(e))}function Ci(e,n,r,i){let a=!1,o=r.find(e=>e.kind===`coins`&&e.delta>0);o&&(Zt=!0),t.update(e,n);for(let e of r)switch(e.kind){case`coins`:t.log(`explore:coins`,{delta:e.delta,total:e.total});break;case`xp`:t.log(`explore:xp`,{delta:e.delta,total:e.total}),i&&m.fly(oa(`xp`),i,`level`,120);break;case`level`:t.log(`explore:level`,{level:e.level});break;case`progress`:t.log(`explore:mission`,{id:e.mission,phase:`progress`,got:e.got,n:e.n}),m.tick(),Qi();break;case`done`:{a=!0,t.log(`explore:mission`,{id:e.mission,phase:`done`}),m.bigStar(),t.sound(`chime`);let n=he.find(t=>t.id===e.mission)?.giver??nn;n&&Bt.set(n,Bn()+Zv);break}case`handed`:Bt.set(e.to,Bn()+Zv);break;case`gift`:if(e.gift.kind===`item`){let n=e.gift.item,r=Ge,o=i??(r?{x:r.star.left+r.star.width/2,y:r.star.top+r.star.height/2}:null);o&&t.later(a?900:0,()=>m.present(xt(n),o,oy,ve.get(n)?.slot?`wardrobe`:`house`)),t.log(`explore:gift`,{phase:`item`,item:n})}}if(o&&o.kind===`coins`){let e=Ge,n=oa(`coin`),r=a&&e?{x:e.star.left+e.star.width/2,y:e.star.top+e.star.height/2}:i;if(r)for(let e=0;e<Math.min(5,o.delta);e++)m.fly(n,{x:r.x+(e-1)*6,y:r.y},`coins`,a?500+e*90:e*90);t.later(r?a?1400:900:0,()=>{Zt=!1,m.setCoins(V().coins,!0)})}return fa(),r.some(e=>e.kind===`done`&&!!he.find(t=>t.id===e.mission)?.story)&&t.help&&!Ke&&!Ze&&!we(V())&&na(),a}function wi(e,n){let r=V(),i=c.things[e],o=_[i.kind];nn=r.mission?.giver??nn;let s=qe(r,a,e),l=s.save,u=[...s.events],d=Hn(e),f=null;if(o.pick&&d.fruit&&!d.hidden){let n=We(l,a,e);if(n.events.length){l=n.save,u=[...u,...n.events],ne=bn(ne,e);let r=n.events.find(e=>e.kind===`basket`);r&&r.kind===`basket`&&(f={got:r.got,n:r.n},t.log(`explore:pick`,{pick:o.pick,got:r.got,n:r.n}))}}let p=s.events.some(e=>e.kind===`found`&&e.first);t.log(`explore:explain`,{thing:i.kind,first:p,i:e});let h=ui(e),g=h?{x:h.l+h.w/2,y:h.t+h.h/2}:Vn(d.x,d.y);p&&m.sparkle(g),Ci(l,`explain`,u,g);let v=u.find(e=>e.kind===`progress`);$r(i.kind,i.variant,p,n,v&&v.kind===`progress`?{got:v.got,n:v.n}:null),Vt=n===`magnifier`?e:null;let y=p&&n?[`ui-${n}`,`about-${i.kind}`]:[`about-${i.kind}`];f&&y.push(f.got>=f.n?`ui-bring-back`:`ui-basket`),y.push(...Ni(u)),_i(y)}function Ti(){Xt?.(),Xt=null,g.hide(),Yt=null,Vt=null}function Ei(e){let n=c.people[e];if(!n)return;let r=n.id;if(r===`shopkeeper`){t.open(`shop`);return}let i=r,o=V(),s=we(o);if(ki(o,i))return;if(s&&s.giver===i){Di(o,s)||_i(xi(s));return}let l=_t(o,i,he,{at:{x:n.x,y:n.y},w:a});if(!l){_i([`hello-${i}`]);return}if(s&&s.id===l.id&&o.mission?.giver===i){_i(xi(l));return}let u=rt(o,l,{x:n.x,y:n.y});nn=i,Jt.delete(l.id),t.update(u,`mission`),t.log(`explore:mission`,{id:l.id,phase:`taken`}),Qi(),!(we(u)?.id===l.id&&ki(u,i))&&(Di(u,l)||_i(xi(l)))}function Di(e,t){if(t.kind!==`door`||we(e)?.id!==t.id)return!1;let n=at(e,C());if(!n||!Mt(e,n.id))return!1;let r=Ae(e,n,he,a);return r.events.length?(nn=t.giver,Ci(r.save,`door`,r.events,null),_i([...xi(t),...Ni(r.events)]),!0):!1}function Oi(){let e=V(),t=we(e),n=Le(e),r=!t||!n||n.got<n.n?null:t.kind===`gather`||t.kind===`herd`?t.giver:t.kind===`deliver`&&e.mission?.carrying?t.to??null:null;if(!t||!r||On()||Ht){Fn=null;return}let i=-1;for(let e of es(c.people,c.w,c.h).near(P.x-Ay,P.y-Ay,P.x+Ay,P.y+Ay)){let t=c.people[e];t.id===r&&Math.hypot(t.x-P.x,t.y-P.y)<=Ay&&(i=e)}if(i<0){Fn=null;return}Fn!==t.id&&(Fn=t.id,ki(e,r)&&ft?.kind===`person`&&c.people[ft.k]?.id===r&&(ft={kind:`ground`}))}function ki(e,n){let r=we(e),i=vt(e,n),a=pt(i.save,n),o=[...i.events,...a.events];if(!o.length)return!1;let s=new Set,c=new Set(o.flatMap(e=>e.kind===`handed`||e.kind===`visited`?[e.mission]:[]));for(let i of o){if(i.kind===`done`&&!c.has(i.mission)){nn=r?.giver??nn,t.log(`explore:deliver`,{id:i.mission,to:n});continue}if(i.kind===`visited`){nn=r?.giver??nn,t.log(`explore:deliver`,{id:i.mission,to:n,visit:!0});continue}if(i.kind!==`handed`)continue;let a=r&&r.id===i.mission?r:he.find(e=>e.id===i.mission);a&&(nn=a.giver,t.log(`explore:deliver`,{id:a.id,to:n}),a.kind===`deliver`&&s.add(`ui-handed`),a.kind===`herd`&&(s.add(`ui-all-home`),r?.id===a.id?ji(a.giver):Mi(a,e.held?.[a.giver]?.got.length??0)))}return s.has(`ui-all-home`)&&qi(),Ci(a.save,i.events.length?`deliver`:`visit`,o,null),_i([...s,...Ni(o)]),!0}function Ai(e,t,n){let r={x:e.x+(t%3-1)*.5,y:e.y+.4+Math.floor(t/3)*.4},i=Math.hypot(r.x-n.x,r.y-n.y);return i<=6?r:{x:n.x+(r.x-n.x)*6/i,y:n.y+(r.y-n.y)*6/i}}function ji(e){let t=ua(e)??P;for(let e of fn)e.slot>=0&&!e.home&&e.gone===null&&(e.home=Ai(t,e.slot,e))}function Mi(e,t){let n=ua(e.giver)??P;for(let r=0;r<Math.min(t,5);r++){let t=Fi(r);fn.push({id:In++,key:`home|${e.id}`,giver:e.giver,spot:-1-r,kind:e.follower??`lamb`,hx:t.x,hy:t.y,x:t.x,y:t.y,flip:!1,walked:0,moving:!1,slot:r,home:Ai(n,r,t),gone:null,seed:r*1.37})}tr(!1)}function Ni(e){let t=e.flatMap(e=>e.kind===`done`?[e.mission]:[]);if(!t.length)return[];let n=[bi()];e.some(e=>e.kind===`gift`&&e.gift.kind===`item`)&&n.push(`ui-gift-item`);for(let e of t)ce.find(t=>t.steps[t.steps.length-1]===e)&&n.push(`ui-story-done`);return n}function Pi(e){return(Qy(V())?2*Yv:Yv)+e*my}function Fi(e){let t=Pi(e),n=ta(Lt,t)??P,r=ta(Lt,Math.max(0,t-.9))??P,i=Math.hypot(r.x-n.x,r.y-n.y);if(i<.05)return n;let o=e%2==0?1:-1,s={x:n.x+o*hy*(Math.abs(r.y-n.y)/i),y:n.y};return je(a,s.x,s.y,H())?s:n}function Ii(){let e=V(),t=we(e),n=e.mission,r=t&&n?.near&&(t.kind===`gather`||t.kind===`herd`)?`${t.id}|${n.near.x}|${n.near.y}`:``,i=r?tt(a,e):[],o=n?.got??[];pn=t&&t.kind===`gather`&&r?i.map((e,n)=>({spot:n,kind:t.pickup??`pebble`,x:e.x,y:e.y,taken:o.includes(n)})):[];let s=t&&t.kind===`herd`&&r?t:null,c=Bn()/1e3;for(let e of fn){if(e.home||e.gone!==null||s&&e.key===r)continue;let t=e.slot>=0?ua(e.giver):null;t?e.home=Ai(t,e.slot,e):e.gone=c}s&&i.forEach((e,t)=>{let n=o.indexOf(t),i=fn.find(e=>e.key===r&&e.spot===t&&!e.home&&e.gone===null);if(i){i.slot=n;return}let a=n>=0?Fi(n):e;fn.push({id:In++,key:r,giver:s.giver,spot:t,kind:s.follower??`lamb`,hx:e.x,hy:e.y,x:a.x,y:a.y,flip:!1,walked:0,moving:!1,slot:n,home:null,gone:null,seed:t*1.37})}),r!==Pn&&tr(!1),Pn=r}function Li(e){let n=V(),r=pn.find(t=>t.spot===e&&!t.taken);if(!r)return;let i=Ce(n,a,e),o=i.events.find(e=>e.kind===`picked`);if(!o||o.kind!==`picked`)return;r.taken=!0,nn=n.mission?.giver??nn;let s=f.box(Lr(r.kind).sp,r.x,r.y);m.fly(pa(r.kind),{x:s.l+s.w/2,y:s.t+s.h/2},`basket`,0,.8),t.later(l?500:760,()=>m.pulseBasket()),t.log(`explore:pickup`,{pickup:o.pickup,spot:e,got:o.got,n:o.n}),Ci(i.save,`pick`,i.events,null),_i([o.got>=o.n?`ui-bring-back`:`ui-pick-up`]),tr()}function Ri(e){let n=V(),r=ze(n,a,e),i=r.events.find(e=>e.kind===`follow`);if(!i||i.kind!==`follow`)return;let o=fn.find(t=>t.spot===e&&!t.home&&t.gone===null);o&&(o.slot=i.got-1),nn=n.mission?.giver??nn,t.log(`explore:follow`,{follower:i.follower,spot:e,got:i.got,n:i.n}),m.pulseBasket(),Ci(r.save,`follow`,r.events,null),_i([i.got>=i.n?`ui-bring-back`:`ui-follow`]),tr()}function zi(e){let n=V(),r=R(n,e,a),i=r.events.find(e=>e.kind===`chest`);if(!i||i.kind!==`chest`)return;let o=Ir(r.save,e);Vi(o.x,o.y,o.sp.cells*.7),t.sound(`pop`,2);let s=f.box(o.sp,o.x,o.y),c={x:s.l+s.w/2,y:s.t+s.h/2};t.log(`explore:chest`,{id:e.id,...i.gift.kind===`coins`?{coins:i.gift.coins}:{item:i.gift.item}}),Ci(r.save,`chest`,r.events,c),_i([`ui-chest`,i.gift.kind===`coins`?`ui-gift-coins`:`ui-gift-item`]);let l=O(e);l?Bi(l.x,l.y,ue[l.kind].foot[0]/2):Bi(e.x,e.y,1/2),tr()}function Bi(e,t,n){if(Math.abs(P.x-e)>n+.45||P.y<t-.2||P.y>t+2.2)return;let r=P.x>=e?1:-1,i=H();for(let[o,s]of[[r,.9],[-r,.9],[r,1.8],[-r,1.8]]){let r={x:e+o*(n+Ly),y:t+s};if(!je(a,r.x,r.y,i))continue;let c=br(a,P,r,i),l=c?.[c.length-1];if(!(!c||!l||Math.hypot(l.x-r.x,l.y-r.y)>.4)){ei(c,{kind:`ground`},r);return}}}function Vi(e,t,n){let r=Bn()/1e3;for(let e=mn.length-1;e>=0;e--)r-mn[e].t0>.9&&mn.splice(e,1);mn.push({x:e,y:t,up:n,t0:r})}function Hi(e,t,n){let r=Math.floor(e.createdAt)|0;for(let e=0;e<t.length;e++)r=Math.imul(r^t.charCodeAt(e),16777619);return(r>>>0)%2147418112+n}function Ui(e,n){let r=V();if(On()||Ke||Ze||Mt(r,e.id))return null;let i=(Nn.get(e.id)??0)+1;Nn.set(e.id,i);let a=Ki(e,n??Hi(r,e.id,i),h(r.xp),t.lang,r.found);Ta(),b.release(),oi(),Ti(),kn=e,jn=a.kind,Mn=a;let o=!0;return t.log(`explore:stage`,{stage:`puzzle`,open:!0}),t.log(`explore:door`,{id:e.id,phase:`show`,puzzle:a.kind,tier:a.tier}),x.open(a,{say:t=>{let n=o?[`door-${e.kind}`,...t]:[...t];o=!1,_i(n)},wrong:n=>t.log(`explore:door`,{id:e.id,phase:`wrong`,choice:n}),solved:()=>Wi(e),closed:()=>{kn=null,jn=null,Mn=null,t.log(`explore:door`,{id:e.id,phase:`close`}),t.log(`explore:stage`,{stage:`puzzle`,open:!1}),t.stopVoice(),_i([]),Qi()}}),tr(),a}function Wi(e){let n=V();nn=n.mission?.giver??nn;let r=Ae(n,e,he,a);kn=null,jn=null,Mn=null,t.log(`explore:door`,{id:e.id,phase:`open`}),t.log(`explore:stage`,{stage:`puzzle`,open:!1});let i=ue[e.kind].cells;Vi(e.x,e.y,i*.55),t.sound(`chime`);let o=f.box(Pr(e,!0).sp,e.x,e.y),s={x:o.l+o.w/2,y:o.t+o.h*.45};m.sparkle(s),qi(),Ci(r.save,`door`,r.events,s),Ot(a,V().opened??[]),_i([`ui-door-open`,...Ni(r.events)]),Bi(e.x,e.y,ue[e.kind].foot[0]/2),Qi(),tr()}function Gi(){let e=kn;if(!x.isOpen)return;let n=x.stop();if(kn=null,jn=null,Mn=null,!e||(t.log(`explore:door`,{id:e.id,phase:n?`open`:`close`}),t.log(`explore:stage`,{stage:`puzzle`,open:!1}),!n))return;let r=Ae(V(),e,he,a);t.update(r.save,`door`),Ot(a,V().opened??[])}function qi(){Ln=Bn()+Sy}function Ji(){let e=V();if(Ke||Ze||On()||mt||e.picks<=0)return;let n=Ln-Bn();if(n>0){Rn?.(),Rn=t.later(n,()=>{Rn=null,Ji()});return}let r=Ve(e);r.length&&(P={...P,path:[]},ft=null,b.release(),oi(),Ti(),v.show(r,e.powers,Ge),t.log(`explore:stage`,{stage:`levelup`,open:!0}),_i([`ui-levelup`]))}function Yi(e){let n=V(),r=It(n,e);r!==n&&(t.update(r,`power`),t.log(`explore:power`,{power:e,step:r.powers[e]}),t.sound(`chime`),r.picks>0&&Ve(r).length?v.show(Ve(r),r.powers,Ge):(v.hide(),t.log(`explore:stage`,{stage:`levelup`,open:!1})),_i([`power-${e}`]))}function Xi(e){Ke||Ze||On()||t.open(e)}function Zi(){qt||Qi()}function Qi(){qt?.(),qt=null,!(!t.help||Ke||Ze)&&(qt=t.later(M,ea))}function ea(){if(qt=null,Ke||Ze)return;if(On()){Qi();return}let e=V(),t=we(e);if(!t){if(na())return;let t=la(),n=t?sa(t.p,e):null;t&&ca(n?.at??t.p,e.powers,{mission:null,person:t.id,...n?{door:n.id}:{}});return}let n=null,r=Le(e),i=!!r&&r.got>=r.n,o=e=>{let t=null,n=1/0;for(let r of e){let e=Math.hypot(r.x-P.x,r.y-P.y);e<n&&(n=e,t=r)}return t};if((t.kind===`bring`||t.kind===`gather`||t.kind===`herd`)&&i)n=ua(t.giver);else if(t.kind===`gather`)n=o(pn.filter(e=>!e.taken));else if(t.kind===`herd`)n=o(fn.filter(e=>e.slot<0&&!e.home&&e.gone===null));else if(t.kind===`deliver`||t.kind===`visit`)n=t.to?ua(t.to):null;else if(t.kind===`door`){let t=at(e,C());n=t&&!Mt(e,t.id)?ia(t):null}else{let t=1/0;for(let r of be(e,a)){let e=Hn(r);if(e.hidden)continue;let i=Math.hypot(e.x-P.x,e.y-P.y);i<t&&(t=i,n={x:e.x,y:e.y})}}if(n){Jt.add(t.id),ga();let r=sa(n,e);ca(r?.at??n,e.powers,{mission:t.id,...r?{door:r.id}:{}})}}function na(){let e=V(),t=$e(e),n=t?ua(t):null;if(!t||!n)return!1;let r=sa(n,e);return ca(r?.at??n,e.powers,{mission:null,person:t,story:!0,...r?{door:r.id}:{}}),!0}function ia(e){return{x:e.x,y:e.y+.6}}function aa(e,t,n){let r=br(a,P,e,t.powers);if(!r)return!1;let i=r[r.length-1]??P;return Math.hypot(i.x-e.x,i.y-e.y)<=n}function sa(e,t){let n=C().filter(n=>!Mt(t,n.id)&&Math.hypot(n.x-e.x,n.y-e.y)<=30);if(!n.length||aa(e,t,2))return null;n.sort((t,n)=>Math.hypot(t.x-e.x,t.y-e.y)-Math.hypot(n.x-e.x,n.y-e.y));for(let e of n.slice(0,3)){let n=ia(e);if(aa(n,t,1))return{id:e.id,at:n}}return null}function ca(e,n,r){let i=br(a,P,e,n)??[e];yt=da([{x:P.x,y:P.y},...i]),bt=Bn()/1e3,t.log(`explore:hint`,{...r,to:{x:$(e.x),y:$(e.y)}}),Tt?.(),Tt=t.later(D,()=>{yt=null,Tt=null,tr(!1)}),tr(!1)}function la(){let e=null,t=1/0;for(let n of c.people){if(zt.get(n.id)!==`offer`)continue;let r=Math.hypot(n.x-P.x,n.y-P.y);r<t&&(t=r,e={id:n.id,p:n})}return e}function ua(e){let t=null,n=1/0;for(let r of c.people){if(r.id!==e)continue;let i=Math.hypot(r.x-P.x,r.y-P.y);i<n&&(n=i,t=r)}return t}function da(e){let t=[],n=.7,r=0;for(let i=1;i<e.length&&t.length<18&&r<10;i++){let a=e[i-1],o=e[i],s=Math.hypot(o.x-a.x,o.y-a.y),c=Math.atan2(o.y-a.y,o.x-a.x),l=n;for(;l<=s&&t.length<18&&r+l<10;)t.push({x:a.x+(o.x-a.x)*l/s,y:a.y+(o.y-a.y)*l/s,a:c,side:t.length%2?1:-1}),l+=.55;n=l-s,r+=s}return t}function fa(){let e=V(),n=e.mission?.giver??null,r=wt(e),i=new Map,a=new Set;for(let o of new Set(c.people.map(e=>e.id))){if(o===`shopkeeper`)continue;let s=o;if(Bt.has(s)){i.set(s,`thanks`);continue}if(r===s){i.set(s,`receiver`);continue}if(n===s){i.set(s,`active`);continue}let c=_t(e,s);c&&!c.id.startsWith(`repeat-`)&&(i.set(s,`offer`),a.add(c.id),en.has(c.id)||t.log(`explore:mission`,{id:c.id,phase:`offered`}))}en=a,zt=i}function ga(){let e=V();Zt||m.setCoins(e.coins);let t=Se(e.xp);m.setLevel(t.level,t.have,t.need);let n=we(e),r=Le(e);m.setMission(n&&r?{mission:n,got:r.got,n:r.n,revealed:Jt.has(n.id),level:h(e.xp),...n.kind===`deliver`&&n.to?{face:n.to}:{}}:null),m.setBasket(_a(e,n,r))}function _a(e,t,n){if(!t||!n)return null;switch(t.kind){case`bring`:return{items:[{src:Yy(t)??oa(`basket`),got:n.got,n:n.n}]};case`gather`:return{items:[{src:pa(t.pickup??`pebble`),got:n.got,n:n.n}]};case`herd`:return{items:[{src:ma(t.follower??`lamb`),got:n.got,n:n.n}]};case`deliver`:return e.mission?.carrying?{items:[{src:ha(t.carry??`parcel`),got:0,n:1}],carry:!0}:null;default:return null}}function va(){let e=V(),n={x:$(P.x),y:$(P.y),view:P.view,flip:P.flip};(e.at.x!==n.x||e.at.y!==n.y||e.at.view!==n.view||e.at.flip!==n.flip)&&je(a,n.x,n.y,e.powers)&&t.update({...e,at:n},`at`)}function xa(){Zi(),P={...P,path:[]},ft=null,t.log(`explore:stick`,{phase:`start`}),tr()}function Sa(){t.log(`explore:stick`,{phase:`end`}),Ze||va()}function Ca(){let e=V();Ot(a,e.opened??[]),Ii(),Qt=Zy(e);let t=ke(e.powers);t!==$t&&($t=t,Ky.some(t=>e.powers[t]>0)&&xe(a,e.powers)),fa(),ga(),tr(!1)}function wa(){if(!B||!Ie)return;let e=y({width:B,height:Ie,insets:t.insets(),paletteSide:t.paletteSide(),shape:`fill`});Object.assign(S.style,{left:`${-e.board.left}px`,top:`${-e.board.top}px`,width:`${B}px`,height:`${Ie}px`}),Ge=Ft({width:B,height:Ie,ptPerCm:He/1,paletteSide:t.paletteSide(),insets:t.insets(),house:e.house}),m.layout(Ge),g.layout(Ge),b.layout(Ge.stick),v.layout(Ge),x.layout(B,Ie,Ge.cm,{safe:Ge.safe,house:e.house}),S.style.setProperty(`--cm`,`${Ge.cm}px`)}function Ta(){P={...P,path:[],moving:!1},ft=null}function Ea(e,n){let r=c.stops.find(t=>t.id===e);if(!r)return;Ta(),Ti();let i=Qe(a,P.x,P.y);if(t.log(`explore:ride`,{from:i,to:e}),!n||!Kn()){Dr(r),t.update(jt(V(),e),`stop`),t.log(`explore:arrive`,{x:$(P.x),y:$(P.y)}),va();return}Ht={t0:Bn(),from:i,to:e,at:r,moved:!1,held:0,frames:0},_i([`ui-bus`]),tr()}return wa(),Or(),Ii(),fa(),ga(),t.log(`explore:renderer`,{kind:f.kind}),t.log(`explore:open`,{lang:t.lang,level:h(N.xp),coins:N.coins,x:$(P.x),y:$(P.y)}),fr(Wt),!N.found.length&&!N.done.length?_i([`ui-welcome`]):t.later(400,()=>Ji()),Qi(),{layout(e,n){B=e>0&&n>0?Math.max(e,window.innerWidth):0,Ie=e>0&&n>0?Math.max(n,window.innerHeight):0,Re=Math.min(2,window.devicePixelRatio||1),He=t.ptPerCm()*1,d.chunkBudget=Math.max(8e6,js-Math.round(B*Re)*Math.round(Ie*Re)*4-5*As),Be=He>0?ra(B/He,Ie/He,8,8*He,Re,d.chunkBudget):1,zn.release(),b.release(),wa(),Wn(),pe=Gn(),Wn(),nt=0,tr()},pause(){Ke||(Gi(),b.release(),Ta(),va(),Ke=!0,S.classList.add(`paused`),et&&cancelAnimationFrame(et),et=0,nt=0,qt?.(),qt=null,zn.release(),I.clear(),Te=null)},resume(){Ze||(Ke=!1,S.classList.remove(`paused`),mt=!1,nt=0,Qi(),tr(),t.later(300,()=>Ji()))},stop(){Ze||(Gi(),va(),Ze=!0,window.clearTimeout(or),et&&cancelAnimationFrame(et),et=0,qt?.(),Xt?.(),Tt?.(),b.release(),zn.detach(),m.clear(),d.free(),f.free(),S.remove())},heroChanged:Ca,arrive(e){Ea(e,!0)},state(){let e=V(),n=Le(e),r=d.bytes+f.pixels()*4;return{...x.isOpen?{stage:`puzzle`}:v.open?{stage:`levelup`}:{},puzzle:kn&&Mn?{door:kn.id,kind:jn,answer:[...Mn.answer],ordered:Mn.ordered,choices:Mn.choices.length}:null,opened:(e.opened??[]).length,chests:(e.chests??[]).length,pickups:pn.filter(e=>!e.taken).length,followers:fn.filter(e=>e.slot>=0&&!e.home&&e.gone===null).length,hiding:fn.filter(e=>e.slot<0&&!e.home&&e.gone===null).length,carrying:!!e.mission?.carrying,waiting:wt(e),marks:Object.fromEntries(zt),hero:{x:$(P.x),y:$(P.y),view:P.view,flip:P.flip,moving:P.moving},camera:{x:$(pe.x),y:$(pe.y)},renderer:f.kind,zoom:$(ge),cellPt:He,heroCm:$(W(`h|${Qt}|front|0|0`,()=>s(e.look,e.worn,`front`,0,!1)).cells*1),mission:e.mission?{id:e.mission.id,giver:e.mission.giver,got:n?.got??0,n:n?.n??0}:null,coins:e.coins,xp:e.xp,level:h(e.xp),powers:{...e.powers},picks:e.picks,found:e.found.length,worn:{...e.worn},path:P.path.map(e=>({x:$(e.x),y:$(e.y)})),talking:mt,paused:Ke,reduced:l,help:t.help,hint:!!yt,card:g.shown,offers:v.open?v.shownOffers:[],place:Wt,riding:!!Ht,particles:Dt.length,trailDrops:Nt,frames:dt.frames,canvasMB:Math.round(r/1e6*10)/10,sprites:d.counts,layout:Ge?{stick:Ge.stick,stickSide:Ge.stickSide,mission:Ge.mission,coins:Ge.coins,card:Ge.card,wardrobe:Ge.wardrobe}:null,loading:!1,loadMs:sn,warmMs:cn,size:{width:B,height:Ie},drops:e.drops,owned:e.owned.length,stops:[...e.stops],gifts:ln.filter(e=>e.opened===null).length,rare:hn.filter(e=>e.gone===null).map(e=>e.kind)}},helpers(){let e=e=>{let t=p.getBoundingClientRect();return{x:$(t.left+e.x),y:$(t.top+e.y)}};return{toScreen:(t,n)=>e(Vn(t,n)),thingAt:t=>{let n=c.things[t];if(!n)return null;let r=Hn(t),i=ui(t),a=i?{x:i.l+i.w/2,y:i.t+i.h*.6}:Vn(r.x,r.y);return{...e(a),wx:$(r.x),wy:$(r.y),kind:n.kind,shown:!!i,hidden:r.hidden}},personAt:t=>{let n=-1,r=1/0;c.people.forEach((e,i)=>{let a=Math.hypot(e.x-P.x,e.y-P.y);e.id===t&&a<r&&(r=a,n=i)});let i=c.people[n];if(!i)return null;let a=fi(n);return{...e({x:a.l+a.w/2,y:a.t+a.h*.55}),wx:i.x,wy:i.y}},stopAt:t=>{let n=c.stops.find(e=>e.id===t);return n?{...e(Vn(n.x,n.y)),wx:n.x,wy:n.y}:null},stops:()=>c.stops.map(e=>({id:e.id,wx:e.x,wy:e.y,d:$(Math.hypot(e.x-c.start.x,e.y-c.start.y))})).sort((e,t)=>t.d-e.d),heroAt:()=>({...e(Vn(P.x,P.y)),wx:$(P.x),wy:$(P.y)}),instances:e=>c.things.flatMap((t,n)=>t.kind===e?[{i:n,d:Math.hypot(t.x-P.x,t.y-P.y)}]:[]).sort((e,t)=>e.d-t.d).map(e=>e.i),teleport:(e,t)=>(Dr({x:e,y:t}),tr(),{x:$(P.x),y:$(P.y)}),give:e=>{let n=V(),r={...n,coins:n.coins+(e.coins??0)};if(e.xp){let t=h(n.xp),i=n.xp+e.xp;r={...r,xp:i,picks:r.picks+Math.max(0,h(i)-t)}}return e.power&&(r={...r,powers:{...r.powers,[e.power]:r.powers[e.power]+1}}),t.update(r,`give`),{coins:r.coins,xp:r.xp,picks:r.picks}},freeze:e=>{lt=e},fast:e=>{ut=Math.max(.1,Math.min(20,e))},still:()=>!P.moving&&!P.path.length&&!Ht&&!ft&&Math.hypot(pe.x-Gn().x,pe.y-Gn().y)<.01,hitAt:(e,t)=>{let n=p.getBoundingClientRect();return mi(e-n.left,t-n.top)},targets:()=>be(V(),a),canStand:(e,t)=>je(a,e,t,H()),terrainAt:(e,t)=>Ne(a,e,t),shy:()=>c.things.flatMap((e,t)=>_[e.kind].needs===`binoculars`&&(e.perches?.length??0)>0?[t]:[]),addPerch:()=>{let e=c.things.findIndex(e=>_[e.kind].needs===`binoculars`&&_[e.kind].layer!==`water`&&!e.perches?.length),t=c.things[e];return t?(t.perches=[[t.x+6<c.w-1?t.x+6:t.x-6,t.y]],ne=dn(a,Xy(V())),e):-1},thingsNow:()=>c.things.map((e,t)=>{let n=Hn(t);return[$(n.x),$(n.y)]}),findTerrain:e=>{let t=ae.indexOf(e),n=null,r=1/0;for(let e=0;e<c.h;e++)for(let i=0;i<c.w;i++){if(a.terrain[e*c.w+i]!==t)continue;let o=Math.hypot(i+.5-P.x,e+.5-P.y);o<r&&(r=o,n={x:i+.5,y:e+.5})}return n},busiest:()=>{let e=Math.ceil(c.w/2),t=Math.ceil(c.h/2),n=new Int32Array((e+1)*(t+1));for(let r of[...c.things,...c.structures,...c.people]){let i=Math.min(e-1,Math.max(0,Math.floor(r.x/2))),a=Math.min(t-1,Math.max(0,Math.floor(r.y/2)));n[(a+1)*(e+1)+i+1]+=1}for(let r=1;r<=t;r++)for(let t=1;t<=e;t++)n[r*(e+1)+t]+=n[(r-1)*(e+1)+t]+n[r*(e+1)+t-1]-n[(r-1)*(e+1)+t-1];let r=(t,r,i,a)=>n[a*(e+1)+i]-n[r*(e+1)+i]-n[a*(e+1)+t]+n[r*(e+1)+t],i=[];for(let n=3;n+3<=t;n++)for(let t=4;t+4<=e;t++)i.push({x:t*2,y:n*2,n:r(t-4,n-3,t+4,n+3)});i.sort((e,t)=>t.n-e.n);for(let e of i.slice(0,400))if(je(a,e.x,e.y,V().powers))return e;return{x:c.start.x,y:c.start.y,n:0}},stats:()=>({...dt,mean:dt.frames?dt.sum/dt.frames:0,canvasMB:Math.round((d.bytes+f.pixels()*4)/1e6*10)/10,pending:d.pending,renderer:f.kind,zoom:$(ge),gl:f.stats()}),resetStats:()=>{dt.frames=dt.long=dt.worst=dt.sum=dt.work=0},walkTo:(e,t)=>{let n=br(a,P,{x:e,y:t},H());return ei(n??[],{kind:`ground`},{x:e,y:t}),n?n.length:-1},layout:()=>Ge,levelUp:()=>(mt=!1,Ln=0,Ji(),v.open),rasterDone:()=>d.pending===0&&f.waiting()===0,gifts:()=>ln.filter(e=>e.opened===null).map(e=>({id:e.id,wx:e.x,wy:e.y})),drops:()=>hn.filter(e=>e.gone===null).map(e=>({id:e.id,kind:e.kind,drop:e.drop,wx:e.x,wy:e.y})),giftAt:t=>{let n=ln.find(e=>e.id===t);if(!n)return null;let r=f.box(qy(),n.x,n.y);return{...e({x:r.l+r.w/2,y:r.t+r.h*.6}),wx:n.x,wy:n.y}},dropAt:t=>{let n=hn.find(e=>e.id===t);if(!n)return null;let r=f.layerBox(_s(n.kind,0,n.variant,!1).sp,n.x,n.y,_[n.kind].layer,n.flip);return{...e({x:r.l+r.w/2,y:r.t+r.h*.6}),wx:n.x,wy:n.y,kind:n.kind}},dropNow:e=>{let t=Bn(),n=e===`gift`?yr(t):xr(t);return tr(),n},behind:e=>{let t=[],n=e in _?c.things.flatMap((t,n)=>t.kind===e?[{...Hn(n),front:n}]:[]):c.structures.filter(t=>t.id===e);for(let e of n){for(let n of fe(e.x-1,e.y-2.4,e.x+1,e.y-.4)){let r=c.things[n],i=_[r.kind],a=Hn(n);if(!(i.layer!==`stand`&&i.layer!==`ground`||i.needs||i.pick||a.hidden||i.cells>1.6)&&!(Math.abs(a.x-e.x)>.8||a.y>e.y-.5||a.y<e.y-2.2)){t.push({i:n,kind:r.kind,sx:e.x,sy:e.y,...`front`in e?{front:e.front}:{}});break}}if(t.length>=60)break}return t},zoom:(e,t=!1)=>(typeof e==`number`&&t?(_e=Math.max(f.zoomMin,Math.min(f.zoomMax,e)),tr()):typeof e==`number`&&(_e=ge=Math.max(f.zoomMin,Math.min(f.zoomMax,e)),F=null,Wn(),pe=Gn(),Wn(),tr()),$(ge)),renderer:e=>({kind:f.kind,lost:f.lost,...f.stats(),faded:f.faded(),...typeof e==`number`?{veiled:f.veiled(e)}:{}}),loseContext:()=>{let e=(f.el.querySelector(`canvas`)?.getContext(`webgl2`))?.getExtension(`WEBGL_lose_context`);return e?.loseContext(),tr(),!!e},walkedCells:()=>({total:$(En),gift:$(Sn),giftNext:$(Cn),rare:$(wn),rareNext:$(Tn)}),doors:()=>{let t=V();return C().map((n,r)=>{let i=Mt(t,n.id),a=f.box(Pr(n,i).sp,n.x,n.y);return{...n,k:r,open:i,...e({x:a.l+a.w/2,y:a.t+a.h*.55}),wx:n.x,wy:n.y,d:$(Math.hypot(n.x-P.x,n.y-P.y))}}).sort((e,t)=>e.d-t.d)},chests:()=>{let t=V();return A().map((n,r)=>{let i=st(t,n.id),a=Ir(t,n),o=f.box(a.sp,a.x,a.y),s={wx:$(a.x),wy:$(a.y),cells:$(a.sp.cells),width:$(Wy(a.sp)),doorway:a.way?.id??null};return{...n,k:r,open:i,reachable:Pt(t,n),shown:k(t,n),...e({x:o.l+o.w/2,y:o.t+o.h*.55}),wx:n.x,wy:n.y,drawn:s,d:$(Math.hypot(n.x-P.x,n.y-P.y))}}).sort((e,t)=>e.d-t.d)},openDoor:e=>{let t=C().find(t=>t.id===e);if(!t)return!1;let n=Ae(V(),t,he,a);return Ci(n.save,`door`,n.events,null),Ot(a,V().opened??[]),Mt(V(),e)},openChest:e=>{let t=A().find(t=>t.id===e);return t?(zi(t),st(V(),e)):!1},puzzle:(e,t)=>{let n=C().find(t=>t.id===e);return n?Ui(n,t):null},spots:()=>{let t=[];for(let n of pn){let r=f.box(Lr(n.kind).sp,n.x,n.y);t.push({k:n.spot,what:`pickup`,kind:n.kind,taken:n.taken,...e({x:r.l+r.w/2,y:r.t+r.h/2}),wx:$(n.x),wy:$(n.y)})}for(let n of fn){if(n.home||n.gone!==null)continue;let r=f.box(Rr(n.kind,0).sp,n.x,n.y,n.flip);t.push({k:n.spot,what:`follower`,kind:n.kind,taken:n.slot>=0,...e({x:r.l+r.w/2,y:r.t+r.h*.6}),wx:$(n.x),wy:$(n.y)})}return t.sort((e,t)=>e.k-t.k)},pickUp:e=>(Li(e),pn.find(t=>t.spot===e)?.taken??!1),follow:e=>(Ri(e),(fn.find(t=>t.spot===e&&t.gone===null&&!t.home)?.slot??-1)>=0),handOver:e=>ki(V(),e),visit:e=>{let t=c.people.findIndex(t=>t.id===e);if(t<0)return!1;let n=V();return Ei(t),V()!==n},take:(e,n=!1)=>{let r=he.find(t=>t.id===e);if(!r)return!1;let i=n?null:ua(r.giver),a=rt(V(),r,i?{x:i.x,y:i.y}:{x:P.x,y:P.y});return nn=r.giver,t.update(a,`mission`),t.log(`explore:mission`,{id:r.id,phase:`taken`}),Di(a,r),!0},waiting:()=>{let e=wt(V()),t=e?ua(e):null;return e?{id:e,...t?{wx:t.x,wy:t.y}:{}}:null}}}}}export{ly as AHEAD_RAD,Ly as ASIDE_CELLS,Iy as ASIDE_DEPTH,Fy as ASIDE_NEAR,qv as BOOT_WAIT_MS,Uv as CARD_AFTER_MS,Wv as CARD_WALK_CELLS,Ey as CHEST_REACH,cy as COVER_MAX,Cy as CRUMBS_MAX,Ny as DOORWAY_CHEST,My as DOORWAY_SORT,Py as DOORWAY_STEP,Ty as DOOR_NEAR,jy as DOOR_SORT,sy as DROP_FADE_S,ny as DROP_RETRY_CELLS,Hv as DT_MAX_MS,my as FOLLOW_GAP,hy as FOLLOW_SIDE,ey as GIFT_MIN_CELLS,ry as GIFT_REACH,Ay as HAND_NEAR_CELLS,by as HOME_FADE_S,yy as HOME_SPEED,xy as HOME_WALK_CELLS,gy as HOP_CELLS,_y as HOP_EVERY_S,vy as HOP_S,oy as ITEM_SHOW_MS,Sy as LEVEL_HOLD_MS,Qv as LONG_GAP_MS,uy as LOST_GIVE_UP_MS,fy as PAN_KEEP,dy as PAN_TAU_MS,Yv as PET_BEHIND,Jv as PLACE_AGAIN_MS,ay as RARE_KEEP_CELLS,iy as RARE_NEAR,Kv as RIDE_HOLD_MS,Gv as RIDE_MS,Vv as SLOW_FRAME_MS,py as STICK_PROBE_PT,$v as STICK_QUIET_MS,zv as STILL_SLOW_MS,Bv as STILL_STOP_MS,Zv as THANKS_MS,Xv as TRAIL_EVERY,wy as TRAIL_STEP,Dy as VIA_DOOR_CELLS,Oy as VIA_DOOR_REACH,ky as VIA_DOOR_TRIES,ty as WALK_JITTER,tb as startWorld};