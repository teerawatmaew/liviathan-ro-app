---
id: shared-price-book
type: convention
title: "ราคาไอเทมใช้ราคากลางชุดเดียว (`lro-prices`) ทุกเครื่องมือ"
domain: app
tags: [localStorage, prices, state]
status: proposed
enforcement: warn
applies_to: [app, item-cost, refine, "src/features/prices/**", "src/pages/tools/**"]
source: ai
related: [persist-ui-state-with-lro-keys, unpriced-materials-must-be-flagged]
timestamp: 2026-12-17T00:00:00Z
---

ก่อน v0.9.0 ราคาเก็บแยกตามหน้า (BSB กรอกสองที่) ⇒ รวมเป็นชุดเดียวใน `src/features/prices/`

- **key = ชื่อไอเทมในเกมตรงตัว** (`Blacksmith Blessing`, `HD Oridecon`) — ชื่อที่ส่งให้ `PriceInput` ต้องตรงกันทุกหน้า
  เปลี่ยนการสะกด = ราคาที่ผู้ใช้กรอกไว้หาย
- อ่านด้วย `usePrices()` · กรอกด้วย `<PriceInput name>` · แปลงเป็นตัวเลขด้วย `parsePrice` — ห้ามใช้ `useLocalStorage('lro-prices')`
  เพราะแต่ละ component จะถือสำเนาของตัวเองแล้วเขียนทับกัน (store ซิงก์ในหน้าเดียวกันและข้ามแท็บให้แล้ว)
- ไม่มีราคาเริ่มต้นของระบบ ราคามาจากผู้ใช้เท่านั้น · ไม่มีราคา = 0 และต้องเตือนด้วย `<UnpricedNotice>`
- รายการ Reform: `material` อ่านราคากลาง · `other` (ผู้ใช้พิมพ์ชื่อเอง) เก็บราคาในแถว แม้ชื่อจะตรงกับราคากลาง

## การย้ายข้อมูลเก่า

`migrateLegacyPrices` ทำครั้งเดียวเมื่อยังไม่มี `lro-prices` จาก `lro-grade-prices`, `lro-reform-sdPrice` และแถวใน `lro-reform-items`

- แถวที่ราคาต่างจากราคากลางคงเป็น `other` ราคาเดิม ⇒ ยอดของรายการที่ใส่ราคาครบแล้วต้องเท่าเดิมหลังย้าย
- ช่องที่เคยว่างได้ราคากลางถ้าผู้ใช้เคยกรอกไอเทมเดียวกันไว้ที่อื่น ⇒ ยอดเพิ่มขึ้นได้ (ตั้งใจ)
- อย่าย้อน production กลับไปก่อน v0.9.0: โค้ดเก่าไม่รู้จักแถว `material` ยอดจะเป็น `NaN` ⇒ ออกเวอร์ชันแก้ต่อแทน
- key เก่าสองตัวแรกไม่ได้ลบ แต่ไม่มีโค้ดอ่านแล้ว — ห้ามนำชื่อกลับมาใช้
