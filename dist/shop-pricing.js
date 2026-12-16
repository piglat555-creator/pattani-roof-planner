(function(r,f){if(typeof module==='object'&&module.exports)module.exports=f();else r.ShopPricing=f()})(typeof globalThis!=='undefined'?globalThis:this,function(){
 const round=x=>Math.round((x+Number.EPSILON)*100)/100;
 function piecesForSegments(segments,length,overlap){return segments.reduce((sum,v)=>sum+(v>0?Math.max(1,Math.ceil((v-overlap)/(length-overlap)-1e-9)):0),0)}
 function quote(shop,c,r,job){
  const fail=(reasons,extra={})=>({shopId:shop.id,ok:false,partial:false,total:null,reasons,...extra});
  if(!r||!r.ok)return fail(['กรอกขนาดหลังคาให้ครบและเลือกแผ่นที่ยาวพอก่อนเปรียบเทียบ']);
  if(!Number.isFinite(job.height)||job.height<1||job.height>12)return fail(['ความสูงหน้างานต้องอยู่ระหว่าง 1–12 เมตร']);
  if(job.gutter&&(!Number.isFinite(job.gutterLength)||job.gutterLength<=0||job.gutterLength>300))return fail(['ความยาวรางน้ำต้องมากกว่า 0 และไม่เกิน 300 เมตร']);
  const zone=shop.delivery.zones.find(z=>z.id===job.zone);if(!zone)return fail(['กรุณาเลือกโซนขนส่ง']);
  const bs=shop.brandStatus[c.brandId];if(!['ready','order'].includes(bs))return fail([bs==='no'?'ร้านนี้ไม่จำหน่ายแบรนด์ที่เลือก':'รอยืนยันการจำหน่ายแบรนด์นี้ ไม่มีราคาที่ใช้เปรียบเทียบ']);
  const p=shop.products.find(p=>p.brandId===c.brandId&&p.profileId===c.profileId&&Math.abs(p.thickness-c.thickness)<1e-9);
  if(!p)return fail(['ไม่มีชุดแบรนด์–รูปลอน–ความหนาตรงตามที่เลือก']);
  const reasons=[];
  if(!p.colors.includes(c.colorId))reasons.push('ไม่มีสีที่เลือกในรายการสินค้านี้');
  if(!p.insulations.includes(c.insulationId))reasons.push('ไม่มีชุดฉนวนที่เลือกสำหรับสินค้านี้');
  if(Math.abs(p.cover-c.cover)>1e-9)reasons.push('ความกว้างใช้งานไม่ตรงกับรายการ ต้องคำนวณปริมาณใหม่');
  const longest=Math.max(...r.groups.map(g=>g.length));
  if(c.mode==='custom'&&(longest>p.maxLength+1e-9||Math.min(...r.groups.map(g=>g.length))<p.minLength-1e-9))reasons.push(`ร้านรับสั่งตัด ${p.minLength.toFixed(2)}–${p.maxLength.toFixed(2)} ม. ความยาวที่เลือกอยู่นอกช่วง`);
  if(c.mode==='stock'&&!p.stockLengths.includes(c.stock))reasons.push(`ไม่มีแผ่นสำเร็จรูปยาว ${c.stock.toFixed(2)} ม. ในรายการนี้`);
  if(c.shape==='flat')reasons.push('หลังคาแบนเป็นการอ้างอิงพื้นที่ ต้องกำหนดความลาดและระบบมุงก่อนขอราคา');
  else if(r.faces.some(f=>f.angle<p.minimumPitch-1e-9))reasons.push(`มุมลาดต่ำกว่าเงื่อนไขสาธิต ${p.minimumPitch}° ของรายการนี้`);
  if(reasons.length)return fail(reasons,{product:p});
  const rate=v=>shop.tax.pricesInclude?v/(1+shop.tax.rate/100):v,rows=[];
  function add(key,label,qty,unit,unitRate,category,basis=''){
   const amount=round(qty*unitRate);rows.push({key,label,qty,unit,unitRate:round(unitRate),amount,category,basis:basis||`${qty.toLocaleString('th-TH',{maximumFractionDigits:2})} ${unit} × ${unitRate.toFixed(2)} บาท`});return amount;
  }
  const unitRate=rate(p.baseRate+(p.colorExtra[c.colorId]||0));
  const sheet=add('sheet','แผ่นเมทัลชีท รวมแผ่นสำรอง',r.linear,'เมตรยาว',unitRate,'materials');
  const insulation=c.insulationId==='none'?0:add('insulation',p.insulationSpec[c.insulationId],r.linear,'เมตรยาว',rate(p.insulationRates[c.insulationId]),'materials');
  const tiers=shop.pricing.discountTiers.filter(t=>r.linear>=t.minimumLinear),discountPercent=tiers.length?tiers[tiers.length-1].percent:0;
  const discount=discountPercent?add('discount',`ส่วนลดเฉพาะค่าแผ่น ${discountPercent}%`,1,'รายการ',-round(sheet*discountPercent/100),'materials','คิดจากค่าแผ่นเท่านั้น ไม่ลดฉนวนหรือบริการ'):0;
  const shortfall=round(Math.max(0,rate(shop.pricing.minMaterial)-sheet-insulation-discount));
  if(shortfall)add('minimum','ปรับถึงขั้นต่ำค่าวัสดุต่อบิล',1,'รายการ',shortfall,'materials',`ขั้นต่ำค่าแผ่นและฉนวนก่อนภาษี ${rate(shop.pricing.minMaterial).toFixed(2)} บาท`);
  if(c.mode==='custom')add('cut','ค่าสั่งตัดและเตรียมเครื่อง',1,'บิล',rate(shop.pricing.cutFee),'materials');
  if(job.accessories){
   const a=shop.accessories,groups=[['ridge','ครอบสัน',r.ridge?[r.ridge]:[]],['hip','ครอบตะเข้สัน',r.hip?Array(4).fill(r.hip/4):[]],['valley','ราง/แฟลชชิงกลาง',r.valley?[r.valley]:[]],['fold','แฟลชชิงรอยหัก',r.fold?[r.L,r.L]:[]]];
   let barge=[];
   if(c.shape==='hip')barge=[];else if(c.shape==='gambrel')barge=r.faceResults.flatMap(f=>[f.maxSlope,f.maxSlope]);else if(['gable','butterfly'].includes(c.shape))barge=Array(4).fill(r.maxSlope);else barge=Array(2).fill(r.maxSlope);
   groups.push(['barge','ครอบข้าง/ครอบจั่ว',barge]);
   for(const [key,label,segments] of groups){const q=piecesForSegments(segments,a.pieceLength,a.overlap);if(q)add(key,label,q,'ชิ้น',rate(a[key]),'accessories',`ชิ้นละ ${a.pieceLength} ม. ซ้อน ${a.overlap} ม. ปัดแยกแต่ละแนว`)}
   add('fasteners','สกรูและแหวนรอง (ประมาณ)',Math.ceil(r.area*a.screwsPerM2/a.screwPackSize),'แพ็ก',rate(a.screwPack),'accessories',`สมมติ ${a.screwsPerM2} ตัว/ตร.ม. แพ็กละ ${a.screwPackSize} ตัว ไม่ใช่สเปกติดตั้งจริง`);
   if(['clip','snap'].includes(c.profileId))add('clips','คลิปยึดซ่อน (ประมาณ)',Math.ceil(r.baseLinear*a.clipsPerLinear),'ตัว',rate(a.clip),'accessories','อัตราตัวอย่างตามความยาวแผ่น ไม่ใช่ข้อกำหนดผู้ผลิต');
   add('seal','ซีลและวัสดุเก็บรอยต่อ (ประมาณ)',Math.ceil(2*(r.W+r.L)/a.sealCoverage),'หลอด',rate(a.sealTube),'accessories');
  }
  const complexity=shop.installer.complexity[c.shape],missing=[];
  if(job.labor){
   const labor=add('labor',`ค่าแรงมุง · ${shop.installer.name}`,r.area,'ตร.ม.',rate(shop.installer.labor)*complexity,'labor',`พื้นที่ลาดจริง × อัตราร้าน × ตัวคูณรูปทรง ${complexity.toFixed(2)}`);
   if(labor<rate(shop.installer.minimum))add('labor-minimum','ปรับถึงขั้นต่ำงานติดตั้ง',1,'รายการ',rate(shop.installer.minimum)-labor,'labor');
   if(job.height>shop.installer.heightLimit){add('high-labor','ค่าแรงทำงานสูงเพิ่มเติม',r.area,'ตร.ม.',rate(shop.installer.highRate),'labor');add('scaffold','นั่งร้านสำหรับงานสูง',r.planArea,'ตร.ม.แนวราบ',rate(shop.extras.scaffold),'extras')}
  }
  if(job.structure){
   if(!shop.structure.available)missing.push('ไม่รับทำโครงใหม่ ต้องหาผู้รับเหมาโครงแยก ยังเปรียบเทียบยอดครบชุดไม่ได้');
   else add('structure','โครงถัก แป และแรงประกอบ',r.planArea,'ตร.ม.แนวราบ',rate(shop.structure.rate)*complexity,'structure',`DEMO-BOQ-01 × ตัวคูณรูปทรง ${complexity.toFixed(2)} ไม่รวมเสาและฐานราก`);
  }
  const materialSubtotal=round(rows.filter(x=>['materials','accessories'].includes(x.category)).reduce((s,x)=>s+x.amount,0));
  let trips=0,freeDelivery=false;
  if(job.delivery){
   trips=Math.max(1,Math.ceil(r.linear/shop.delivery.capacityLinear));freeDelivery=job.zone==='near'&&materialSubtotal>=rate(shop.delivery.freeOver);
   add('delivery',freeDelivery?'ค่ารถพื้นฐาน (ถึงเงื่อนไขส่งฟรี)':'ค่ารถจัดส่งพื้นฐาน',trips,'เที่ยว',freeDelivery?0:rate(zone.rate),'delivery',`${zone.label} · ความจุจำลอง ${shop.delivery.capacityLinear} เมตรยาว/เที่ยว`);
   if(longest>shop.delivery.longAfter)add('long-delivery','ค่ารถรองรับแผ่นยาวเพิ่ม',trips,'เที่ยว',rate(shop.delivery.longSurcharge),'delivery',`แผ่นยาวเกิน ${shop.delivery.longAfter} ม. แม้ค่ารถพื้นฐานฟรียังคิดส่วนนี้`);
   if(job.access==='narrow')add('transfer','ถ่ายของ/รถเข้าซอยแคบเพิ่ม',trips,'เที่ยว',rate(shop.delivery.narrowFee),'delivery');
  }
  if(job.removal)add('removal','รื้อหลังคาเดิมและขนทิ้ง',r.area,'ตร.ม.',rate(shop.extras.removal),'extras');
  if(job.gutter)add('gutter','รางน้ำชายคาเพิ่มเติมพร้อมติดตั้ง',job.gutterLength,'เมตร',rate(shop.extras.gutter),'extras','ไม่ใช่รางกลางของหลังคาผีเสื้อ ไม่รวมท่อลงและบ่อพัก');
  if(job.crane)add('crane','รถยก/เครนตามตัวเลือก',1,'วัน',rate(shop.extras.crane),'extras');
  if(job.survey){const fee=add('survey','สำรวจหน้างาน',1,'ครั้ง',rate(shop.extras.survey),'extras');if(job.labor&&shop.extras.surveyCredit&&fee)add('survey-credit','หักคืนค่าสำรวจเมื่อตกลงติดตั้ง',1,'รายการ',-fee,'extras','คืนตามเงื่อนไขร้านสมมติ ไม่บวกซ้ำ')}
  const subtotal=round(rows.reduce((s,x)=>s+x.amount,0)),tax=round(subtotal*shop.tax.rate/100),computedTotal=round(subtotal+tax);
  const totals={};for(const category of ['materials','accessories','labor','structure','delivery','extras'])totals[category]=round(rows.filter(x=>x.category===category).reduce((s,x)=>s+x.amount,0));
  const deposit=round(computedTotal*shop.terms.depositPercent/100),leadDays=job.labor?Math.max(p.leadDays,shop.installer.queueDays):p.leadDays;
  return {shopId:shop.id,product:p,ok:!missing.length,partial:!!missing.length,reasons:missing,rows,totals,subtotal,tax,taxRate:shop.tax.rate,total:missing.length?null:computedTotal,knownTotal:computedTotal,discountPercent,materialSubtotal,trips,freeDelivery,unitRate:round(unitRate),deposit:missing.length?null:deposit,balance:missing.length?null:round(computedTotal-deposit),leadDays,workDays:job.labor?shop.installer.workDays:0,status:p.status};
 }
 return {quote,piecesForSegments,round};
});
