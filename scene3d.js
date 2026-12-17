/* UFH 3D trampoline park (Three.js) */
/* ---------- 3D scene ---------- */
var T3={az:0,drag:false,fi:0,ti:1,tt:0,hold:0,mob:false,m:1,lab:"",on:false,ci:0,mx:0,my:0,tx:0,tz:7.3,f:0,moved:false};
function dk(){var t=document.documentElement.getAttribute("data-theme");return t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches}
function ctex(w,h,fn,rx,ry){var c=document.createElement("canvas");c.width=w;c.height=h;fn(c.getContext("2d"));var t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);return t}
function pose(k,s){var u=k.userData,a=.35+2.5*s;u.a1.rotation.z=-a;u.a2.rotation.z=a;u.l1.rotation.x=u.l2.rotation.x=-.9*s}
function init3d(){
if(T3.R||!window.THREE)return;var cv=$("c3"),R;
try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){cv.style.display="none";return}
T3.R=R;T3.cv=cv;R.setPixelRatio(Math.min(window.devicePixelRatio||1,innerWidth<700?1.25:1.5));
var sc=new THREE.Scene(),cam=new THREE.PerspectiveCamera(50,1,.1,400),i,j,CUR;CUR=sc;function zone(dx,dz){var g=new THREE.Group();g.position.set(dx,0,dz);sc.add(g);CUR=g}function zend(){CUR=sc}
var M=function(c,o){o=o||{};o.color=c;if(o.roughness==null)o.roughness=.55;return new THREE.MeshStandardMaterial(o)};
var box=function(w,h,d,m,x,y,z){var b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);CUR.add(b);return b};
var CL=[0xffd60a,0xff5c9d,0x22e5ee,0xa855f7,0xfb923c,0x34d399],SK=[0xf1c27d,0xe0ac69,0xc68642,0x8d5524,0xffdbac],PK=0xff7ab5,AQ=0x2dd4c8;
var hl=new THREE.HemisphereLight(0xffffff,0xff9ccc,.6),dl=new THREE.DirectionalLight(0xffffff,.8);dl.position.set(10,22,14);sc.add(hl,dl);
var p1=new THREE.PointLight(0xff3d9a,1.5,48),p2=new THREE.PointLight(0x22e5ee,1.5,48);p1.position.set(-14,6,4);p2.position.set(14,6,4);sc.add(p1,p2);
sc.fog=new THREE.Fog(0xffd8ea,110,320);
var floorM=new THREE.MeshStandardMaterial({roughness:.8,map:ctex(128,128,function(g){g.fillStyle="#ffc2dc";g.fillRect(0,0,128,128);g.fillStyle="#b6f2ee";g.fillRect(0,0,64,64);g.fillRect(64,64,64,64)},33,13)});
var fl=new THREE.Mesh(new THREE.PlaneGeometry(66,26),floorM);fl.rotation.x=-Math.PI/2;fl.position.x=9;sc.add(fl);
var gr=new THREE.Mesh(new THREE.PlaneGeometry(400,400),M(0x1a1030));gr.rotation.x=-Math.PI/2;gr.position.y=-.06;sc.add(gr);
function sky(){var d=dk(),c=d?0x0b0824:0xffd8ea;sc.background=new THREE.Color(c);sc.fog.color.set(c);hl.intensity=d?.45:.95;dl.intensity=d?.55:.9;floorM.color.set(d?0x9a8fb8:0xffffff)}
sky();try{window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change",sky)}catch(e){}
var bw=new THREE.Mesh(new THREE.PlaneGeometry(66,9),new THREE.MeshBasicMaterial({map:ctex(512,100,function(g){g.fillStyle="#12082a";g.fillRect(0,0,512,100);var cs=["#ffd60a","#ff5c9d","#22e5ee","#a855f7","#fb923c"];for(var q=0;q<14;q++){g.fillStyle=cs[q%5];g.fillRect(8+q*36,18,26,64)}},1,1)}));bw.position.set(9,4.5,-13);sc.add(bw);
var sg=new THREE.Mesh(new THREE.PlaneGeometry(10,3.2),new THREE.MeshBasicMaterial({transparent:true,map:ctex(512,164,function(g){g.font="italic 900 150px Arial Black,Impact,sans-serif";g.textAlign="center";g.textBaseline="middle";g.shadowBlur=24;[["#ffd60a",-140,"U"],["#ffffff",0,"F"],["#22e5ee",140,"H"]].forEach(function(x){g.shadowColor=x[0];g.fillStyle=x[0];g.fillText(x[2],256+x[1],86)})},1,1)}));sg.position.set(0,6.2,-12.8);sc.add(sg);
box(66,.5,1.4,new THREE.MeshStandardMaterial({map:ctex(64,16,function(g){g.fillStyle="#fff";g.fillRect(0,0,64,16);g.fillStyle="#22d3c5";g.fillRect(0,0,32,16)},52,1)}),9,7.4,-12);
for(i=0;i<15;i++){[-12,12].forEach(function(z){var p=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,7,8),M(i%2?PK:AQ));p.position.set(-24+i*4.5,3.5,z);sc.add(p)})}
box(66,.12,.12,M(PK),9,7,12);
/* kids */
var gC=new THREE.CylinderGeometry(.22,.24,.7,10),gH=new THREE.SphereGeometry(.24,12,10),gL=new THREE.CylinderGeometry(.09,.09,.5,8),gA=new THREE.CylinderGeometry(.07,.07,.5,8);
function kid(c,sk){var g=new THREE.Group(),m=function(geo,col){return new THREE.Mesh(geo,M(col,{roughness:.6}))},h=m(gH,sk),l1=m(gL,0x222244),l2=m(gL,0x222244),a1=new THREE.Group(),a2=new THREE.Group(),x1=m(gA,sk),x2=m(gA,sk);
h.position.y=.6;l1.position.set(-.12,-.55,0);l2.position.set(.12,-.55,0);x1.position.y=x2.position.y=-.22;a1.add(x1);a2.add(x2);a1.position.set(-.3,.3,0);a2.position.set(.3,.3,0);
g.add(m(gC,c),h,l1,l2,a1,a2);g.rotation.order="YXZ";g.userData={a1:a1,a2:a2,l1:l1,l2:l2};CUR.add(g);return g}
var kids=[],kc=0,x,z;
for(i=0;i<12;i++)for(j=0;j<2;j++){x=-19+i*3.4;z=5.6+j*3.4;box(3.1,.22,3.1,M((i+j)%2?PK:AQ),x,.11,z);var pd=new THREE.Mesh(new THREE.BoxGeometry(2.6,.08,2.6),M(0x07070f,{roughness:.9}));pd.position.set(x,.2,z);sc.add(pd);
if((i+j)%2===0){kids.push({type:"j",k:kid(CL[kc%6],SK[kc%5]),pd:pd,x:x,z:z,ph:Math.random()*6,sp:4.5+Math.random()*2,H:1.8+Math.random()*1.2,sd:kc});kc++}}
for(i=0;i<4;i++){x=-10+i*3.4;var w=box(2.9,.1,3.8,M(0x07070f),x,1.8,-8.4);w.rotation.x=-1;var w2=box(3.2,.14,4.1,M(i%2?PK:AQ),x,1.75,-8.45);w2.rotation.x=-1}
zone(21,6);
/* ball pool + slide */
box(7.4,.8,.3,M(PK),11,.4,-2.7);box(7.4,.8,.3,M(PK),11,.4,4.7);box(.3,.8,7.4,M(PK),7.3,.4,1);box(.3,.8,7.4,M(PK),14.7,.4,1);
var IM=new THREE.InstancedMesh(new THREE.SphereGeometry(.24,8,6),new THREE.MeshStandardMaterial({roughness:.4}),360),d=new THREE.Object3D(),bc=[PK,AQ,0xffd60a,0xa78bfa,0xffffff,0xfb923c];
for(i=0;i<360;i++){d.position.set(7.8+Math.random()*6.4,.25+Math.random()*.4,-2.3+Math.random()*6.6);d.updateMatrix();IM.setMatrixAt(i,d.matrix);IM.setColorAt(i,new THREE.Color(bc[i%6]))}IM.instanceColor.needsUpdate=true;CUR.add(IM);
for(i=0;i<4;i++)kids.push({type:"b",k:kid(CL[(i+2)%6],SK[i%5]),x:9+i*1.4,z:i%2?2.5:-.5,sd:i*1.7});
var sl=box(1.6,.2,6.6,M(0x38bdf8),16,1.7,1);sl.rotation.x=.42;box(1.8,.2,1.6,M(PK),16,3,-2.2);box(.2,3,.2,M(AQ),15.2,1.5,-2.8);box(.2,3,.2,M(AQ),16.8,1.5,-2.8);
kids.push({type:"s",k:kid(0xff5c9d,SK[1]),u:0});
zend();
/* ninja */
box(8,.2,.2,M(0xffd60a),-16,6.2,0);var ropes=[];
for(i=0;i<9;i++){var rg=new THREE.Group(),rp=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,5,6),M(0xffffff)),rb=new THREE.Mesh(new THREE.SphereGeometry(.2,8,6),M(CL[i%6]));rp.position.y=-2.5;rb.position.y=-5.1;rg.add(rp,rb);rg.position.set(-19.5+i*.9,6.2,0);sc.add(rg);ropes.push(rg)}
box(6,5.5,.3,M(0xffd60a),-16,2.75,-12.4);for(i=0;i<22;i++){var hd=new THREE.Mesh(new THREE.SphereGeometry(.2,8,6),M(CL[i%6]));hd.position.set(-18.6+Math.random()*5.2,.6+Math.random()*4.6,-12.2);sc.add(hd)}
var rings=[];for(i=0;i<10;i++){var rn=new THREE.Mesh(new THREE.TorusGeometry(1.3,.1,8,24),new THREE.MeshBasicMaterial({color:CL[i%6]}));rn.position.set(-18+i*6.5,9+(i%2)*1.5,-4+(i%3)*3);sc.add(rn);rings.push(rn)}
/* ---- new activities ---- */
var anims=[];
function label(t,lx,ly,lz,lc){var cs=document.createElement("canvas");cs.width=512;cs.height=128;var g=cs.getContext("2d");g.fillStyle="rgba(7,8,22,.8)";g.fillRect(8,16,496,96);g.fillStyle=lc||"#fff";g.font="900 50px Arial,sans-serif";g.textAlign="center";g.textBaseline="middle";g.fillText(t,256,66);var sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cs),transparent:true}));sp.scale.set(5.2,1.3,1);sp.position.set(lx,ly,lz);CUR.add(sp)}
function BX(w,h,d,c,x,y,z){return box(w,h,d,M(c),x,y,z)}
function foamPit(cx,cz,w,dd,n,wc){BX(w+.4,.9,.3,wc,cx,.45,cz-dd/2);BX(w+.4,.9,.3,wc,cx,.45,cz+dd/2);BX(.3,.9,dd,wc,cx-w/2,.45,cz);BX(.3,.9,dd,wc,cx+w/2,.45,cz);
var f=new THREE.InstancedMesh(new THREE.BoxGeometry(.5,.5,.5),new THREE.MeshStandardMaterial({roughness:.9}),n),o=new THREE.Object3D(),fc=[0xffffff,0xfff1a8,0xbfeff0,0xffc4dc,0xe9d5ff];
for(var q=0;q<n;q++){o.position.set(cx-w/2+.4+Math.random()*(w-.8),.3+Math.random()*.35,cz-dd/2+.4+Math.random()*(dd-.8));o.rotation.set(Math.random(),Math.random(),Math.random());o.updateMatrix();f.setMatrixAt(q,o.matrix);f.setColorAt(q,new THREE.Color(fc[q%5]))}
f.instanceColor.needsUpdate=true;CUR.add(f)}
function walk(k,t,sp){k.userData.l1.rotation.x=Math.sin(t*sp)*.7;k.userData.l2.rotation.x=-Math.sin(t*sp)*.7}
function armsOut(k,a){k.userData.a1.rotation.z=-a;k.userData.a2.rotation.z=a}
function roller(rx,ry,rz,r,len,c){var g=new THREE.Group(),m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,len,16),M(c)),s=new THREE.Mesh(new THREE.BoxGeometry(r*.4,r*.4,len+.02),M(0xffffff));m.rotation.x=Math.PI/2;s.position.y=r;g.add(m,s);g.position.set(rx,ry,rz);CUR.add(g);return g}
var p3=new THREE.PointLight(0xff3d9a,1.3,50),p4=new THREE.PointLight(0x22e5ee,1.3,50);p3.position.set(32,6,8);p4.position.set(2,6,-6);sc.add(p3,p4);
foamPit(-16,0,9,8,380,0xffc4dc);
var cwm=new THREE.MeshStandardMaterial({roughness:.6,map:ctex(128,128,function(g){var cs=["#ff5c9d","#ffd60a","#22e5ee","#34d399"];g.fillStyle="#1e1b4b";g.fillRect(0,0,128,128);for(var a=0;a<4;a++)for(var b=0;b<4;b++){g.fillStyle=cs[(a+b)%4];g.beginPath();g.moveTo(a*32+3,b*32+29);g.lineTo(a*32+16,b*32+3);g.lineTo(a*32+29,b*32+29);g.fill()}},2,2)});
box(3.2,4.2,.3,cwm,-3,2.1,11.7);box(3.2,4.2,.3,cwm,3.5,2.1,11.7);
zone(-28,0);
/* foam pit + chain bridge + manual roller */
foamPit(31,-2,11,9,420,0x38bdf8);
BX(2,4.2,2.2,PK,24,2.1,-4);BX(2,4.2,2.2,PK,38,2.1,-4);BX(13,.1,.1,0xffd60a,31,5.2,-3.15);BX(13,.1,.1,0xffd60a,31,5.2,-4.85);
BX(2.2,1.1,2,AQ,33.5,.55,3.8);BX(2.2,1.1,2,AQ,33.5,.55,-7.8);
var plk=[];for(i=0;i<12;i++){var pg2=new THREE.Group(),pk=new THREE.Mesh(new THREE.BoxGeometry(.8,.08,1.6),M(0x8b5a2b)),c1=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,1,6),M(0xcbd5e1)),c2=c1.clone();pk.position.y=-1;c1.position.set(0,-.5,.8);c2.position.set(0,-.5,-.8);pg2.add(pk,c1,c2);pg2.position.set(25.5+i,5.2-.45*Math.sin(Math.PI*i/11),-4);CUR.add(pg2);plk.push(pg2)}
var bk1=kid(0xff5c9d,SK[2]);bk1.rotation.y=Math.PI/2;
var rl=roller(33.5,1.1,-2,.45,11.5,0xffd60a),rk=kid(0x22e5ee,SK[3]);rk.rotation.y=Math.PI;
anims.push(function(t,dt){var u=(t*.07)%1,x=25+u*12,uu=Math.min(1,Math.max(0,(x-25.5)/11));bk1.position.set(x,5.04-.45*Math.sin(Math.PI*uu)+Math.abs(Math.sin(t*8))*.05,-4);walk(bk1,t,8);armsOut(bk1,1.1);plk.forEach(function(p,q){p.rotation.z=Math.sin(t*2+q*.5)*.07});
var v=(t*.06)%1;rk.position.set(33.5,2.35+Math.sin(t*6)*.05,3.8-v*11.6);rk.rotation.z=Math.sin(t*4)*.2;walk(rk,t,5);armsOut(rk,1.3+Math.sin(t*5)*.3);rl.rotation.z=Math.sin(t*1.8)*1.2});
label("FOAM PIT",31,7.4,-2,"#22e5ee");label("CHAIN BRIDGE",27,7,-4,"#ffd60a");label("MANUAL ROLLER",37,3.6,3.6,"#ff74ae");
zend();
zone(-40,-9.4);
/* meltdown */
var mx=31,mz=9.4,disc=new THREE.Mesh(new THREE.CylinderGeometry(3.4,3.4,.3,32),M(PK));disc.position.set(mx,.15,mz);CUR.add(disc);BX(.4,2.2,.4,0xe2e8f0,mx,1.1,mz);
var ma=new THREE.Group(),am=new THREE.Mesh(new THREE.BoxGeometry(6.4,.25,.3),M(0xffd60a));am.rotation.z=.22;ma.add(am);ma.position.set(mx,1,mz);CUR.add(ma);
var mks=[];for(i=0;i<4;i++)mks.push({k:kid(CL[i],SK[i]),a:i*1.57,ph:i*1.3});
anims.push(function(t,dt){ma.rotation.y+=(1.3+.7*Math.sin(t*.5))*dt;mks.forEach(function(o){o.ph+=dt*5.5;var s=Math.abs(Math.sin(o.ph));o.k.position.set(mx+Math.cos(o.a)*2.5,1.1+s*1.3,mz+Math.sin(o.a)*2.5);pose(o.k,s)})});
label("MELTDOWN",31,4,9.4,"#ffd60a");
zend();
zone(-30,-4);
/* zorbing */
var zx=46,zz=3,zf=new THREE.Mesh(new THREE.CylinderGeometry(6.2,6.2,.1,40),M(0xdff7ff));zf.position.set(zx,.05,zz);CUR.add(zf);
var zr=new THREE.Mesh(new THREE.TorusGeometry(6.2,.2,8,40),M(AQ));zr.rotation.x=Math.PI/2;zr.position.set(zx,.5,zz);CUR.add(zr);
var zb=[];for(i=0;i<3;i++){var zg=new THREE.Group(),zs=new THREE.Mesh(new THREE.SphereGeometry(1.15,20,14),new THREE.MeshStandardMaterial({color:0xbfe9ff,transparent:true,opacity:.28,roughness:.1})),zw=new THREE.Mesh(new THREE.SphereGeometry(1.17,10,8),new THREE.MeshBasicMaterial({color:0xffffff,wireframe:true,transparent:true,opacity:.35})),zk=kid(CL[i+1],SK[i]);
zk.scale.set(.75,.75,.75);zk.position.set(0,-.2,0);zg.add(zs,zw,zk);zg.position.set(zx+(i-1)*2.5,1.2,zz+(i%2?1:-1)*2);zg.userData={vx:(Math.random()<.5?-1:1)*(1.5+Math.random()*2),vz:(Math.random()<.5?-1:1)*(1.5+Math.random()*2)};CUR.add(zg);zb.push(zg)}
anims.push(function(t,dt){zb.forEach(function(g,q){var u=g.userData;g.position.x+=u.vx*dt;g.position.z+=u.vz*dt;var dx=g.position.x-zx,dz=g.position.z-zz,r=Math.sqrt(dx*dx+dz*dz);if(r>4.9){var nx=dx/r,nz=dz/r,dp=u.vx*nx+u.vz*nz;if(dp>0){u.vx-=2*dp*nx;u.vz-=2*dp*nz}g.position.x=zx+nx*4.9;g.position.z=zz+nz*4.9}g.position.y=1.2+Math.abs(Math.sin(t*3+q))*.12;g.rotation.z-=u.vx*dt/1.15;g.rotation.x+=u.vz*dt/1.15})});
label("ZORBING BALL",46,4.4,3,"#22e5ee");
zend();
zone(17,8);
/* softplay kids zone: wall climb, ninja ropes, foam pit */
BX(5,2.2,.3,0xffd60a,8.5,1.1,-11);for(i=0;i<16;i++){var mh=new THREE.Mesh(new THREE.SphereGeometry(.1,6,5),M(CL[i%6]));mh.position.set(6.3+Math.random()*4.4,.3+Math.random()*1.8,-10.8);CUR.add(mh)}
var ck=kid(0xff5c9d,SK[4]);ck.scale.set(.7,.7,.7);
BX(4,.15,.15,0xffd60a,19,3.4,-6);BX(.15,3.4,.15,AQ,17,1.7,-6);BX(.15,3.4,.15,AQ,21,1.7,-6);var mrp=[];
for(i=0;i<5;i++){var rg3=new THREE.Group(),rp3=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,2.6,6),M(0xffffff)),rb3=new THREE.Mesh(new THREE.SphereGeometry(.16,8,6),M(CL[i%6]));rp3.position.y=-1.3;rb3.position.y=-2.7;rg3.add(rp3,rb3);rg3.position.set(17.5+i*.75,3.4,-6);CUR.add(rg3);mrp.push(rg3)}
foamPit(12,-7.4,5,3,80,0xffc4dc);var mk2=kid(0x22e5ee,SK[1]);mk2.scale.set(.6,.6,.6);
anims.push(function(t,dt){var u=(t*.1)%1,a=Math.sin(t*5);ck.position.set(8.5+Math.sin(u*9)*.5,.55+u*1.6,-10.6);ck.userData.a1.rotation.z=-(2.4+.4*a);ck.userData.a2.rotation.z=2.4-.4*a;ck.userData.l1.rotation.x=a*.5;ck.userData.l2.rotation.x=-a*.5;
mrp.forEach(function(r,q){r.rotation.z=Math.sin(t*1.6+q)*.3});mk2.position.set(11.5+Math.sin(t)*.8,.75+Math.abs(Math.sin(t*2.5))*.5,-7.4+Math.cos(t*.8)*.4);pose(mk2,.5+.5*Math.sin(t*5))});
label("KIDS CLIMB",8.5,3.3,-11,"#ffd60a");label("KIDS NINJA",19,5.1,-6,"#ff74ae");label("KIDS FOAM PIT",12,3,-7.4,"#22e5ee");
zend();
label("TRAMPOLINE ARENA",0,5.8,12,"#ffd60a");label("BALL POOL",32,3,12.5,"#ff74ae");label("SLIDE",37,5.6,6,"#38bdf8");label("NINJA ROPES",-16,8,0,"#ffd60a");label("WALL CLIMBING",0,5.6,11.7,"#22e5ee");label("WEB CLIMB",-16,6.6,-12,"#ff74ae");
/* you */
var YK=kid(0xffd60a,SK[0]);YK.scale.set(1.2,1.2,1.2);var yl=new THREE.PointLight(0xffd60a,1.4,10);YK.add(yl);
var yr=new THREE.Mesh(new THREE.RingGeometry(.8,1.05,28),new THREE.MeshBasicMaterial({color:0xffd60a,transparent:true,opacity:.8}));yr.rotation.x=-Math.PI/2;yr.position.y=.27;sc.add(yr);
var Y={px:0,pz:7.3,ph:0};
/* confetti */
var N=90,cp=new Float32Array(N*3),cc=new Float32Array(N*3),vv=[],pg=new THREE.BufferGeometry();pg.setAttribute("position",new THREE.BufferAttribute(cp,3));pg.setAttribute("color",new THREE.BufferAttribute(cc,3));
var pts=new THREE.Points(pg,new THREE.PointsMaterial({size:.4,vertexColors:true,transparent:true}));pts.frustumCulled=false;sc.add(pts);
for(i=0;i<N;i++){vv.push(new THREE.Vector3());var cl=new THREE.Color(CL[i%6]);cc.set([cl.r,cl.g,cl.b],i*3);cp[i*3+1]=-50}
T3.life=0;T3.burst=function(bx,bz){for(var q=0;q<N;q++){cp[q*3]=bx;cp[q*3+1]=.8;cp[q*3+2]=bz;vv[q].set((Math.random()-.5)*9,5+Math.random()*7,(Math.random()-.5)*9)}T3.life=1.8};
/* camera + input */
var rc=new THREE.Raycaster(),pl=new THREE.Plane(new THREE.Vector3(0,1,0),0),hit=new THREE.Vector3(),v2=new THREE.Vector2(),clk=new THREE.Clock(),cp0=new THREE.Vector3(0,9,26),ct0=new THREE.Vector3(0,1.5,0),tp=new THREE.Vector3(),tt=new THREE.Vector3();
var W=[[9,12,38,9,1,0],[0,7,20,0,1,6],[-9,5.5,12,-9,1,0],[3,8,15,3,2,-2],[-16,6,14,-16,2,-3],[32,8,20,32,1,3],[9,22,34,9,0,0],[-30,9,10,9,1,0],[30,12,32,9,0,0]];
function aim(){v2.set(T3.mx,-T3.my);rc.setFromCamera(v2,cam);if(rc.ray.intersectPlane(pl,hit)){T3.tx=Math.max(-19,Math.min(19,hit.x));T3.tz=Math.max(5.2,Math.min(9.4,hit.z))}}
function pm(e){T3.mx=e.clientX/innerWidth*2-1;T3.my=e.clientY/innerHeight*2-1;T3.moved=true;var h=$("hint");if(h)h.style.opacity=0}
addEventListener("pointermove",pm,{passive:true});
addEventListener("pointerdown",function(e){pm(e);if(!T3.on||e.target.closest("button,a,input,select,label,textarea,#cp,#cb"))return;aim();T3.burst(T3.tx,T3.tz)},{passive:true});
function rs(){var w=innerWidth,h=innerHeight;R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<.8?60:50;T3.mob=w/h<.9;T3.m=w/h<1?Math.min(2,.8/(w/h)):1;cam.updateProjectionMatrix()}rs();addEventListener("resize",rs);
function loop(){requestAnimationFrame(loop);if(!T3.on||document.hidden)return;var dt=Math.min(clk.getDelta(),.05),t=clk.elapsedTime;
T3.f++;if(T3.f%10===0&&T3.nodes){var best=1e9;T3.nodes.forEach(function(n){var r=n.getBoundingClientRect(),dd=Math.abs(r.top+r.height/2-innerHeight/2);if(dd<best){best=dd;T3.ci=+n.dataset.cam}})}
if(T3.ci===9){var oi=T3.fi;if(oi===0&&T3.mob){if(performance.now()>T3.hold&&t-T3.tt>6.5){T3.tt=t;T3.ti=T3.ti%(O.length-1)+1}oi=T3.ti}
var od=oi>0?O[oi][1]:[9,1.5,0,54,20];if(!T3.drag)T3.az+=dt*(oi>0?.3:.18);
tp.set(od[0]+od[3]*Math.sin(T3.az),od[4],od[2]+od[3]*Math.cos(T3.az));tt.set(od[0],od[1],od[2]);
var nm=O[oi>0?oi:0][0];if(T3.lab!==nm){T3.lab=nm;var le=$("ol");if(le)le.textContent=nm}}
else{var w=W[T3.ci]||W[0];tp.set(w[0]+T3.mx*3+Math.sin(t*.25)*.8,w[1]-T3.my*1.4,w[2]);tt.set(w[3],w[4],w[5])}
if(T3.m>1)tp.sub(tt).multiplyScalar(T3.m).add(tt);
cp0.lerp(tp,.045);ct0.lerp(tt,.045);cam.position.copy(cp0);cam.lookAt(ct0);
kids.forEach(function(o){var k=o.k;if(o.type==="j"){o.ph+=dt*o.sp;var s=Math.abs(Math.sin(o.ph)),cy=Math.floor(o.ph/Math.PI),fr=(o.ph/Math.PI)%1,dip=Math.pow(1-s,6)*.16;k.position.set(o.x,1.04+s*o.H-dip*2,o.z);k.rotation.x=(cy+o.sd)%4===0?fr*Math.PI*2:0;k.rotation.y+=dt*.8;o.pd.position.y=.2-dip;pose(k,s)}
else if(o.type==="b"){k.position.set(o.x,.55+Math.sin(t*2.2+o.sd)*.18,o.z);pose(k,.5+.5*Math.sin(t*3+o.sd))}
else{o.u=(o.u+dt*.22)%1;k.position.set(16,3.5-o.u*2.9,-2.4+o.u*6.2);k.rotation.x=-.5;pose(k,.3)}});
if(T3.moved)aim();Y.ph+=dt*6.5;var ys=Math.abs(Math.sin(Y.ph)),dx=T3.tx-Y.px,dz=T3.tz-Y.pz,yc=Math.floor(Y.ph/Math.PI);Y.px+=dx*Math.min(1,dt*3);Y.pz+=dz*Math.min(1,dt*3);
if(dx*dx+dz*dz>.06)YK.rotation.y=Math.atan2(dx,dz);YK.position.set(Y.px,1.2+ys*2.2,Y.pz);YK.rotation.x=yc%3===0?((Y.ph/Math.PI)%1)*Math.PI*2:0;pose(YK,ys);yr.position.x=Y.px;yr.position.z=Y.pz;yr.scale.setScalar(1+(1-ys)*.15);
ropes.forEach(function(r,q){r.rotation.z=Math.sin(t*1.3+q)*.25});rings.forEach(function(r,q){r.rotation.x+=dt*.6;r.rotation.y+=dt*(.3+q*.08)});
if(T3.life>0){T3.life-=dt;for(var q=0;q<N;q++){vv[q].y-=14*dt;cp[q*3]+=vv[q].x*dt;cp[q*3+1]+=vv[q].y*dt;cp[q*3+2]+=vv[q].z*dt}pg.attributes.position.needsUpdate=true;pts.material.opacity=Math.min(1,T3.life)}
anims.forEach(function(f){f(t,dt)});R.render(sc,cam)}
sc.add(YK);loop()}
