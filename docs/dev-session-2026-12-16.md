# Dev Session — 2026-12-16

## Release: v0.7.1 — ทดสอบทุกหน้าผ่านหน้าจอจริง

ไล่ทุก route บน production ด้วย Playwright MCP ที่ 1280px และ 375px, dark / light
แล้วทดสอบซ้ำหลังแก้บน `vite preview` (localhost:4173)

### ปัญหาที่เจอและแก้แล้ว

| หน้า | ปัญหา | แก้ที่ |
|---|---|---|
| ทุกหน้า | เมนูทุกตัวถูกไฮไลต์ (`data-active="false"`) | `sidebar.tsx`, `MainLayout.tsx` |
| ทุกหน้า (มือถือ) | เลือกเมนูแล้ว sheet ไม่ปิด | `AppSidebar` ใน `MainLayout.tsx` |
| ทุกหน้า | เปลี่ยนหน้าแล้ว scroll ค้างตำแหน่งเดิม | `<ScrollRestoration />` |
| ทุกหน้า (light) | scrollbar / native control เป็นสีมืด | `color-scheme` ใน `index.css` |
| บทความ | กดชื่อบทความแล้วเจอ 404 | `ArticleCard.tsx` — ป้าย "เร็ว ๆ นี้" |
| หน้าแรก | ไม่มีทางลัด Refine Simulator / Zeny | `HomePage.tsx` |
| Refine | รีเฟรชแล้วเริ่ม +0 ทั้งที่ตั้งไว้ +7 | `RefineSimulatorPage.tsx` |
| Refine | เปลี่ยนอุปกรณ์แล้วสถิติเก่าปน | 〃 |
| Refine | crash ถ้าค่าที่จำไว้เป็น event item ที่ถอดออกแล้ว | 〃 |
| Refine | คอลัมน์แร่ไม่ตามแร่ที่เลือก, ข้อความช่วง BSB ผิด, ค่าตี 0 Z ทั้งที่ไม่มีข้อมูล | 〃 |
| Refine | ตารางล้นบนมือถือ, สีอ่านยากใน light mode | 〃 |
| Stat | ลบเลขแล้วพิมพ์ 85 กลายเป็น 99; crash ถ้า job ที่จำไว้ไม่มีแล้ว | `NumberInput`, `StatCalculatorPage.tsx` |
| Item Cost | ลบจำนวนแล้วพิมพ์ใหม่ไม่ได้ (ของค้างจาก 2026-11-24) | `NumberInput` |
| แกลเลอรี่ | ปิดรูปด้วย Esc ไม่ได้, เข้าใจผิดว่ารูปถูกอัปโหลดจริง | `GalleryGrid.tsx` |
| Zeny | กรอกติดลบแล้วผลว่างเงียบ ๆ | `ZenyCalculatorPage.tsx` |

## Release: v0.7.2 — ข้อมูล Rate Up รอบ 2–23 ธ.ค. 2569

ที่มา: https://ro.gnjoy.in.th/grade-refine-rate-up-event-2-december-2026/ และ https://ro.gnjoy.in.th/item-gradereform/

- อัตราตีบวก Rate Up เทียบครบ 7 ประเภท × 20 ขั้น × 2 แร่ — เท่ากับรอบ มิ.ย. ไม่ต้องแก้
- เพิ่ม BSB +14 (36 / กิจกรรม 22) และจำกัด BSB ให้ใช้ได้เฉพาะ +7 ถึง +14
- เพิ่ม `src/data/grade-rates.ts` + การ์ดอัตราสำเร็จในแท็บ Grade Item
- สูตรคราฟต์ Etel ในระบบตรงกับหน้าทางการแล้ว

## การตัดสินใจ

- ต่ำกว่า +7 ไม่ใช้ BSB · Rate Up คงไว้แม้หมดรอบ · บทความ/แกลเลอรี่ปล่อยไว้ก่อน (อาจเปลี่ยนเป็นอย่างอื่น)

## ค้างไว้

- [ ] ค่าตี (Zeny) ของอุปกรณ์มาตรฐานยังไม่มีข้อมูล
- [ ] [Event] Broken Armor และ Orrivane Crown Enchant ในประกาศรอบนี้ยังไม่ได้ทำ (ประกาศไม่ได้บอกอัตราเฉพาะของ Broken Armor)
