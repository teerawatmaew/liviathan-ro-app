---
id: simulation-state-follows-settings
type: convention
title: "สถานะการจำลองต้องตามการตั้งค่าอุปกรณ์และขั้นเริ่มต้น"
domain: refine
status: proposed
enforcement: warn
applies_to: [refine, "src/pages/tools/refine-simulator/RefineSimulatorPage.tsx"]
source: ai
timestamp: 2026-12-16T00:00:00Z
---

การตั้งค่าถูกจำใน localStorage แต่ผลการจำลองไม่ถูกจำ จึงหลุดจากกันได้ (บั๊กที่แก้ใน v0.7.1–0.7.2):

- `currentLevel` เริ่มจาก `startLevel` ที่จำไว้ ไม่ใช่ 0
- เปลี่ยนประเภทอุปกรณ์ ⇒ ล้างประวัติ, สถิติ และ pity ไม่งั้นตัวเลขของอุปกรณ์เก่าจะปน
- เปลี่ยนขั้นเริ่มต้น ⇒ ล้าง pity และสถานะแตก แต่คงสถิติไว้
- เข้า/ออกรายการ Rate Up ⇒ เปิด/ปิด BSB กิจกรรมให้ตรงกัน (ผู้ใช้ยังปรับเองต่อได้)
- ข้อความบอกผลเมื่อล้มเหลวใช้ `bsbActive` (เปิด BSB **และ** ขั้นนี้ใช้ได้) ไม่ใช่ `noLevelLoss` ตรง ๆ
