---
id: colored-text-needs-light-and-dark-shade
type: convention
title: "ตัวหนังสือสีต้องกำหนดทั้ง light และ dark"
domain: app
status: proposed
enforcement: warn
applies_to: [app, "src/**/*.tsx", "src/index.css"]
source: ai
timestamp: 2026-12-16T00:00:00Z
---

สีเฉดสว่าง (400–500) อ่านได้บนพื้นมืดแต่จางบนพื้นขาว ⇒ เขียนเป็นคู่ เช่น `text-green-700 dark:text-green-400`
(แก้ใน Central Lab v0.7.0, Refine / Stat v0.7.1)

`src/index.css` ต้องมี `color-scheme: light` ใน `:root` และ `color-scheme: dark` ใน `.dark`
ไม่งั้น scrollbar และ native control จะเป็นสีมืดใน light mode

แก้สีแล้วให้เปิดดูทั้งสองธีม
