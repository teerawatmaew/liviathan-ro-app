---
id: count-materials-per-attempt-and-flag-unknown-zeny
type: convention
title: "นับแร่ตามจำนวนจริงต่อครั้ง และไม่แสดง 0 Z เมื่อไม่มีข้อมูลค่าตี"
domain: refine
status: approved
enforcement: warn
applies_to: [refine, "src/pages/tools/refine-simulator/RefineSimulatorPage.tsx", "src/data/event-refine-items.ts"]
source: ai
timestamp: 2026-12-16T00:00:00Z
---

- built-in event item ใช้ `oreCount(fromLevel)` ต่อครั้ง (เคยนับเป็น 1 ทุกครั้ง — แก้ใน v0.5.0) · อุปกรณ์มาตรฐานนับครั้งละ 1
- มีค่าตี (Zeny) เฉพาะ built-in event item ⇒ อุปกรณ์มาตรฐานและ Rate Up (`zenyCost: 0`) แสดง **"ยังไม่มีข้อมูล"** ไม่ใช่ `0 Z`
- การตีทีละครั้ง (`handleSingleAttempt`) และแบบชุด (`handleBatchRun`) รวมสถิติแยกกัน ⇒ แก้วิธีนับต้องแก้ทั้งสองที่
- การ์ด "ต้นทุนที่ใช้ไป" (`refineCost.ts`, v0.9.0) คิดจากสถิติชุดเดียวกัน × ราคากลาง และต้องบอกว่ายังไม่รวมอะไร:
  วัตถุดิบที่ไม่มีราคา, ค่าตีที่ไม่มีข้อมูล, ราคาอุปกรณ์ที่แตก

ของค้าง:
- ยังไม่มีแหล่งข้อมูลค่าตีของอุปกรณ์มาตรฐาน
- BSB นับเฉพาะครั้งที่**ล้มเหลว** แต่ comment ใน `refine-rates.ts` เขียนว่า "ต่อ attempt" — iRO Wiki ไม่ได้ระบุว่าตีสำเร็จเสีย BSB ด้วยไหม
  รอเจ้าของโปรเจกต์ยืนยัน ถ้าเสียทุกครั้ง ต้นทุนที่แสดงตอนนี้ต่ำกว่าจริง
