# stat — domain index

คำนวณ Stat (`/tools/stat`) — HP, SP, ATK, MATK, HIT, FLEE, DEF, MDEF จาก Base Level, อาชีพ และ Stat

Code: `src/features/calculator/formulas.ts` (+ `formulas.test.ts`), `src/data/jobs.ts`, `src/pages/tools/stat/StatCalculatorPage.tsx`

หน้านี้ไม่อยู่ในเมนูข้างและการ์ดหน้าแรก (comment ไว้) เข้าได้จากปุ่ม "ลองคำนวณ Stat" ในหน้าแรกและ URL ตรง

| Entry | Status | Enforcement |
| --- | --- | --- |
| `decisions/simplified-formulas-and-job-modifiers.md` — สูตรเป็นแบบย่อ, แสดงเฉพาะอาชีพที่มี modifier ครบ, tooltip ต้องตรงกับโค้ด | proposed | warn |
