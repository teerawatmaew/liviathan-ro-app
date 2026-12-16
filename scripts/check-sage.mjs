// ตรวจรูปแบบ decision ใน agents/sage — ใช้ทั้งใน CI (`pnpm run check:sage`) และ hook ตอนจบรอบ
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

/** domain ที่ Sage installer เป็นเจ้าของ — ไม่ตรวจ */
const INSTALLER_DOMAINS = new Set(['protocol', 'sage-product'])
const REQUIRED = ['id', 'type', 'title', 'domain', 'status', 'enforcement', 'applies_to', 'source']
const ALLOWED = {
  status: ['proposed', 'approved', 'deprecated'],
  enforcement: ['block', 'warn', 'advise'],
}

function parseFrontmatter(text) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)
  if (!match) return null
  const fields = {}
  for (const line of match[1].split(/\r?\n/)) {
    const field = /^([\w-]+):\s*(.*)$/.exec(line)
    if (field) fields[field[1]] = field[2].trim()
  }
  return fields
}

/** คืนรายการปัญหาเป็นข้อความ — ว่าง = ผ่าน */
export function checkSage(root) {
  const sage = path.join(root, 'agents', 'sage')
  const rootIndex = readFileSync(path.join(sage, 'index.md'), 'utf8')
  const problems = []

  for (const domain of readdirSync(sage)) {
    const dir = path.join(sage, domain, 'decisions')
    if (INSTALLER_DOMAINS.has(domain) || !existsSync(dir)) continue

    if (!rootIndex.includes(`](${domain}/)`)) problems.push(`agents/sage/index.md: ไม่มี domain ${domain}`)
    const indexPath = path.join(sage, domain, 'index.md')
    const index = existsSync(indexPath) ? readFileSync(indexPath, 'utf8') : ''
    const files = readdirSync(dir).filter((f) => f.endsWith('.md'))

    for (const file of files) {
      const at = `agents/sage/${domain}/decisions/${file}`
      if (!index.includes(`decisions/${file}`)) problems.push(`${at}: ไม่อยู่ใน ${domain}/index.md`)
      const meta = parseFrontmatter(readFileSync(path.join(dir, file), 'utf8'))
      if (!meta) {
        problems.push(`${at}: ไม่มี frontmatter`)
        continue
      }
      for (const key of REQUIRED) if (!meta[key]) problems.push(`${at}: ขาด ${key}`)
      if (meta.id && meta.id !== file.slice(0, -3)) problems.push(`${at}: id ไม่ตรงกับชื่อไฟล์`)
      if (meta.domain && meta.domain !== domain) problems.push(`${at}: domain ไม่ตรงกับโฟลเดอร์`)
      for (const [key, values] of Object.entries(ALLOWED)) {
        if (meta[key] && !values.includes(meta[key])) problems.push(`${at}: ${key} ต้องเป็น ${values.join(' / ')}`)
      }
    }

    for (const [, file] of index.matchAll(/`decisions\/([\w-]+\.md)`/g)) {
      if (!files.includes(file)) problems.push(`agents/sage/${domain}/index.md: อ้าง decisions/${file} ที่ไม่มีไฟล์`)
    }
  }
  return problems
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const problems = checkSage(path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'))
  if (problems.length > 0) {
    console.error(problems.join('\n'))
    process.exit(1)
  }
  console.log('agents/sage: ผ่าน')
}
