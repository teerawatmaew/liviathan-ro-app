---
id: simplified-formulas-and-job-modifiers
type: convention
title: "สูตร Stat เป็นแบบย่อ และแสดงเฉพาะอาชีพที่มี HP/SP modifier"
domain: stat
status: approved
enforcement: warn
applies_to: [stat, "src/features/calculator/**", "src/data/jobs.ts", "src/pages/tools/stat/**"]
source: ai
timestamp: 2026-12-16T00:00:00Z
---

| ค่า | สูตรในโค้ด |
| --- | --- |
| HP | `floor((Lv + VIT) × (hpModifier + Lv × 0.5))` |
| SP | `floor((Lv + INT) × (spModifier + Lv × 0.1))` |
| ATK | `STR + floor((STR / 10)²)` |
| MATK | `floor(INT² / 7)` |
| HIT / FLEE | `DEX + Lv` / `AGI + Lv` |
| DEF / MDEF | `floor(VIT / 2)` / `floor(INT / 4)` |

- เป็น**สูตรพื้นฐานแบบย่อ** ไม่รวมอาวุธ อุปกรณ์ หรือสกิล และช่องกรอกจำกัด 1–99 ⇒ หน้าต้องบอกว่าเป็นสูตรพื้นฐาน
  อย่านำไปใช้เป็นฐานของ Damage Calculator โดยไม่หาแหล่งอ้างอิงใหม่
- อาชีพที่ไม่มี `hpModifier` / `spModifier` ถูกกรองออกจากรายการ (ฟังก์ชันจะใช้ 0 แทนเงียบ ๆ) — เติมค่าเมื่อมีแหล่งยืนยันเท่านั้น
- แก้สูตรต้องแก้ `formulas.test.ts` และ tooltip ในหน้าให้ตรงกัน
  (tooltip ของ ATK เคยเขียน `floor(STR / 10)²` ซึ่งปัดเศษก่อนยกกำลัง ไม่ตรงกับโค้ด — แก้ใน v0.7.3)
