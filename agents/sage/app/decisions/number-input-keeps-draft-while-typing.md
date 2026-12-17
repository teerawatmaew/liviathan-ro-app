---
id: number-input-keeps-draft-while-typing
type: convention
title: "ช่องตัวเลขต้องลบให้ว่างแล้วพิมพ์ใหม่ได้ — ห้าม clamp ใน onChange"
domain: app
status: approved
enforcement: warn
applies_to: [app, "src/components/ui/number-input.tsx", "src/lib/parse-int-in-range.ts", "src/pages/tools/**"]
source: ai
timestamp: 2026-12-16T00:00:00Z
---

การบังคับค่าให้อยู่ในช่วงทุกครั้งที่พิมพ์ (`Math.max(1, parseInt(...) || 1)`) ทำให้ลบช่องให้ว่างไม่ได้
และเลขที่พิมพ์ต่อกลายเป็นค่าอื่น — เคยเกิดที่หน้า Stat (ลบแล้วพิมพ์ 85 กลายเป็น 99) และช่องจำนวนของ Item Cost (แก้ใน v0.7.1)

- จำนวนเต็มที่มี min/max ใช้ `NumberInput`: เก็บข้อความที่กำลังพิมพ์แยกไว้ ส่งค่าออกเฉพาะเมื่อใช้ได้ และกลับมาแสดงค่าจริงตอน blur
- ว่าง / ต่ำกว่า min ⇒ คงค่าเดิม · เกิน max ⇒ ใช้ max (`parseIntInRange`)
- ช่องที่ค่านอกช่วงแปลว่าผู้ใช้กรอกผิด ให้แสดง error แทน (ดู `central-lab/decisions/switch-bit-order`)
- `src/main.tsx` blur ช่องตัวเลขเมื่อเลื่อนล้อเมาส์ เพื่อไม่ให้ค่าเปลี่ยนเอง — ห้ามถอด
