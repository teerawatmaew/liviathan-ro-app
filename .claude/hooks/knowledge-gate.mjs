// เตือนให้บันทึกความรู้เมื่อรอบนั้นแก้โค้ด
//   start (UserPromptSubmit) — จำสถานะไฟล์ตอนเริ่มรอบ
//   stop  (Stop)             — เทียบกับตอนเริ่ม แล้วกันไว้หนึ่งครั้งถ้ายังไม่ได้บันทึก หรือ decision ผิดรูปแบบ
// เทียบจาก git ไม่ใช่จากชื่อเครื่องมือ จึงเห็นไฟล์ที่แก้ผ่าน Bash / script และที่ commit ไปแล้วในรอบเดียวกัน
// hook พังเอง ⇒ ปล่อยผ่าน ไม่ขวางงาน
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { checkSage } from '../../scripts/check-sage.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const NO_KNOWLEDGE = 'ไม่มีความรู้ใหม่'

const git = (...args) =>
  execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 })

/** ไฟล์ที่ต่างจาก commit `base` (รวมไฟล์ใหม่) → hash ของเนื้อหา */
function changedSince(base) {
  const names = `${git('diff', '--name-only', '--no-renames', '-z', base)}${git('ls-files', '--others', '--exclude-standard', '-z')}`
  const files = {}
  for (const name of names.split('\0').filter(Boolean)) {
    const full = path.join(ROOT, name)
    files[name] = existsSync(full) ? createHash('sha1').update(readFileSync(full)).digest('hex') : 'deleted'
  }
  return files
}

const isCode = (f) =>
  (/^src\/.+\.(ts|tsx|css)$/.test(f) && !/\.test\.tsx?$/.test(f) && f !== 'src/data/changelog.ts') || f === 'vite.config.ts'
const isKnowledge = (f) => f.startsWith('agents/sage/')

/** decision ที่เอ่ยถึงชื่อไฟล์ที่เพิ่งแก้ หรือครอบโฟลเดอร์นั้นใน applies_to */
function relatedDecisions(code) {
  const sage = path.join(ROOT, 'agents', 'sage')
  const names = code.flatMap((f) => [path.basename(f), `${path.posix.dirname(f)}/**`])
  const found = []
  for (const domain of readdirSync(sage)) {
    const dir = path.join(sage, domain, 'decisions')
    if (!existsSync(dir)) continue
    for (const file of readdirSync(dir)) {
      const text = readFileSync(path.join(dir, file), 'utf8')
      if (names.some((n) => text.includes(n))) found.push(`${domain}/decisions/${file}`)
    }
  }
  return found.slice(0, 8)
}

const bullets = (items) => items.map((i) => `  - ${i}`).join('\n')

function main() {
  const input = JSON.parse(readFileSync(0, 'utf8'))
  const session = String(input.session_id ?? '').replace(/[^\w-]/g, '')
  const stateFile = path.join(tmpdir(), `lro-knowledge-gate-${session}.json`)

  if (process.argv[2] === 'start') {
    const base = git('rev-parse', 'HEAD').trim()
    writeFileSync(stateFile, JSON.stringify({ base, files: changedSince(base) }))
    return
  }

  if (input.stop_hook_active || !existsSync(stateFile)) return
  const before = JSON.parse(readFileSync(stateFile, 'utf8'))
  const now = changedSince(before.base)
  const touched = [...new Set([...Object.keys(before.files), ...Object.keys(now)])].filter((f) => before.files[f] !== now[f])

  const reasons = []
  if (touched.some(isKnowledge)) {
    const problems = checkSage(ROOT)
    if (problems.length > 0) reasons.push(`ความรู้ใน agents/sage ผิดรูปแบบ แก้ก่อนจบ:\n${bullets(problems)}`)
  } else {
    const code = touched.filter(isCode)
    if (code.length > 0 && !String(input.last_assistant_message ?? '').includes(NO_KNOWLEDGE)) {
      const related = relatedDecisions(code)
      reasons.push(
        `รอบนี้แก้โค้ดแต่ยังไม่ได้บันทึกความรู้:\n${bullets(code.slice(0, 10))}` +
          (related.length > 0 ? `\nDecision ที่เอ่ยถึงไฟล์เหล่านี้ — เช็กว่ายังตรงกับโค้ดไหม:\n${bullets(related)}` : '') +
          '\nเลือกอย่างใดอย่างหนึ่ง:\n' +
          '  1. มีกฎ / กับดัก / กติกาเกมใหม่ → เขียน agents/sage/<domain>/decisions/<slug>.md (status: proposed, source: ai) และเพิ่มแถวใน <domain>/index.md\n' +
          '  2. decision เดิมไม่ตรงกับโค้ดแล้ว → แก้ decision นั้น\n' +
          `  3. ไม่มีอะไรใหม่ → ตอบหนึ่งบรรทัด "${NO_KNOWLEDGE}" พร้อมเหตุผลสั้น ๆ`,
      )
    }
  }
  if (reasons.length > 0) process.stdout.write(JSON.stringify({ decision: 'block', reason: `[knowledge-gate] ${reasons.join('\n\n')}` }))
}

try {
  main()
} catch (error) {
  console.error(`[knowledge-gate] ข้าม: ${error.message}`)
}
