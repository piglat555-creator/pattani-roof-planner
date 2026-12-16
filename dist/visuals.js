'use strict';
const roofShapes=[
 {id:'flat',name:'หลังคาแบน',note:'พื้นที่อ้างอิงในแนวราบ'},
 {id:'shed',name:'เพิงหมาแหงน',note:'ลาดด้านเดียว'},
 {id:'butterfly',name:'หลังคาแบบผีเสื้อ',note:'ลาดเข้ารางกลาง 2 ด้าน'},
 {id:'gable',name:'หลังคาทรงจั่ว',note:'ลาดออก 2 ด้านเท่ากัน'},
 {id:'hip',name:'หลังคาทรงปั้นหยา',note:'4 ด้าน มุมลาดเท่ากัน'},
 {id:'gambrel',name:'หลังคาแบบไร้ทิศทาง',note:'แบบหักมุม 4 ผืนตามภาพ'}
];
const profiles=[
 {id:'760',name:'ลอนมาตรฐาน 760',cover:.76,extra:0,type:'ลอนเหลี่ยม · ยึดสกรู',path:'M5 52H30L40 21H55L65 52H100L110 21H125L135 52H170L180 21H195L205 52H240L250 21H265L275 52H295'},
 {id:'750',name:'ลอนมาตรฐาน 750',cover:.75,extra:5,type:'ลอนเหลี่ยม · ยึดสกรู',path:'M5 52H30L42 25H60L72 52H115L127 25H145L157 52H200L212 25H230L242 52H295'},
 {id:'wave',name:'ลอนคลื่น',cover:.762,extra:10,type:'ลอนโค้ง · ยึดสกรู',path:'M5 43Q17 15 29 43T53 43T77 43T101 43T125 43T149 43T173 43T197 43T221 43T245 43T269 43T293 43'},
 {id:'clip',name:'ลอนคลิปล็อก 700',cover:.70,extra:35,type:'ยึดคลิปซ่อนใต้แผ่น',path:'M5 52H24V13H38V52H108V13H122V52H192V13H206V52H276V13H290V52H295'},
 {id:'snap',name:'ลอนสแนปล็อก 500',cover:.50,extra:50,type:'ตะเข็บตั้ง · ยึดแบบซ่อน',path:'M5 52H30V12H42V20H36V52H145V12H157V20H151V52H260V12H272V20H266V52H295'}
];
function profileSVG(p){return `<svg viewBox="0 0 300 75" role="img" aria-label="ภาพหน้าตัด${p.name}"><path d="${p.path}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/><path d="M8 65H292M8 61V69M292 61V69" stroke="#97b6d7" stroke-width="1"/></svg>`}
function roofSVG(shape,color='#4f78aa',opts={},suffix='preview'){
 let W=Number.isFinite(opts.W)?opts.W:10,L=Number.isFinite(opts.L)?opts.L:12;
 if(shape==='hip'&&W>L)[W,L]=[L,W];
 const norm=12/Math.max(W,L);W*=norm;L*=norm;
 const pitch=(opts.pitch||30)*Math.PI/180,lower=(opts.lowerPitch||60)*Math.PI/180,upperShare=(opts.upperShare||50)/100;
 const z=2.7,peak=z+W/2*Math.tan(pitch),polys=[],walls=[];
 let section;
 if(shape==='flat')section=[[0,z],[W,z]];
 else if(shape==='shed')section=[[0,z+W*Math.tan(pitch)],[W,z]];
 else if(shape==='butterfly')section=[[0,peak],[W/2,z],[W,peak]];
 else if(shape==='gambrel'){
  const a=W/2*(1-upperShare),hinge=z+a*Math.tan(lower),top=hinge+W/2*upperShare*Math.tan(pitch);
  section=[[0,z],[a,hinge],[W/2,top],[W-a,hinge],[W,z]];
 }else section=[[0,z],[W/2,peak],[W,z]];
 const front=shape==='hip'?[[0,L,z],[W,L,z],[W,L,0],[0,L,0]]:[...section.map(([x,h])=>[x,L,h]),[W,L,0],[0,L,0]];
 walls.push({points:front,fill:'#f5f8fd'},{points:[[W,0,0],[W,L,0],[W,L,section[section.length-1][1]],[W,0,section[section.length-1][1]]],fill:'#dbe6f2'});
 if(shape==='hip'){
  const a=[W/2,W/2,peak],b=[W/2,L-W/2,peak];
  polys.push([[W,0,z],[W,L,z],b,a],[[0,L,z],[W,L,z],b],[[0,0,z],[0,L,z],b,a],[[0,0,z],[W,0,z],a]);
 }else{
  for(let i=section.length-2;i>=0;i--){const [x,h]=section[i],[nx,nh]=section[i+1];polys.push([[x,0,h],[x,L,h],[nx,L,nh],[nx,0,nh]])}
 }
 const depth=p=>p.reduce((s,[x,y])=>s+x+y,0)/p.length;
 polys.sort((a,b)=>depth(a)-depth(b));
 const project=([x,y,h])=>[(x-y)*1.1,(x+y)*.43-h*.9];
 const points=[...walls.flatMap(p=>p.points),...polys.flat()].map(project),xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
 const minx=Math.min(...xs),maxx=Math.max(...xs),miny=Math.min(...ys),maxy=Math.max(...ys),scale=Math.min(480/(maxx-minx),225/(maxy-miny));
 const xy=p=>{const [x,y]=project(p);return `${(60+(480-(maxx-minx)*scale)/2+(x-minx)*scale).toFixed(1)},${(35+(y-miny)*scale).toFixed(1)}`};
 const coords=ps=>ps.map(xy).join(' '),pattern=`ribs-${suffix}`;
 return `<svg class="roof-model" viewBox="0 0 600 340" role="img" aria-label="ภาพจำลอง${roofShapes.find(s=>s.id===shape).name}"><defs><pattern id="${pattern}" width="${opts.profile==='snap'?28:opts.profile==='clip'?23:16}" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(-26)"><path d="M0 0V20M3 0V20" stroke="white" stroke-opacity=".2" stroke-width="1.2"/></pattern></defs><ellipse cx="300" cy="278" rx="230" ry="23" fill="#dce7f4"/>${walls.map(w=>`<polygon points="${coords(w.points)}" fill="${w.fill}" stroke="#c8d7e8" stroke-width="1"/>`).join('')}${polys.map((p,i)=>`<polygon points="${coords(p)}" fill="${color}" stroke="#2a3e53" stroke-width="1.6"/><polygon points="${coords(p)}" fill="${i%2?'#fff':'#000'}" opacity="${i%2?'.06':'.05'}"/><polygon points="${coords(p)}" fill="url(#${pattern})"/>`).join('')}<g fill="#29639f" font-family="Noto Sans Thai,Tahoma,sans-serif" font-size="16"><text x="300" y="316" text-anchor="middle">${opts.caption||''}</text></g></svg>`;
}
