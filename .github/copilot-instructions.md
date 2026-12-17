# LiviathaN RO — Agent & Developer Instructions

> ไฟล์นี้เป็น **แหล่งความรู้กลาง** สำหรับ AI agents (GitHub Copilot, Claude ฯลฯ) และ developer ทุกคน
> อ่านให้ครบก่อนพัฒนาหรือเพิ่มฟีเจอร์ใหม่
>
> **ภาษา:** ใช้ภาษาไทยเป็นหลัก (ตอบ, UI, changelog, docs, comment) — โค้ดและชื่อไอเทมในเกมคงอังกฤษ
> ดู [`agents/sage/app/decisions/thai-first-language.md`](../agents/sage/app/decisions/thai-first-language.md)
>
> กฎ/decision ที่ agent ต้องทำตาม (Sage) อยู่ที่ [`agents/sage/`](../agents/sage/index.md) — domain `app` และ `refine`

---

## 1. Project Overview

| ข้อมูล | ค่า |
|---|---|
| ชื่อ | LiviathaN RO |
| ประเภท | Single-page web app (ไม่มี backend API) |
| เกม | Ragnarok Online |
| ภาษา | TypeScript |
| Framework | React 19 + Vite + React Router v7 |
| UI | Tailwind CSS v4 + shadcn/ui (radix-nova) + Lucide React |

**จุดประสงค์:** เว็บรวมเครื่องมือ / คำนวณ / คอนเทนต์สำหรับเกม Ragnarok Online
- คำนวณ Stat / Damage / Enhancement Cost
- Helper สำหรับ dungeon พิเศษ (Central Lab)
- บทความ / คู่มือ / แกลเลอรี่

---

## 2. Tech Stack & Versions

```
react                 ^19
react-dom             ^19
react-router-dom      ^7   (createBrowserRouter)
tailwindcss           ^4   (ไม่ใช้ tailwind.config.js, ใช้ CSS @import)
radix-ui              ^1   (shadcn base)
lucide-react          ^1
class-variance-authority
clsx + tailwind-merge  (cn() helper)
typescript            ~6
vite                  ^8
```

---

## 3. Folder Structure & Conventions

```
src/
  assets/            # รูปภาพ / static files
  components/
    ui/              # shadcn/ui components (Badge, Button, Card ฯลฯ)
  data/              # ข้อมูล static ของเกม RO ที่ใช้ข้าม feature ได้
    jobs.ts          # อาชีพทั้งหมด Class 1–4 + tier
    elements.ts      # ตารางธาตุ Lv1–4 + getBestAttackerElements()
    weapons.ts       # ประเภทอาวุธ + size modifier + refine bonus
    equipment.ts     # ช่อง equipment ทั้งหมด (normal / costume / shadow)
    cities.ts        # เมือง 34 แห่ง + 6 region
    episodes.ts      # Episodes 12–20
    status-effects.ts  # 25 status effects (classic + Renewal)
    mvps.ts          # ~40 MVP boss + location, respawn, difficulty
    refine-rates.ts  # อัตรา refine +0~+20 ทุก equip type + BSB cost
  features/          # Business logic จัดกลุ่มตามฟีเจอร์
    calculator/      # formulas.ts — ฟังก์ชันคำนวณ RO
    centrallab/      # BossLookup, CountdownTimer, types, data/
    content/         # ArticleCard, data.ts
    gallery/         # GalleryGrid
  hooks/             # Custom React hooks
    use-mobile.ts
    use-page-title.ts  # อัปเดต document.title ต่อ route
  layouts/           # MainLayout.tsx — sidebar layout หลัก
                     # DonateButton.tsx
  lib/
    utils.ts         # cn() = clsx + tailwind-merge
  pages/             # Page components — แต่ละ page อยู่ใน subfolder ของตัวเอง
    coming-soon/
      ComingSoonPage.tsx
    content/
      ContentPage.tsx
    error/
      ErrorPage.tsx  # React Router errorElement (runtime errors)
    gallery/
      GalleryPage.tsx
    home/
      HomePage.tsx
    not-found/
      NotFoundPage.tsx  # wildcard * route (404)
    tools/           # แต่ละ tool page มี subfolder แยก
      stat/
        StatCalculatorPage.tsx
      damage/
        DamageCalculatorPage.tsx
      central-lab-helper/
        CentralLabHelperPage.tsx
        SwitchDecoder.tsx
        PhaseTimers.tsx
      item-cost-calculator/
        ItemCostCalculatorPage.tsx
        ReformSection.tsx
        GradeSection.tsx
      mp-jigsaw-calculator/
        MpJigsawCalculatorPage.tsx
      refine-simulator/
        RefineSimulatorPage.tsx
        RefineHistoryTable.tsx
  routes/
    index.tsx        # createBrowserRouter config (import จาก lazy-pages)
    lazy-pages.tsx   # React.lazy() declarations + <Lazy> Suspense wrapper
    paths.ts         # PATHS constants ทั้งหมด
  types/
    index.ts         # TypeScript types กลาง
docs/
  audit-production-readiness.md  # Production / Vercel deployment audit
```

### กฎ Naming
- **Page files:** `<Name>Page.tsx` อยู่ใน `src/pages/<section>/<name>/` (แต่ละ page มี subfolder เป็นของตัวเอง)
- **Page sub-components:** วางในโฟลเดอร์เดียวกับ Page ที่ใช้ เช่น `src/pages/tools/stat/StatForm.tsx`
- **Feature components:** PascalCase, อยู่ใน `src/features/<feature>/` — ใช้ข้ามหน้าได้
- **Types:** รวมที่ `src/types/index.ts` ยกเว้นถ้า type ใช้เฉพาะใน feature เดียว ให้วางใน feature นั้น
- **Data files:** `data.ts` หรือ `bosses.ts` / `elements.ts` ใน `data/` subfolder
- **Path constants:** ใช้ `PATHS` จาก `src/routes/paths.ts` เสมอ ห้าม hardcode URL string

### เมื่อไหร่ควรแยก Component ออกจาก Page
- Page มีมากกว่า 1 section / card ที่มี logic เป็นของตัวเอง
- Component นั้นมีสถานะ (state) หรือ useMemo เป็นของตัวเอง
- ไฟล์ Page เริ่มยาวเกิน ~150 บรรทัด
- แยกแล้ววางใน subfolder เดียวกับ Page ไม่ใช่ใน `features/` (เพราะใช้เฉพาะ page นั้น)

---

## 4. How to Add a New Page / Menu

ทำตามลำดับนี้ **ทุกครั้ง** เมื่อเพิ่มหน้าหรือเมนูใหม่:

### Step 1 — เพิ่ม path ใน `src/routes/paths.ts`
```ts
export const PATHS = {
  // ... existing ...
  TOOLS_NEW_FEATURE: '/tools/new-feature',
} as const
```

### Step 2 — สร้าง subfolder + Page component ใน `src/pages/<section>/<name>/<Name>Page.tsx`
```tsx
// src/pages/tools/new-feature/NewFeaturePage.tsx
export default function NewFeaturePage() {
  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold">ชื่อหน้า</h1>
        <p className="text-muted-foreground text-sm mt-1">คำอธิบาย</p>
      </div>
      {/* content */}
    </div>
  )
}
```

> ถ้า page มีหลาย component ให้สร้างไฟล์เพิ่มใน **folder เดียวกัน**:
> ```
> src/pages/tools/new-feature/
>   NewFeaturePage.tsx   ← entry point
>   FeatureForm.tsx      ← sub-component
>   FeatureResults.tsx   ← sub-component
> ```

### Step 3 — เพิ่ม lazy import ใน `src/routes/lazy-pages.tsx`
```tsx
export const NewFeaturePage = lazy(withReload(() => import('@/pages/tools/new-feature/NewFeaturePage')))
```

แล้วเพิ่ม route ใน `src/routes/index.tsx`:
```tsx
import { NewFeaturePage, Lazy } from './lazy-pages'

// เพิ่มใน children array:
{ path: PATHS.TOOLS_NEW_FEATURE, element: <Lazy><NewFeaturePage /></Lazy> },
```

### Step 4 — เพิ่มเมนูใน `src/layouts/MainLayout.tsx`
```tsx
import { IconName } from 'lucide-react'

// เพิ่มใน navSections array ใน section ที่เกี่ยวข้อง:
{ title: 'ชื่อเมนู', url: PATHS.TOOLS_NEW_FEATURE, icon: IconName },
```

> **ไม่มี** step อื่นเพิ่มเติม — ไม่ต้องแก้ไฟล์อื่น

---

## 5. UI Patterns

### Layout หน้า (Page Layout)
ทุกหน้าใช้ wrapper นี้:
```tsx
<div className="p-6 max-w-{size} mx-auto space-y-6">
  <div>
    <h1 className="text-2xl font-bold">ชื่อหน้า</h1>
    <p className="text-muted-foreground text-sm mt-1">คำอธิบาย</p>
  </div>
  {/* sections */}
</div>
```
- `max-w-3xl` — หน้าแคบ (calculator form)
- `max-w-5xl` — หน้ากว้าง (multi-column, lookup table)

### Card Pattern
```tsx
<Card>
  <CardHeader>
    <CardTitle className="text-base">หัวข้อ</CardTitle>
    <CardDescription>คำอธิบาย</CardDescription>
  </CardHeader>
  <CardContent>
    {/* content */}
  </CardContent>
</Card>
```

### Result Display
```tsx
<div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
  <div className="rounded-lg border p-3 text-center">
    <div className="text-xs text-muted-foreground mb-1">Label</div>
    <div className="text-xl font-bold tabular-nums">{value}</div>
  </div>
</div>
```

### Form + useMemo Pattern (ใช้ใน calculator pages)
```tsx
const result = useMemo(() => compute(inputs), [inputs])
```
ไม่ใช้ useEffect สำหรับการคำนวณ — ใช้ useMemo แทนเสมอ

### shadcn/ui Components ที่ติดตั้งแล้ว
`badge`, `button`, `card`, `input`, `label`, `select`, `separator`, `sheet`, `sidebar`, `skeleton`, `textarea`, `tooltip`

### ติดตั้ง shadcn Component ใหม่
```bash
npx shadcn@latest add <component>
# หลังรัน ต้อง move ไฟล์:
Move-Item "@\components\ui\*" src\components\ui\ -Force
Remove-Item "@" -Recurse -Force
```
> สาเหตุ: tsconfig paths alias ทำให้ shadcn drop ไฟล์ผิด folder

---

## 6. Feature Architecture

### features/ vs pages/
- **`features/`** = reusable logic + components (ไม่ผูกกับ route)
- **`pages/`** = page entry point ที่ใช้ features + layout

---

### Data Layer (3 ระดับ)

```
ข้อมูลใช้ข้าม feature  →  src/data/<name>.ts
ข้อมูลเฉพาะ feature   →  src/features/<x>/data/<name>.ts
ข้อมูล app (articles)  →  src/features/content/data.ts  (ยังอยู่ใน feature เพราะใช้แค่ที่เดียว)
```

#### `src/data/` — Shared Game Data (เพิ่มที่นี่เมื่อข้อมูลนั้นถูกใช้โดย ≥2 features)

| ไฟล์ | เนื้อหา | exports หลัก |
|---|---|---|
| `jobs.ts` | อาชีพทั้งหมด Class 1–4 พร้อม tier | `jobClasses: JobClass[]` |
| `elements.ts` | ตารางธาตุ Lv1–4 ทุกคู่ | `elementTables`, `getBestAttackerElements()` |
| `weapons.ts` | ประเภทอาวุธ + size modifier + refine bonus | `weaponTypes: WeaponTypeData[]`, `WEAPON_REFINE_ATK`, `ARMOR_REFINE_DEF` |
| `equipment.ts` | ช่อง equipment ทั้งหมด (normal / costume / shadow) | `equipSlots: EquipSlotData[]`, `getSlotsByCategory()` |
| `cities.ts` | เมือง 34 แห่ง + 6 region | `cities: CityData[]`, `getCitiesByRegion()` |
| `episodes.ts` | Episodes 12–20 | `episodes: EpisodeData[]` |
| `status-effects.ts` | 25 status effects (classic + Renewal) | `statusEffects`, `getStatusEffectById()`, `getDebuffs()` |
| `mvps.ts` | ~40 MVP boss พร้อม location, respawn time, difficulty | `mvps`, `getMvpsByDifficulty()`, `getMvpById()` |
| `refine-rates.ts` | อัตรา refine +0~+20 ทุก equip type + BSB cost | `REFINE_RATES`, `BSB_COSTS`, `getRefineSuccessRate()`, `isSafeRefine()` |

#### `src/features/<x>/data/` — Feature-specific Data

| ไฟล์ | เนื้อหา |
|---|---|
| `centrallab/data/bosses.ts` | รายชื่อ boss ใน Central Lab |
| `centrallab/data/elements.ts` | re-export จาก `@/data/elements` (ย้ายไปแล้ว) |

---

### วิธีเพิ่ม Shared Game Data ใหม่

**Step 1** — เพิ่ม type ใน `src/types/index.ts` (ถ้าจำเป็น)
```ts
// src/types/index.ts
export interface MyNewData {
  id: string
  name: string
  // ...
}
```

**Step 2** — สร้าง `src/data/<name>.ts` import type จาก `@/types`
```ts
// src/data/monsters.ts
import type { MyNewData } from '@/types'

export const myData: MyNewData[] = [
  { id: 'example', name: 'Example' },
]
```

**Step 3** — ใช้งานจากทุก feature / page โดยตรง
```ts
import { myData } from '@/data/monsters'
```

> ถ้าย้ายข้อมูลจาก `features/<x>/data/` มาเป็น shared ให้เปลี่ยนไฟล์เดิมเป็น re-export แทน
> เพื่อไม่ให้ import path เดิม break:
> ```ts
> // src/features/centrallab/data/elements.ts
> export { elementTables, getBestAttackerElements } from '@/data/elements'
> ```

---

### Types
- Types ที่ใช้ข้าม feature → `src/types/index.ts`
- Types เฉพาะ feature → ไฟล์ใน feature นั้น (เช่น `centrallab/types.ts`)
- `centrallab/types.ts` re-export types ที่ย้ายไป `src/types/index.ts` แล้ว เพื่อ backward compat

**Types ใน `src/types/index.ts` ที่มีแล้ว:**

| Type / const | คำอธิบาย |
|---|---|
| `JobTier` | tier ของอาชีพ (`novice` / `class1` / `class2` / `trans` / `class3` / `class4`) |
| `JobClass` | ข้อมูลอาชีพ (id, name, tier, hpModifier?, spModifier?) |
| `ELEMENTS` + `ElementType` | ไอค์ธาตุ 10 ประเภท |
| `ElementLevel` | 1 \| 2 \| 3 \| 4 |
| `ElementTable` / `ElementTables` | โครงสร้างตารางธาตุ |
| `SizeType` | `'Small'` \| `'Medium'` \| `'Large'` (ใช้กับทั้ง monster size และ weapon modifier) |
| `RACES` + `RaceType` | เผ่า monster 10 ประเภท |
| `WeaponLevel` | 1 \| 2 \| 3 \| 4 \| 5 (ระดับของไอเทมอาวุธ) |
| `WeaponTypeData` | ประเภทอาวุธ + sizeModifier |
| `EquipCategory` | `'normal'` \| `'costume'` \| `'shadow'` |
| `EquipSlotData` | ช่อง equipment (id, name, label, category, allowCard) |
| `CityRegion` | 6 region (`rune-midgarts` / `schwarzwald` / `arunafeltz` / `new-world` / `issgard` / `other`) |
| `CityData` | ข้อมูลเมือง (id, name, region) |
| `EpisodeData` | ข้อมูล episode (id, episode, sub, name) |
| `StatusEffectData` | status effect (id, name, description, type, statResist?) |
| `MvpDifficulty` | `'low'` \| `'medium'` \| `'mid-high'` \| `'high'` |
| `MvpData` | ข้อมูล MVP (id, name, location, mapId, respawnMin, respawnMax, difficulty, spawnType) |
| `RefineEquipType` | `'weapon_lv1'`–`'weapon_lv5'` \| `'armor_lv1'` \| `'armor_lv2'` \| `'shadow'` |

---

## 7. Routing

ใช้ `createBrowserRouter` (React Router v7), nested routes ทั้งหมดอยู่ภายใต้ `<MainLayout />`
ทุก page โหลดแบบ lazy ผ่าน `React.lazy()` ใน `src/routes/lazy-pages.tsx`

```
/                           HomePage
/content                    ContentPage
/gallery                    GalleryPage
/tools/stat                 StatCalculatorPage
/tools/damage               DamageCalculatorPage
/tools/central-lab-helper   CentralLabHelperPage
/tools/item-cost-calculator ItemCostCalculatorPage
/tools/mp-jigsaw-calculator MpJigsawCalculatorPage
/tools/refine-simulator     RefineSimulatorPage
/tools/zeny-calculator      ZenyCalculatorPage
/changelog                  ChangelogPage
/coming-soon                ComingSoonPage
*                           NotFoundPage (404)
```

**errorElement:** `<ErrorPage />` รับ runtime errors ระดับ router
Import `PATHS` จาก `@/routes/paths` เสมอเมื่อ navigate หรือ link

---

## 8. Navigation Sections (Sidebar)

Sidebar ใน `MainLayout.tsx` แบ่งเป็น section:

| Section label | เมนู |
|---|---|
| (ไม่มี label) | หน้าหลัก |
| คอนเทนต์ | บทความ / คู่มือ, แกลเลอรี่, Changelog |
| เครื่องมือ | คำนวณ Damage, Central Lab Helper, Item Cost Calculator, MP Jigsaw Calculator, Refine Simulator, Zeny → Baht |
| (ท้าย sidebar) | Coming Soon |

> `StatCalculatorPage` (`/tools/stat`) มี route แต่ไม่อยู่ใน sidebar — breadcrumb label มาจาก `PAGE_LABELS` ใน `MainLayout.tsx`
> (สร้างจาก `navSections` อัตโนมัติ; หน้าที่ไม่อยู่ใน sidebar ต้องเพิ่ม label ใน `PAGE_LABELS` เอง)

เมื่อเพิ่มเมนูใหม่ให้เลือก section ที่เหมาะสม หรือสร้าง section ใหม่ถ้าหมวดหมู่ต่างออกไป

---

## 9. Existing Features (ณ ธ.ค. 2026, v0.7.2)

| หน้า | Path | คำอธิบาย |
|---|---|---|
| HomePage | `/` | หน้าแรก / landing |
| ContentPage | `/content` | รายการบทความพร้อม search + category filter |
| GalleryPage | `/gallery` | แกลเลอรี่รูป |
| StatCalculatorPage | `/tools/stat` | คำนวณ HP/SP/ATK/MATK/HIT/FLEE/DEF/MDEF จาก Stat + Job + Level |
| DamageCalculatorPage | `/tools/damage` | คำนวณ Damage (WIP) |
| CentralLabHelperPage | `/tools/central-lab-helper` | แปลงเลขฐาน 10 → bit switch (SW1–SW8) + Boss Lookup + Countdown Timer |
| ItemCostCalculatorPage | `/tools/item-cost-calculator` | คำนวณ Zeny / วัตถุดิบในการ Enhancement (Reform & Grade) |
| MpJigsawCalculatorPage | `/tools/mp-jigsaw-calculator` | คำนวณจำนวน Jigsaw ที่ได้จาก Mystical Pass ตามเลเวลปัจจุบัน |
| RefineSimulatorPage | `/tools/refine-simulator` | จำลองการ refine อาวุธ/เกราะ/shadow + event items (pity, Rate Up) — อัตราสำเร็จ, BSB, แร่, Zeny, สถิติ |
| ZenyCalculatorPage | `/tools/zeny-calculator` | แปลง Zeny ↔ บาท ตามอัตราตลาดที่ผู้ใช้กรอก |
| ChangelogPage | `/changelog` | ประวัติเวอร์ชันจาก `src/data/changelog.ts` |
| ComingSoonPage | `/coming-soon` | placeholder สำหรับ feature ที่กำลังพัฒนา |
| NotFoundPage | `*` | 404 — URL ไม่พบ |
| ErrorPage | errorElement | runtime error fallback (React Router) |

---

## 10. Ideas / Roadmap (feature ที่อาจเพิ่มในอนาคต)

### เครื่องมือ (Tools)

| สถานะ | Feature | หมายเหตุ |
|---|---|---|
| ✅ Done | **Zeny Calculator** | คำนวณ buy/sell NPC / Zeny ↔ Baht |
| ✅ Done | **LocalStorage hooks** | `use-local-storage.ts` — บันทึก state ล่าสุดอัตโนมัติ |

### คอนเทนต์

| สถานะ | Feature | หมายเหตุ |
|---|---|---|
| 🔲 Todo | **Content Detail Page** | `/content/:slug` — `PATHS.CONTENT_DETAIL` มีแล้ว, ยังไม่มี route |
| 🔲 Todo | **Tag filter** | filter tag ใน ContentPage |
| 🔲 Todo | **Gallery categories + lightbox** | หมวดหมู่รูป + ดูรูปแบบ full screen |

### UI / UX

| สถานะ | Feature | หมายเหตุ |
|---|---|---|
| ✅ Done | **Tooltip บน stat labels** | อธิบายสูตรใน StatCalculatorPage |
| ✅ Done | **Breadcrumb** ใน header | แสดง path ปัจจุบันใน SidebarInset header |
| ✅ Done | **Dark / Light mode toggle** | `use-theme.ts` + toggle ใน header; default = dark |
| 🔲 Todo | **Search bar** global ใน header | ค้นหา page / เนื้อหา |

---

## 11. Import Aliases

```ts
@/components  → src/components
@/data        → src/data
@/features    → src/features
@/hooks       → src/hooks
@/layouts     → src/layouts
@/lib         → src/lib
@/pages       → src/pages
@/routes      → src/routes
@/types       → src/types
```

ทุก path แบบ `@/*` → `src/*` ทั้งหมด — กำหนดใน `tsconfig.app.json` → `compilerOptions.paths`

---

## 12. Commands

```bash
pnpm dev          # Start dev server (Vite) → http://localhost:5173
pnpm run build    # tsc + vite build → dist/
pnpm run lint     # ESLint
pnpm run preview  # Preview production build
```

## 13. Production & Deployment

| ไฟล์ | หน้าที่ |
|---|---|
| `vercel.json` | SPA rewrite — ทุก URL → `index.html` (แก้ refresh 404) |
| `.gitattributes` | บังคับ LF line endings สำหรับ ts/tsx/css/md |
| `docs/audit-production-readiness.md` | Production audit + Vercel deployment checklist |

**Build output (gzipped):**
- `vendor` chunk: ~91 kB (React + Router)
- `ui` chunk: ~15 kB (Radix + Lucide)
- แต่ละ page: 0.5–6 kB (lazy loaded แยกกัน)

**SEO / social (`index.html`):** มี `og:image` (`public/og-image.png` 1200×630, template ที่ `scripts/og-image-template.html`),
Twitter card `summary_large_image`, `robots.txt` — ใช้ URL `https://liviathan-ro-app.vercel.app`

**ยังต้องทำ:**
- `apple-touch-icon` ยังชี้ไป `/favicon.svg` (iOS ต้องการ PNG 180×180)
- เพิ่ม `sitemap.xml`
