---
id: persist-ui-state-with-lro-keys
type: convention
title: Persist input ของผู้ใช้ด้วย useLocalStorage และ key prefix `lro-`
domain: app
tags: [state, localStorage, hooks]
status: approved
enforcement: advise
applies_to: [app, "src/pages/tools/**"]
source: ai
timestamp: 2026-11-24T00:00:00Z
---

input ของ calculator/simulator ที่ผู้ใช้อยากให้จำข้ามการเปิดหน้า ใช้
`useLocalStorage<T>('lro-<page>-<field>', initial)` แทน `useState` (API เหมือนกัน)
ตัวอย่าง key ที่มีอยู่: `lro-stat-level`, `lro-refine-equipType`, `lro-theme`, `lro-prices` (ราคากลาง — ใช้ store ไม่ใช่ hook นี้ ดู `shared-price-book`),
`lro-reform-items`, `lro-grade-items` (รายการ — ดู `item-cost/decisions/persisted-lists-need-safe-ids-and-validation`)

- key ต้องไม่ซ้ำข้ามหน้า และ**อย่าเปลี่ยนชื่อ key เดิม** (ผู้ใช้จะเสียค่าที่บันทึกไว้)
- hook ตรวจ**ชนิด**ให้ผ่าน `parseStored` (v0.8.1): ค่าผิดชนิด/`null` → ค่าเริ่มต้น, object ที่ขาด field → เติมเฉพาะ field นั้น
- hook **ไม่ตรวจความหมาย** — union ของ id ต้อง fallback เอง (เช่นเช็คว่า id ยังมีอยู่ใน list)
  และ array ต้องส่ง `sanitize` เป็น argument ที่ 3 เพื่อกรองสมาชิก
- ตัวอย่างที่เคย crash (แก้ใน v0.7.1): อาชีพใน `lro-stat-job` และ event item ใน `lro-refine-equipType` ถูกถอดออกจากข้อมูล
  ⇒ ตอนนี้ทั้งสองหน้ากลับไปใช้ค่าเริ่มต้นเมื่อหา id ไม่เจอ
- ผลลัพธ์ที่ derive ได้ ไม่ต้อง persist — persist เฉพาะ input
