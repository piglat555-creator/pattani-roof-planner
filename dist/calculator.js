(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.RoofCalc=api;})(typeof globalThis!=='undefined'?globalThis:this,function(){
 const SHAPES=['flat','shed','butterfly','gable','hip','gambrel'];
 const STOCK=[2,3,4,5,6,8,10,12],rad=d=>d*Math.PI/180,round=n=>Math.round((n+Number.EPSILON)*100)/100,ceilCent=n=>Math.ceil(n*100-1e-8)/100;
 function geometry(o){
  const errors=[];
  for(const [key,label,min,max] of [['width','ความกว้างตัวอาคาร',.1,60],['length','ความยาวตัวอาคาร',.1,100],['overhangWidth','ชายคาด้านกว้าง',0,5],['overhangLength','ชายคาด้านยาว',0,5]])if(!Number.isFinite(o[key])||o[key]<min||o[key]>max)errors.push(`${label}ต้องอยู่ระหว่าง ${min}–${max} เมตร`);
  if(!SHAPES.includes(o.shape))errors.push('กรุณาเลือกรูปทรงหลังคา');
  if(o.shape!=='flat'&&(!Number.isFinite(o.pitch)||o.pitch<=0||o.pitch>60))errors.push('มุมลาดเอียงต้องมากกว่า 0 และไม่เกิน 60 องศา');
  if(o.shape==='gambrel'){
   if(!Number.isFinite(o.lowerPitch)||o.lowerPitch<=0||o.lowerPitch>75)errors.push('มุมช่วงล่างต้องมากกว่า 0 และไม่เกิน 75 องศา');
   if(!Number.isFinite(o.upperShare)||o.upperShare<10||o.upperShare>90)errors.push('สัดส่วนแนวราบช่วงบนต้องอยู่ระหว่าง 10–90%');
   if(o.lowerPitch<=o.pitch)errors.push('หลังคาหักมุมตามภาพต้องให้มุมช่วงล่างมากกว่าช่วงบน');
   if(!Number.isFinite(o.jointOverlap)||o.jointOverlap<0||o.jointOverlap>1)errors.push('ระยะซ้อนที่รอยหักต้องอยู่ระหว่าง 0–1 เมตร');
  }
  if(errors.length)return {ok:false,errors};
  const W=o.width+2*o.overhangWidth,L=o.length+2*o.overhangLength,pitch=o.shape==='flat'?0:o.pitch,faces=[];
  let ridge=0,hip=0,valley=0,fold=0;
  function face(name,eave,run,angle,kind='rectangle',side=0){
   const cosine=Math.cos(rad(angle));
   const projectedArea=kind==='rectangle'?eave*run:kind==='triangle'?eave*run/2:run*(eave-run);
   const lap=o.shape==='gambrel'&&name.includes('ล่าง')?o.jointOverlap:0;
   faces.push({name,eave,run,angle,cosine,kind,side,lap,projectedArea,area:projectedArea/cosine,maxSlope:run/cosine,cutSlope:run/cosine+lap});
  }
  if(['flat','shed'].includes(o.shape))face('ผืนหลังคา',L,W,pitch);
  if(['gable','butterfly'].includes(o.shape)){
   face('ด้านซ้าย',L,W/2,pitch);face('ด้านขวา',L,W/2,pitch);
   if(o.shape==='gable')ridge=L;else valley=L;
  }
  if(o.shape==='hip'){
   const along=Math.max(W,L),across=Math.min(W,L),r=across/2;
   face('ด้านยาว 1',along,r,pitch,'trapezoid');face('ด้านยาว 2',along,r,pitch,'trapezoid');
   face('ด้านหัว 1',across,r,pitch,'triangle');face('ด้านหัว 2',across,r,pitch,'triangle');
   ridge=along-across;hip=4*r*Math.sqrt(2+Math.tan(rad(pitch))**2);
  }
  if(o.shape==='gambrel'){
   const upper=W/2*o.upperShare/100,lower=W/2-upper;
   face('ซ้ายช่วงบน',L,upper,pitch,'rectangle',1);face('ซ้ายช่วงล่าง',L,lower,o.lowerPitch,'rectangle',1);
   face('ขวาช่วงบน',L,upper,pitch,'rectangle',2);face('ขวาช่วงล่าง',L,lower,o.lowerPitch,'rectangle',2);
   ridge=L;fold=2*L;
  }
  const area=faces.reduce((s,f)=>s+f.area,0),planArea=W*L,maxSlope=Math.max(...faces.map(f=>f.maxSlope));
  return {ok:true,W,L,faces,area,planArea,maxSlope,maxCutLength:Math.max(...faces.map(f=>f.cutSlope)),ridge,hip,valley,fold,factor:area/planArea,pitch};
 }
 function requiredRun(f,x){if(f.kind==='rectangle')return f.run;return Math.max(0,Math.min(f.run,x,f.eave-x));}
 function calculate(o){
  const g=geometry(o);if(!g.ok)return g;
  const errors=[];
  if(!Number.isFinite(o.cover)||o.cover<.2||o.cover>1.5)errors.push('ความกว้างใช้งานต้องอยู่ระหว่าง 0.20–1.50 เมตร');
  if(!['custom','stock'].includes(o.mode))errors.push('กรุณาเลือกรูปแบบการสั่งซื้อ');
  if(!Number.isFinite(o.waste)||o.waste<0||o.waste>20)errors.push('เปอร์เซ็นต์แผ่นสำรองต้องอยู่ระหว่าง 0–20%');
  if(o.mode==='custom'&&ceilCent(g.maxCutLength)>30)errors.push('ความยาวสั่งซื้อเกินช่วงสั่งตัดจำลอง 30 เมตร กรุณาให้ร้านวางแผนแบ่งแผ่นและรอยต่อ');
  if(o.mode==='stock'&&(!STOCK.includes(o.stock)||o.stock+1e-9<g.maxCutLength))errors.push(`แผ่นสำเร็จรูปต้องยาวอย่างน้อย ${ceilCent(g.maxCutLength).toFixed(2)} เมตร เลือกแผ่นที่ยาวพอหรือเปลี่ยนเป็นสั่งตัด`);
  for(const key of ['rate','insulationRate','accessoryRate','laborRate','delivery'])if(!Number.isFinite(o[key])||o[key]<0)errors.push('อัตราราคาต้องเป็นตัวเลขที่ไม่ติดลบ');
  if(errors.length)return {ok:false,errors,geometry:g};
  const groups=new Map(),faceResults=[];let baseQuantity=0,baseLinear=0;
  function addGroup(length,quantity,reserve=false){const key=`${length.toFixed(2)}-${reserve}`;const group=groups.get(key)||{length,quantity:0,reserve};group.quantity+=quantity;groups.set(key,group)}
  for(const f of g.faces){
   const count=Math.ceil(f.eave/o.cover-1e-9);let linear=0;const lengths=[];
   for(let i=0;i<count;i++){
    const a=i*o.cover,b=Math.min((i+1)*o.cover,f.eave),mid=f.eave/2;
    // Maximum required run over the strip, including the central plateau or apex.
    const run=Math.max(requiredRun(f,a),requiredRun(f,b),requiredRun(f,Math.max(a,Math.min(b,mid))));
    const length=o.mode==='custom'?Math.max(.5,ceilCent(run/f.cosine+f.lap)):o.stock;
    lengths.push(length);linear+=length;addGroup(length,1);
   }
   baseQuantity+=count;baseLinear+=linear;faceResults.push({...f,count,linear,lengths});
  }
  const reserveQuantity=Math.max(0,Math.ceil(baseQuantity*o.waste/100-1e-9)),reserveLength=o.mode==='custom'?Math.max(.5,ceilCent(g.maxCutLength)):o.stock;
  if(reserveQuantity)addGroup(reserveLength,reserveQuantity,true);
  const linear=round(baseLinear+reserveQuantity*reserveLength),quantity=baseQuantity+reserveQuantity,area=g.area;
  const items=[{name:'แผ่นเมทัลชีท (รวมแผ่นสำรอง)',basis:`${linear.toFixed(2)} เมตรยาว × ${o.rate.toFixed(2)} บาท`,amount:round(linear*o.rate)},
   {name:'ฉนวน (ตามความยาวแผ่นสั่งซื้อ)',basis:`${linear.toFixed(2)} เมตรยาว × ${o.insulationRate.toFixed(2)} บาท`,amount:round(linear*o.insulationRate)},
   {name:'งบเผื่อครอบ สกรู และรอยต่อ',basis:`${area.toFixed(2)} ตร.ม. × ${o.accessoryRate.toFixed(2)} บาท`,amount:round(area*o.accessoryRate)},
   {name:'ค่าแรงมุงหลังคา',basis:`${area.toFixed(2)} ตร.ม. × ${o.laborRate.toFixed(2)} บาท`,amount:round(area*o.laborRate)},
   {name:'งบเผื่อขนส่ง',basis:'เหมารวมจำลอง',amount:round(o.delivery)}];
  return {ok:true,...g,planes:g.faces.length,faceResults,baseQuantity,reserveQuantity,reserveLength,quantity,baseLinear:round(baseLinear),linear,groups:[...groups.values()].sort((a,b)=>Number(a.reserve)-Number(b.reserve)||b.length-a.length),items,total:round(items.reduce((s,i)=>s+i.amount,0)),orderedLength:reserveLength,purchaseCoverArea:linear*o.cover};
 }
 return {calculate,geometry,SHAPES,STOCK};
});
