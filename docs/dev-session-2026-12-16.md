# Dev Session — 2026-12-16

## Release: v0.7.1 — ทดสอบทุกหน้าผ่านหน้าจอจริง

ไล่ทุก route บน production ด้วย Playwright MCP ที่ 1280px และ 375px, dark / light
แล้วทดสอบซ้ำหลังแก้บน `vite preview` (localhost:4173)

### ปัญหาที่เจอและแก้แล้ว

| หน้า | ปัญหา | แก้ที่ |
|---|---|---|
| ทุกหน้า | เมนูทุกตัวถูกไฮไลต์ (`data-active="false"`) | `sidebar.tsx`, `MainLayout.tsx` |
| ทุกหน้า (มือถือ) | เลือกเมนูแล้ว sheet ไม่ปิด | `AppSidebar` ใน `MainLayout.tsx` |
| ทุกหน้า | เปลี่ยนหน้าแล้ว scroll ค้างตำแหน่งเดิม | `<ScrollRestoration />` |
| ทุกหน้า (light) | scrollbar / native control เป็นสีมืด | `color-scheme` ใน `index.css` |
| บทความ | กดชื่อบทความแล้วเจอ 404 | `ArticleCard.tsx` — ป้าย "เร็ว ๆ นี้" |
| หน้าแรก | ไม่มีทางลัด Refine Simulator / Zeny | `HomePage.tsx` |
| Refine | รีเฟรชแล้วเริ่ม +0 ทั้งที่ตั้งไว้ +7 | `RefineSimulatorPage.tsx` |
| Refine | เปลี่ยนอุปกรณ์แล้วสถิติเก่าปน | 〃 |
| Refine | crash ถ้าค่าที่จำไว้เป็น event item ที่ถอดออกแล้ว | 〃 |
| Refine | คอลัมน์แร่ไม่ตามแร่ที่เลือก, ข้อความช่วง BSB ผิด, ค่าตี 0 Z ทั้งที่ไม่มีข้อมูล | 〃 |
| Refine | ตารางล้นบนมือถือ, สีอ่านยากใน light mode | 〃 |
| Stat | ลบเลขแล้วพิมพ์ 85 กลายเป็น 99; crash ถ้า job ที่จำไว้ไม่มีแล้ว | `NumberInput`, `StatCalculatorPage.tsx` |
| Item Cost | ลบจำนวนแล้วพิมพ์ใหม่ไม่ได้ (ของค้างจาก 2026-11-24) | `NumberInput` |
| แกลเลอรี่ | ปิดรูปด้วย Esc ไม่ได้, เข้าใจผิดว่ารูปถูกอัปโหลดจริง | `GalleryGrid.tsx` |
| Zeny | กรอกติดลบแล้วผลว่างเงียบ ๆ | `ZenyCalculatorPage.tsx` |

## Release: v0.7.2 — ข้อมูล Rate Up รอบ 2–23 ธ.ค. 2569

ที่มา: https://ro.gnjoy.in.th/grade-refine-rate-up-event-2-december-2026/ และ https://ro.gnjoy.in.th/item-gradereform/

- อัตราตีบวก Rate Up เทียบครบ 7 ประเภท × 20 ขั้น × 2 แร่ — เท่ากับรอบ มิ.ย. ไม่ต้องแก้
- เพิ่ม BSB +14 (36 / กิจกรรม 22) และจำกัด BSB ให้ใช้ได้เฉพาะ +7 ถึง +14
- เพิ่ม `src/data/grade-rates.ts` + การ์ดอัตราสำเร็จในแท็บ Grade Item
- สูตรคราฟต์ Etel ในระบบตรงกับหน้าทางการแล้ว

## การตัดสินใจ

- ต่ำกว่า +7 ไม่ใช้ BSB · Rate Up คงไว้แม้หมดรอบ · บทความ/แกลเลอรี่ปล่อยไว้ก่อน (อาจเปลี่ยนเป็นอย่างอื่น)

## ค้างไว้

- [ ] ค่าตี (Zeny) ของอุปกรณ์มาตรฐานยังไม่มีข้อมูล
- [ ] [Event] Broken Armor และ Orrivane Crown Enchant ในประกาศรอบนี้ยังไม่ได้ทำ (ประกาศไม่ได้บอกอัตราเฉพาะของ Broken Armor)
- [x] Stat: tooltip ของ ATK เขียนสูตรไม่ตรงกับโค้ด — แก้ใน v0.7.3
- [ ] review knowledge ที่เป็น `status: proposed`

## งานภายใน (ไม่ลง changelog)

- แก้อีเมลใน commit เก่าจากอีเมลบริษัทเป็นอีเมลส่วนตัว ทุก branch แล้ว force push — โค้ด วันที่ และข้อความ commit ไม่เปลี่ยน
  แต่ hash เปลี่ยนทั้งหมด จึงแก้ hash ที่อ้างใน docs และ knowledge แล้ว
- ไล่ git log เก็บความรู้ที่ยังไม่ได้บันทึก (แหล่งหลักคือ commit และโค้ดปัจจุบัน)

| Domain | Entry ใหม่ |
|---|---|
| `app` | `commit-with-personal-email`, `number-input-keeps-draft-while-typing`, `navigation-resets-scroll-and-closes-mobile-menu`, `unfinished-content-has-no-link`, `colored-text-needs-light-and-dark-shade`, `vite-config-imports-from-vitest-config` |
| `refine` | `simulation-state-follows-settings`, `count-materials-per-attempt-and-flag-unknown-zeny` |
| `item-cost` | `grade-rates-follow-official-announcement` |
| `stat` (ใหม่) | `simplified-formulas-and-job-modifiers` |
| `zeny` (ใหม่) | `market-rate-is-user-supplied` |

### Hook และ CI

- `.claude/hooks/knowledge-gate.mjs` — เตือนให้บันทึกความรู้เมื่อรอบนั้นแก้โค้ด เทียบจาก git จึงเห็นไฟล์ที่แก้ผ่าน script ด้วย
- `scripts/check-sage.mjs` (`pnpm run check:sage`) — ตรวจ frontmatter และ index ของ decision ใช้ทั้งใน hook และ CI
- `.github/workflows/ci.yml` — check:sage, lint, test, build · Node 22, pnpm 10.29.2 (ตรงกับเครื่องพัฒนา)

### Agent รีวิว และ .gitignore

- `.claude/agents/reviewer-ro.md` — ทดลองโดยใส่ค่าผิด 2 จุดในสำเนา (Zeny Grade D→C, BSB กิจกรรม +11) ที่ test ผ่านหมด:
  agent จับได้ทั้งคู่จากประกาศทางการ ตารางในประกาศเป็นรูปภาพ ต้องดาวน์โหลดมาอ่าน
- `.gitignore` — กัน `.env`, `.env.*` (ยกเว้น `.env.example`), `*.pem`, `*.key` เพราะ repo เป็น public
