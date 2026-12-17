# refine — domain index

กติกาการตีบวก (refine) ของ Ragnarok Online ที่ Refine Simulator จำลอง —
อัตราสำเร็จ, ผลเมื่อล้มเหลว, BSB, event items และ pity

Code: `src/data/refine-rates.ts`, `src/data/event-refine-items.ts`,
`src/pages/tools/refine-simulator/refineSimulatorLogic.ts` (+ `.test.ts`)

| Entry | Status | Enforcement |
| --- | --- | --- |
| `context.md` — glossary: safety level, BSB, ore ปกติ/Enriched/HD, ether type, event item, Rate Up, pity | proposed | — |
| `decisions/fail-outcome-priority.md` — ลำดับผลเมื่อล้มเหลว: BSB → Lv.5/เกราะ Lv.2 (<+10 ลดขั้น, +10 ขึ้นไปแตก) → HD/noBreak −1 → แตก และช่วงที่ Enriched/HD ใช้ได้ | approved | block |
| `decisions/rate-tables-indexed-by-from-level.md` — `rates[i]` = โอกาส +i→+i+1, ยาวเท่า `maxLevel` | approved | block |
| `decisions/rate-up-items-use-standard-mechanics.md` — Rate Up item ต้อง `noBreak/noLevelLoss: false` + `baseEquipType` | approved | block |
| `decisions/simulation-state-follows-settings.md` — เปลี่ยนอุปกรณ์ต้องล้างสถิติ, รีเฟรชเริ่มจากขั้นที่ตั้งไว้, BSB กิจกรรมตาม Rate Up | approved | warn |
| `decisions/count-materials-per-attempt-and-flag-unknown-zeny.md` — นับแร่ตาม `oreCount`, ไม่มีค่าตีให้แสดง "ยังไม่มีข้อมูล" | approved | warn |
