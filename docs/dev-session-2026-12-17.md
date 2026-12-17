# Dev Session — 2026-12-17

## Release: v0.8.1 — แก้บั๊กจากการตรวจโปรเจกต์

ตรวจทั้งโปรเจกต์ แล้วแก้ชุดแรก ทดสอบซ้ำบน `vite preview` ทุกหน้า ที่ 1280px (dark) และ 375px (light)

| จุด | ปัญหา | แก้ที่ |
|---|---|---|
| ทุกหน้า | เปิดเว็บค้างไว้ตอน deploy แล้วกดเปลี่ยนหน้าเจอ error | `load-or-reload.ts`, `lazy-pages.tsx`, `ErrorPage.tsx` |
| ทุกหน้า | ข้อมูลใน localStorage เสียแล้วเปิดหน้าไม่ได้ | `parse-stored.ts`, `use-local-storage.ts` |
| Item Cost | ราคาติดลบทำให้ยอดติดลบ, ไม่เตือนวัตถุดิบ Other ที่ไม่มีราคา | `types.ts`, `ReformSection.tsx` |
| Central Lab | สลับหน้าแล้วเวลาถูกรีเซ็ต | `createTimerStore.ts`, `timerStore.ts` |
| หน้าแรก | ปุ่มหลักพาไปบทความที่ยังไม่มีเนื้อหา | `HomePage.tsx` |

### ค้างไว้ (เสนอจากการตรวจ)

- [ ] ราคากลางใช้ร่วมกันทุกเครื่องมือ + ปุ่มสำรอง/นำเข้าข้อมูล
- [ ] Refine: จำลองหลายรอบพร้อมต้นทุน — แยก `RefineSimulatorPage.tsx` (1,002 บรรทัด) และเพิ่ม test ส่วนตีหลายครั้งก่อน
- [ ] Refine บนมือถือ: ย่อส่วนเลือกอุปกรณ์ · ป้าย "หมดรอบแล้ว" ของ Rate Up (หมด 23 ธ.ค.)
- [ ] ชื่อเมนู "Item Cost Calculator" ไม่ตรงกับหัวข้อ "Enhancement Cost"
- [ ] sitemap, ชื่อหน้าเวลาแชร์ลิงก์, ลบไฟล์ที่ไม่ใช้, test เปิดหน้าเว็บ

## งานภายใน (ไม่ลง changelog)

- อัปเดต `vite`, `react-router-dom` และเครื่องมือพัฒนา (ในช่วง major เดิม) — `pnpm audit` จาก 45 เหลือ 0
- `vite.config.ts` ใช้ `import.meta.dirname` และ import JSON แบบมี attribute ตามคำเตือนของ Vite 8.4

- ลบ adapter ของ Sage สำหรับ Cursor, Windsurf, Cline, Codex (61 ไฟล์) — เหลือ Claude Code และ GitHub Copilot
  ตอน `/sage-update` ให้เลือกเฉพาะสองตัวนี้ ไม่งั้นไฟล์จะกลับมา
- ตรวจ knowledge ที่เป็น `proposed` ตามที่เจ้าของโปรเจกต์สั่ง: กฎเรื่องโค้ดเทียบกับโค้ดปัจจุบัน, กติกาเกมเทียบกับประกาศ
  อนุมัติข้อที่มีหลักฐาน และค้างไว้ 2 ข้อ: `fail-outcome-priority`, `boss-data-from-irowiki` (`switch-bit-order` อนุมัติหลังแก้โค้ด)
- เพิ่ม test ความยาวตารางอัตราให้เท่า `maxLevel`

## ข้อมูลที่ไม่ตรงกับเกม

- [x] (v0.7.4) Central Lab: ชื่อสวิทช์กลับด้าน (ในเกม Switch 1 = 128, Switch 8 = 1)
- [x] (v0.7.4) Refine: Ayothaya Helm +10 → +11 เป็น 35% (เดิม 40%)
- [x] (v0.8.0) Refine: แยกแร่ Enriched กับ HD — แร่ HD ล้มแล้วไม่แตก
- [x] (v0.8.0) Refine: อาวุธ Lv.5 / เกราะ Lv.2 ตั้งแต่ +10 แตกทุกแร่ ยกเว้นใส่ BSB — เจ้าของโปรเจกต์ยืนยัน
- [x] Refine: อัตราของแร่ HD เท่ากับ Enriched — เจ้าของโปรเจกต์ยืนยัน
- [x] (v0.8.0) Refine: แร่ธรรมดาของอาวุธ Lv.1 / Lv.2 เป็น Phracon / Emveretarcon — เจ้าของโปรเจกต์ยืนยัน
- [ ] Refine: อาวุธ Lv.1–4 / เกราะ Lv.1 ใช้ Bradium / Carnium ธรรมดาตั้งแต่ +10 — iRO ว่าส่วนใหญ่ลด 3 ขั้น บางครั้งแตก (เว็บให้แตกทุกครั้ง) รอยืนยัน
- [ ] Refine: อาวุธ Lv.2 แร่ปกติ +7 → +8 เป็น 40% หรือ 50% — ต้องดูที่ NPC ในเกม
- [x] Central Lab: เวลา phase 110 / 80 / 140 วินาที — เจ้าของโปรเจกต์ยืนยันว่าจดเอง เป็นค่าประมาณ

หน้าคำนวณ Damage พักไว้ก่อน
