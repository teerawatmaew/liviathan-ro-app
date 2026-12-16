---
id: navigation-resets-scroll-and-closes-mobile-menu
type: convention
title: "เปลี่ยนหน้าต้องเริ่มที่ด้านบน และเมนูมือถือต้องปิดเอง"
domain: app
status: proposed
enforcement: warn
applies_to: [app, "src/layouts/MainLayout.tsx"]
source: ai
timestamp: 2026-12-16T00:00:00Z
---

SPA ไม่ทำสองอย่างนี้ให้เอง จึงต้องคงไว้ใน `MainLayout.tsx` (เพิ่มใน v0.7.1):

- `<ScrollRestoration />` — ถ้าไม่มี หน้าใหม่จะค้างตำแหน่งเลื่อนของหน้าเดิม
- ลิงก์ทุกตัวใน `AppSidebar` ต้องมี `onClick={closeMobile}` — บนมือถือเมนูเป็น sheet ทับหน้าจอและไม่ปิดเอง

เพิ่มลิงก์ใหม่ในเมนูนอก `navSections` (เช่นใน footer) ต้องใส่ `closeMobile` เอง
