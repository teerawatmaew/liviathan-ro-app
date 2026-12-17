---
id: grade-rates-follow-official-announcement
type: convention
title: "อัตราเสริม Grade อ้างอิงประกาศทางการ และช่วงขั้นต้องต่อเนื่องถึง +20"
domain: item-cost
status: approved
enforcement: block
applies_to: [item-cost, "src/data/grade-rates.ts", "src/pages/tools/item-cost-calculator/GradeRateCard.tsx"]
source: ai
timestamp: 2026-12-16T00:00:00Z
---

`GRADE_STEPS` ใช้กับอาวุธ Lv.5 / เกราะ Lv.2 เท่านั้น แหล่งข้อมูล:
[อัตรารอบ 2 ธ.ค. 2569](https://ro.gnjoy.in.th/grade-refine-rate-up-event-2-december-2026/) ·
[วัตถุดิบ, Zeny, บทลงโทษ](https://ro.gnjoy.in.th/item-gradereform/)

- `refineMin`–`refineMax` รวมปลายทั้งสองด้าน ต้องต่อเนื่องกันและจบที่ +20 · ขั้นที่ต่ำกว่าช่วงแรกเสริมไม่ได้
- `risky` = ล้มแล้วแตก, `safe` = ล้มแล้วไม่แตก ใช้วัตถุดิบและ Zeny 5 เท่า
- รอบ ธ.ค. 2569 Rate Up = ปกติ +10 ทุกช่อง — เป็นค่าของรอบนี้ ไม่ใช่กติกาถาวร รอบใหม่ให้เทียบประกาศแล้วแก้ test ตามถ้าต่าง
- เสริมสำเร็จแล้วค่าตีบวกกลับเป็น +0

การ์ดนี้แสดงอัตราอย่างเดียว ยอดรวมในแท็บ Grade Item **ไม่ได้คิดโอกาสล้มเหลว**
