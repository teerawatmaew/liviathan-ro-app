# LiviathaN RO

เว็บรวมเครื่องมือ / คำนวณ / คอนเทนต์สำหรับ Ragnarok Online — React 19 + Vite SPA, ไม่มี backend, deploy บน Vercel

## ⚠️ ภาษา — ใช้ภาษาไทยเป็นหลัก

ผู้พัฒนามีคนเดียวและใช้ภาษาไทย ⇒ ตอบ, สรุปงาน, ข้อความ UI, changelog, docs, knowledge, comment และ bullet ใน commit
เป็น**ภาษาไทย** · คงภาษาอังกฤษเฉพาะโค้ด (ชื่อตัวแปร/ไฟล์/route), ศัพท์เทคนิค และชื่อไอเทมในเกม
รายละเอียด: `agents/sage/app/decisions/thai-first-language.md`

## Knowledge sources

1. **Team decisions (Sage)** — `agents/sage/index.md` → `<domain>/index.md` → `rules.md` / `decisions/<slug>.md`
   - `app` — routing/pages, data layer, localStorage, release/changelog, theming
   - `refine` — กติกา refine, ตาราง rate, BSB, event / Rate Up items, pity
   - `item-cost` — Enhancement Stone grade chain, Shadowdecon, Etel recipes, เตือนราคาที่ยังไม่กรอก
   - `mp-jigsaw` — สูตรกล่อง Jigsaw, โบนัสพิเศษ, ค่า `Infinity`
   - `central-lab` — ลำดับ bit ของสวิทช์, phase timer, ข้อมูลบอส
   - `stat` — สูตร Stat แบบย่อ, อาชีพที่มี modifier
   - `zeny` — อัตราตลาดที่ผู้ใช้กรอกเอง, หน่วย M / Zeny
   อ่าน `index.md` ของ domain ที่เกี่ยวข้องก่อนแก้โค้ดในส่วนนั้น และทำตาม `enforcement` (`block` > `warn` > `advise`)
2. **โครงสร้างโปรเจกต์ + ขั้นตอนเพิ่มหน้า/ข้อมูล** — `.github/copilot-instructions.md`
3. **บันทึกแต่ละ session** — `docs/dev-session-*.md`

**Sage protocol** — `agents/sage/AGENTS.md` (อยู่ใต้ `agents/sage/` ไม่ใช่ root) Claude Code **ไม่โหลดอัตโนมัติ**
สั่ง `/sage` เมื่อจะทำงานที่ไม่ trivial · `/sage-learning` เพื่อเก็บ knowledge เพิ่ม · `/sage-update` เพื่ออัปเดต Sage

## บันทึกความรู้

| ความรู้ | ที่บันทึก |
|---|---|
| กฎ · กับดัก · กติกาเกม · convention ที่ลงโค้ดแล้ว | `agents/sage/<domain>/decisions/<slug>.md` (`status: proposed`, `source: ai`) + เพิ่มแถวใน `<domain>/index.md` |
| คำศัพท์ของ domain | `agents/sage/<domain>/context.md` |
| สิ่งที่ทำในแต่ละรอบ / ของค้าง | `docs/dev-session-YYYY-MM-DD.md` |

**Hook** — `.claude/hooks/knowledge-gate.mjs` (ตั้งค่าใน `.claude/settings.json`) เทียบ git ตอนเริ่มกับตอนจบแต่ละรอบ
แก้โค้ดแล้วไม่แตะ `agents/sage/` จะถูกกันไว้หนึ่งครั้ง: บันทึก / แก้ decision หรือตอบ "ไม่มีความรู้ใหม่" พร้อมเหตุผล

**Agent รีวิว** — `.claude/agents/reviewer-ro.md` (อ่านอย่างเดียว) เทียบตารางเรตและสูตรกับประกาศทางการ
ใช้ก่อน commit ที่แก้ `src/data/` หรือไฟล์ `*Logic.ts` เพราะ test ไม่ได้เทียบค่ากับประกาศ

ห้ามแก้ไฟล์ที่อยู่ใน `agents/sage/install-manifest.txt` หรือ `agents/sage/commands/` — `/sage-update` จะเขียนทับ

## Precedence

โค้ดปัจจุบันชนะเสมอ — ถ้า knowledge ไม่ตรงกับโค้ด ให้แก้ knowledge ในรอบเดียวกัน

## Commands

```bash
pnpm dev          # http://localhost:5173
pnpm test         # vitest run
pnpm run lint
pnpm run check:sage   # รูปแบบ decision ใน agents/sage
pnpm run build    # tsc -b && vite build
```

ก่อนส่งงาน: `pnpm test`, `pnpm run lint`, `pnpm run check:sage`, `pnpm run build` ต้องผ่านทั้งหมด
GitHub Actions (`.github/workflows/ci.yml`) รันชุดเดียวกันเมื่อ push เข้า `main` และทุก PR
การเปลี่ยนที่ผู้ใช้เห็น ⇒ bump `package.json` + เพิ่ม entry หัว `src/data/changelog.ts`
