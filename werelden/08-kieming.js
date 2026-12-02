/* BioSphere – Wereld: kieming */
function buildKieming(){const CM=MOB>1?MOB*1.5:1;const TP='kieming';
 const w=newWorld({minD:2,maxD:30*CM,defD:13*CM,home:[.2,1.3],has:[TP],noIso:[TP]});const g=w.group;seed=251;
 const tw=()=>tierOf(TP),t3=()=>tw()>=3;const mat=(c,o)=>std(c,Object.assign({roughness:.6,bump:0},o||{}));
 /* grond (doorsnede, zoals achter glas) */
 const soil=new THREE.Mesh(new THREE.BoxGeometry(6.4,4.4,2.2),mat('#5a3d24',{roughness:1,bump:.05}));soil.position.set(0,-2.2,-1.15);g.add(pickable(w,soil,TP));
 const stM=mat('#7a6048',{roughness:.9});for(let i=0;i<40;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.04+rnd()*.07,8,6),stM);s.position.set(-3.1+rnd()*6.2,-4.3+rnd()*4.2,-.02+rnd()*.03);s.scale.z=.4;g.add(pickable(w,s,TP))}
 const ZP=.3,BS=V(0,-1.35,ZP);/* plek van het zaad */
 /* hele boon (zaadhuid) en later het restje zaadhuid */
 const huidM=mat('#8a4b32',{roughness:.4});const bean=fHold(pickable(w,new THREE.Mesh(beanGeo(.62),huidM),TP));bean.position.copy(BS);g.add(bean);
 const rest=fHold(pickable(w,new THREE.Mesh(beanGeo(.62,-.1),mat('#6e3a26',{roughness:.6})),TP));rest.position.copy(BS).add(V(.35,-.12,-.05));rest.rotation.z=.5;rest.visible=false;g.add(rest);
 /* water */
 const wm=mat('#5fb7e8',{roughness:.2});const WD=[...Array(10)].map((_,i)=>{const m=fHold(pickable(w,new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),wm),TP));m.visible=false;g.add(m);const a=i/10*6.283;m.from=BS.clone().add(V(Math.cos(a)*1.3,Math.sin(a)*1.0,0));return m});
 /* kiemwortel en zijwortels (groeien via drawRange) */
 const rm=mat('#f1ead6',{roughness:.55});const grow=(pts,r,seg)=>{const c=new THREE.CatmullRomCurve3(pts);const ge=new THREE.TubeGeometry(c,seg,r,8,false);const m=new THREE.Mesh(ge,rm);g.add(pickable(w,m,TP));ge.setDrawRange(0,0);return{c,ge,seg,set(u){ge.setDrawRange(0,Math.round(c01(u)*seg)*48)}}};
 const RT=grow([BS.clone().add(V(-.15,-.1,0)),V(-.25,-1.8,ZP),V(-.1,-2.6,ZP),V(-.2,-3.5,ZP),V(-.1,-4.1,ZP)],.06,80);
 const ZW=[[.35,1],[.5,-1],[.65,1],[.78,-1]].map(([u,s])=>{const o=RT.c.getPointAt(u);return{u,r:grow([o,o.clone().add(V(s*.35,-.15,0)),o.clone().add(V(s*.75,-.45,0)),o.clone().add(V(s*.95,-.85,0))],.03,30)}});
 /* kiemstengel (wordt elke stap opnieuw gemaakt) */
 const stM2=mat('#c9dc8a',{roughness:.5});let stem=null;
 /* zaadlobben en eerste blaadjes aan de top van de stengel */
 const CG=new THREE.Group();g.add(CG);const lobM=mat('#efe3b8',{roughness:.55});const LB=[-1,1].map(s=>{const p=new THREE.Group();const m=new THREE.Mesh(beanGeo(.72,0,s>0),lobM);m.rotation.y=Math.PI/2;m.rotation.z=Math.PI/2;m.position.set(s*.02,.66,0);p.add(pickable(w,m,TP));CG.add(p);return p});
 const lfM=mat('#5fae3f',{roughness:.5,side:THREE.DoubleSide});const LF=[-1,1].map(s=>{const p=new THREE.Group();const P=(u,v)=>{const wd=.26*Math.sin(Math.PI*Math.pow(u,.8));return V(s*(u*.85),u*.35+.3*u*(1-u)+v*wd,.08*(1-v*v)*wd)};const m=new THREE.Mesh(fSurf(P,(u)=>fMix('#9ccf5a','#4f9a32',u),10,6),mat('#ffffff',{vertexColors:true,side:THREE.DoubleSide}));p.add(pickable(w,m,TP));p.position.y=.95;CG.add(p);return p});
 const huL=lin('#efe3b8'),grL=lin('#a9c35c');
 const st={};
 function kRun(T){T=Math.max(0,T||0);
  const sw=1+.22*seg(T,1.2,2.4);bean.scale.setScalar(sw);bean.visible=T<3.8;rest.visible=T>=3.8;
  WD.forEach((m,i)=>{const t0=1.2+i*.09,u=c01((T-t0)/.6);m.visible=T>=t0&&u<1;m.position.copy(m.from).lerp(BS,sm(u))});
  RT.set(T<2.4?0:T<3.8?.45*seg(T,2.4,3.8):.45+.55*seg(T,3.8,7.0));
  ZW.forEach((z,i)=>z.r.set(seg(T,4.2+i*.3,6.4+i*.15)));
  /* stengel: eerst een boog (haak), daarna recht */
  const up=seg(T,3.8,5.4),Y=-1.3+2.45*up+.7*seg(T,5.4,7.0),h=T<5.4?1:1-seg(T,5.4,6.3);
  if(stem){g.remove(stem);stem.geometry.dispose();w.picks.splice(w.picks.indexOf(stem),1);stem=null}
  let E=BS.clone(),tg=V(0,1,0);
  if(T>3.8){const P0=BS.clone().add(V(-.1,.05,0)),Sx=V(0,Math.max(P0.y+.2,Y),ZP);E=Sx.clone().add(V(h*.42,.38*(1-h)-.3*h,0));
   const pts=[P0,P0.clone().lerp(Sx,.5).add(V(.05,0,0)),Sx,Sx.clone().add(V(h*.25,.2*(1-h)+.12*h,0)),E];const cu=new THREE.CatmullRomCurve3(pts);
   stem=new THREE.Mesh(new THREE.TubeGeometry(cu,40,.075,8,false),stM2);g.add(pickable(w,stem,TP));tg=cu.getTangentAt(1)}
  CG.visible=T>=3.8;CG.position.copy(E);CG.quaternion.setFromUnitVectors(V(0,1,0),tg.normalize());
  const op=seg(T,5.4,6.4),shr=1-.3*seg(T,6.0,7.0);LB.forEach((p,i)=>{p.rotation.z=(i?-1:1)*(.05+.75*op);p.scale.setScalar(shr)});
  LB.forEach(p=>p.children[0].material.color.copy(huL).lerp(grL,seg(T,5.0,6.4)));
  const lg=seg(T,5.6,7.0);LF.forEach((p,i)=>{p.visible=T>=5.4;p.scale.setScalar(.15+.85*lg);p.rotation.z=(i?-1:1)*(-.2+.6*lg)});
  st.E=E}
 kRun(0);
 /* fHold-onderdelen in CG zijn groepen; zichtbaarheid van CG en LF wordt hier gezet (groepen) */
 w.procs={[TP]:{run:kRun,steps:()=>[
  {a:0,b:1.2,x:['Een zaad (boon) ligt in de grond. Het is droog en rust. Voor kieming zijn water, zuurstof en de juiste temperatuur nodig.',t3()?'Een droog zaad is in rust: er gebeurt bijna niets. Voor kieming zijn water, zuurstof (lucht in de grond) en een geschikte temperatuur nodig. Licht is voor de kieming meestal niet nodig.':'Een zaad (boon) ligt in de grond. Een droog zaad rust. Om te kiemen zijn water, zuurstof en een geschikte temperatuur nodig. Licht is niet nodig.']},
  {a:1.2,b:2.4,x:['Het zaad neemt water op uit de grond en zwelt op.',t3()?'Het zaad neemt water op en zwelt. Door het water komen de stofwisseling en de celademhaling op gang; daarvoor is zuurstof nodig. Het reservevoedsel in de zaadlobben wordt afgebroken.':'Het zaad neemt water op en zwelt op. Nu komt de groei op gang. De kiem gebruikt het reservevoedsel uit de zaadlobben.']},
  {a:2.4,b:3.8,x:['De zaadhuid scheurt. Eerst groeit de kiemwortel naar beneden de grond in.',t3()?'De zaadhuid scheurt open en de kiemwortel groeit als eerste naar beneden. Zo zit het kiemplantje vast en kan het water opnemen.':'De zaadhuid scheurt open. De kiemwortel groeit als eerste naar beneden. Zo zit het plantje vast en kan het water opnemen.']},
  {a:3.8,b:5.4,x:['De kiemstengel groeit omhoog in een boog. Hij trekt de zaadlobben mee boven de grond.',t3()?'De kiemstengel strekt zich in een haakvorm omhoog en trekt de zaadlobben boven de grond (bij de boon). De haak beschermt de top tegen beschadiging door de grond. Er groeien zijwortels.':'De kiemstengel groeit in een boog omhoog en trekt de zaadlobben boven de grond. Ondertussen groeien er zijwortels aan de kiemwortel.']},
  {a:5.4,b:7.0,x:['De stengel wordt recht. De eerste blaadjes vouwen open en worden groen. De zaadlobben worden kleiner: het voedsel is op. Nu is het een kiemplant.',t3()?'In het licht strekt de stengel zich; de eerste blaadjes ontvouwen en maken bladgroen aan. Vanaf nu maakt het kiemplantje zelf glucose door fotosynthese. De zaadlobben schrompelen: hun reservevoedsel is opgebruikt. De zaadhuid blijft achter in de grond.':'De stengel wordt recht. De eerste blaadjes vouwen open en worden groen: nu kan het plantje zelf voedsel maken met licht (fotosynthese). De zaadlobben worden kleiner, want het reservevoedsel is op. De zaadhuid blijft in de grond achter.']}],
  dyn:T=>{const o=[];o.push(lab(V(-2.6,-.45,.05),'grond'));
   if(T<3.8){o.push(lab(BS.clone().add(V(.55,.3,.1)),'zaad (boon)'));if(T>=1.2&&T<2.4)o.push(lab(BS.clone().add(V(-1.2,.6,0)),'water'))}
   if(T>=2.6)o.push(lab(RT.c.getPointAt(Math.min(.5,.2+.3*seg(T,2.4,3.8))),'kiemwortel'));
   if(T>=4.8)o.push(lab(ZW[2].r.c.getPointAt(.7),'zijwortel'));
   if(T>=3.8){o.push(lab(st.E.clone().add(V(.35,.25,.1)),'zaadlobben'));if(T>=4.4)o.push(lab(V(.05,Math.min(st.E.y-.6,-.2),ZP+.05),'kiemstengel'));o.push(lab(rest.position.clone().add(V(.25,-.1,.1)),'zaadhuid'))}
   if(T>=5.9)o.push(lab(st.E.clone().add(V(-.1,.75,.1)),'eerste blaadjes'));
   if(T>=6.6)o.push(lab(st.E.clone().add(V(1.2,.1,.1)),'kiemplant'));
   return o}}};
 w.anchors={};w.focus={[TP]:[V(0,-.6,0),14.5*CM]};w.view={[TP]:V(.18,.12,1)};
 const LG=a=>a.map(([c,t])=>`<div><span style="background:${c}"></span>${t}</div>`).join('');
 Object.defineProperty(w,'legend',{get:()=>LG([['#8a4b32','zaadhuid'],['#efe3b8','zaadlobben'],['#f1ead6','kiemwortel en zijwortels'],['#c9dc8a','kiemstengel'],['#5fae3f','eerste blaadjes'],['#5fb7e8','water'],['#5a3d24','grond']])});
 Object.defineProperty(w,'legends',{get:()=>({[TP]:w.legend})});
 return w}

/* ---------- indeling van organismen: modellen en één algemene 3D-wereld voor alle groepen (1 dec) ---------- */
/* TAXM: modellen per naam. Voorlopige modellen in code; later te vervangen door een GLB-bestand: TAXM.vogel='modellen/vogel.glb'. */
