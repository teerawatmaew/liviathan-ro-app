/** เตือนว่ายอดรวมยังไม่ครบ — materials: ชื่อ → จำนวนที่ยังไม่ได้ใส่ราคา */
export function UnpricedNotice({ materials }: { materials: ReadonlyMap<string, number> }) {
  if (materials.size === 0) return null
  return (
    <p className="rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-700 dark:text-amber-300">
      ยอดรวมยังไม่รวมวัตถุดิบที่ไม่ได้ใส่ราคา:{' '}
      {[...materials].map(([name, qty]) => `${name} × ${qty.toLocaleString()}`).join(', ')}
    </p>
  )
}
