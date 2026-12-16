---
id: data-active-must-be-absent-when-false
type: convention
title: data-active ต้องไม่มีใน DOM เมื่อไม่ active
domain: app
status: proposed
enforcement: warn
applies_to: [app, "src/components/ui/sidebar.tsx"]
source: ai
timestamp: 2026-12-16T00:00:00Z
---

Tailwind v4 compile `data-active:` เป็น `[data-active]` (เช็คว่า attribute มีอยู่ ไม่ดูค่า)
แต่ React render `data-active={false}` เป็น `data-active="false"` ⇒ เมนูทุกตัวถูกไฮไลต์

ใช้ `data-active={isActive || undefined}` และส่ง `isActive` จากผู้ใช้ component เสมอ
ถ้าอัปเดต `sidebar.tsx` ด้วย shadcn CLI ต้องใส่กลับ
