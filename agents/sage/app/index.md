# app — domain index

โครงสร้าง, conventions และ release process ของ LiviathaN RO (React 19 + Vite SPA, ไม่มี backend)
รายละเอียดเต็มของโครงสร้างโฟลเดอร์/ขั้นตอนเพิ่มหน้า อยู่ที่ [`.github/copilot-instructions.md`](../../../.github/copilot-instructions.md) — ไฟล์ใน domain นี้เก็บเฉพาะกฎและสิ่งที่พังเงียบได้

| Entry | Status | Enforcement |
| --- | --- | --- |
| `decisions/thai-first-language.md` — **ใช้ภาษาไทยเป็นหลัก** (ตอบ, UI, changelog, docs, knowledge, comment, commit body); โค้ด/ชื่อไอเทมในเกมคงอังกฤษ | approved | block |
| `rules.md` — stack, layout, reusable assets, กฎหลัก | approved | — |
| `decisions/add-page-four-touchpoints.md` — เพิ่มหน้าใหม่ต้องแตะ 4 ที่: `paths.ts` → page → `lazy-pages.tsx` + `routes/index.tsx` → `MainLayout.tsx` | approved | warn |
| `decisions/lazy-pages-reload-once-on-missing-chunk.md` — ทุกหน้าใช้ `lazy(withReload(…))`; ไฟล์หน้าหายหลัง deploy ให้รีเฟรชเองหนึ่งครั้ง | proposed | warn |
| `decisions/release-bumps-version-and-changelog.md` — ทุก release: bump `package.json` + entry ใหม่หัว `src/data/changelog.ts` + conventional commit | approved | warn |
| `decisions/persist-ui-state-with-lro-keys.md` — state ที่ผู้ใช้อยากให้จำ ใช้ `useLocalStorage('lro-<page>-<field>')` | approved | advise |
| `decisions/shared-price-book.md` — ราคาไอเทมทุกเครื่องมือใช้ `lro-prices` ชุดเดียวผ่าน `usePrices` / `PriceInput`, key = ชื่อไอเทมในเกม | proposed | warn |
| `decisions/pure-logic-files-with-colocated-tests.md` — logic คำนวณแยกเป็นไฟล์ `.ts` pure + `*.test.ts` ข้างกัน, UI ใช้ `useMemo` | approved | warn |
| `decisions/dark-variant-must-follow-class-toggle.md` — `index.css` ต้องมี `@custom-variant dark` ไม่งั้น `dark:` utilities ตาม OS ไม่ตาม toggle | approved | warn |
| `decisions/data-active-must-be-absent-when-false.md` — `data-active` ต้องเป็น `undefined` เมื่อไม่ active ไม่งั้น Tailwind v4 ถือว่า active ทุกปุ่ม | approved | warn |
| `decisions/commit-with-personal-email.md` — **commit ด้วยอีเมลส่วนตัว**; hash ก่อน 2026-12-16 ใช้ไม่ได้แล้ว | approved | block |
| `decisions/number-input-keeps-draft-while-typing.md` — ช่องจำนวนเต็มใช้ `NumberInput` ห้าม clamp ใน `onChange` | approved | warn |
| `decisions/navigation-resets-scroll-and-closes-mobile-menu.md` — คง `<ScrollRestoration />` และ `closeMobile` ทุกลิงก์ในเมนู | approved | warn |
| `decisions/unfinished-content-has-no-link.md` — บทความ/แกลเลอรี่ที่ยังไม่เสร็จ ห้ามลิงก์ไปหน้าที่ไม่มี | approved | warn |
| `decisions/colored-text-needs-light-and-dark-shade.md` — สีตัวหนังสือเขียนคู่ light / `dark:` และคง `color-scheme` | approved | warn |
| `decisions/vite-config-imports-from-vitest-config.md` — import จาก `vitest/config` ไม่งั้น build บน Vercel ไม่ผ่าน | approved | warn |
| `skills/tailwind-v4-css-first-tokens.md` | approved | advise |
| `skills/derive-during-render-not-effects.md` | approved | advise |
