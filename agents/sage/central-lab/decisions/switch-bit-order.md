---
id: switch-bit-order
type: convention
title: สวิทช์ SW1 = 128 (bit 7) … SW8 = 1 (bit 0) และรับค่า 1–255 โดยไม่ clamp ระหว่างพิมพ์
domain: central-lab
tags: [central-lab, game-rule, input]
status: approved
enforcement: block
applies_to: [central-lab, "src/pages/tools/central-lab-helper/switchLogic.ts", "src/pages/tools/central-lab-helper/SwitchDecoder.tsx"]
source: ai
timestamp: 2026-11-24T00:00:00Z
---

- `decimalToBits(n)` คืน 8 ตัว เรียง SW1 (bit 7) → SW8 (bit 0) เช่น 170 = `10101010` = เปิด SW1, SW3, SW5, SW7
- `parseSwitchInput(raw)` คืน `empty | invalid(message) | ok(value)` — ค่านอก 1–255 หรือไม่ใช่จำนวนเต็มแสดงข้อความ error
  **ห้าม clamp เงียบระหว่างพิมพ์** (เวอร์ชันเดิมเปลี่ยน 300 เป็น 255 และ 0 เป็น 1 ทันที ทำให้ผู้ใช้แก้เลขไม่ได้และเห็นสวิทช์ผิด)
- UI แสดงรายชื่อสวิทช์ที่ต้องเปิด + เลขฐาน 2 ใต้ภาพสวิทช์ เพื่ออ่านเร็วระหว่างเล่น
- logic อยู่ใน `switchLogic.ts` (pure) และ test ใน `switchLogic.test.ts`

ชื่อสวิทช์ยึดตาม[ประกาศไทย](https://ro.gnjoy.in.th/memorial-dungeon-central-laboratory/) (ตรงกับ iRO Wiki)
ก่อน v0.7.4 ใช้ SW8 = 128 ซึ่งกลับด้าน และ test ล็อกค่าที่ผิดไว้ — ชื่อ SW*n* ไม่ใช่ bit *n−1*
