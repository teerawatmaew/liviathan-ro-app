# zeny — domain index

Zeny ↔ Baht Calculator (`/tools/zeny-calculator`) — แปลง Zeny เป็นเงินบาทและกลับกัน

Code: `src/pages/tools/zeny-calculator/ZenyCalculatorPage.tsx` (แปลงอัตราอยู่ใน `src/lib/zeny.ts` มี test · ส่วนจัดการช่องกรอกยังอยู่ในหน้า)
อัตราที่กรอก (`lro-zeny-rate`) ถูกใช้ใน Refine Simulator เพื่อแสดงต้นทุนเป็นบาทด้วย

| Entry | Status | Enforcement |
| --- | --- | --- |
| `decisions/market-rate-is-user-supplied.md` — ผู้ใช้กรอกราคาต่อ 1M Zeny เอง ห้ามมีค่าเริ่มต้น, ค่าติดลบต้องเตือน | approved | warn |
