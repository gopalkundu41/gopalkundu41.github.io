import * as THREE from "three";
import {OrbitControls} from "three/addons/controls/OrbitControls.js";
import {GLTFLoader} from "three/addons/loaders/GLTFLoader.js";
import {DRACOLoader} from "three/addons/loaders/DRACOLoader.js";
import {RoomEnvironment} from "three/addons/environments/RoomEnvironment.js";

const $=x=>document.getElementById(x);
const scene=new THREE.Scene();
scene.background=new THREE.Color(0xf7f7f7);

const camera=new THREE.PerspectiveCamera(45,innerWidth/innerHeight,.001,10000);
camera.position.set(3,2.4,4);

const renderer=new THREE.WebGLRenderer({antialias:true,logarithmicDepthBuffer:true,powerPreference:"high-performance"});
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap;
const COARSE=matchMedia("(pointer: coarse)").matches;
renderer.setPixelRatio(Math.min(devicePixelRatio,COARSE?1.25:1.5));
renderer.setSize(innerWidth,innerHeight);
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping; // filmic roll-off: bright paint no longer clips to flat neon
renderer.toneMappingExposure=1.0;
$("viewer").appendChild(renderer.domElement);

// Soft image-based lighting so metal/plastic parts pick up realistic
// ambient reflections instead of looking flat. Wrapped defensively: on
// some mobile GPUs PMREM generation can fail, which previously left the
// whole viewer rendering solid black — fall back to the plain
// directional/hemisphere lights already in the scene instead.
try{
  const pmremGenerator=new THREE.PMREMGenerator(renderer);
  scene.environment=pmremGenerator.fromScene(new RoomEnvironment(),0.04).texture;
  if("environmentIntensity" in scene) scene.environmentIntensity=0.55;
}catch(err){
  console.warn("Environment lighting unavailable on this device, using direct lights only.",err);
}

const controls=new OrbitControls(camera,renderer.domElement);
controls.enableDamping=true;
controls.dampingFactor=.08;
controls.autoRotate=true;
controls.autoRotateSpeed=1.6;

let resumeAutoRotateTimer=null;
controls.addEventListener("start",()=>{
 controls.autoRotate=false;
 if(resumeAutoRotateTimer)clearTimeout(resumeAutoRotateTimer);
});
controls.addEventListener("end",()=>{
 resumeAutoRotateTimer=setTimeout(()=>{
   if(selectedIndex===-1) controls.autoRotate=true;
 },2500);
});

// ---- Smooth (eased) wheel / trackpad zoom ----
// OrbitControls applies each wheel notch instantly, which feels steppy.
// Intercept the wheel, accumulate a goal distance, and ease toward it every
// frame (frame-rate independent). Touch pinch is still handled by OrbitControls.
let zoomGoal=null,zoomLast=0,zoomT=0;
const _zdir=new THREE.Vector3();
function onWheelZoom(e){
 e.preventDefault();e.stopPropagation();
 if(!root)return;
 let dy=e.deltaY;
 if(e.deltaMode===1)dy*=16;else if(e.deltaMode===2)dy*=innerHeight;
 dy=Math.max(-240,Math.min(240,dy))*(e.ctrlKey?0.01:0.0016);
 const cur=camera.position.distanceTo(controls.target);
 if(zoomGoal===null||Math.abs(cur-zoomLast)>cur*.002){zoomGoal=cur;zoomLast=cur;zoomT=performance.now()}
 zoomGoal=Math.min(controls.maxDistance||Infinity,Math.max(controls.minDistance||1e-6,zoomGoal*Math.exp(dy)));
 controls.autoRotate=false;
 if(resumeAutoRotateTimer)clearTimeout(resumeAutoRotateTimer);
 resumeAutoRotateTimer=setTimeout(()=>{if(selectedIndex===-1)controls.autoRotate=true},2500);
 invalidate();
}
$("viewer").addEventListener("wheel",onWheelZoom,{passive:false,capture:true});
function stepZoom(now){
 if(zoomGoal===null)return false;
 const dt=Math.min(now-zoomT,50)||16;zoomT=now;
 const cur=camera.position.distanceTo(controls.target);
 if(Math.abs(cur-zoomLast)>cur*.002){zoomGoal=null;return false} // something else moved the camera
 let next=cur+(zoomGoal-cur)*(1-Math.exp(-dt/90));
 if(Math.abs(zoomGoal-next)<zoomGoal*.0008){next=zoomGoal;zoomGoal=null}
 _zdir.copy(camera.position).sub(controls.target).normalize();
 camera.position.copy(controls.target).addScaledVector(_zdir,next);
 zoomLast=next;
 return true;
}

const hemi=new THREE.HemisphereLight(0xfff6e8,0x9099a3,0.8);scene.add(hemi);
let key=new THREE.DirectionalLight(0xfff4e0,1.6);key.position.set(4,6,8);scene.add(key);
let fill=new THREE.DirectionalLight(0xdbe8ff,0.55);fill.position.set(-4,3,5);scene.add(fill);
let rim=new THREE.DirectionalLight(0xffffff,.5);rim.position.set(0,4,-6);scene.add(rim);
// Extra edge lights: separate dark parts (tyres, fork, rack) from a dark background.
// Their positions follow the camera so the model is always well lit while orbiting.
const rimL=new THREE.DirectionalLight(0xeaf1ff,0);scene.add(rimL);
const rimR=new THREE.DirectionalLight(0xfff1e2,0);scene.add(rimR);
const topL=new THREE.DirectionalLight(0xffffff,0);topL.position.set(0,10,0);scene.add(topL);

const LIGHTING={
 light:{exposure:1.0,env:1.0,hemi:0.35,key:1.5,fill:0.4,rim:0.5,rimLR:0,top:0},
 dark: {exposure:0.95,env:1.0,hemi:0.3,key:1.7,fill:0.35,rim:0.8,rimLR:1.0,top:0.35}
};
function setLighting(theme){
 const L=LIGHTING[theme]||LIGHTING.light;
 renderer.toneMappingExposure=L.exposure;
 if("environmentIntensity" in scene)scene.environmentIntensity=L.env;
 hemi.intensity=L.hemi;key.intensity=L.key;fill.intensity=L.fill;rim.intensity=L.rim;
 rimL.intensity=L.rimLR;rimR.intensity=L.rimLR;topL.intensity=L.top;
}
setLighting("light");
function followCamera(){
 // place the side edge-lights relative to where the camera is looking from
 const d=camera.position.clone().sub(controls.target);
 const r=Math.max(d.length(),1);
 const az=Math.atan2(d.x,d.z);
 const h=r*0.35;
 rimL.position.set(controls.target.x+Math.sin(az+2.4)*r,controls.target.y+h,controls.target.z+Math.cos(az+2.4)*r);
 rimR.position.set(controls.target.x+Math.sin(az-2.4)*r,controls.target.y+h,controls.target.z+Math.cos(az-2.4)*r);
}

const raycaster=new THREE.Raycaster();
const mouse=new THREE.Vector2();

let root,meshes=[],originals=[],modelSize=1,edges=false;
let selectedIndex=-1;
const originalMaterials=new Map();

function getBox(obj){obj.updateWorldMatrix(true,true);return new THREE.Box3().setFromObject(obj)}

function frameObject(obj,padding=3){
 const box=getBox(obj);if(box.isEmpty())return;
 const center=box.getCenter(new THREE.Vector3());
 const size=box.getSize(new THREE.Vector3());
 const radius=Math.max(size.x,size.y,size.z)*.5||.01;
 const distance=radius/Math.tan(THREE.MathUtils.degToRad(camera.fov*.5))*padding;
 let dir=camera.position.clone().sub(controls.target);
 if(dir.lengthSq()<1e-8)dir.set(1,1,1);
 dir.normalize();
 controls.target.copy(center);
 camera.position.copy(center).add(dir.multiplyScalar(distance));
 updateClipping();
 controls.update();
}

function updateClipping(){
 const d=Math.max(camera.position.distanceTo(controls.target),1e-6);
 const near=Math.max(d*0.02,modelSize*1e-4);
 const far=d+modelSize*30;
 if(Math.abs(near-camera.near)>near*0.05||Math.abs(far-camera.far)>far*0.05){
   camera.near=near;camera.far=far;camera.updateProjectionMatrix();
 }
}

function frameWhole(){
 const box=getBox(root),center=box.getCenter(new THREE.Vector3()),size=box.getSize(new THREE.Vector3());
 const radius=Math.max(...size.toArray())*.5||1;

 // Fit both vertically and horizontally, not just vertical FOV, so the
 // model fills the viewport on wide *and* narrow (mobile) aspect ratios.
 const vFov=THREE.MathUtils.degToRad(camera.fov*.5);
 const hFov=Math.atan(Math.tan(vFov)*camera.aspect);
 const distV=radius/Math.tan(vFov);
 const distH=radius/Math.tan(hFov);
 const padding=1.08; // small margin so the model isn't touching the edges
 const distance=Math.max(distV,distH)*padding;

 controls.target.copy(center);
 const dir=new THREE.Vector3(.8,.65,1).normalize();
 camera.position.copy(center).add(dir.multiplyScalar(distance));
 // keep the camera in a sensible range and above the floor
 controls.minDistance=radius*0.08;
 controls.maxDistance=radius*8;
 controls.maxPolarAngle=Math.PI*0.495;
 updateClipping();
 controls.update();
}

function addEdges(m){
 const e=new THREE.EdgesGeometry(m.geometry,35);
 const line=new THREE.LineSegments(e,new THREE.LineBasicMaterial({color:0x111111,transparent:true,opacity:.55,depthWrite:false}));
 line.userData.viewerEdge=true;
 m.add(line);
 m.userData.viewerEdge=line;
}

function build(){
 meshes=[];
 root.traverse(o=>{if(o.isMesh)meshes.push(o)});
 root.updateMatrixWorld(true);

 originals=meshes.map(m=>({
   position:m.position.clone(),
   quaternion:m.quaternion.clone(),
   scale:m.scale.clone(),
   center:getBox(m).getCenter(new THREE.Vector3())
 }));

 meshes.forEach((m,i)=>{
   originalMaterials.set(m,m.material);
 });
}

function restoreAllMaterials(){
 invalidate();
 meshes.forEach(m=>{
   const original=originalMaterials.get(m);
   if(original)m.material=original;
 });
}

function setIsolation(index){
 invalidate();
 meshes.forEach((m,i)=>{
   const original=originalMaterials.get(m);
   if(!original)return;

   if(i===index){
     const highlight=original.clone();
     highlight.transparent=false;
     highlight.opacity=1;
     highlight.depthWrite=true;
     if("emissive" in highlight){
       highlight.emissive=new THREE.Color(0x234e78);
       highlight.emissiveIntensity=.65;
     }
     m.material=highlight;
   }else{
     const ghost=original.clone();
     ghost.transparent=true;
     ghost.opacity=.08;
     ghost.depthWrite=false;
     m.material=ghost;
   }
 });
}

function updateList(index){
 // No component list in the UI anymore; kept as a no-op hook for future use.
}

function selectComponent(index,zoom=true){
 if(index<0||index>=meshes.length)return;
 selectedIndex=index;
 updateList(index);
 setIsolation(index);
 const m=meshes[index];
 controls.autoRotate=false;

 showStatus("<b>Selected:</b> "+(m.name||"Component")+"<br>Other components are transparent.");
 if(zoom)frameObject(m,3.0);
}

function showStatus(html){
 const el=$("status");
 el.innerHTML=html;
 el.classList.add("show");
}

function hideStatus(){
 $("status").classList.remove("show");
}

function clearSelection(){
 selectedIndex=-1;
 restoreAllMaterials();
 hideStatus();
 controls.autoRotate=true;
}

function explode(v){
 if(!meshes.length)return;
 const t=v/100;
 const box=new THREE.Box3();
 originals.forEach(o=>box.expandByPoint(o.center));
 const center=box.getCenter(new THREE.Vector3());

 meshes.forEach((m,i)=>{
   const o=originals[i];
   const dir=o.center.clone().sub(center);
   if(dir.lengthSq()<1e-10)dir.set(0,1,0);
   dir.normalize();
   m.position.copy(o.position).add(dir.multiplyScalar(modelSize*.9*t));
   m.quaternion.copy(o.quaternion);
   m.scale.copy(o.scale);
 });

 if(v>0){
   controls.autoRotate=false;
 }else if(selectedIndex===-1){
   controls.autoRotate=true;
 }
}

// Select a mesh directly from the 3D model.
function pickFromModel(event){
 const rect=renderer.domElement.getBoundingClientRect();
 mouse.x=((event.clientX-rect.left)/rect.width)*2-1;
 mouse.y=-((event.clientY-rect.top)/rect.height)*2+1;
 raycaster.setFromCamera(mouse,camera);

 // Only test actual assembly meshes, not the generated edge lines.
 const hits=raycaster.intersectObjects(meshes,false);
 if(!hits.length){
   if(selectedIndex!==-1)clearSelection();
   return;
 }

 const hit=hits[0].object;
 const index=meshes.indexOf(hit);
 if(index!==-1)selectComponent(index,true);
}

renderer.domElement.addEventListener("click",pickFromModel);

let shadowCanvas=null,shadowTex=null,currentTheme="light";
function paintShadow(theme){
 if(!shadowCanvas)return;
 const ctx=shadowCanvas.getContext("2d");
 ctx.clearRect(0,0,256,256);
 const grd=ctx.createRadialGradient(128,128,0,128,128,128);
 if(theme==="dark"){
   // soft cool light pool on the floor with a dark contact shadow under the bike
   grd.addColorStop(0,"rgba(0,0,0,0.45)");
   grd.addColorStop(0.28,"rgba(20,30,55,0.25)");
   grd.addColorStop(0.55,"rgba(95,143,217,0.10)");
   grd.addColorStop(1,"rgba(95,143,217,0)");
 }else{
   grd.addColorStop(0,"rgba(0,0,0,0.32)");
   grd.addColorStop(0.6,"rgba(0,0,0,0.12)");
   grd.addColorStop(1,"rgba(0,0,0,0)");
 }
 ctx.fillStyle=grd;
 ctx.fillRect(0,0,256,256);
 if(shadowTex)shadowTex.needsUpdate=true;
}
function addContactShadow(box){
 const size=Math.max(box.getSize(new THREE.Vector3()).x,box.getSize(new THREE.Vector3()).z)*1.8||1;
 shadowCanvas=document.createElement("canvas");
 shadowCanvas.width=256;shadowCanvas.height=256;
 shadowTex=new THREE.CanvasTexture(shadowCanvas);
 paintShadow(currentTheme);
 const mat=new THREE.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false});
 const geo=new THREE.PlaneGeometry(size,size);
 const shadow=new THREE.Mesh(geo,mat);
 shadow.rotation.x=-Math.PI/2;
 const center=box.getCenter(new THREE.Vector3());
 shadow.position.set(center.x,box.min.y+0.001,center.z);
 shadow.renderOrder=-1;
 scene.add(shadow);
}

// Glossy painted finish (clear-coat) for the coloured body parts, so highlights and
// reflections look like real paint instead of a flat colour.
const paintCache=new Map();
function toPaint(mt){
 if(!mt||!mt.isMeshStandardMaterial||mt.isMeshPhysicalMaterial||!mt.color)return mt;
 if(paintCache.has(mt.uuid))return paintCache.get(mt.uuid);
 const hsl={};mt.color.getHSL(hsl,THREE.SRGBColorSpace);
 const isPaint=hsl.s>0.35&&hsl.l>0.3&&hsl.l<0.85&&mt.metalness<0.6&&!mt.transparent;
 let out=mt;
 if(isPaint){
   const o={};
   ["name","color","map","normalMap","roughnessMap","metalnessMap","aoMap","emissive","emissiveMap","alphaMap","side","vertexColors","flatShading","aoMapIntensity","emissiveIntensity"].forEach(k=>{if(mt[k]!==undefined&&mt[k]!==null)o[k]=mt[k]});
   out=new THREE.MeshPhysicalMaterial(o);
   if(mt.normalScale)out.normalScale.copy(mt.normalScale);
   out.roughness=Math.min(Math.max(mt.roughness,0.3),0.55);
   out.metalness=Math.min(mt.metalness,0.2);
   out.clearcoat=1;
   out.clearcoatRoughness=0.06;
 }
 paintCache.set(mt.uuid,out);
 return out;
}

// ===== Colour swatches: recolour the painted body parts (frame, fenders) =====
// The scene lighting + ACES tone mapping brighten paint, so a picked colour would show up washed-out.
// lookOf() models what the renderer does to a paint colour (gain/ambient fitted from test renders, then ACES),
// and paintFor() inverts it, so a custom colour appears on screen close to what was picked.
const LOOK_GAIN=1.4431,LOOK_AMB=0.0539;
const A_IN=[0.59719,0.35458,0.04823,0.07600,0.90834,0.01566,0.02840,0.13383,0.83777];
const A_OUT=[1.60475,-0.53108,-0.07367,-0.10208,1.10813,-0.00605,-0.00327,-0.07276,1.07602];
const m3=(m,v)=>[m[0]*v[0]+m[1]*v[1]+m[2]*v[2],m[3]*v[0]+m[4]*v[1]+m[5]*v[2],m[6]*v[0]+m[7]*v[1]+m[8]*v[2]];
const toLin=c=>{c/=255;return c<=0.04045?c/12.92:Math.pow((c+0.055)/1.055,2.4)};
const toSrgb=x=>255*(x<=0.0031308?x*12.92:1.055*Math.pow(x,1/2.4)-0.055);
function lookOf(p,e){
 let v=m3(A_IN,p.map(x=>(LOOK_GAIN*x+LOOK_AMB)*e/0.6));
 v=v.map(x=>{const a=x*(x+0.0245786)-0.000090537,b=x*(0.983729*x+0.432951)+0.238081;return a/b});
 return m3(A_OUT,v).map(x=>toSrgb(Math.min(1,Math.max(0,x))));
}
function solve3(J,f){ // J*x=f by Cramer's rule
 const d=J[0]*(J[4]*J[8]-J[5]*J[7])-J[1]*(J[3]*J[8]-J[5]*J[6])+J[2]*(J[3]*J[7]-J[4]*J[6]);
 if(Math.abs(d)<1e-12)return null;
 const cr=(c)=>{const M=J.slice();M[c]=f[0];M[3+c]=f[1];M[6+c]=f[2];
   return (M[0]*(M[4]*M[8]-M[5]*M[7])-M[1]*(M[3]*M[8]-M[5]*M[6])+M[2]*(M[3]*M[7]-M[4]*M[6]))/d};
 return [cr(0),cr(1),cr(2)];
}
function paintFor(hex){
 const e=renderer.toneMappingExposure||1;
 const t=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
 let p=t.map(c=>Math.min(1,Math.max(0.002,(toLin(c)-LOOK_AMB)/LOOK_GAIN)));
 for(let it=0;it<25;it++){
   const f0=lookOf(p,e).map((x,i)=>x-t[i]);
   const J=new Array(9),h=1e-4;
   for(let j=0;j<3;j++){const q=p.slice();q[j]+=h;const fq=lookOf(q,e),fp=lookOf(p,e);for(let i=0;i<3;i++)J[i*3+j]=(fq[i]-fp[i])/h;}
   J[0]+=1e-3;J[4]+=1e-3;J[8]+=1e-3;
   const st=solve3(J,f0);if(!st)break;
   p=p.map((x,i)=>Math.min(1,Math.max(0,x-st[i])));
 }
 return p;
}
function initSwatches(){
 const paints=[...paintCache.values()].filter(m=>m.isMeshPhysicalMaterial&&m.clearcoat===1);
 if(!paints.length)return;
 const orig=paints.map(m=>m.color.clone());
 const REDUCE=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);
 const opts=[
   {n:"Original",hex:"#"+orig[0].getHexString(),keep:true},
   {n:"Red",hex:"#5c070b",sw:"#c9353b"},
   {n:"Orange",hex:"#a83204",sw:"#ee6b36"},
   {n:"Blue",hex:"#0a2478",sw:"#3552d6"},
   {n:"Black",hex:"#030304",sw:"#2b2c30"},
   {n:"White",hex:"#bcc0c6",sw:"#f1f3f5"}
 ];
 const wrap=document.createElement("div");
 wrap.id="swatches";wrap.setAttribute("role","group");wrap.setAttribute("aria-label","Bike colour");

 // the one visible control: a spinning rainbow ring around the current colour. Tap it to fan the swatches out.
 const toggle=document.createElement("button");
 toggle.id="sw-toggle";toggle.type="button";toggle.title="Change bike colour";
 toggle.setAttribute("aria-label","Change bike colour");toggle.setAttribute("aria-expanded","false");
 const setCur=c=>toggle.style.setProperty("--cur",c);
 setCur(opts[0].sw||opts[0].hex);
 const row=document.createElement("div");row.id="sw-row";
 wrap.append(toggle,row);

 const setOpen=v=>{wrap.classList.toggle("open",v);toggle.setAttribute("aria-expanded",String(v));if(v)wrap.classList.add("seen")};
 toggle.addEventListener("click",()=>setOpen(!wrap.classList.contains("open")));
 document.addEventListener("pointerdown",e=>{if(wrap.classList.contains("open")&&!wrap.contains(e.target))setOpen(false)});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&wrap.classList.contains("open")){setOpen(false);toggle.focus()}});

 // smooth paint blend: ease the material colour from where it is to where it's going
 let tw=0;
 const tweenTo=targets=>{
   cancelAnimationFrame(tw);
   if(REDUCE){paints.forEach((m,i)=>m.color.copy(targets[i]));invalidate();return}
   const from=paints.map(m=>m.color.clone()),t0=performance.now(),ms=550;
   const step=now=>{
     const k=Math.min(1,(now-t0)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
     paints.forEach((m,i)=>m.color.copy(from[i]).lerp(targets[i],e));
     invalidate();
     if(k<1)tw=requestAnimationFrame(step);
   };
   tw=requestAnimationFrame(step);
 };

 // custom colour: rainbow swatch that opens the browser's colour picker (live preview while dragging)
 const lab=document.createElement("label");
 lab.className="custom";lab.title="Custom colour";
 const inp=document.createElement("input");
 inp.type="color";inp.value="#2e9e5b";inp.setAttribute("aria-label","Pick a custom colour");
 lab.appendChild(inp);
 const clearSel=()=>{row.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed","false"));lab.classList.remove("on")};
 const applyCustom=()=>{
   cancelAnimationFrame(tw);
   const p=paintFor(inp.value);
   paints.forEach(m=>m.color.setRGB(p[0],p[1],p[2]));
   clearSel();lab.classList.add("on","set");lab.style.setProperty("--c",inp.value);setCur(inp.value);
   invalidate();
 };
 inp.addEventListener("input",applyCustom);
 inp.addEventListener("change",applyCustom);
 lab.addEventListener("click",()=>{if(lab.classList.contains("set")&&!lab.classList.contains("on"))applyCustom()});

 opts.forEach((o,i)=>{
   const b=document.createElement("button");
   b.type="button";b.title=o.n;b.setAttribute("aria-label",o.n+" colour");
   b.style.setProperty("--c",o.sw||o.hex);b.style.setProperty("--i",i);
   b.setAttribute("aria-pressed",i===0?"true":"false");
   b.addEventListener("click",()=>{
     tweenTo(paints.map((m,j)=>o.keep?orig[j].clone():new THREE.Color(o.hex)));
     clearSel();b.setAttribute("aria-pressed","true");setCur(o.sw||o.hex);
   });
   row.appendChild(b);
 });
 lab.style.setProperty("--i",opts.length);
 row.appendChild(lab);
 document.body.appendChild(wrap);

 // starting colour: white (the teal "Original" swatch is still there to go back to).
 // Applied before the model is revealed, so there is no teal flash.
 const def=opts.findIndex(o=>o.n==="White");
 if(def>-1){
   paints.forEach(m=>m.color.set(opts[def].hex));
   row.querySelectorAll("button").forEach((x,i)=>x.setAttribute("aria-pressed",i===def?"true":"false"));
   setCur(opts[def].sw||opts[def].hex);
   invalidate();
 }
}

// ===== Realism: real-time soft shadows on the floor + texture quality =====
let groundMat=null;
function setupRealism(box){
 const c=box.getCenter(new THREE.Vector3()),r=modelSize;
 key.target.position.copy(c);scene.add(key.target);
 key.position.set(c.x+r*0.9,c.y+r*1.8,c.z+r*1.1);
 key.castShadow=true;
 key.shadow.mapSize.set(COARSE?1024:2048,COARSE?1024:2048);
 const sc=key.shadow.camera;
 sc.left=-r*1.2;sc.right=r*1.2;sc.top=r*1.2;sc.bottom=-r*1.2;sc.near=r*0.1;sc.far=r*8;
 sc.updateProjectionMatrix();
 key.shadow.bias=-0.0004;
 key.shadow.normalBias=r*0.0025;

 const maxAniso=renderer.capabilities.getMaxAnisotropy();
 meshes.forEach(m=>{
   m.castShadow=true;m.receiveShadow=true;
   if(!Array.isArray(m.material)){
     const pm=toPaint(m.material);
     if(pm!==m.material){m.material=pm;originalMaterials.set(m,pm);}
   }
   const mats=Array.isArray(m.material)?m.material:[m.material];
   mats.forEach(mt=>{
     ["map","normalMap","roughnessMap","metalnessMap","aoMap","emissiveMap"].forEach(k=>{
       if(mt[k]){mt[k].anisotropy=maxAniso;mt[k].needsUpdate=true}
     });
     // avoid hard black speckles where paint and inner parts nearly touch
     mt.polygonOffset=true;mt.polygonOffsetFactor=1;mt.polygonOffsetUnits=1;
   });
 });

 groundMat=new THREE.ShadowMaterial({opacity:currentTheme==="dark"?0.6:0.3});
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(r*30,r*30),groundMat);
 ground.rotation.x=-Math.PI/2;
 ground.position.set(c.x,box.min.y+r*0.0004,c.z);
 ground.receiveShadow=true;ground.renderOrder=0;
 scene.add(ground);
}

const T0=performance.now();
function load(){
 const dracoLoader=new DRACOLoader();
 dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
 const gltfLoader=new GLTFLoader();
 gltfLoader.setDRACOLoader(dracoLoader);
 dracoLoader.preload();
 gltfLoader.load("assets/models/3d-test-model-for-web.glb",g=>{
   root=g.scene;
   scene.add(root);
   build();

   const b=getBox(root),s=b.getSize(new THREE.Vector3());
   modelSize=Math.max(...s.toArray())||1;
   addContactShadow(b);
   setupRealism(b);
   initSwatches();
   renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;

   frameWhole();
   explode(0);
   invalidate();
   // loader ends first, then the model is revealed - they never overlap
   Promise.resolve(window.__typeDone).then(()=>{
     $("loader").classList.add("done");
     setTimeout(()=>{document.body.classList.add("ready");invalidate();},450);
   });
   try{ if(parent!==window)parent.postMessage(JSON.stringify({type:"model-loaded"}),"*"); }catch(_){}
 },undefined,e=>{
   console.error(e);
   invalidate();$("loader").classList.add("done");document.body.classList.add("ready");
   showStatus("<b>Load failed.</b><br>"+(e.message||e));
 });
}

// Home view: restore every component, clear any selection and re-frame the whole model.
$("home").onclick=()=>{
 invalidate();
 explode(0);
 clearSelection();
 frameWhole();
};

addEventListener("resize",()=>{
 invalidate();
 camera.aspect=innerWidth/innerHeight;
 camera.updateProjectionMatrix();
 renderer.setSize(innerWidth,innerHeight);
});

let last=performance.now();
// Render on demand: draw a frame only when the camera moved or something changed,
// and not at all while the viewer is scrolled out of view or the tab is hidden.
let needsRender=true,viewerVisible=true;
function invalidate(){needsRender=true}
function loop(now){
 requestAnimationFrame(loop);
 if(!viewerVisible||document.hidden)return;
 const zoomed=stepZoom(now);
 const moved=controls.update()||zoomed;
 if(!moved&&!needsRender)return;
 needsRender=false;
 if(root)updateClipping();
 followCamera();
 renderer.render(scene,camera);
}
document.addEventListener("visibilitychange",invalidate);

function applyTheme(bg,theme){
 invalidate();
 if(!bg||!CSS.supports("color",bg))return;
 currentTheme=theme==="dark"?"dark":"light";
 document.documentElement.style.setProperty("--ld",currentTheme==="dark"?"#b9c4de":"#46566b");
 document.documentElement.style.setProperty("--ac",currentTheme==="dark"?"#86aae6":"#042d65");
 document.documentElement.style.setProperty("--lt",currentTheme==="dark"?"#e8ecf5":"#18262f");
 document.documentElement.style.setProperty("--lb",currentTheme==="dark"?"rgba(185,196,222,.28)":"rgba(70,86,107,.28)");
 document.documentElement.style.setProperty("--lg",currentTheme==="dark"?"rgba(185,196,222,.06)":"rgba(70,86,107,.06)");
 document.documentElement.style.setProperty("--lf",currentTheme==="dark"?"rgba(134,170,230,.22)":"rgba(4,45,101,.16)");
 setLighting(currentTheme);
 paintShadow(currentTheme);
 if(groundMat)groundMat.opacity=currentTheme==="dark"?0.6:0.3;
 document.documentElement.style.background=bg;
 document.body.style.background=bg;
 document.documentElement.style.colorScheme=theme==="dark"?"dark":"light";
 scene.background=new THREE.Color(bg);
}
addEventListener("message",e=>{
 if(e.source!==parent)return;
 let d=e.data;
 if(typeof d==="string"){try{d=JSON.parse(d)}catch(_){return}}
 if(!d)return;
 if(d.type==="visibility"){viewerVisible=!!d.visible;if(viewerVisible)invalidate();return;}
 if(d.type!=="theme")return;
 applyTheme(d.bg,d.theme);
});
// Tell the parent we're listening so it can send the current theme right away.
// (Plain strings only, so the message can always be cloned.)
try{ if(parent!==window)parent.postMessage(JSON.stringify({type:"viewer-ready"}),"*"); }catch(_){}
if(window.__earlyTheme)applyTheme(window.__earlyTheme.bg,window.__earlyTheme.theme);

load();
loop(performance.now());
