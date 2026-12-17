---
id: fail-outcome-priority
type: convention
title: ลำดับผลเมื่อ refine ล้มเหลว
domain: refine
tags: [refine, simulator, game-rule]
status: approved
enforcement: block
applies_to: [refine, "src/pages/tools/refine-simulator/refineSimulatorLogic.ts"]
source: ai
related: [rate-up-items-use-standard-mechanics]
timestamp: 2026-12-17T00:00:00Z
---

`rollOne(lvl, params)` ตัดสินผลเมื่อล้มตามลำดับนี้ (ตัวแรกที่เข้าเงื่อนไขชนะ):

1. **event item built-in** (`item.noBreak && item.noLevelLoss`) — ขั้นคงเดิม, สะสม pity, ไม่ใช้ BSB
2. **`noLevelLoss` (BSB) และ `getBsbCost(lvl) !== null`** (+7 ถึง +14) — ขั้นคงเดิม
   นอกช่วงนี้ใช้ BSB ไม่ได้ ⇒ ตกไปข้อ 3–6 (เจ้าของโปรเจกต์ยืนยันว่าต่ำกว่า +7 ไม่ใช้ BSB; ขอบบน +14 ตามตารางใน
   [ประกาศ 2 ธ.ค. 2569](https://ro.gnjoy.in.th/grade-refine-rate-up-event-2-december-2026/))
3. **อาวุธ Lv.5 / เกราะ Lv.2 และ `lvl < 10`** — ลด 3 ขั้น (normal) / 1 ขั้น (Enriched), ไม่แตก, ไม่ต่ำกว่า 0
4. **อาวุธ Lv.5 / เกราะ Lv.2 และ `lvl >= 10`** — แตกทุกแร่รวม HD และไม่สนใจ `noBreak` ⇒ กันได้ด้วย BSB เท่านั้น
5. **แร่ HD หรือ `noBreak`** (อาวุธ Lv.1–4 / เกราะ Lv.1 / Shadow) — ลด 1 ขั้น ไม่แตก
6. **default** — แตก, ขั้น → 0

สำเร็จ = `Math.random() * 100 < rate` ⇒ `lvl + 1` และ pity reset เป็น 0

**BSB เสียทุกครั้งที่ตี ทั้งสำเร็จและล้มเหลว** เมื่อเปิดใช้และขั้นนั้นใช้ได้ — `getBsbUsed()` (เจ้าของโปรเจกต์ยืนยัน 2026-12-17;
ก่อน v0.9.0 นับเฉพาะตอนล้มเหลว) · event item built-in ไม่เสีย BSB แม้หน้าเว็บส่ง `noLevelLoss: true` มา

ข้อ 2–6 อยู่ใน `getFailOutcome()` ที่เดียว ใช้ทั้งอุปกรณ์มาตรฐาน, Rate Up item (ดูจาก `baseEquipType`) และข้อความบนหน้าเว็บ
— ห้ามเขียนเงื่อนไขซ้ำใน page เปลี่ยนลำดับนี้ = เปลี่ยนกติกาเกม ต้องมีแหล่งอ้างอิงและแก้ `refineSimulatorLogic.test.ts` ด้วย

## ช่วงที่แร่ใช้ได้

| แร่ | อาวุธ Lv.1–4 / เกราะ Lv.1 / Shadow | อาวุธ Lv.5 / เกราะ Lv.2 |
| --- | --- | --- |
| Enriched | ถึง +9 | ถึง +9 |
| HD | ตั้งแต่ +7 | ตั้งแต่ +10 |

ถ้าแร่ที่เลือกใช้ที่ขั้นนั้นไม่ได้ `resolveOreType()` สลับไปอีกชนิด (อัตราเท่ากัน) และหน้าเว็บบอกชื่อแร่ที่ใช้จริง
เช่นเลือก HD ที่ +6 จะใช้ Enriched ซึ่งยังแตกได้

## แหล่งอ้างอิง

- HD กับอาวุธ Lv.1–4 / เกราะ Lv.1: [ประกาศไทย](https://ro.gnjoy.in.th/flash-sales-limitedstone/)
- อาวุธ Lv.5 / เกราะ Lv.2 แตกตั้งแต่ +10 ยกเว้นใส่ BSB: เจ้าของโปรเจกต์ยืนยัน 2026-12-17 ตรงกับ [iRO](https://irowiki.org/wiki/Refinement_System)
- HD มีอัตราเท่า Enriched ต่างกันแค่ล้มแล้วลดขั้นหรือแตก: เจ้าของโปรเจกต์ยืนยัน 2026-12-17
- ชื่อแร่กลุ่ม Ether และ Shadow ใช้ HD ได้ตั้งแต่ +7: มาจาก iRO เท่านั้น ยังไม่พบฉบับไทย
