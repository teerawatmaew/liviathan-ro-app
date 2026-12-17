---
id: timers-use-end-timestamp
type: convention
title: Countdown timer นับจากเวลาสิ้นสุดจริง (Date.now) และไม่มี side effect ใน setState updater
domain: central-lab
tags: [central-lab, timer, react]
status: approved
enforcement: warn
applies_to: [central-lab, "src/features/centrallab/CountdownTimer.tsx", "src/features/centrallab/createTimerStore.ts"]
source: ai
timestamp: 2026-11-24T00:00:00Z
---

ผู้เล่นมักสลับไปหน้าเกมระหว่างจับเวลา ⇒ แท็บอยู่เบื้องหลังและ browser throttle `setInterval`

- เก็บ `endAt = Date.now() + remaining × 1000` ตอนกดเริ่ม แล้ว tick ทุก 250ms คำนวณ `ceil((endAt − now) / 1000)`
  — เวลาไม่เพี้ยนแม้ interval ถูกหน่วง (เวอร์ชันเดิมลบทีละ 1 ต่อ tick จึงช้ากว่าจริงเมื่ออยู่เบื้องหลัง)
- เวลาและเสียงอยู่ใน `timerStore` (นอก React) ไม่ใช่ state ของ component (v0.8.1) — เดิมสลับไปหน้าอื่นแล้วเวลาถูกรีเซ็ต
  และไม่มีเสียงเตือน · component อ่านผ่าน `useSyncExternalStore` เท่านั้น ห้ามเล่นเสียงใน component (ดังซ้ำใน StrictMode)
- จำใน **sessionStorage** (`lro-lab-timers`) ไม่ใช่ localStorage — อยู่ต่อเมื่อรีเฟรช แต่ไม่ค้าง "หมดเวลา" ข้ามวัน
- หมดเวลาระหว่างที่หน้าไม่ได้โหลดอยู่ ⇒ แสดงหมดเวลาแต่ไม่ส่งเสียงย้อนหลัง
- `CountdownTimer` แต่ละตัวต้องมี `id` ไม่ซ้ำกัน
- ใช้ `AudioContext` ตัวเดียวร่วมกัน (สร้างใหม่ทุกครั้งจะชนเพดานจำนวน context ของ browser)
- `Card` ของ shadcn ใช้ `ring` ไม่ใช่ `border` ⇒ สถานะหมดเวลาใช้ `ring-2 ring-destructive` (`border-destructive` ไม่แสดงผล)
