---
id: lazy-pages-reload-once-on-missing-chunk
type: convention
title: "ทุกหน้าใช้ lazy(withReload(() => import(…))) — ไฟล์หน้าหายหลัง deploy ให้รีเฟรชเองหนึ่งครั้ง"
domain: app
tags: [routing, deploy, vercel]
status: proposed
enforcement: warn
applies_to: [app, "src/routes/lazy-pages.tsx", "src/routes/load-or-reload.ts"]
source: ai
related: [add-page-four-touchpoints]
timestamp: 2026-12-17T00:00:00Z
---

ชื่อไฟล์ของแต่ละหน้ามี hash เปลี่ยนทุก deploy ⇒ ผู้ใช้ที่เปิดเว็บค้างไว้จะขอไฟล์ชื่อเก่าที่ไม่มีแล้ว
`vercel.json` ส่ง `index.html` (200, text/html) กลับมาแทน 404 ⇒ `import()` ล้มเหลวและขึ้นหน้า error

- `withReload` รีเฟรชหนึ่งครั้งเพื่อรับเวอร์ชันใหม่ และค้างที่ `PageLoader` ระหว่างรอ
- flag `lro-chunk-reloaded` ใน sessionStorage กันรีเฟรชวน — ล้มเหลวซ้ำจึงแสดง `ErrorPage`, โหลดหน้าใดสำเร็จแล้วล้าง flag
- ออฟไลน์หรือใช้ sessionStorage ไม่ได้ ⇒ ไม่รีเฟรช แสดง `ErrorPage` เลย
- เขียน `lazy(...)` ตรง ๆ ในไฟล์นี้ — ห่อเป็นฟังก์ชันชื่ออื่น lint `react-refresh/only-export-components` จะไม่ผ่าน

รีเฟรชทำให้ state ใน memory หาย ⇒ สิ่งที่ต้องอยู่ต่อเมื่อเปลี่ยนหน้าให้เก็บใน storage
(ดู `central-lab/decisions/timers-use-end-timestamp`)
