export type ChangelogType = 'feat' | 'fix' | 'improve'

export interface ChangelogChange {
  type: ChangelogType
  description: string
}

export interface ChangelogEntry {
  version: string
  date: string
  changes: ChangelogChange[]
}

/**
 * บันทึกการเปลี่ยนแปลงของ LiviathaN RO
 * วิธีเพิ่ม entry ใหม่: เพิ่มที่หัว array (เรียง version ใหม่สุดก่อน)
 *
 * type:
 *   'feat'    — ฟีเจอร์ใหม่
 *   'fix'     — แก้ bug
 *   'improve' — ปรับปรุง / UI / performance
 */
export const changelog: ChangelogEntry[] = [
  {
    version: '0.9.0',
    date: '2026-12-17',
    changes: [
      { type: 'feat', description: 'ราคากลาง: กรอกราคาวัตถุดิบครั้งเดียว ใช้ร่วมกันทั้ง Item Cost Calculator (ทั้งสองแท็บ) และ Refine Simulator — ราคาที่เคยกรอกไว้ถูกย้ายมาให้อัตโนมัติ' },
      { type: 'feat', description: 'Refine Simulator: แสดงต้นทุนแร่และ BSB ที่ใช้ไปเป็น Zeny และเป็นบาทตามอัตราที่กรอกไว้ในหน้า Zeny' },
      { type: 'fix', description: 'Refine Simulator: เปิดใช้ BSB แล้วนับ BSB ทุกครั้งที่ตี ทั้งสำเร็จและล้มเหลว (เดิมนับเฉพาะตอนล้มเหลว จำนวนจึงต่ำกว่าจริง)' },
      { type: 'fix', description: 'Item Cost Calculator: บนมือถือ ยอดของแต่ละแถวไม่ทับช่องกรอกแล้ว' },
    ],
  },
  {
    version: '0.8.1',
    date: '2026-12-17',
    changes: [
      { type: 'fix', description: 'Central Lab: จับเวลาอยู่แล้วสลับไปหน้าอื่นในเว็บหรือรีเฟรช เวลายังนับต่อ และมีเสียงเตือนแม้อยู่หน้าอื่น' },
      { type: 'fix', description: 'Item Cost Calculator: เตือนวัตถุดิบทุกชนิดที่ยังไม่ใส่ราคาในแท็บ Reform & Craft (เดิมเตือนเฉพาะ Shadowdecon)' },
      { type: 'fix', description: 'Item Cost Calculator: ราคาติดลบไม่ทำให้ยอดรวมติดลบแล้ว' },
      { type: 'fix', description: 'เปิดเว็บค้างไว้ตอนมีเวอร์ชันใหม่ กดเปลี่ยนหน้าแล้วโหลดเวอร์ชันใหม่ให้เอง ไม่ขึ้นหน้าข้อผิดพลาด' },
      { type: 'fix', description: 'ข้อมูลที่บันทึกไว้ในเครื่องเสียหาย จะกลับไปใช้ค่าเริ่มต้นแทนการเปิดหน้าไม่ได้' },
      { type: 'improve', description: 'หน้าแรก: ปุ่มหลักพาไปเครื่องมือที่ใช้งานได้ทันที' },
    ],
  },
  {
    version: '0.8.0',
    date: '2026-12-17',
    changes: [
      { type: 'feat', description: 'Refine Simulator: แยกแร่ Enriched กับ HD ให้เลือกได้ — แร่ HD ใช้ได้ตั้งแต่ +7 กับอาวุธ Lv.1–4, เกราะ Lv.1 และ Shadow ล้มเหลวแล้วลด 1 ขั้น ไม่แตก' },
      { type: 'fix', description: 'Refine Simulator: อาวุธ Lv.5 / เกราะ Lv.2 ตั้งแต่ +10 ล้มเหลวแล้วแตกทุกแร่ ป้องกันได้ด้วย BSB เท่านั้น (เดิมเปิด "ไม่เสียหาย" ให้เอง)' },
      { type: 'fix', description: 'Refine Simulator: แก้ชื่อแร่ของอาวุธ Lv.5 / เกราะ Lv.2 ให้ตรงตามช่วงขั้น' },
      { type: 'fix', description: 'Refine Simulator: แร่ธรรมดาของอาวุธ Lv.1 เป็น Phracon และอาวุธ Lv.2 เป็น Emveretarcon (เดิมแสดง Oridecon)' },
    ],
  },
  {
    version: '0.7.4',
    date: '2026-12-17',
    changes: [
      { type: 'fix', description: 'Central Lab: แก้ชื่อสวิทช์ที่กลับด้านให้ตรงกับในเกม (Switch 1 = 128 … Switch 8 = 1) ตำแหน่งซ้ายไปขวาเหมือนเดิม' },
      { type: 'fix', description: 'Refine Simulator: แก้อัตรา Ayothaya Helm จาก +10 → +11 เป็น 35% ตามประกาศ (เดิม 40%)' },
    ],
  },
  {
    version: '0.7.3',
    date: '2026-12-16',
    changes: [
      { type: 'fix', description: 'คำนวณ Stat: แก้คำอธิบายสูตร ATK ให้ตรงกับค่าที่คำนวณจริง (ผลคำนวณไม่เปลี่ยน)' },
    ],
  },
  {
    version: '0.7.2',
    date: '2026-12-16',
    changes: [
      { type: 'feat', description: 'Grade Item: เพิ่มตารางอัตราสำเร็จการเสริม Grade (ปกติ / Rate Up) พร้อมวัตถุดิบ Zeny และ Blessed Etel Dust ต่อครั้ง' },
      { type: 'improve', description: 'Refine Simulator: ตรวจอัตรา Rate Up รอบ 2–23 ธ.ค. 2569 แล้ว (เท่ารอบก่อน) และเปิด BSB กิจกรรมให้อัตโนมัติเมื่อเลือก Rate Up' },
      { type: 'improve', description: 'Refine Simulator: เพิ่มจำนวน BSB สำหรับ +14 → +15 (ปกติ 36 ชิ้น / กิจกรรม 22 ชิ้น)' },
      { type: 'fix', description: 'Refine Simulator: BSB ใช้ได้เฉพาะตีจาก +7 ถึง +14 ขั้นอื่นไม่ถูกป้องกันฟรีอีกต่อไป' },
    ],
  },
  {
    version: '0.7.1',
    date: '2026-12-16',
    changes: [
      { type: 'fix', description: 'เมนู: ไฮไลต์เฉพาะหน้าที่เปิดอยู่ และปิดเองหลังเลือกหน้าบนมือถือ' },
      { type: 'fix', description: 'เปลี่ยนหน้าแล้วเริ่มที่ด้านบนเสมอ ไม่ค้างกลางหน้า' },
      { type: 'fix', description: 'Refine Simulator: รีเฟรชแล้วเริ่มจากขั้นที่ตั้งไว้ ไม่กลับไป +0 และล้างสถิติเมื่อเปลี่ยนประเภทอุปกรณ์' },
      { type: 'fix', description: 'Refine Simulator: คอลัมน์ "แร่ที่ใช้" ตรงกับแร่ที่เลือก' },
      { type: 'fix', description: 'Refine Simulator: อุปกรณ์ที่ยังไม่มีข้อมูลค่าตีแสดง "ยังไม่มีข้อมูล" แทน 0 Z' },
      { type: 'fix', description: 'คำนวณ Stat / Item Cost: ลบตัวเลขในช่องแล้วพิมพ์ใหม่ได้ตามปกติ' },
      { type: 'fix', description: 'บทความที่ยังไม่มีเนื้อหาแสดงป้าย "เร็ว ๆ นี้" แทนลิงก์ที่พาไปหน้า 404' },
      { type: 'improve', description: 'หน้าแรก: เพิ่มทางลัดไป Refine Simulator และ Zeny → Baht' },
      { type: 'improve', description: 'Light mode: ตัวหนังสือสีใน Refine Simulator และ Stat อ่านง่ายขึ้น' },
      { type: 'improve', description: 'แกลเลอรี่: ปิดรูปด้วยปุ่ม Esc ได้ และแจ้งว่ารูปที่เลือกแสดงเฉพาะในเครื่อง' },
      { type: 'improve', description: 'Zeny → Baht: แจ้งเตือนเมื่อกรอกจำนวนติดลบ' },
    ],
  },
  {
    version: '0.7.0',
    date: '2026-11-24',
    changes: [
      { type: 'fix', description: 'MP Jigsaw: แก้ "โบนัสพิเศษที่กำลังจะถึง" ที่แสดง "เวล ∞ / อีก ∞ เวล" สำหรับ Start Premium Jigsaw และ Bonus Jigsaw' },
      { type: 'improve', description: 'MP Jigsaw: เพิ่มแถบความคืบหน้าไปยังโบนัสถัดไป, ข้อมูลอ้างอิงครบทุกกล่อง และตารางอ่านง่ายบนมือถือ' },
      { type: 'feat', description: 'Central Lab: เลือก Stage แล้วเห็นรายชื่อบอสทันทีโดยไม่ต้องพิมพ์ และค้นหาบอสด้วยปุ่ม ↑ ↓ / Enter ได้' },
      { type: 'improve', description: 'Central Lab: สวิทช์แสดงชัดบนมือถือพร้อมสรุปว่าต้องเปิดตัวไหน, แจ้งเตือนเมื่อกรอกค่านอกช่วง 1–255 แทนการปรับค่าเอง' },
      { type: 'fix', description: 'Central Lab: Phase Timer นับเวลาตรงแม้สลับไปหน้าเกม, แสดงกรอบแดงเมื่อหมดเวลา และแสดง 3 phase ในแถวเดียวบนมือถือ' },
      { type: 'improve', description: 'Central Lab: สีธาตุของบอสอ่านง่ายใน Light mode' },
      { type: 'feat', description: 'Item Cost: จำรายการ Item ไว้หลังรีเฟรช พร้อมปุ่ม "ล้าง"' },
      { type: 'improve', description: 'Item Cost: แจ้งเตือนเมื่อยอดรวมยังไม่รวมวัตถุดิบที่ไม่ได้ใส่ราคา (เช่น Shadowdecon)' },
      { type: 'improve', description: 'มือถือ: header แสดงชื่อหน้าปัจจุบันไม่ถูกตัด และปุ่มสนับสนุนเหลือแค่ไอคอน' },
    ],
  },
  {
    version: '0.6.2',
    date: '2026-11-24',
    changes: [
      { type: 'fix', description: 'แก้ไขปุ่มสลับ Dark / Light ให้สีของปุ่ม, badge, ช่องกรอก และหน้า MP Jigsaw เปลี่ยนตามธีมที่เลือก แทนการเปลี่ยนตามธีมของระบบปฏิบัติการ' },
    ],
  },
  {
    version: '0.6.1',
    date: '2026-06-17',
    changes: [
      { type: 'fix', description: 'แก้ไข Rate Up Event items บังคับ noBreak/noLevelLoss เป็น true เสมอ ทำให้การ refine ไม่ลดขั้น/ไม่ติดแม้ไม่ได้เปิด BSB' },
      { type: 'fix', description: 'แก้ไข changelog.ts ที่ขาด changes array ใน entry 0.5.0 หลังผ่าน merge conflict' },
    ],
  },
  {
    version: '0.6.0',
    date: '2026-06-17',
    changes: [
      { type: 'feat', description: 'เพิ่มอัตรา Refine Rate Up Event (Grade & Refine Rate Up + BSB, 10–24 มิ.ย. 2569) สำหรับอาวุธ Lv.1–5 และเกราะ Lv.1–2' },
      { type: 'feat', description: 'รองรับ enrichedRates และ baseEquipType ใน EventRefineItem เพื่อรองรับ event item ที่ใช้กลไกมาตรฐาน (break/level-loss/BSB)' },
      { type: 'improve', description: 'ปรับปรุง UI ตัวเลือกประเภทอุปกรณ์ใน Refine Simulator จาก dropdown เป็น button group จัดกลุ่มตามประเภท (อาวุธ / เกราะ / Shadow / Rate Up / Event)' },
    ],
  },
  {
    version: '0.5.1',
    date: '2026-05-21',
    changes: [
      { type: 'improve', description: 'เพิ่ม Open Graph image (og:image) ขนาด 1200×630 สำหรับการแสดงผลตอนแชร์ลิงก์บน Facebook, LINE และ Discord' },
      { type: 'improve', description: 'เพิ่ม og:url และปรับปรุง Twitter Card เป็น summary_large_image พร้อม twitter:image' },
    ],
  },
  {
    version: '0.5.0',
    date: '2026-05-21',
    changes: [
      { type: 'feat', description: 'เพิ่มแสดงยอด Zeny ที่ใช้รวมในสถิติ Refine Simulator (Event Item)' },
      { type: 'feat', description: 'เพิ่มคอลัมน์ Zeny/ครั้ง ในตารางอัตราสำหรับ Event Item' },
      { type: 'fix', description: 'แก้ไขการนับจำนวนวัตถุดิบใน "แร่ที่ใช้ทั้งหมด" ให้ใช้จำนวนจริงต่อ attempt แทนการนับแค่จำนวนครั้ง' },
    ],
  },
  {
    version: '0.4.0',
    date: '2026-05-21',
    changes: [
      { type: 'feat', description: 'เพิ่มระบบ Event Item ใน Refine Simulator — รองรับไอเทม event ที่มีกลไกพิเศษแยกจากอุปกรณ์มาตรฐาน' },
      { type: 'feat', description: 'เพิ่ม [Event] Ayothaya Helm — ล้มเหลวไม่ลดขั้น ไม่เสียหาย ใช้ [Event] เหล็กไหลอโยธยา' },
      { type: 'feat', description: 'เพิ่ม [MP] Snow Flower Shadow และ [MP] Varmundt Shadow — รองรับ Pity mechanic (+1% ต่อครั้งที่ล้มเหลว สูงสุดตาม cap)' },
      { type: 'feat', description: 'เพิ่ม [MP] Nebula Shadow — อัตราและวัตถุดิบเดียวกับ MP Shadow แต่ไม่มี Pity' },
      { type: 'feat', description: 'รองรับ BSB กิจกรรม (BSB Event Costs) ใน Refine Simulator — ปุ่มสลับและแสดงในตารางอัตรา' },
      { type: 'improve', description: 'ปรับปุ่ม batch refine จาก ×100/×1000 เป็น ×10/×50 และลด cap การตีจนถึงเป้าเหลือ 5,000 ครั้ง' },
      { type: 'fix', description: 'แก้ไขค่า test stale ใน MP Jigsaw Calculator ให้ตรงกับ logic ปัจจุบัน' },
    ],
  },
  {
    version: '0.3.0',
    date: '2026-05-21',
    changes: [
      { type: 'feat', description: 'เพิ่ม Dark/Light mode toggle ใน header — บันทึก preference ใน localStorage, default เป็น Dark mode' },
      { type: 'feat', description: 'เพิ่ม Breadcrumb ใน header แสดงชื่อหน้าปัจจุบันแบบ dynamic ตาม route' },
      { type: 'improve', description: 'เพิ่ม Tooltip บน stat labels ใน Stat Calculator — แสดงสูตรคำนวณเมื่อ hover' },
      { type: 'fix', description: 'แก้ไข import useState ที่ขาดหายใน GradeSection และ ReformSection' },
      { type: 'fix', description: 'แก้ไขราคา Shadowdecon ไม่ถูก set เมื่อเพิ่มจาก preset ใน Reform Section' },
    ],
  },
  {
    version: '0.2.0',
    date: '2026-05-21',
    changes: [
      { type: 'feat', description: 'เพิ่มเครื่องมือ Zeny ↔ Baht Calculator — แปลง Zeny เป็นเงินบาทและย้อนกลับ รองรับหน่วย M (ล้าน) และ Zeny พร้อมกรอกอัตราตลาดปัจจุบันเอง' },
    ],
  },
  {
    version: '0.1.1',
    date: '2026-05-21',
    changes: [
      { type: 'improve', description: 'อัปเดตข้อมูลบอสใน Central Lab Helper ตาม patch 6 พฤษภาคม 2569 — แทนที่ 18 บอสด้วยรายชื่อใหม่พร้อม race/element/size ที่ถูกต้อง' },
    ],
  },
  {
    version: '0.1.0',
    date: '2026-05-20',
    changes: [
      { type: 'feat', description: 'เพิ่มหน้า Changelog' },
      { type: 'feat', description: 'Refine Simulator — จำลองการ refine อาวุธ/เกราะพร้อมสถิติ' },
      { type: 'feat', description: 'MP Jigsaw Calculator — คำนวณ Jigsaw จาก Mystical Pass' },
      { type: 'feat', description: 'Item Cost Calculator — คำนวณ Zeny / วัตถุดิบ Enhancement' },
      { type: 'feat', description: 'Central Lab Helper — แปลง Switch + Boss Lookup + Countdown' },
      { type: 'feat', description: 'เปิดตัว LiviathaN RO เว็บเครื่องมือ Ragnarok Online' },
    ],
  },
]
