---
id: box-formula
type: convention
title: สูตรจำนวนกล่อง MP Jigsaw และข้อมูลกล่องอ้างอิงจากรูปในเกม
domain: mp-jigsaw
tags: [mp-jigsaw, game-rule, data]
status: approved
enforcement: block
applies_to: [mp-jigsaw, "src/pages/tools/mp-jigsaw-calculator/mpJigsawLogic.ts"]
source: ai
timestamp: 2026-11-24T00:00:00Z
---

`calcBox(level, box)`:

```
fromAbove100 = floor((level − 100) / levelPerBox)
fromBonus    = level ≥ specialLevel ? 30 : 0
totalBoxes   = fromFirst100 + fromAbove100 + fromBonus
totalJigsaw  = totalBoxes × jigsawPerBox
```

ค่าใน `BOXES` มาจากรูปตารางรางวัลในเกม — เคยแก้ Box 1 `fromFirst100` 32 → 31 และ Box 2 13 → 11 (commit c9f514c)
โดยลืมแก้ test ทำให้ main test พังจนถึง 2026-11-24 ⇒ **แก้ค่าใน `BOXES` ต้องแก้ `mpJigsawLogic.test.ts` ในรอบเดียวกัน**

ข้อความอ้างอิงในหน้า (การ์ด "ข้อมูลอ้างอิง") สร้างจาก `BOXES` โดยตรง — ห้ามเขียนตัวเลขซ้ำเป็นข้อความ hardcode

ตรวจแล้ว 2026-12-17: ค่าใน `BOXES` ตรงกับ[ประกาศไทย](https://ro.gnjoy.in.th/mystical-pass-varmundts-biosphere-rewards/)

- `fromFirst100` ของ Box 1 (31) และ Box 2 (11) เป็นยอดของคนที่มี Premium — มีแค่ Normal จะได้ 8 และ 3
- ประกาศไม่ได้บอกว่า "ทุก 7 เลเวล" เริ่มนับจาก 100 หรือนับเลเวลที่หารลงตัว สูตรนี้ใช้แบบแรก
