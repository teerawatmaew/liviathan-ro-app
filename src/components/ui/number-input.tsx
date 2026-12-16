import { useState } from 'react'

import { Input } from '@/components/ui/input'
import { parseIntInRange } from '@/lib/parse-int-in-range'

interface NumberInputProps
  extends Omit<React.ComponentProps<typeof Input>, 'type' | 'value' | 'onChange' | 'onBlur' | 'min' | 'max'> {
  value: number
  min: number
  max?: number
  onValueChange: (value: number) => void
}

/**
 * ช่องกรอกจำนวนเต็มที่ลบให้ว่างแล้วพิมพ์ใหม่ได้
 * ระหว่างพิมพ์แสดงข้อความตามที่พิมพ์ และส่งค่าออกเฉพาะเมื่อใช้ได้ — ออกจากช่องแล้วกลับมาแสดงค่าจริง
 */
export function NumberInput({ value, min, max, onValueChange, ...props }: NumberInputProps) {
  const [draft, setDraft] = useState<string | null>(null)

  return (
    <Input
      {...props}
      type="number"
      inputMode="numeric"
      min={min}
      max={max}
      value={draft ?? value}
      onChange={(e) => {
        setDraft(e.target.value)
        const n = parseIntInRange(e.target.value, min, max)
        if (n !== null) onValueChange(n)
      }}
      onBlur={() => setDraft(null)}
    />
  )
}
