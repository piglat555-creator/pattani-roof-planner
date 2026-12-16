'use strict';
const $=id=>document.getElementById(id),form=$('roof-form'),fmt=(n,d=2)=>n.toLocaleString('th-TH',{minimumFractionDigits:d,maximumFractionDigits:d});
const n=id=>$(id).value.trim()===''?NaN:Number($(id).value),shape=()=>form.elements.shape.value;
let selectedColor='gray',lastResult=null,lastInputs=null;
const shapeNotes={flat:'ใช้พื้นที่แนวราบเป็นฐานอ้างอิง 0° สำหรับเปรียบเทียบงบ ไม่ใช่การรับรองให้มุงเมทัลชีทที่ 0° งานจริงต้องกำหนดความลาดและระบบระบายน้ำตามรุ่นสินค้า',shed:'ลาดด้านเดียวเต็มความกว้างอาคาร สันและชายคาพาดตามแนวยาว',butterfly:'ผืนหลังคา 2 ด้านลาดเข้าหากัน ใช้ขนาดและมุมเท่ากัน มีแนวรางรับน้ำกลางหลังคา',gable:'ผืนหลังคา 2 ด้านขนาดเท่ากัน สันพาดตามแนวยาว คำนวณตามตัวอย่างที่ให้มา',hip:'ปั้นหยาสมมาตร 4 ด้าน มุมลาดเท่ากันทุกผืน สันพาดตามด้านที่ยาวกว่า คิดแผ่นตัดเฉียงแยกแต่ละแนว โดยยังไม่ใช้เศษข้ามผืน',gambrel:'ใช้ชื่อ “ไร้ทิศทาง” ตามภาพ คำนวณเฉพาะแบบหักมุม 4 ผืน: ช่วงบนและช่วงล่างทั้ง 2 ข้าง ต้องระบุ 2 มุมและตำแหน่งหัก ไม่ครอบคลุมหลังคาอิสระทุกรูปทรง'};
$('brand-grid').innerHTML=brands.map(b=>`<button type="button" class="brand-card" data-brand="${b.id}" aria-pressed="${b.id==='zacs'}"><span class="selected-check" aria-hidden="true">✓</span><img src="assets/${b.image}" alt="${b.name} ${b.caption}" width="220" height="120"><strong>${b.name}</strong><small>${b.type}</small><small>${b.caption}</small></button>`).join('');
$('brand').innerHTML=brands.map(b=>`<option value="${b.id}">${b.name}</option>`).join('');
$('shape-options').innerHTML=roofShapes.map(s=>`<label class="shape-card">${roofSVG(s.id,'#487eBD',{},'card-'+s.id)}<span class="shape-title"><input type="radio" name="shape" value="${s.id}" ${s.id==='gable'?'checked':''}>${s.name}</span><small>${s.note}</small></label>`).join('');
$('profile').innerHTML=profiles.map(p=>`<option value="${p.id}">${p.name}</option>`).join('');
const brand=()=>brands.find(b=>b.id===$('brand').value),profile=()=>profiles.find(p=>p.id===$('profile').value);
function drawColors(){
 const allowed=brand().painted?palette.filter(c=>c.id!=='silver'):palette.filter(c=>c.id==='silver');
 if(!allowed.some(c=>c.id===selectedColor))selectedColor=allowed[0].id;
 $('colors').innerHTML=allowed.map(c=>`<button class="color-button" type="button" data-color="${c.id}" aria-pressed="${c.id===selectedColor}"><span class="swatch" style="background:${c.hex}"></span>${c.name}</button>`).join('');
 $('color-help').textContent=brand().painted?'โทนสีเป็นตัวเลือกสาธิต ไม่ใช่รหัสสีของผู้ผลิต กรุณาเทียบแผ่นสีจริงและตรวจสีที่ร้านจำหน่าย':'สินค้าประเภทไม่เคลือบสีแสดงสีโลหะ จึงไม่มีตัวเลือกดำ เทา หรือน้ำตาลในต้นแบบนี้';
}
function syncBrand(){
 document.querySelectorAll('[data-brand]').forEach(e=>e.setAttribute('aria-pressed',String(e.dataset.brand===$('brand').value)));
 const old=$('thickness').value;$('thickness').innerHTML=brand().thickness.map(t=>`<option value="${t}">${t} มม. (BMT)</option>`).join('');
 if(brand().thickness.includes(old))$('thickness').value=old;drawColors();
}
function inputs(){return {
 width:n('width'),length:n('length'),overhangWidth:n('overhang-width'),overhangLength:n('overhang-length'),pitch:shape()==='flat'?0:n('pitch'),
 lowerPitch:n('lower-pitch'),upperShare:n('upper-share'),jointOverlap:n('joint-overlap'),waste:n('waste'),cover:profile().cover,
 shape:shape(),mode:form.elements.mode.value,stock:n('stock'),rate:brand().rate+(n('thickness')>.35?25:0)+profile().extra,
 brandId:brand().id,profileId:profile().id,thickness:n('thickness'),colorId:selectedColor,insulationId:n('insulation')===45?'pe5':n('insulation')===140?'pu25':'none',
 insulationRate:n('insulation'),accessoryRate:$('accessories').checked?35:0,laborRate:$('labor').checked?120:0,delivery:$('delivery').checked?800:0
}}
function table(headers,rows){return `<table><thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map(cell=>`<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`}
function render(){
 const o=inputs(),r=RoofCalc.calculate(o),g=r.ok?r:r.geometry||RoofCalc.geometry(o),b=brand(),p=profile(),c=palette.find(c=>c.id===selectedColor),roof=roofShapes.find(s=>s.id===o.shape);
 $('stock-field').hidden=o.mode!=='stock';$('gambrel-fields').hidden=o.shape!=='gambrel';$('pitch').disabled=o.shape==='flat';
 $('pitch-label').textContent=o.shape==='gambrel'?'มุมลาดช่วงบน':'มุมลาดเอียงของแต่ละด้าน';$('shape-help').textContent=shapeNotes[o.shape];
 $('color-name').textContent=c.name;$('preview-color').textContent=c.name;
 $('cover-label').textContent=`${fmt(p.cover,3)} เมตร`;
 $('profile-illustration').innerHTML=profileSVG(p)+`<div><strong>${p.name}</strong><span>${p.type}</span><small>หน้าตัดจำลอง · ความกว้างใช้งาน ${fmt(p.cover,3)} ม.</small></div>`;
 $('roof-model').innerHTML=roofSVG(o.shape,c.hex,{...(g.ok?g:{}),lowerPitch:o.lowerPitch,upperShare:o.upperShare,profile:p.id,caption:g.ok?`รวมชายคา ${fmt(g.W)} × ${fmt(g.L)} ม. · ${o.shape==='flat'?'พื้นที่อ้างอิง':`มุม ${fmt(o.pitch,1)}°`}`:''});
 $('form-errors').hidden=r.ok;$('form-errors').textContent=r.ok?'':r.errors.join(' • ');
 $('print').disabled=$('download').disabled=!r.ok;
 if(!r.ok){
  lastResult=null;lastInputs=null;$('total').textContent='—';$('estimate-lines').innerHTML='';$('calculation-details').textContent=g.ok?`พื้นที่หลังคา ${fmt(g.area)} ตร.ม. กรุณาแก้ไขตัวเลือกการสั่งซื้อเพื่อแสดงประมาณราคา`:'กรุณาแก้ไขข้อมูลเพื่อแสดงประมาณการ';
  $('result-metrics').innerHTML='';$('face-table').innerHTML='';$('sheet-table').innerHTML='';$('selection-summary').textContent='ข้อมูลยังไม่ครบหรือขนาดแผ่นไม่เพียงพอ กรุณาตรวจช่องกรอก';DemoShopUI.render(o,r);return;
 }
 lastResult=r;lastInputs=o;
 $('selection-summary').innerHTML=`<strong>${b.name} · โทน${c.name}</strong><p>${$('building').value} · ${roof.name}</p><p>${p.name} · หนา ${$('thickness').value} มม. BMT · ใช้งานกว้าง ${fmt(p.cover,3)} ม.</p><p>ตัวอาคารที่กรอก: กว้าง ${fmt(o.width)} × ยาว ${fmt(o.length)} ม.</p><p>ชายคา/ข้าง: ด้านกว้าง ${fmt(o.overhangWidth)} ม. · ด้านยาว ${fmt(o.overhangLength)} ม.</p><p>รวมชายคา: ${fmt(r.W)} × ${fmt(r.L)} ม. · ${o.shape==='flat'?'อ้างอิงแนวราบ 0°':`มุมลาด ${fmt(o.pitch,1)}°${o.shape==='gambrel'?` / ช่วงล่าง ${fmt(o.lowerPitch,1)}°`:''}`}</p><p>${o.mode==='custom'?'สั่งตัดตามรายการความยาว':'แผ่นสำเร็จรูปยาว '+fmt(o.stock)+' ม.'} · เผื่อสำรอง ${fmt(o.waste,1)}%</p>${o.shape==='gambrel'?`<p>ช่วงบน ${fmt(o.upperShare,0)}% ของครึ่งช่วงแนวราบ · ระยะซ้อนรอยหัก ${fmt(o.jointOverlap)} ม.</p>`:''}`;
 $('result-metrics').innerHTML=[['แผ่นรวมสำรอง',fmt(r.quantity,0),'แผ่น'],['พื้นที่แนวราบ',fmt(r.planArea),'ตร.ม.'],['พื้นที่มุงจริง',fmt(r.area),'ตร.ม.']].map(([label,value,unit])=>`<div class="metric"><strong>${value}</strong><span>${label}<br>${unit}</span></div>`).join('');
 $('total').innerHTML=`${fmt(r.total)}<small>บาท</small>`;
 $('estimate-lines').innerHTML=r.items.map(i=>`<div class="estimate-line"><div>${i.name}<small>${i.amount===0?'ไม่ได้เลือก / ไม่มีค่าใช้จ่ายส่วนนี้':i.basis}</small></div><strong>${fmt(i.amount)} บาท</strong></div>`).join('');
 const areaFormula=(o.shape==='gambrel'?`แยกช่วงบนและล่าง: Σ (พื้นที่แนวราบแต่ละผืน ÷ cos มุมของผืนนั้น)`:`พื้นที่มุงจริง = ${fmt(r.planArea)} ÷ cos ${fmt(r.pitch,1)}° = ${fmt(r.area)} ตร.ม.`)+`<br>ระยะลาดแต่ละผืน S = ระยะแนวราบช่วงนั้น ÷ cos มุมของผืน`;
 $('calculation-details').innerHTML=`<strong>หลักการคำนวณตามภาพอ้างอิง</strong>กว้างรวมชายคา = ${fmt(o.width)} + (2 × ${fmt(o.overhangWidth)}) = ${fmt(r.W)} ม.<br>ยาวรวมชายคา = ${fmt(o.length)} + (2 × ${fmt(o.overhangLength)}) = ${fmt(r.L)} ม.<br>พื้นที่แนวราบ = ${fmt(r.W)} × ${fmt(r.L)} = ${fmt(r.planArea)} ตร.ม.<br>${areaFormula}<br>ตัวคูณพื้นที่รวม = ${fmt(r.factor,4)} · ลาดยาวสูงสุด ${fmt(r.maxSlope,3)} ม.<br><strong>เปลี่ยนจากพื้นที่เป็นจำนวนเมทัลชีท</strong>แต่ละผืน: ปัดขึ้น(แนวชายคา ÷ ${fmt(o.cover,3)} ม.)<br>ใช้จริง ${r.baseQuantity} แผ่น + สำรองปัดขึ้น(${r.baseQuantity} × ${fmt(o.waste,1)}%) ${r.reserveQuantity} แผ่น = ${r.quantity} แผ่น<br>รวมความยาวสั่งซื้อ ${fmt(r.linear)} เมตรยาว<br>${r.ridge?`แนวสัน ${fmt(r.ridge)} ม. · `:''}${r.hip?`ตะเข้สันรวม ${fmt(r.hip)} ม. · `:''}${r.valley?`รางกลาง ${fmt(r.valley)} ม. · `:''}${r.fold?`รอยหักรวม ${fmt(r.fold)} ม. · `:''}ยังไม่รวมซ้อนครอบ<br>${o.shape==='hip'?'แผ่นปั้นหยาคิดความยาวสูงสุดที่จำเป็นในแต่ละแถบแล้วตัดเฉียง เศษไม่ใช้ซ้ำข้ามผืน<br>':''}สั่งตัดปัดขึ้นทีละ 0.01 ม. ขั้นต่ำจำลอง 0.50 ม. ความกว้างใช้งานรวมซ้อนข้างแล้ว`;
 $('face-table').innerHTML=table(['ผืนหลังคา','ลาด/มุม','พื้นที่','แผ่น'],r.faceResults.map(f=>[f.name,`${fmt(f.maxSlope)} ม.<small>${fmt(f.angle,1)}°</small>`,`${fmt(f.area)} ตร.ม.`,fmt(f.count,0)]));
 $('sheet-table').innerHTML=table(['ยาวแผ่น','กว้างใช้งาน','จำนวน'],r.groups.map(gr=>[`${fmt(gr.length)} ม.${gr.reserve?'<small>แผ่นสำรอง</small>':''}`,`${fmt(o.cover,3)} ม.`,`${gr.quantity} แผ่น`]));
 DemoShopUI.render(o,r);
}
function chooseStock(){const g=RoofCalc.geometry(inputs());if(!g.ok)return;const stock=RoofCalc.STOCK.find(v=>v>=g.maxCutLength-1e-9);if(stock)$('stock').value=String(stock)}
$('brand-grid').addEventListener('click',e=>{const button=e.target.closest('[data-brand]');if(!button)return;$('brand').value=button.dataset.brand;syncBrand();render()});
$('colors').addEventListener('click',e=>{const button=e.target.closest('[data-color]');if(!button)return;selectedColor=button.dataset.color;drawColors();render()});
const geometricFields=['width','length','overhang-width','overhang-length','pitch','lower-pitch','upper-share','joint-overlap'];
form.addEventListener('input',e=>{if(e.target.id==='brand')syncBrand();if(geometricFields.includes(e.target.id)||['shape','mode'].includes(e.target.name))chooseStock();render()});
form.addEventListener('submit',e=>{e.preventDefault();render();if(lastResult){const q=DemoShopUI.current;$('live-status').textContent=q.ok?`คำนวณแล้ว ${lastResult.quantity} แผ่น พื้นที่ ${fmt(lastResult.area)} ตารางเมตร ยอดร้านสมมติ ${fmt(q.total)} บาท`:'ร้านที่เลือกยังไม่มีราคาครบชุด โปรดดูร้านที่มีรายการตรงกัน';$(q.ok?'estimate-panel':'compare-shops').scrollIntoView({behavior:'smooth',block:'start'})}else{
 const keys={'width':'width','length':'length','overhangWidth':'overhang-width','overhangLength':'overhang-length','pitch':'pitch','lowerPitch':'lower-pitch','upperShare':'upper-share','jointOverlap':'joint-overlap','waste':'waste'};
 let target=inputs().mode==='stock'?$('stock'):$('form-errors');for(const [key,id] of Object.entries(keys)){const el=$(id);if(!el.disabled&&!el.closest('[hidden]')&&(!Number.isFinite(n(id))||!el.validity.valid)){target=el;break;}}target.focus();
}});
function reset(){selectedColor='gray';syncBrand();chooseStock();render()}
form.addEventListener('reset',()=>setTimeout(reset,0));
$('load-example').addEventListener('click',()=>{for(const [id,val] of Object.entries({'width':10,'length':12,'overhang-width':1,'overhang-length':1,'pitch':30,'waste':5}))$(id).value=val;form.elements.shape.value='gable';chooseStock();render()});
$('print').addEventListener('click',()=>{if(lastResult)window.print()});
const printDetails=new Map();
window.addEventListener('beforeprint',()=>{document.querySelectorAll('.result-details').forEach(d=>{printDetails.set(d,d.open);d.open=true})});
window.addEventListener('afterprint',()=>{printDetails.forEach((open,d)=>d.open=open);printDetails.clear()});
function summaryText(){const r=lastResult,o=lastInputs;return `หลังคาดี ปัตตานี — สรุปข้อมูลสมมติ\nไม่ใช่ใบเสนอราคาและไม่มีการสำรวจร้านจริง\nวันที่บันทึก: ${new Date().toLocaleString('th-TH')}\n\n${$('selection-summary').innerText}\n\n${$('calculation-details').innerText}\n\nพื้นที่และจำนวนแผ่นแต่ละผืน\n${r.faceResults.map(f=>`${f.name}: ${fmt(f.area)} ตร.ม. มุม ${fmt(f.angle,1)}° ลาด ${fmt(f.maxSlope)} ม. จำนวน ${f.count} แผ่น`).join('\n')}\n\nความยาวสั่งซื้อ (กว้างใช้งาน ${fmt(o.cover,3)} ม.)\n${r.groups.map(gr=>`${gr.reserve?'สำรอง ':''}ยาว ${fmt(gr.length)} ม. จำนวน ${gr.quantity} แผ่น`).join('\n')}\n\n${DemoShopUI.summary()}\n${shapeNotes[o.shape]}\nสเปก อัตราราคา ผู้รับเหมา และประกันเป็นข้อมูลสาธิต ให้ร้านตรวจหน้างานก่อนสั่งจริง\n`}
$('download').addEventListener('click',()=>{if(!lastResult)return;const url=URL.createObjectURL(new Blob(['\ufeff'+summaryText()],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='roof-estimate-demo.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)});
document.querySelectorAll('[data-dialog]').forEach(b=>b.addEventListener('click',()=>$(b.dataset.dialog).showModal()));
document.querySelectorAll('dialog').forEach(d=>{d.querySelector('.close').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})});
DemoShopUI.init(render);
reset();
