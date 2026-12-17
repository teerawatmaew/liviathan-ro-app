---
id: unfinished-content-has-no-link
type: convention
title: "ของที่ยังไม่มีหน้าปลายทางต้องแสดง 'เร็ว ๆ นี้' ห้ามใส่ลิงก์"
domain: app
status: approved
enforcement: warn
applies_to: [app, "src/features/content/**", "src/pages/content/**", "src/features/gallery/**"]
source: ai
timestamp: 2026-12-16T00:00:00Z
---

ยังไม่มี route `/content/:slug` ⇒ การ์ดบทความไม่มีลิงก์ และแสดงป้าย "เร็ว ๆ นี้" เมื่อไม่มี `article.content`
(เดิมกดชื่อบทความแล้วเจอ 404 — แก้ใน v0.7.1) ทำหน้าอ่านบทความแล้วจึงค่อยใส่ลิงก์ใน `ArticleCard.tsx`

แกลเลอรี่ใช้ `URL.createObjectURL` แสดงรูปเฉพาะในเครื่องผู้ใช้ ไม่มีการอัปโหลด ⇒ ต้องคงข้อความที่บอกว่ารูปไม่ถูกส่งขึ้นเว็บ
และหายเมื่อรีเฟรช

เจ้าของโปรเจกต์ให้ปล่อยบทความและแกลเลอรี่ไว้ก่อน (2026-12-16) เพราะอาจเปลี่ยนเป็นอย่างอื่น — อย่าลงแรงต่อโดยไม่ถาม
