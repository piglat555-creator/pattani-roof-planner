(function(r,f){if(typeof module==="object"&&module.exports)module.exports=f();else r.DemoShopData=f()})(typeof globalThis!=="undefined"?globalThis:this,function(){return {
  "meta": {
    "fictional": true,
    "title": "ข้อมูลสมมติ 6 ร้าน ตามแบบสอบถาม 6 ตอน",
    "created": "2026-12-16",
    "warning": "ข้อมูลทุกแถวเป็นสมมติ ไม่มีการสำรวจร้านจริง ไม่ใช่ราคา/คุณสมบัติ/ประกันจากผู้ผลิต ใช้สาธิตเว็บไซต์เท่านั้น",
    "structureBOQ": "DEMO-BOQ-01",
    "taxNote": "ภาษีสมมติ 7% ไม่อ้างอิงกฎหมาย"
  },
  "shops": [
    {
      "id": "R01",
      "name": "ร้านตัวอย่าง 01 (สมมติ)",
      "tagline": "จำหน่ายและติดตั้งครบชุด",
      "fictional": true,
      "date": "2026-12-16",
      "dateLabel": "16 ธ.ค. 2569 · วันที่จัดทำข้อมูลสมมติ",
      "validUntil": "2026-12-31",
      "address": "จุดบริการสมมติ 01 อำเภอเมือง จังหวัดปัตตานี (ไม่มีสถานที่จริง)",
      "map": "ไม่มีพิกัดจริง ใช้แสดงตัวอย่างเท่านั้น",
      "contact": "ช่องทางตัวอย่าง R01 — ไม่มีเบอร์หรือบัญชีติดต่อจริง",
      "respondent": "ฝ่ายขายตัวอย่าง R01 (สมมติ)",
      "hours": "จ.–ส. 08:00–17:00",
      "serviceArea": "อำเภอเมืองปัตตานีและโซนขนส่งตัวอย่าง 0–50 กม.",
      "publication": "อนุญาตใช้เฉพาะข้อมูลจำลองเพื่อสาธิต ไม่ใช่ความยินยอมจากร้านจริง",
      "brandStatus": {
        "zacs": "ready",
        "jingjoe": "ready",
        "colorbond": "order",
        "zincalume": "ready",
        "mc": "ready",
        "empro": "order"
      },
      "tax": {
        "rate": 7,
        "pricesInclude": false,
        "note": "อัตราภาษีสมมติ 7% เพื่อสาธิตวิธีรวมยอด ไม่ใช่การอ้างอิงอัตราตามกฎหมาย"
      },
      "pricing": {
        "minMaterial": 2500,
        "cutFee": 180,
        "discountTiers": [
          {
            "minimumLinear": 100,
            "percent": 1
          },
          {
            "minimumLinear": 250,
            "percent": 3
          },
          {
            "minimumLinear": 400,
            "percent": 5
          }
        ],
        "discountScope": "ลดเฉพาะค่าแผ่น ตามความยาวรวมที่สั่งซื้อ ใช้อัตราช่วงเดียวกับยอดทั้งหมด",
        "included": "ราคาแผ่นไม่รวมฉนวน อุปกรณ์ ค่าแรง โครง ขนส่ง หรือภาษีที่ยังไม่รวม"
      },
      "accessories": {
        "pieceLength": 3,
        "overlap": 0.2,
        "ridge": 420,
        "hip": 470,
        "barge": 320,
        "valley": 620,
        "fold": 390,
        "screwPack": 280,
        "screwPackSize": 100,
        "screwsPerM2": 8,
        "clip": 12,
        "clipsPerLinear": 2.5,
        "sealTube": 120,
        "sealCoverage": 12,
        "note": "อัตรายึดและปริมาณเป็นสมมติฐานประมาณงบ ไม่ใช่ข้อกำหนดติดตั้งหรือ BOQ ใช้ก่อสร้าง"
      },
      "installer": {
        "id": "C01",
        "name": "ทีมช่างตัวอย่าง A (สมมติ)",
        "relationship": "ทีมช่างของร้าน",
        "crew": 4,
        "experienceYears": 8,
        "labor": 145,
        "minimum": 4500,
        "heightLimit": 4,
        "highRate": 25,
        "complexity": {
          "flat": 1,
          "shed": 1,
          "gable": 1,
          "butterfly": 1.15,
          "hip": 1.2,
          "gambrel": 1.3
        },
        "queueDays": 5,
        "workDays": 3,
        "included": "ค่าแรงมุงแผ่น เก็บครอบ/รอยต่อ ติดฉนวนที่สั่ง และทำความสะอาด ไม่รวมวัสดุยึดซึ่งแยกรายการ",
        "warrantyYears": 2
      },
      "structure": {
        "available": true,
        "boq": "DEMO-BOQ-01",
        "rate": 720,
        "basis": "พื้นที่แนวราบรวมชายคา",
        "scope": "โครงถัก แปเหล็ก งานเชื่อม สีรองพื้นกันสนิม และค่าแรงประกอบ ตามชุดสมมติ DEMO-BOQ-01",
        "steel": "เหล็กกล่องและแปตามแบบสาธิต ไม่มีแบบคำนวณโครงสร้างจริง",
        "purlin": "ตำแหน่งแปตาม DEMO-BOQ-01 ต้องออกแบบและตรวจจริงก่อนก่อสร้าง",
        "columns": false,
        "foundation": false,
        "review": "ต้องให้ผู้ประกอบวิชาชีพตรวจแบบและหน้างานก่อนเสนอราคาจริง"
      },
      "delivery": {
        "zones": [
          {
            "id": "near",
            "label": "โซนตัวอย่าง 0–10 กม.",
            "rate": 500
          },
          {
            "id": "city",
            "label": "โซนตัวอย่างมากกว่า 10–25 กม.",
            "rate": 900
          },
          {
            "id": "outer",
            "label": "โซนตัวอย่างมากกว่า 25–50 กม.",
            "rate": 1500
          }
        ],
        "capacityLinear": 350,
        "longAfter": 6,
        "longSurcharge": 350,
        "freeOver": 70000,
        "freeCondition": "ส่งฟรีเฉพาะค่ารถพื้นฐานโซน 0–10 กม. เมื่อค่าวัสดุหลังส่วนลดถึงขั้นต่ำ ค่ารถแผ่นยาวและถ่ายของยังคิดแยก",
        "narrowFee": 400,
        "note": "ความจุต่อเที่ยวใช้เมตรยาวเพื่อสาธิตเท่านั้น งานจริงต้องตรวจน้ำหนัก รถ ทางเข้าหน้างาน และแผ่นยาว"
      },
      "extras": {
        "removal": 65,
        "gutter": 320,
        "scaffold": 25,
        "crane": 1800,
        "survey": 350,
        "surveyCredit": true,
        "surveyNote": "หักค่าสำรวจคืนเมื่อตกลงงานติดตั้งตามเงื่อนไขตัวอย่าง ยกเว้นร้านที่ระบุไม่หักคืน"
      },
      "terms": {
        "depositPercent": 30,
        "remaining": "ชำระส่วนที่เหลือเมื่อตรวจรับงานหรือรับสินค้า ตามขอบเขตงาน",
        "changeOrder": "ยืนยันแบบ สี ขนาด และรายการก่อนผลิต แก้ไขก่อนตัดได้ 1 ครั้ง หลังตัดไม่รับคืน ยกเว้นความผิดพลาดของร้าน (เงื่อนไขสมมติ)",
        "leadNote": "กำหนดวันเป็นตัวอย่าง อาจเปลี่ยนตามคิวงาน สภาพอากาศ และการยืนยันแบบ",
        "surveyRequired": true
      },
      "warranty": {
        "provider": "ร้านตัวอย่าง 01 (สมมติ) ไม่ใช่คำรับประกันจากแบรนด์",
        "corrosionYears": 10,
        "fadingYears": 5,
        "peelingYears": 5,
        "insulationYears": 2,
        "installationYears": 2,
        "start": "เริ่มนับเมื่อส่งมอบ/ตรวจรับตามเอกสารตัวอย่าง",
        "manufacturer": "ไม่มีเอกสารผู้ผลิตจริง ห้ามใช้ระยะสมมตินี้เป็นประกันของแบรนด์",
        "coastal": "ระยะจากทะเลและสภาพไอเกลือต้องประเมินก่อนรับงาน ไม่รับรองการใช้ในทุกสภาพแวดล้อม",
        "exclusions": "ไม่รวมพายุรุนแรง การดัดแปลง งานโครงสร้างนอกสัญญา สารเคมี หรือการไม่ดูแลรักษา",
        "claim": "แจ้งผ่านช่องทางสาธิต R01 พร้อมใบเสร็จ ภาพปัญหา และรหัสสินค้า (ไม่มีช่องทางติดต่อจริง)",
        "responseDays": 2,
        "scope": "ประกันร้านสมมติครอบคลุมแก้ไขตามขอบเขตสัญญาตัวอย่าง ไม่รวมงานนอกสัญญาและความเสียหายต่อทรัพย์สินอื่น"
      },
      "advice": "เปรียบเทียบสเปกและขอบเขตงานเดียวกัน ตรวจความหนาฐาน BMT/TCT สี ระยะลาด รอยต่อ หน้างาน และการรับประกันก่อนสั่งจริง",
      "products": [
        {
          "id": "R01-BR01-760-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 155,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR01-760-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 180,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR01-750-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 160,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR01-750-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 185,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR01-wave-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 165,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR01-wave-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 190,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR01-clip-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 190,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR01-clip-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 215,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR01-snap-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 205,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR01-snap-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 230,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR02-760-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 119,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR02-760-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 144,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR02-750-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 124,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR02-750-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 149,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR02-wave-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 129,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR02-wave-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 154,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR02-clip-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 154,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR02-clip-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 179,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR02-snap-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 169,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR02-snap-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 194,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR03-760-04",
          "brandId": "colorbond",
          "brandCode": "BR03",
          "brandName": "COLORBOND",
          "model": "DEMO-BR03-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR03",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR03 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 270,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR03-750-04",
          "brandId": "colorbond",
          "brandCode": "BR03",
          "brandName": "COLORBOND",
          "model": "DEMO-BR03-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR03",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR03 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 275,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR03-wave-04",
          "brandId": "colorbond",
          "brandCode": "BR03",
          "brandName": "COLORBOND",
          "model": "DEMO-BR03-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR03",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR03 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 280,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR03-clip-04",
          "brandId": "colorbond",
          "brandCode": "BR03",
          "brandName": "COLORBOND",
          "model": "DEMO-BR03-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR03",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR03 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 305,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR03-snap-04",
          "brandId": "colorbond",
          "brandCode": "BR03",
          "brandName": "COLORBOND",
          "model": "DEMO-BR03-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR03",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR03 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 320,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR04-760-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 169,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR04-760-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 194,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR04-750-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 174,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR04-750-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 199,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR04-wave-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 179,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR04-wave-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 204,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR04-clip-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 204,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR04-clip-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 229,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR04-snap-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 219,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR04-snap-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 244,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR05-760-035",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 129,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR05-760-04",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 154,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR05-750-035",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 134,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR05-750-04",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 159,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR05-wave-035",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 139,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR05-wave-04",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 164,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR06-760-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 145,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR06-760-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 170,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR06-750-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 150,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR06-750-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 175,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR06-wave-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 155,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR06-wave-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 180,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR06-clip-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 180,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR06-clip-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 205,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR06-snap-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 195,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R01-BR06-snap-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R01 (สมมติ)",
          "label": "DEMO-LABEL-R01-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R01-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 20,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 38,
            "pu25": 125
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 220,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R01 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        }
      ]
    },
    {
      "id": "R02",
      "name": "ร้านตัวอย่าง 02 (สมมติ)",
      "tagline": "วัสดุพร้อมส่งและทีมช่างเครือข่าย",
      "fictional": true,
      "date": "2026-12-16",
      "dateLabel": "16 ธ.ค. 2569 · วันที่จัดทำข้อมูลสมมติ",
      "validUntil": "2026-12-31",
      "address": "จุดบริการสมมติ 02 อำเภอเมือง จังหวัดปัตตานี (ไม่มีสถานที่จริง)",
      "map": "ไม่มีพิกัดจริง ใช้แสดงตัวอย่างเท่านั้น",
      "contact": "ช่องทางตัวอย่าง R02 — ไม่มีเบอร์หรือบัญชีติดต่อจริง",
      "respondent": "ฝ่ายขายตัวอย่าง R02 (สมมติ)",
      "hours": "ทุกวัน 08:30–17:00",
      "serviceArea": "อำเภอเมืองปัตตานีและโซนขนส่งตัวอย่าง 0–50 กม.",
      "publication": "อนุญาตใช้เฉพาะข้อมูลจำลองเพื่อสาธิต ไม่ใช่ความยินยอมจากร้านจริง",
      "brandStatus": {
        "zacs": "ready",
        "jingjoe": "ready",
        "colorbond": "no",
        "zincalume": "order",
        "mc": "ready",
        "empro": "pending"
      },
      "tax": {
        "rate": 7,
        "pricesInclude": true,
        "note": "อัตราภาษีสมมติ 7% เพื่อสาธิตวิธีรวมยอด ไม่ใช่การอ้างอิงอัตราตามกฎหมาย"
      },
      "pricing": {
        "minMaterial": 2140.0,
        "cutFee": 235.4,
        "discountTiers": [
          {
            "minimumLinear": 100,
            "percent": 2
          },
          {
            "minimumLinear": 250,
            "percent": 4
          },
          {
            "minimumLinear": 400,
            "percent": 5
          }
        ],
        "discountScope": "ลดเฉพาะค่าแผ่น ตามความยาวรวมที่สั่งซื้อ ใช้อัตราช่วงเดียวกับยอดทั้งหมด",
        "included": "ราคาแผ่นไม่รวมฉนวน อุปกรณ์ ค่าแรง โครง ขนส่ง หรือภาษีที่ยังไม่รวม"
      },
      "accessories": {
        "pieceLength": 3,
        "overlap": 0.2,
        "ridge": 428.0,
        "hip": 513.6,
        "barge": 353.1,
        "valley": 679.45,
        "fold": 428.0,
        "screwPack": 310.3,
        "screwPackSize": 100,
        "screwsPerM2": 8,
        "clip": 13.91,
        "clipsPerLinear": 2.5,
        "sealTube": 133.75,
        "sealCoverage": 12,
        "note": "อัตรายึดและปริมาณเป็นสมมติฐานประมาณงบ ไม่ใช่ข้อกำหนดติดตั้งหรือ BOQ ใช้ก่อสร้าง"
      },
      "installer": {
        "id": "C02",
        "name": "ทีมช่างตัวอย่าง B (สมมติ)",
        "relationship": "ผู้รับเหมาที่ร้านแนะนำ",
        "crew": 3,
        "experienceYears": 5,
        "labor": 144.45,
        "minimum": 4280.0,
        "heightLimit": 4,
        "highRate": 32.1,
        "complexity": {
          "flat": 1,
          "shed": 1,
          "gable": 1,
          "butterfly": 1.15,
          "hip": 1.2,
          "gambrel": 1.3
        },
        "queueDays": 7,
        "workDays": 4,
        "included": "ค่าแรงมุงแผ่น เก็บครอบ/รอยต่อ ติดฉนวนที่สั่ง และทำความสะอาด ไม่รวมวัสดุยึดซึ่งแยกรายการ",
        "warrantyYears": 1
      },
      "structure": {
        "available": true,
        "boq": "DEMO-BOQ-01",
        "rate": 727.6,
        "basis": "พื้นที่แนวราบรวมชายคา",
        "scope": "โครงถัก แปเหล็ก งานเชื่อม สีรองพื้นกันสนิม และค่าแรงประกอบ ตามชุดสมมติ DEMO-BOQ-01",
        "steel": "เหล็กกล่องและแปตามแบบสาธิต ไม่มีแบบคำนวณโครงสร้างจริง",
        "purlin": "ตำแหน่งแปตาม DEMO-BOQ-01 ต้องออกแบบและตรวจจริงก่อนก่อสร้าง",
        "columns": false,
        "foundation": false,
        "review": "ต้องให้ผู้ประกอบวิชาชีพตรวจแบบและหน้างานก่อนเสนอราคาจริง"
      },
      "delivery": {
        "zones": [
          {
            "id": "near",
            "label": "โซนตัวอย่าง 0–10 กม.",
            "rate": 588.5
          },
          {
            "id": "city",
            "label": "โซนตัวอย่างมากกว่า 10–25 กม.",
            "rate": 1037.9
          },
          {
            "id": "outer",
            "label": "โซนตัวอย่างมากกว่า 25–50 กม.",
            "rate": 1712.0
          }
        ],
        "capacityLinear": 300,
        "longAfter": 6,
        "longSurcharge": 428.0,
        "freeOver": 53500.0,
        "freeCondition": "ส่งฟรีเฉพาะค่ารถพื้นฐานโซน 0–10 กม. เมื่อค่าวัสดุหลังส่วนลดถึงขั้นต่ำ ค่ารถแผ่นยาวและถ่ายของยังคิดแยก",
        "narrowFee": 481.5,
        "note": "ความจุต่อเที่ยวใช้เมตรยาวเพื่อสาธิตเท่านั้น งานจริงต้องตรวจน้ำหนัก รถ ทางเข้าหน้างาน และแผ่นยาว"
      },
      "extras": {
        "removal": 64.2,
        "gutter": 321.0,
        "scaffold": 32.1,
        "crane": 2033.0,
        "survey": 321.0,
        "surveyCredit": true,
        "surveyNote": "หักค่าสำรวจคืนเมื่อตกลงงานติดตั้งตามเงื่อนไขตัวอย่าง ยกเว้นร้านที่ระบุไม่หักคืน"
      },
      "terms": {
        "depositPercent": 40,
        "remaining": "ชำระส่วนที่เหลือเมื่อตรวจรับงานหรือรับสินค้า ตามขอบเขตงาน",
        "changeOrder": "ยืนยันแบบ สี ขนาด และรายการก่อนผลิต แก้ไขก่อนตัดได้ 1 ครั้ง หลังตัดไม่รับคืน ยกเว้นความผิดพลาดของร้าน (เงื่อนไขสมมติ)",
        "leadNote": "กำหนดวันเป็นตัวอย่าง อาจเปลี่ยนตามคิวงาน สภาพอากาศ และการยืนยันแบบ",
        "surveyRequired": true
      },
      "warranty": {
        "provider": "ร้านตัวอย่าง 02 (สมมติ) ไม่ใช่คำรับประกันจากแบรนด์",
        "corrosionYears": 8,
        "fadingYears": 4,
        "peelingYears": 4,
        "insulationYears": 1,
        "installationYears": 1,
        "start": "เริ่มนับเมื่อส่งมอบ/ตรวจรับตามเอกสารตัวอย่าง",
        "manufacturer": "ไม่มีเอกสารผู้ผลิตจริง ห้ามใช้ระยะสมมตินี้เป็นประกันของแบรนด์",
        "coastal": "ระยะจากทะเลและสภาพไอเกลือต้องประเมินก่อนรับงาน ไม่รับรองการใช้ในทุกสภาพแวดล้อม",
        "exclusions": "ไม่รวมพายุรุนแรง การดัดแปลง งานโครงสร้างนอกสัญญา สารเคมี หรือการไม่ดูแลรักษา",
        "claim": "แจ้งผ่านช่องทางสาธิต R02 พร้อมใบเสร็จ ภาพปัญหา และรหัสสินค้า (ไม่มีช่องทางติดต่อจริง)",
        "responseDays": 3,
        "scope": "ประกันร้านสมมติครอบคลุมแก้ไขตามขอบเขตสัญญาตัวอย่าง ไม่รวมงานนอกสัญญาและความเสียหายต่อทรัพย์สินอื่น"
      },
      "advice": "เปรียบเทียบสเปกและขอบเขตงานเดียวกัน ตรวจความหนาฐาน BMT/TCT สี ระยะลาด รอยต่อ หน้างาน และการรับประกันก่อนสั่งจริง",
      "products": [
        {
          "id": "R02-BR01-760-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 158.36,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR01-760-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 185.11,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR01-750-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 163.71,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR01-750-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 190.46,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR01-wave-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 169.06,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR01-wave-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 195.81,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR02-760-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 119.84,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR02-760-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 146.59,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR02-750-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 125.19,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR02-750-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 151.94,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR02-wave-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 130.54,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR02-wave-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 157.29,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR04-760-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 173.34,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR04-760-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 200.09,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR04-750-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 178.69,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR04-750-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 205.44,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR04-wave-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 184.04,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR04-wave-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 210.79,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR05-760-035",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 130.54,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR05-760-04",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 157.29,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR05-750-035",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 135.89,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR05-750-04",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 162.64,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR05-wave-035",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 141.24,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R02-BR05-wave-04",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R02 (สมมติ)",
          "label": "DEMO-LABEL-R02-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R02-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 12,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 43.87,
            "pu25": 139.1
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 167.99,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R02 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        }
      ]
    },
    {
      "id": "R03",
      "name": "ร้านตัวอย่าง 03 (สมมติ)",
      "tagline": "งานรับเหมาพร้อมโครงหลังคา",
      "fictional": true,
      "date": "2026-12-16",
      "dateLabel": "16 ธ.ค. 2569 · วันที่จัดทำข้อมูลสมมติ",
      "validUntil": "2026-12-31",
      "address": "จุดบริการสมมติ 03 อำเภอเมือง จังหวัดปัตตานี (ไม่มีสถานที่จริง)",
      "map": "ไม่มีพิกัดจริง ใช้แสดงตัวอย่างเท่านั้น",
      "contact": "ช่องทางตัวอย่าง R03 — ไม่มีเบอร์หรือบัญชีติดต่อจริง",
      "respondent": "ฝ่ายขายตัวอย่าง R03 (สมมติ)",
      "hours": "จ.–ส. 08:00–16:30",
      "serviceArea": "อำเภอเมืองปัตตานีและโซนขนส่งตัวอย่าง 0–50 กม.",
      "publication": "อนุญาตใช้เฉพาะข้อมูลจำลองเพื่อสาธิต ไม่ใช่ความยินยอมจากร้านจริง",
      "brandStatus": {
        "zacs": "order",
        "jingjoe": "ready",
        "colorbond": "ready",
        "zincalume": "ready",
        "mc": "no",
        "empro": "ready"
      },
      "tax": {
        "rate": 7,
        "pricesInclude": false,
        "note": "อัตราภาษีสมมติ 7% เพื่อสาธิตวิธีรวมยอด ไม่ใช่การอ้างอิงอัตราตามกฎหมาย"
      },
      "pricing": {
        "minMaterial": 3000,
        "cutFee": 150,
        "discountTiers": [
          {
            "minimumLinear": 100,
            "percent": 1
          },
          {
            "minimumLinear": 250,
            "percent": 2
          },
          {
            "minimumLinear": 400,
            "percent": 4
          }
        ],
        "discountScope": "ลดเฉพาะค่าแผ่น ตามความยาวรวมที่สั่งซื้อ ใช้อัตราช่วงเดียวกับยอดทั้งหมด",
        "included": "ราคาแผ่นไม่รวมฉนวน อุปกรณ์ ค่าแรง โครง ขนส่ง หรือภาษีที่ยังไม่รวม"
      },
      "accessories": {
        "pieceLength": 3,
        "overlap": 0.2,
        "ridge": 450,
        "hip": 490,
        "barge": 340,
        "valley": 650,
        "fold": 410,
        "screwPack": 300,
        "screwPackSize": 100,
        "screwsPerM2": 8,
        "clip": 14,
        "clipsPerLinear": 2.5,
        "sealTube": 130,
        "sealCoverage": 12,
        "note": "อัตรายึดและปริมาณเป็นสมมติฐานประมาณงบ ไม่ใช่ข้อกำหนดติดตั้งหรือ BOQ ใช้ก่อสร้าง"
      },
      "installer": {
        "id": "C03",
        "name": "ทีมช่างตัวอย่าง C (สมมติ)",
        "relationship": "ทีมรับเหมาของร้าน",
        "crew": 5,
        "experienceYears": 10,
        "labor": 155,
        "minimum": 5000,
        "heightLimit": 4,
        "highRate": 35,
        "complexity": {
          "flat": 1,
          "shed": 1,
          "gable": 1,
          "butterfly": 1.15,
          "hip": 1.2,
          "gambrel": 1.3
        },
        "queueDays": 4,
        "workDays": 3,
        "included": "ค่าแรงมุงแผ่น เก็บครอบ/รอยต่อ ติดฉนวนที่สั่ง และทำความสะอาด ไม่รวมวัสดุยึดซึ่งแยกรายการ",
        "warrantyYears": 3
      },
      "structure": {
        "available": true,
        "boq": "DEMO-BOQ-01",
        "rate": 760,
        "basis": "พื้นที่แนวราบรวมชายคา",
        "scope": "โครงถัก แปเหล็ก งานเชื่อม สีรองพื้นกันสนิม และค่าแรงประกอบ ตามชุดสมมติ DEMO-BOQ-01",
        "steel": "เหล็กกล่องและแปตามแบบสาธิต ไม่มีแบบคำนวณโครงสร้างจริง",
        "purlin": "ตำแหน่งแปตาม DEMO-BOQ-01 ต้องออกแบบและตรวจจริงก่อนก่อสร้าง",
        "columns": false,
        "foundation": false,
        "review": "ต้องให้ผู้ประกอบวิชาชีพตรวจแบบและหน้างานก่อนเสนอราคาจริง"
      },
      "delivery": {
        "zones": [
          {
            "id": "near",
            "label": "โซนตัวอย่าง 0–10 กม.",
            "rate": 600
          },
          {
            "id": "city",
            "label": "โซนตัวอย่างมากกว่า 10–25 กม.",
            "rate": 1040
          },
          {
            "id": "outer",
            "label": "โซนตัวอย่างมากกว่า 25–50 กม.",
            "rate": 1700
          }
        ],
        "capacityLinear": 400,
        "longAfter": 6,
        "longSurcharge": 300,
        "freeOver": 80000,
        "freeCondition": "ส่งฟรีเฉพาะค่ารถพื้นฐานโซน 0–10 กม. เมื่อค่าวัสดุหลังส่วนลดถึงขั้นต่ำ ค่ารถแผ่นยาวและถ่ายของยังคิดแยก",
        "narrowFee": 500,
        "note": "ความจุต่อเที่ยวใช้เมตรยาวเพื่อสาธิตเท่านั้น งานจริงต้องตรวจน้ำหนัก รถ ทางเข้าหน้างาน และแผ่นยาว"
      },
      "extras": {
        "removal": 75,
        "gutter": 350,
        "scaffold": 35,
        "crane": 2000,
        "survey": 0,
        "surveyCredit": true,
        "surveyNote": "หักค่าสำรวจคืนเมื่อตกลงงานติดตั้งตามเงื่อนไขตัวอย่าง ยกเว้นร้านที่ระบุไม่หักคืน"
      },
      "terms": {
        "depositPercent": 30,
        "remaining": "ชำระส่วนที่เหลือเมื่อตรวจรับงานหรือรับสินค้า ตามขอบเขตงาน",
        "changeOrder": "ยืนยันแบบ สี ขนาด และรายการก่อนผลิต แก้ไขก่อนตัดได้ 1 ครั้ง หลังตัดไม่รับคืน ยกเว้นความผิดพลาดของร้าน (เงื่อนไขสมมติ)",
        "leadNote": "กำหนดวันเป็นตัวอย่าง อาจเปลี่ยนตามคิวงาน สภาพอากาศ และการยืนยันแบบ",
        "surveyRequired": true
      },
      "warranty": {
        "provider": "ร้านตัวอย่าง 03 (สมมติ) ไม่ใช่คำรับประกันจากแบรนด์",
        "corrosionYears": 12,
        "fadingYears": 7,
        "peelingYears": 7,
        "insulationYears": 3,
        "installationYears": 3,
        "start": "เริ่มนับเมื่อส่งมอบ/ตรวจรับตามเอกสารตัวอย่าง",
        "manufacturer": "ไม่มีเอกสารผู้ผลิตจริง ห้ามใช้ระยะสมมตินี้เป็นประกันของแบรนด์",
        "coastal": "ระยะจากทะเลและสภาพไอเกลือต้องประเมินก่อนรับงาน ไม่รับรองการใช้ในทุกสภาพแวดล้อม",
        "exclusions": "ไม่รวมพายุรุนแรง การดัดแปลง งานโครงสร้างนอกสัญญา สารเคมี หรือการไม่ดูแลรักษา",
        "claim": "แจ้งผ่านช่องทางสาธิต R03 พร้อมใบเสร็จ ภาพปัญหา และรหัสสินค้า (ไม่มีช่องทางติดต่อจริง)",
        "responseDays": 2,
        "scope": "ประกันร้านสมมติครอบคลุมแก้ไขตามขอบเขตสัญญาตัวอย่าง ไม่รวมงานนอกสัญญาและความเสียหายต่อทรัพย์สินอื่น"
      },
      "advice": "เปรียบเทียบสเปกและขอบเขตงานเดียวกัน ตรวจความหนาฐาน BMT/TCT สี ระยะลาด รอยต่อ หน้างาน และการรับประกันก่อนสั่งจริง",
      "products": [
        {
          "id": "R03-BR01-760-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 167,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 7,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR01-760-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 192,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 7,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR01-wave-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 177,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 7,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR01-wave-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 202,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 7,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR01-clip-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 202,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 7,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR01-clip-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 227,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 7,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR01-snap-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 217,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 7,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR01-snap-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 242,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 7,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR02-760-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 131,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR02-760-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 156,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR02-wave-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 141,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR02-wave-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 166,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR02-clip-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 166,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR02-clip-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 191,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR02-snap-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 181,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR02-snap-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 206,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR03-760-04",
          "brandId": "colorbond",
          "brandCode": "BR03",
          "brandName": "COLORBOND",
          "model": "DEMO-BR03-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR03",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR03 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 282,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR03-wave-04",
          "brandId": "colorbond",
          "brandCode": "BR03",
          "brandName": "COLORBOND",
          "model": "DEMO-BR03-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR03",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR03 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 292,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR03-clip-04",
          "brandId": "colorbond",
          "brandCode": "BR03",
          "brandName": "COLORBOND",
          "model": "DEMO-BR03-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR03",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR03 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 317,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR03-snap-04",
          "brandId": "colorbond",
          "brandCode": "BR03",
          "brandName": "COLORBOND",
          "model": "DEMO-BR03-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR03",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR03 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 332,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR04-760-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 181,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR04-760-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 206,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR04-wave-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 191,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR04-wave-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 216,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR04-clip-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 216,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR04-clip-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 241,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR04-snap-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 231,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR04-snap-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 256,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR06-760-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 157,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR06-760-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 182,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR06-wave-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 167,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR06-wave-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 192,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR06-clip-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 192,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR06-clip-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 217,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR06-snap-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 207,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R03-BR06-snap-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R03 (สมมติ)",
          "label": "DEMO-LABEL-R03-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R03-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 24,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 44,
            "pu25": 135
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 232,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 4,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R03 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        }
      ]
    },
    {
      "id": "R04",
      "name": "ร้านตัวอย่าง 04 (สมมติ)",
      "tagline": "สั่งผลิตตามแบบและงานติดตั้ง",
      "fictional": true,
      "date": "2026-12-16",
      "dateLabel": "16 ธ.ค. 2569 · วันที่จัดทำข้อมูลสมมติ",
      "validUntil": "2026-12-31",
      "address": "จุดบริการสมมติ 04 อำเภอเมือง จังหวัดปัตตานี (ไม่มีสถานที่จริง)",
      "map": "ไม่มีพิกัดจริง ใช้แสดงตัวอย่างเท่านั้น",
      "contact": "ช่องทางตัวอย่าง R04 — ไม่มีเบอร์หรือบัญชีติดต่อจริง",
      "respondent": "ฝ่ายขายตัวอย่าง R04 (สมมติ)",
      "hours": "จ.–ส. 08:30–17:30",
      "serviceArea": "อำเภอเมืองปัตตานีและโซนขนส่งตัวอย่าง 0–50 กม.",
      "publication": "อนุญาตใช้เฉพาะข้อมูลจำลองเพื่อสาธิต ไม่ใช่ความยินยอมจากร้านจริง",
      "brandStatus": {
        "zacs": "ready",
        "jingjoe": "order",
        "colorbond": "order",
        "zincalume": "ready",
        "mc": "ready",
        "empro": "ready"
      },
      "tax": {
        "rate": 7,
        "pricesInclude": true,
        "note": "อัตราภาษีสมมติ 7% เพื่อสาธิตวิธีรวมยอด ไม่ใช่การอ้างอิงอัตราตามกฎหมาย"
      },
      "pricing": {
        "minMaterial": 2675.0,
        "cutFee": 214.0,
        "discountTiers": [
          {
            "minimumLinear": 100,
            "percent": 1.5
          },
          {
            "minimumLinear": 250,
            "percent": 3
          },
          {
            "minimumLinear": 400,
            "percent": 5
          }
        ],
        "discountScope": "ลดเฉพาะค่าแผ่น ตามความยาวรวมที่สั่งซื้อ ใช้อัตราช่วงเดียวกับยอดทั้งหมด",
        "included": "ราคาแผ่นไม่รวมฉนวน อุปกรณ์ ค่าแรง โครง ขนส่ง หรือภาษีที่ยังไม่รวม"
      },
      "accessories": {
        "pieceLength": 3,
        "overlap": 0.2,
        "ridge": 460.1,
        "hip": 535.0,
        "barge": 374.5,
        "valley": 711.55,
        "fold": 449.4,
        "screwPack": 331.7,
        "screwPackSize": 100,
        "screwsPerM2": 8,
        "clip": 16.05,
        "clipsPerLinear": 2.5,
        "sealTube": 144.45,
        "sealCoverage": 12,
        "note": "อัตรายึดและปริมาณเป็นสมมติฐานประมาณงบ ไม่ใช่ข้อกำหนดติดตั้งหรือ BOQ ใช้ก่อสร้าง"
      },
      "installer": {
        "id": "C04",
        "name": "ทีมช่างตัวอย่าง D (สมมติ)",
        "relationship": "ผู้รับเหมาคู่บริการ",
        "crew": 4,
        "experienceYears": 7,
        "labor": 149.8,
        "minimum": 4815.0,
        "heightLimit": 4,
        "highRate": 42.8,
        "complexity": {
          "flat": 1,
          "shed": 1,
          "gable": 1,
          "butterfly": 1.15,
          "hip": 1.2,
          "gambrel": 1.3
        },
        "queueDays": 6,
        "workDays": 4,
        "included": "ค่าแรงมุงแผ่น เก็บครอบ/รอยต่อ ติดฉนวนที่สั่ง และทำความสะอาด ไม่รวมวัสดุยึดซึ่งแยกรายการ",
        "warrantyYears": 2
      },
      "structure": {
        "available": true,
        "boq": "DEMO-BOQ-01",
        "rate": 759.7,
        "basis": "พื้นที่แนวราบรวมชายคา",
        "scope": "โครงถัก แปเหล็ก งานเชื่อม สีรองพื้นกันสนิม และค่าแรงประกอบ ตามชุดสมมติ DEMO-BOQ-01",
        "steel": "เหล็กกล่องและแปตามแบบสาธิต ไม่มีแบบคำนวณโครงสร้างจริง",
        "purlin": "ตำแหน่งแปตาม DEMO-BOQ-01 ต้องออกแบบและตรวจจริงก่อนก่อสร้าง",
        "columns": false,
        "foundation": false,
        "review": "ต้องให้ผู้ประกอบวิชาชีพตรวจแบบและหน้างานก่อนเสนอราคาจริง"
      },
      "delivery": {
        "zones": [
          {
            "id": "near",
            "label": "โซนตัวอย่าง 0–10 กม.",
            "rate": 695.5
          },
          {
            "id": "city",
            "label": "โซนตัวอย่างมากกว่า 10–25 กม.",
            "rate": 1187.7
          },
          {
            "id": "outer",
            "label": "โซนตัวอย่างมากกว่า 25–50 กม.",
            "rate": 1926.0
          }
        ],
        "capacityLinear": 350,
        "longAfter": 6,
        "longSurcharge": 374.5,
        "freeOver": 69550.0,
        "freeCondition": "ส่งฟรีเฉพาะค่ารถพื้นฐานโซน 0–10 กม. เมื่อค่าวัสดุหลังส่วนลดถึงขั้นต่ำ ค่ารถแผ่นยาวและถ่ายของยังคิดแยก",
        "narrowFee": 588.5,
        "note": "ความจุต่อเที่ยวใช้เมตรยาวเพื่อสาธิตเท่านั้น งานจริงต้องตรวจน้ำหนัก รถ ทางเข้าหน้างาน และแผ่นยาว"
      },
      "extras": {
        "removal": 74.9,
        "gutter": 353.1,
        "scaffold": 42.8,
        "crane": 2247.0,
        "survey": 428.0,
        "surveyCredit": true,
        "surveyNote": "หักค่าสำรวจคืนเมื่อตกลงงานติดตั้งตามเงื่อนไขตัวอย่าง ยกเว้นร้านที่ระบุไม่หักคืน"
      },
      "terms": {
        "depositPercent": 35,
        "remaining": "ชำระส่วนที่เหลือเมื่อตรวจรับงานหรือรับสินค้า ตามขอบเขตงาน",
        "changeOrder": "ยืนยันแบบ สี ขนาด และรายการก่อนผลิต แก้ไขก่อนตัดได้ 1 ครั้ง หลังตัดไม่รับคืน ยกเว้นความผิดพลาดของร้าน (เงื่อนไขสมมติ)",
        "leadNote": "กำหนดวันเป็นตัวอย่าง อาจเปลี่ยนตามคิวงาน สภาพอากาศ และการยืนยันแบบ",
        "surveyRequired": true
      },
      "warranty": {
        "provider": "ร้านตัวอย่าง 04 (สมมติ) ไม่ใช่คำรับประกันจากแบรนด์",
        "corrosionYears": 10,
        "fadingYears": 5,
        "peelingYears": 5,
        "insulationYears": 2,
        "installationYears": 2,
        "start": "เริ่มนับเมื่อส่งมอบ/ตรวจรับตามเอกสารตัวอย่าง",
        "manufacturer": "ไม่มีเอกสารผู้ผลิตจริง ห้ามใช้ระยะสมมตินี้เป็นประกันของแบรนด์",
        "coastal": "ระยะจากทะเลและสภาพไอเกลือต้องประเมินก่อนรับงาน ไม่รับรองการใช้ในทุกสภาพแวดล้อม",
        "exclusions": "ไม่รวมพายุรุนแรง การดัดแปลง งานโครงสร้างนอกสัญญา สารเคมี หรือการไม่ดูแลรักษา",
        "claim": "แจ้งผ่านช่องทางสาธิต R04 พร้อมใบเสร็จ ภาพปัญหา และรหัสสินค้า (ไม่มีช่องทางติดต่อจริง)",
        "responseDays": 3,
        "scope": "ประกันร้านสมมติครอบคลุมแก้ไขตามขอบเขตสัญญาตัวอย่าง ไม่รวมงานนอกสัญญาและความเสียหายต่อทรัพย์สินอื่น"
      },
      "advice": "เปรียบเทียบสเปกและขอบเขตงานเดียวกัน ตรวจความหนาฐาน BMT/TCT สี ระยะลาด รอยต่อ หน้างาน และการรับประกันก่อนสั่งจริง",
      "products": [
        {
          "id": "R04-BR01-760-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 171.2,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR01-760-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 197.95,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR01-750-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 176.55,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR01-750-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 203.3,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR01-wave-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 181.9,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR01-wave-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 208.65,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR01-clip-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 208.65,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR01-clip-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 235.4,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR01-snap-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 224.7,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR01-snap-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 251.45,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR02-760-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 132.68,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR02-760-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 159.43,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR02-750-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 138.03,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR02-750-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 164.78,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR02-wave-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 143.38,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR02-wave-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 170.13,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR02-clip-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 170.13,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR02-clip-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 196.88,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR02-snap-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 186.18,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR02-snap-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 212.93,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR03-760-04",
          "brandId": "colorbond",
          "brandCode": "BR03",
          "brandName": "COLORBOND",
          "model": "DEMO-BR03-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR03",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR03 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 294.25,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR03-750-04",
          "brandId": "colorbond",
          "brandCode": "BR03",
          "brandName": "COLORBOND",
          "model": "DEMO-BR03-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR03",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR03 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 299.6,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR03-wave-04",
          "brandId": "colorbond",
          "brandCode": "BR03",
          "brandName": "COLORBOND",
          "model": "DEMO-BR03-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR03",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR03 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 304.95,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR03-clip-04",
          "brandId": "colorbond",
          "brandCode": "BR03",
          "brandName": "COLORBOND",
          "model": "DEMO-BR03-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR03",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR03 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 331.7,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR03-snap-04",
          "brandId": "colorbond",
          "brandCode": "BR03",
          "brandName": "COLORBOND",
          "model": "DEMO-BR03-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR03",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR03 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 347.75,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 6,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR04-760-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 186.18,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR04-760-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 212.93,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR04-750-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 191.53,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR04-750-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 218.28,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR04-wave-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 196.88,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR04-wave-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 223.63,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR04-clip-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 223.63,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR04-clip-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 250.38,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR04-snap-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 239.68,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR04-snap-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 266.43,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR05-760-035",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 143.38,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR05-760-04",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 170.13,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR05-750-035",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 148.73,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR05-750-04",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 175.48,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR05-wave-035",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 154.08,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR05-wave-04",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0.0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 180.83,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR06-760-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 160.5,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR06-760-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 187.25,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR06-750-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 165.85,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR06-750-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 192.6,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR06-wave-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 171.2,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR06-wave-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 197.95,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR06-clip-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 197.95,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR06-clip-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 224.7,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR06-snap-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 214.0,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R04-BR06-snap-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R04 (สมมติ)",
          "label": "DEMO-LABEL-R04-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R04-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 18,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3.21,
            "gray": 0.0,
            "brown": 5.35
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50.29,
            "pu25": 149.8
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 240.75,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 3,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R04 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        }
      ]
    },
    {
      "id": "R05",
      "name": "ร้านตัวอย่าง 05 (สมมติ)",
      "tagline": "วัสดุและบริการขนส่ง",
      "fictional": true,
      "date": "2026-12-16",
      "dateLabel": "16 ธ.ค. 2569 · วันที่จัดทำข้อมูลสมมติ",
      "validUntil": "2026-12-31",
      "address": "จุดบริการสมมติ 05 อำเภอเมือง จังหวัดปัตตานี (ไม่มีสถานที่จริง)",
      "map": "ไม่มีพิกัดจริง ใช้แสดงตัวอย่างเท่านั้น",
      "contact": "ช่องทางตัวอย่าง R05 — ไม่มีเบอร์หรือบัญชีติดต่อจริง",
      "respondent": "ฝ่ายขายตัวอย่าง R05 (สมมติ)",
      "hours": "จ.–ส. 08:00–17:00",
      "serviceArea": "อำเภอเมืองปัตตานีและโซนขนส่งตัวอย่าง 0–50 กม.",
      "publication": "อนุญาตใช้เฉพาะข้อมูลจำลองเพื่อสาธิต ไม่ใช่ความยินยอมจากร้านจริง",
      "brandStatus": {
        "zacs": "ready",
        "jingjoe": "ready",
        "colorbond": "no",
        "zincalume": "pending",
        "mc": "ready",
        "empro": "order"
      },
      "tax": {
        "rate": 7,
        "pricesInclude": false,
        "note": "อัตราภาษีสมมติ 7% เพื่อสาธิตวิธีรวมยอด ไม่ใช่การอ้างอิงอัตราตามกฎหมาย"
      },
      "pricing": {
        "minMaterial": 1800,
        "cutFee": 100,
        "discountTiers": [
          {
            "minimumLinear": 100,
            "percent": 2
          },
          {
            "minimumLinear": 250,
            "percent": 4
          },
          {
            "minimumLinear": 400,
            "percent": 5
          }
        ],
        "discountScope": "ลดเฉพาะค่าแผ่น ตามความยาวรวมที่สั่งซื้อ ใช้อัตราช่วงเดียวกับยอดทั้งหมด",
        "included": "ราคาแผ่นไม่รวมฉนวน อุปกรณ์ ค่าแรง โครง ขนส่ง หรือภาษีที่ยังไม่รวม"
      },
      "accessories": {
        "pieceLength": 3,
        "overlap": 0.2,
        "ridge": 390,
        "hip": 510,
        "barge": 360,
        "valley": 680,
        "fold": 430,
        "screwPack": 320,
        "screwPackSize": 100,
        "screwsPerM2": 8,
        "clip": 16,
        "clipsPerLinear": 2.5,
        "sealTube": 140,
        "sealCoverage": 12,
        "note": "อัตรายึดและปริมาณเป็นสมมติฐานประมาณงบ ไม่ใช่ข้อกำหนดติดตั้งหรือ BOQ ใช้ก่อสร้าง"
      },
      "installer": {
        "id": "C05",
        "name": "ทีมช่างตัวอย่าง E (สมมติ)",
        "relationship": "ผู้รับเหมาที่ร้านแนะนำ",
        "crew": 3,
        "experienceYears": 4,
        "labor": 130,
        "minimum": 3500,
        "heightLimit": 4,
        "highRate": 45,
        "complexity": {
          "flat": 1,
          "shed": 1,
          "gable": 1,
          "butterfly": 1.15,
          "hip": 1.2,
          "gambrel": 1.3
        },
        "queueDays": 8,
        "workDays": 5,
        "included": "ค่าแรงมุงแผ่น เก็บครอบ/รอยต่อ ติดฉนวนที่สั่ง และทำความสะอาด ไม่รวมวัสดุยึดซึ่งแยกรายการ",
        "warrantyYears": 1
      },
      "structure": {
        "available": false,
        "boq": "DEMO-BOQ-01",
        "rate": 650,
        "basis": "พื้นที่แนวราบรวมชายคา",
        "scope": "โครงถัก แปเหล็ก งานเชื่อม สีรองพื้นกันสนิม และค่าแรงประกอบ ตามชุดสมมติ DEMO-BOQ-01",
        "steel": "เหล็กกล่องและแปตามแบบสาธิต ไม่มีแบบคำนวณโครงสร้างจริง",
        "purlin": "ตำแหน่งแปตาม DEMO-BOQ-01 ต้องออกแบบและตรวจจริงก่อนก่อสร้าง",
        "columns": false,
        "foundation": false,
        "review": "ต้องให้ผู้ประกอบวิชาชีพตรวจแบบและหน้างานก่อนเสนอราคาจริง"
      },
      "delivery": {
        "zones": [
          {
            "id": "near",
            "label": "โซนตัวอย่าง 0–10 กม.",
            "rate": 700
          },
          {
            "id": "city",
            "label": "โซนตัวอย่างมากกว่า 10–25 กม.",
            "rate": 1180
          },
          {
            "id": "outer",
            "label": "โซนตัวอย่างมากกว่า 25–50 กม.",
            "rate": 1900
          }
        ],
        "capacityLinear": 250,
        "longAfter": 6,
        "longSurcharge": 450,
        "freeOver": 45000,
        "freeCondition": "ส่งฟรีเฉพาะค่ารถพื้นฐานโซน 0–10 กม. เมื่อค่าวัสดุหลังส่วนลดถึงขั้นต่ำ ค่ารถแผ่นยาวและถ่ายของยังคิดแยก",
        "narrowFee": 600,
        "note": "ความจุต่อเที่ยวใช้เมตรยาวเพื่อสาธิตเท่านั้น งานจริงต้องตรวจน้ำหนัก รถ ทางเข้าหน้างาน และแผ่นยาว"
      },
      "extras": {
        "removal": 55,
        "gutter": 290,
        "scaffold": 45,
        "crane": 2200,
        "survey": 250,
        "surveyCredit": false,
        "surveyNote": "หักค่าสำรวจคืนเมื่อตกลงงานติดตั้งตามเงื่อนไขตัวอย่าง ยกเว้นร้านที่ระบุไม่หักคืน"
      },
      "terms": {
        "depositPercent": 50,
        "remaining": "ชำระส่วนที่เหลือเมื่อตรวจรับงานหรือรับสินค้า ตามขอบเขตงาน",
        "changeOrder": "ยืนยันแบบ สี ขนาด และรายการก่อนผลิต แก้ไขก่อนตัดได้ 1 ครั้ง หลังตัดไม่รับคืน ยกเว้นความผิดพลาดของร้าน (เงื่อนไขสมมติ)",
        "leadNote": "กำหนดวันเป็นตัวอย่าง อาจเปลี่ยนตามคิวงาน สภาพอากาศ และการยืนยันแบบ",
        "surveyRequired": true
      },
      "warranty": {
        "provider": "ร้านตัวอย่าง 05 (สมมติ) ไม่ใช่คำรับประกันจากแบรนด์",
        "corrosionYears": 7,
        "fadingYears": 3,
        "peelingYears": 3,
        "insulationYears": 1,
        "installationYears": 1,
        "start": "เริ่มนับเมื่อส่งมอบ/ตรวจรับตามเอกสารตัวอย่าง",
        "manufacturer": "ไม่มีเอกสารผู้ผลิตจริง ห้ามใช้ระยะสมมตินี้เป็นประกันของแบรนด์",
        "coastal": "ระยะจากทะเลและสภาพไอเกลือต้องประเมินก่อนรับงาน ไม่รับรองการใช้ในทุกสภาพแวดล้อม",
        "exclusions": "ไม่รวมพายุรุนแรง การดัดแปลง งานโครงสร้างนอกสัญญา สารเคมี หรือการไม่ดูแลรักษา",
        "claim": "แจ้งผ่านช่องทางสาธิต R05 พร้อมใบเสร็จ ภาพปัญหา และรหัสสินค้า (ไม่มีช่องทางติดต่อจริง)",
        "responseDays": 4,
        "scope": "ประกันร้านสมมติครอบคลุมแก้ไขตามขอบเขตสัญญาตัวอย่าง ไม่รวมงานนอกสัญญาและความเสียหายต่อทรัพย์สินอื่น"
      },
      "advice": "เปรียบเทียบสเปกและขอบเขตงานเดียวกัน ตรวจความหนาฐาน BMT/TCT สี ระยะลาด รอยต่อ หน้างาน และการรับประกันก่อนสั่งจริง",
      "products": [
        {
          "id": "R05-BR01-760-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 145,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR01-760-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 170,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR01-750-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 150,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR01-750-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 175,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR01-wave-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 155,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR01-wave-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 180,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR02-760-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 109,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR02-760-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 134,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR02-750-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 114,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR02-750-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 139,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR02-wave-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 119,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR02-wave-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 144,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR05-760-035",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 119,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR05-760-04",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 144,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR05-750-035",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 124,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR05-750-04",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 149,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR05-wave-035",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 129,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR05-wave-04",
          "brandId": "mc",
          "brandCode": "BR05",
          "brandName": "หัววัว–คันไถ / MC",
          "model": "DEMO-BR05-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR05",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR05 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 154,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 2,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR06-760-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 135,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR06-760-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 160,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR06-750-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 140,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR06-750-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-750 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "750",
          "profileName": "ลอนมาตรฐาน 750",
          "cover": 0.75,
          "fullWidth": 0.81,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 165,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR06-wave-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 145,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R05-BR06-wave-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R05 (สมมติ)",
          "label": "DEMO-LABEL-R05-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R05-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 8,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0
          },
          "insulations": [
            "none",
            "pe5"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 50,
            "pu25": 145
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 170,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R05 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        }
      ]
    },
    {
      "id": "R06",
      "name": "ร้านตัวอย่าง 06 (สมมติ)",
      "tagline": "งานมุงหลังคาและบริการหลังขาย",
      "fictional": true,
      "date": "2026-12-16",
      "dateLabel": "16 ธ.ค. 2569 · วันที่จัดทำข้อมูลสมมติ",
      "validUntil": "2026-12-31",
      "address": "จุดบริการสมมติ 06 อำเภอเมือง จังหวัดปัตตานี (ไม่มีสถานที่จริง)",
      "map": "ไม่มีพิกัดจริง ใช้แสดงตัวอย่างเท่านั้น",
      "contact": "ช่องทางตัวอย่าง R06 — ไม่มีเบอร์หรือบัญชีติดต่อจริง",
      "respondent": "ฝ่ายขายตัวอย่าง R06 (สมมติ)",
      "hours": "ทุกวัน 08:00–17:00",
      "serviceArea": "อำเภอเมืองปัตตานีและโซนขนส่งตัวอย่าง 0–50 กม.",
      "publication": "อนุญาตใช้เฉพาะข้อมูลจำลองเพื่อสาธิต ไม่ใช่ความยินยอมจากร้านจริง",
      "brandStatus": {
        "zacs": "order",
        "jingjoe": "ready",
        "colorbond": "ready",
        "zincalume": "order",
        "mc": "no",
        "empro": "ready"
      },
      "tax": {
        "rate": 7,
        "pricesInclude": false,
        "note": "อัตราภาษีสมมติ 7% เพื่อสาธิตวิธีรวมยอด ไม่ใช่การอ้างอิงอัตราตามกฎหมาย"
      },
      "pricing": {
        "minMaterial": 2800,
        "cutFee": 160,
        "discountTiers": [
          {
            "minimumLinear": 100,
            "percent": 1
          },
          {
            "minimumLinear": 250,
            "percent": 2.5
          },
          {
            "minimumLinear": 400,
            "percent": 4
          }
        ],
        "discountScope": "ลดเฉพาะค่าแผ่น ตามความยาวรวมที่สั่งซื้อ ใช้อัตราช่วงเดียวกับยอดทั้งหมด",
        "included": "ราคาแผ่นไม่รวมฉนวน อุปกรณ์ ค่าแรง โครง ขนส่ง หรือภาษีที่ยังไม่รวม"
      },
      "accessories": {
        "pieceLength": 3,
        "overlap": 0.2,
        "ridge": 440,
        "hip": 520,
        "barge": 370,
        "valley": 695,
        "fold": 440,
        "screwPack": 330,
        "screwPackSize": 100,
        "screwsPerM2": 8,
        "clip": 17,
        "clipsPerLinear": 2.5,
        "sealTube": 145,
        "sealCoverage": 12,
        "note": "อัตรายึดและปริมาณเป็นสมมติฐานประมาณงบ ไม่ใช่ข้อกำหนดติดตั้งหรือ BOQ ใช้ก่อสร้าง"
      },
      "installer": {
        "id": "C06",
        "name": "ทีมช่างตัวอย่าง F (สมมติ)",
        "relationship": "ทีมช่างของร้าน",
        "crew": 4,
        "experienceYears": 9,
        "labor": 150,
        "minimum": 4800,
        "heightLimit": 4,
        "highRate": 50,
        "complexity": {
          "flat": 1,
          "shed": 1,
          "gable": 1,
          "butterfly": 1.15,
          "hip": 1.2,
          "gambrel": 1.3
        },
        "queueDays": 5,
        "workDays": 3,
        "included": "ค่าแรงมุงแผ่น เก็บครอบ/รอยต่อ ติดฉนวนที่สั่ง และทำความสะอาด ไม่รวมวัสดุยึดซึ่งแยกรายการ",
        "warrantyYears": 2
      },
      "structure": {
        "available": true,
        "boq": "DEMO-BOQ-01",
        "rate": 735,
        "basis": "พื้นที่แนวราบรวมชายคา",
        "scope": "โครงถัก แปเหล็ก งานเชื่อม สีรองพื้นกันสนิม และค่าแรงประกอบ ตามชุดสมมติ DEMO-BOQ-01",
        "steel": "เหล็กกล่องและแปตามแบบสาธิต ไม่มีแบบคำนวณโครงสร้างจริง",
        "purlin": "ตำแหน่งแปตาม DEMO-BOQ-01 ต้องออกแบบและตรวจจริงก่อนก่อสร้าง",
        "columns": false,
        "foundation": false,
        "review": "ต้องให้ผู้ประกอบวิชาชีพตรวจแบบและหน้างานก่อนเสนอราคาจริง"
      },
      "delivery": {
        "zones": [
          {
            "id": "near",
            "label": "โซนตัวอย่าง 0–10 กม.",
            "rate": 750
          },
          {
            "id": "city",
            "label": "โซนตัวอย่างมากกว่า 10–25 กม.",
            "rate": 1250
          },
          {
            "id": "outer",
            "label": "โซนตัวอย่างมากกว่า 25–50 กม.",
            "rate": 2000
          }
        ],
        "capacityLinear": 350,
        "longAfter": 6,
        "longSurcharge": 300,
        "freeOver": 75000,
        "freeCondition": "ส่งฟรีเฉพาะค่ารถพื้นฐานโซน 0–10 กม. เมื่อค่าวัสดุหลังส่วนลดถึงขั้นต่ำ ค่ารถแผ่นยาวและถ่ายของยังคิดแยก",
        "narrowFee": 650,
        "note": "ความจุต่อเที่ยวใช้เมตรยาวเพื่อสาธิตเท่านั้น งานจริงต้องตรวจน้ำหนัก รถ ทางเข้าหน้างาน และแผ่นยาว"
      },
      "extras": {
        "removal": 68,
        "gutter": 340,
        "scaffold": 50,
        "crane": 2300,
        "survey": 300,
        "surveyCredit": true,
        "surveyNote": "หักค่าสำรวจคืนเมื่อตกลงงานติดตั้งตามเงื่อนไขตัวอย่าง ยกเว้นร้านที่ระบุไม่หักคืน"
      },
      "terms": {
        "depositPercent": 30,
        "remaining": "ชำระส่วนที่เหลือเมื่อตรวจรับงานหรือรับสินค้า ตามขอบเขตงาน",
        "changeOrder": "ยืนยันแบบ สี ขนาด และรายการก่อนผลิต แก้ไขก่อนตัดได้ 1 ครั้ง หลังตัดไม่รับคืน ยกเว้นความผิดพลาดของร้าน (เงื่อนไขสมมติ)",
        "leadNote": "กำหนดวันเป็นตัวอย่าง อาจเปลี่ยนตามคิวงาน สภาพอากาศ และการยืนยันแบบ",
        "surveyRequired": true
      },
      "warranty": {
        "provider": "ร้านตัวอย่าง 06 (สมมติ) ไม่ใช่คำรับประกันจากแบรนด์",
        "corrosionYears": 10,
        "fadingYears": 6,
        "peelingYears": 6,
        "insulationYears": 2,
        "installationYears": 2,
        "start": "เริ่มนับเมื่อส่งมอบ/ตรวจรับตามเอกสารตัวอย่าง",
        "manufacturer": "ไม่มีเอกสารผู้ผลิตจริง ห้ามใช้ระยะสมมตินี้เป็นประกันของแบรนด์",
        "coastal": "ระยะจากทะเลและสภาพไอเกลือต้องประเมินก่อนรับงาน ไม่รับรองการใช้ในทุกสภาพแวดล้อม",
        "exclusions": "ไม่รวมพายุรุนแรง การดัดแปลง งานโครงสร้างนอกสัญญา สารเคมี หรือการไม่ดูแลรักษา",
        "claim": "แจ้งผ่านช่องทางสาธิต R06 พร้อมใบเสร็จ ภาพปัญหา และรหัสสินค้า (ไม่มีช่องทางติดต่อจริง)",
        "responseDays": 2,
        "scope": "ประกันร้านสมมติครอบคลุมแก้ไขตามขอบเขตสัญญาตัวอย่าง ไม่รวมงานนอกสัญญาและความเสียหายต่อทรัพย์สินอื่น"
      },
      "advice": "เปรียบเทียบสเปกและขอบเขตงานเดียวกัน ตรวจความหนาฐาน BMT/TCT สี ระยะลาด รอยต่อ หน้างาน และการรับประกันก่อนสั่งจริง",
      "products": [
        {
          "id": "R06-BR01-760-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 163,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 8,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR01-760-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 188,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 8,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR01-wave-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 173,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 8,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR01-wave-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 198,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 8,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR01-clip-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 198,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 8,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR01-clip-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 223,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 8,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR01-snap-035",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 213,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 8,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR01-snap-04",
          "brandId": "zacs",
          "brandCode": "BR01",
          "brandName": "BlueScope Zacs",
          "model": "DEMO-BR01-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR01",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR01 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 238,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 8,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR02-760-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 127,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR02-760-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 152,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR02-wave-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 137,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR02-wave-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 162,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR02-clip-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 162,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR02-clip-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 187,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR02-snap-035",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 177,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR02-snap-04",
          "brandId": "jingjoe",
          "brandCode": "BR02",
          "brandName": "จิงโจ้เหล็ก",
          "model": "DEMO-BR02-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR02",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR02 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 202,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR03-760-04",
          "brandId": "colorbond",
          "brandCode": "BR03",
          "brandName": "COLORBOND",
          "model": "DEMO-BR03-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR03",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR03 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 278,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR03-wave-04",
          "brandId": "colorbond",
          "brandCode": "BR03",
          "brandName": "COLORBOND",
          "model": "DEMO-BR03-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR03",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR03 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 288,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR03-clip-04",
          "brandId": "colorbond",
          "brandCode": "BR03",
          "brandName": "COLORBOND",
          "model": "DEMO-BR03-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR03",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR03 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 313,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR03-snap-04",
          "brandId": "colorbond",
          "brandCode": "BR03",
          "brandName": "COLORBOND",
          "model": "DEMO-BR03-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR03",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR03 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 328,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR04-760-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 177,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 8,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR04-760-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 202,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 8,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR04-wave-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 187,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 8,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR04-wave-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 212,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 8,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR04-clip-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 212,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 8,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR04-clip-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 237,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 8,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR04-snap-035",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 227,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 8,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR04-snap-04",
          "brandId": "zincalume",
          "brandCode": "BR04",
          "brandName": "ZINCALUME",
          "model": "DEMO-BR04-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR04",
          "coating": "AZ150 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR04 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "silver"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "silver": 0
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 252,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "order",
          "leadDays": 8,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR06-760-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 153,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR06-760-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-760 (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "760",
          "profileName": "ลอนมาตรฐาน 760",
          "cover": 0.76,
          "fullWidth": 0.82,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 178,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR06-wave-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 163,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR06-wave-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-wave (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "wave",
          "profileName": "ลอนคลื่น",
          "cover": 0.762,
          "fullWidth": 0.84,
          "fixing": "สกรูทะลุแผ่น",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 5,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 188,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR06-clip-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 188,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR06-clip-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-clip (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "clip",
          "profileName": "ลอนคลิปล็อก 700",
          "cover": 0.7,
          "fullWidth": 0.76,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 2,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 213,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR06-snap-035",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.35,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 203,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        },
        {
          "id": "R06-BR06-snap-04",
          "brandId": "empro",
          "brandCode": "BR06",
          "brandName": "EM-PRO",
          "model": "DEMO-BR06-snap (รุ่นสมมติ)",
          "manufacturer": "ผู้ผลิตวัสดุตัวอย่าง (สมมติ ไม่ใช่ฉลากจากโรงงานจริง)",
          "former": "โรงรีดตัวอย่าง R06 (สมมติ)",
          "label": "DEMO-LABEL-R06-BR06",
          "coating": "AZ90 (ค่าสเปกสมมติ)",
          "steelGrade": "G550 (ค่าสมมติ ไม่ใช่การรับรองรุ่นจริง)",
          "standard": "DEMO-SPEC-R06-BR06 ไม่มีใบรับรองจริง",
          "thickness": 0.4,
          "thicknessBasis": "BMT",
          "tct": null,
          "apt": null,
          "tolerance": "ตามเอกสารจำลอง รอค่าจริงก่อนใช้ภาคสนาม",
          "profileId": "snap",
          "profileName": "ลอนสแนปล็อก 500",
          "cover": 0.5,
          "fullWidth": 0.56,
          "fixing": "คลิป/ยึดซ่อน",
          "minLength": 0.5,
          "maxLength": 16,
          "lengthStep": 0.01,
          "stockLengths": [
            2,
            3,
            4,
            5,
            6,
            8,
            10,
            12
          ],
          "minimumPitch": 3,
          "purlin": "ตามแบบสาธิต ต้องตรวจสอบกำลังและระยะแปจากเอกสารจริง",
          "colors": [
            "black",
            "gray",
            "brown"
          ],
          "colorFinish": "ผิวเรียบ ตัวอย่างกลุ่มสี ไม่ใช่รหัสสีผู้ผลิต",
          "colorExtra": {
            "black": 3,
            "gray": 0,
            "brown": 5
          },
          "insulations": [
            "none",
            "pe5",
            "pu25"
          ],
          "insulationRates": {
            "none": 0,
            "pe5": 53,
            "pu25": 150
          },
          "insulationSpec": {
            "none": "ไม่ติดฉนวน",
            "pe5": "PE 5 มม. ฟอยล์ด้านล่าง กาวติดจากโรงงาน (สมมติ)",
            "pu25": "PU 25 มม. ความหนาแน่นสมมติ 35 กก./ลบ.ม. ฟอยล์ด้านล่าง ติดจากโรงงาน (สมมติ)"
          },
          "baseRate": 228,
          "unit": "บาทต่อเมตรความยาวแผ่น",
          "status": "ready",
          "leadDays": 5,
          "suitability": [
            "บ้านพักอาศัย",
            "โรงจอดรถ",
            "ร้านค้า"
          ],
          "properties": "ตัวอย่างข้อมูลผิวเคลือบและระบบฉนวน ไม่ใช้ยืนยันค่าลดความร้อน/เสียงหรืออายุวัสดุจริง",
          "evidence": "DEMO-CATALOG-R06 (หลักฐานสมมติ ไม่มีผลทดสอบจริง)"
        }
      ]
    }
  ]
};});