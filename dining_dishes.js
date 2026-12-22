// ===== dining_dishes.js: dishes ke builders + menu list =====
const GOLDc=0xd4af37, CREAM=0xfff6e6;
const dishMat=new THREE.MeshLambertMaterial({vertexColors:true,emissive:0x2a1a10});
const dFlame=new THREE.MeshBasicMaterial({color:0xffc94a});
const dU={cyl:new THREE.CylinderGeometry(1,1,1,18),fr:new THREE.CylinderGeometry(1,.72,1,16),sph:new THREE.SphereGeometry(1,12,9),
          tor:new THREE.TorusGeometry(1,.45,8,20),box:new THREE.BoxGeometry(1,1,1)};
const dQ=new THREE.Quaternion(), dE=new THREE.Euler(), dV=new THREE.Vector3(), dS=new THREE.Vector3(), dM=new THREE.Matrix4(), dC=new THREE.Color();

// chhote-chhote hisson ko ek hi mesh me jodta hai (halka)
function DB(){
  const P=[],N=[],C=[];
  return {
    add(geo,hex,x,y,z,sx,sy,sz,rx,ry,rz){
      dE.set(rx||0,ry||0,rz||0); dQ.setFromEuler(dE); dV.set(x,y,z); dS.set(sx,sy,sz); dM.compose(dV,dQ,dS);
      const g=(geo.index?geo.toNonIndexed():geo.clone()).applyMatrix4(dM);
      const pa=g.attributes.position.array, na=g.attributes.normal.array; dC.set(hex);
      for(let i=0;i<pa.length;i++){ P.push(pa[i]); N.push(na[i]); }
      for(let i=0;i<pa.length/3;i++) C.push(dC.r,dC.g,dC.b);
      g.dispose();
    },
    mesh(){
      const g=new THREE.BufferGeometry();
      g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));
      g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));
      g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
      const m=new THREE.Mesh(g,dishMat); m.userData.own=true; return m;
    }
  };
}

// ---------- CAKES ----------
const CAKES={
  chocolate:   {side:'frost', sponge:0x4a2614,cream:0x6b3a1e,frost:0x3d1d0f,drip:0x2a1209,top:'choco'},
  strawberry:  {side:'layers',sponge:0xffd9e2,cream:0xffffff,frost:0xff9db8,drip:0xff7aa2,top:'strawberry'},
  vanilla:     {side:'frost', sponge:0xfff0c8,cream:0xfffaf0,frost:0xfffaf0,drip:0xf6e3b0,top:'sprinkles'},
  butterscotch:{side:'layers',sponge:0xe9b25a,cream:0xfff0c8,frost:0xf4c776,drip:0xc77a1d,top:'nuts'},
  redvelvet:   {side:'layers',sponge:0xb3122c,cream:0xfffaf0,frost:0xfff6ec,drip:0xffffff,top:'crumbs'},
  blueberry:   {side:'frost', sponge:0xcdb8ff,cream:0xf4eeff,frost:0x9b7fe0,drip:0x6a4bb5,top:'blueberry'}
};
function buildCake(key){
  const c=CAKES[key], b=DB(), rr=Math.random, y0=.2, topY=y0+.38, tY=y0+.415;
  b.add(dU.cyl,GOLDc,0,.01,0,.2,.02,.2); b.add(dU.cyl,GOLDc,0,.09,0,.05,.14,.05);
  b.add(dU.cyl,GOLDc,0,.175,0,.48,.03,.48); b.add(dU.cyl,CREAM,0,.194,0,.45,.012,.45);       // cake stand
  if(c.side==='frost'){
    b.add(dU.cyl,c.frost,0,y0+.19,0,.31,.38,.31);
    for(let i=0;i<18;i++){ const a=i/18*6.2832; b.add(dU.sph,c.frost,Math.cos(a)*.31,y0+.02,Math.sin(a)*.31,.034,.034,.034); }
  } else {
    for(let i=0;i<3;i++) b.add(dU.cyl,c.sponge,0,y0+.055+i*.135,0,.3,.11,.3);
    for(let i=0;i<2;i++) b.add(dU.cyl,c.cream,0,y0+.1225+i*.135,0,.306,.025,.306);
  }
  b.add(dU.cyl,c.frost,0,topY+.0175,0,.315,.035,.315);
  for(let i=0;i<18;i++){ const a=i/18*6.2832; b.add(dU.sph,c.frost,Math.cos(a)*.3,tY,Math.sin(a)*.3,.03,.03,.03); }
  for(let i=0;i<16;i++){ const a=i/16*6.2832+.1, L=.05+.09*rr(), x=Math.cos(a)*.31, z=Math.sin(a)*.31;
    b.add(dU.cyl,c.drip,x,topY-L/2+.02,z,.02,L,.02); b.add(dU.sph,c.drip,x,topY-L+.02,z,.027,.027,.027); }
  const top=c.top;
  if(top==='choco'){
    for(let i=0;i<14;i++){ const a=rr()*6.2832, r=rr()*.22; b.add(dU.box,i%2?0x6b3a1e:0x24100a,Math.cos(a)*r,tY+.012,Math.sin(a)*r,.07,.012,.02,0,rr()*3.14,0); }
    for(let i=0;i<4;i++){ const a=i/4*6.2832+.4, x=Math.cos(a)*.24, z=Math.sin(a)*.24;
      b.add(dU.sph,0xd0102a,x,tY+.035,z,.042,.042,.042); b.add(dU.cyl,0x3a2a14,x,tY+.085,z,.004,.05,.004); }
  } else if(top==='strawberry'){
    for(let i=0;i<7;i++){ const a=i/7*6.2832, x=Math.cos(a)*.23, z=Math.sin(a)*.23, a2=a+3.1416/7;
      b.add(dU.sph,0xe0183c,x,tY+.045,z,.05,.058,.05); b.add(dU.sph,0x3caa5c,x,tY+.1,z,.03,.012,.03);
      b.add(dU.sph,0xffffff,Math.cos(a2)*.23,tY+.025,Math.sin(a2)*.23,.036,.03,.036); }
    b.add(dU.sph,0xe0183c,0,tY+.05,0,.06,.07,.06); b.add(dU.sph,0x3caa5c,0,tY+.115,0,.034,.012,.034);
  } else if(top==='sprinkles'){
    const SC=[0xff5c8a,0xffd166,0x4cc9f0,0x80ed99,0xb388ff,0xff9f1c];
    for(let i=0;i<46;i++){ const a=rr()*6.2832, r=Math.sqrt(rr())*.27; b.add(dU.box,SC[i%6],Math.cos(a)*r,tY+.006,Math.sin(a)*r,.03,.008,.008,0,rr()*3.14,0); }
    for(let i=0;i<5;i++){ const a=i/5*6.2832; b.add(dU.sph,0xffe9a8,Math.cos(a)*.24,tY+.03,Math.sin(a)*.24,.04,.04,.04); }
  } else if(top==='nuts'){
    for(let i=0;i<9;i++){ const a=i/9*6.2832; b.add(dU.sph,0xc89a5a,Math.cos(a)*.21,tY+.025,Math.sin(a)*.21,.055,.03,.032,0,a,0); }
    b.add(dU.sph,0xc77a1d,0,tY+.03,0,.09,.04,.09); b.add(dU.sph,0xe0a040,0,tY+.065,0,.05,.03,.05);
  } else if(top==='crumbs'){
    for(let i=0;i<26;i++){ const a=rr()*6.2832, r=Math.sqrt(rr())*.26; b.add(dU.sph,i%3?0x8e0f24:0xb3122c,Math.cos(a)*r,tY+.012,Math.sin(a)*r,.02,.016,.02); }
    for(let i=0;i<3;i++) b.add(dU.sph,0xffffff,0,tY+.03+i*.035,0,.07-i*.018,.04,.07-i*.018);
  } else {
    for(let i=0;i<18;i++){ const a=rr()*6.2832, r=Math.sqrt(rr())*.2; b.add(dU.sph,i%2?0x3b3fa8:0x4a4fc0,Math.cos(a)*r,tY+.03+rr()*.03,Math.sin(a)*r,.042,.042,.042); }
    for(let i=0;i<3;i++){ const a=i/3*6.2832+.5; b.add(dU.sph,0x3caa5c,Math.cos(a)*.24,tY+.02,Math.sin(a)*.24,.07,.012,.035,0,a,0); }
  }
  const g=new THREE.Group(), flames=[], CC=[0xffffff,0xff9db8,0xffd166,0x9be7ff,0xffffff];
  for(let i=0;i<5;i++){ const a=i/5*6.2832+.3, x=Math.cos(a)*.15, z=Math.sin(a)*.15;
    b.add(dU.cyl,CC[i],x,tY+.065,z,.014,.13,.014);
    const f=new THREE.Mesh(dU.sph,dFlame); f.position.set(x,tY+.15,z); f.scale.set(.017,.03,.017); g.add(f); flames.push(f); }
  g.add(b.mesh()); g.userData.flames=flames; return g;
}

// ---------- DONUTS ----------
function buildDonuts(){
  const b=DB(), rr=Math.random, R0=.115, dough=0xdca25c;
  b.add(dU.cyl,GOLDc,0,.015,0,.56,.03,.56); b.add(dU.cyl,CREAM,0,.034,0,.5,.012,.5);
  const ICE=[0x5a2e1a,0xff8fb3,0xfff1d6,0x7a5cd6,0xf0b44c,0x9be7ff], SP=[0xffffff,0xff5c8a,0xffd166,0x4cc9f0,0x80ed99,0xb388ff];
  const donut=(x,y,z,k)=>{
    b.add(dU.tor,dough,x,y,z,R0,R0,R0*.9,Math.PI/2,0,0);
    b.add(dU.tor,ICE[k%6],x,y+.022,z,R0*1.012,R0*1.012,R0*.62,Math.PI/2,0,0);
    for(let i=0;i<9;i++){ const a=rr()*6.2832; b.add(dU.box,SP[(rr()*6)|0],x+Math.cos(a)*R0,y+.056,z+Math.sin(a)*R0,.024,.007,.007,0,rr()*3.14,0); }
  };
  for(let i=0;i<5;i++){ const a=i/5*6.2832; donut(Math.cos(a)*.33,.088,Math.sin(a)*.33,i); }
  for(let i=0;i<3;i++) donut(0,.088+i*.088,0,i+1);
  const g=new THREE.Group(); g.add(b.mesh()); g.userData.flames=[]; return g;
}

// ---------- CUPCAKES ----------
function buildCupcakes(){
  const b=DB();
  b.add(dU.cyl,GOLDc,0,.015,0,.56,.03,.56); b.add(dU.cyl,CREAM,0,.034,0,.5,.012,.5);
  const SET=[[0xff9db8,0xfff1d6,0xd0102a],[0x9be7ff,0xff9db8,0xffd166],[0xffd166,0x7a4a2a,0xffffff],[0xb388ff,0xfff1d6,0xd0102a],[0x80ed99,0xffb3c7,0xffd166],[0xff7aa2,0xffffff,0x9be7ff]];
  const cup=(x,z,s)=>{
    b.add(dU.fr,s[0],x,.09,z,.1,.1,.1);
    b.add(dU.sph,0xc98a4b,x,.145,z,.1,.05,.1);
    b.add(dU.sph,s[1],x,.165,z,.098,.045,.098); b.add(dU.sph,s[1],x,.205,z,.072,.04,.072); b.add(dU.sph,s[1],x,.24,z,.046,.038,.046);
    b.add(dU.sph,s[2],x,.28,z,.028,.028,.028);
  };
  for(let i=0;i<5;i++){ const a=i/5*6.2832; cup(Math.cos(a)*.31,Math.sin(a)*.31,SET[i]); }
  cup(0,0,SET[5]);
  const g=new THREE.Group(); g.add(b.mesh()); g.userData.flames=[]; return g;
}

// ---------- MACARON TOWERS ----------
function buildMacarons(){
  const b=DB(), COLS=[0xffb3c7,0xa8e6cf,0xcdb4ff,0xffe08a,0xffc3a0,0x9be7ff], H=[4,3,5,3,4];
  b.add(dU.cyl,GOLDc,0,.015,0,.56,.03,.56); b.add(dU.cyl,CREAM,0,.034,0,.5,.012,.5);
  const mac=(x,y,z,c)=>{ b.add(dU.sph,c,x,y,z,.078,.03,.078); b.add(dU.cyl,CREAM,x,y+.02,z,.068,.022,.068); b.add(dU.sph,c,x,y+.04,z,.078,.03,.078); };
  for(let i=0;i<5;i++){ const a=i/5*6.2832, x=Math.cos(a)*.3, z=Math.sin(a)*.3; for(let k=0;k<H[i];k++) mac(x,.075+k*.085,z,COLS[(i+k)%6]); }
  mac(0,.075,0,COLS[5]); mac(0,.16,0,COLS[0]);
  const g=new THREE.Group(); g.add(b.mesh()); g.userData.flames=[]; return g;
}

// ---------- ICE CREAM SUNDAE ----------
function buildSundae(){
  const b=DB(), rr=Math.random;
  b.add(dU.cyl,GOLDc,0,.015,0,.3,.03,.3); b.add(dU.cyl,CREAM,0,.034,0,.26,.012,.26);
  b.add(dU.cyl,GOLDc,0,.055,0,.15,.03,.15); b.add(dU.cyl,GOLDc,0,.14,0,.035,.14,.035); b.add(dU.sph,GOLDc,0,.3,0,.2,.14,.2);
  b.add(dU.sph,0xff9db8,-.08,.42,.02,.13,.12,.13); b.add(dU.sph,0x5a2e1a,.09,.43,.04,.13,.12,.13); b.add(dU.sph,0xfff1c8,0,.45,-.09,.13,.12,.13);
  b.add(dU.sph,0x3a1c0e,0,.555,0,.09,.045,.09);
  b.add(dU.sph,0xffffff,0,.6,0,.06,.04,.06); b.add(dU.sph,0xffffff,0,.64,0,.045,.035,.045); b.add(dU.sph,0xffffff,0,.675,0,.03,.03,.03);
  b.add(dU.sph,0xd0102a,0,.72,0,.035,.035,.035);
  b.add(dU.box,0xe8c07a,.17,.52,.02,.05,.24,.012,0,0,-.4); b.add(dU.box,0xe8c07a,-.16,.52,.05,.05,.24,.012,0,0,.4);
  const SC=[0xff5c8a,0xffd166,0x4cc9f0,0x80ed99,0xffffff];
  for(let i=0;i<16;i++){ const a=rr()*6.2832, r=rr()*.1; b.add(dU.box,SC[i%5],Math.cos(a)*r,.575+rr()*.02,Math.sin(a)*r,.025,.007,.007,0,rr()*3.14,0); }
  const g=new THREE.Group(); g.add(b.mesh()); g.userData.flames=[]; return g;
}

// ===== MENU: har dish ki ek line. Nayi dish = upar builder function + yahan ek line =====
const DINING_MENU=[
  {c:'Cakes',n:'Chocolate Cake',e:'🍫',f:()=>buildCake('chocolate')},
  {c:'Cakes',n:'Strawberry Cake',e:'🍓',f:()=>buildCake('strawberry')},
  {c:'Cakes',n:'Vanilla Cake',e:'🤍',f:()=>buildCake('vanilla')},
  {c:'Cakes',n:'Butterscotch Cake',e:'🍮',f:()=>buildCake('butterscotch')},
  {c:'Cakes',n:'Red Velvet Cake',e:'❤️',f:()=>buildCake('redvelvet')},
  {c:'Cakes',n:'Blueberry Cake',e:'💜',f:()=>buildCake('blueberry')},
  {c:'Donuts & Cupcakes',n:'Donut Platter',e:'🍩',f:()=>buildDonuts()},
  {c:'Donuts & Cupcakes',n:'Cupcakes',e:'🧁',f:()=>buildCupcakes()},
  {c:'Sweets',n:'Macaron Towers',e:'🌈',f:()=>buildMacarons()},
  {c:'Sweets',n:'Ice Cream Sundae',e:'🍨',f:()=>buildSundae()}
];
