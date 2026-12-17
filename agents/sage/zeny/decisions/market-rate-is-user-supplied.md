---
id: market-rate-is-user-supplied
type: convention
title: "อัตราแลกเปลี่ยนมาจากผู้ใช้เท่านั้น ห้ามใส่ค่าเริ่มต้น"
domain: zeny
status: approved
enforcement: warn
applies_to: [zeny, "src/pages/tools/zeny-calculator/**"]
source: ai
timestamp: 2026-12-16T00:00:00Z
---

อัตรา = ราคาเป็นบาทต่อ **1M Zeny** ราคาตลาดเปลี่ยนตลอด ⇒ เริ่มเป็นช่องว่าง ไม่มีค่า default ของระบบ
ค่าที่ผู้ใช้กรอกแล้วถูกจำไว้ใน `lro-zeny-rate` และหน่วยใน `lro-zeny-unit`

- อัตราว่างหรือ ≤ 0 ⇒ ไม่คำนวณ
- แก้อัตรา ⇒ คำนวณบาทใหม่จาก Zeny ที่กรอกอยู่ · เปลี่ยนหน่วย M / Zeny ⇒ แปลงตัวเลขในช่อง มูลค่าเท่าเดิม
- กรอกติดลบต้องแสดงคำเตือน ไม่ปล่อยผลว่างเงียบ ๆ (แก้ใน v0.7.1)
- `formatZeny()` ในหน้านี้ย่อเป็น K / M / B เป็นคนละตัวกับของ Item Cost
