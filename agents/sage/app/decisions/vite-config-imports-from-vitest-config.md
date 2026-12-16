---
id: vite-config-imports-from-vitest-config
type: convention
title: "vite.config.ts ต้อง import defineConfig จาก vitest/config"
domain: app
status: proposed
enforcement: warn
applies_to: [app, "vite.config.ts"]
source: ai
timestamp: 2026-12-16T00:00:00Z
---

ไฟล์นี้มี key `test` อยู่ด้วย ซึ่ง type ของ `defineConfig` จาก `vite` ไม่รู้จัก
`pnpm run build` รัน `tsc -b` ก่อน จึง type error และ deploy บน Vercel ไม่ผ่าน (แก้ด้วย commit `fix vercel deploy vitest`, 2026-05-20)

ใช้ `import { defineConfig } from 'vitest/config'` — อย่าเปลี่ยนกลับเป็น `'vite'`
