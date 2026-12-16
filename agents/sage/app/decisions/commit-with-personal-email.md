---
id: commit-with-personal-email
type: team_decision
title: "commit ใน repo นี้ใช้อีเมลส่วนตัว ไม่ใช่อีเมลบริษัท"
domain: app
status: approved
enforcement: block
applies_to: [app, "**"]
source: human
timestamp: 2026-12-16T00:00:00Z
---

repo นี้เป็นงานส่วนตัวของเจ้าของ แต่เครื่องที่ใช้ตั้ง git แบบ global เป็นอีเมลบริษัท
⇒ ต้องตั้ง `git config --local user.email` เป็นอีเมลส่วนตัว และตรวจก่อน commit แรกหลัง clone ใหม่:

```bash
git config --local user.email   # ต้องมีค่า และไม่ใช่โดเมนบริษัท
```

2026-12-16 เขียนประวัติใหม่ทุก branch เพื่อแก้อีเมลใน commit เก่า ⇒ **hash ก่อนวันนั้นใช้ไม่ได้แล้ว**
clone เก่าบนเครื่องอื่นต้อง clone ใหม่ ห้าม merge หรือ push ทับ เพราะจะพาประวัติเดิมกลับมา
