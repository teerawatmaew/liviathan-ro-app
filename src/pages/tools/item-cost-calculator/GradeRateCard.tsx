import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { RATE_UP_PERIOD } from '@/data/event-refine-items'
import { GRADE_STEPS } from '@/data/grade-rates'
import { formatZeny } from '@/lib/zeny'

export default function GradeRateCard() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">อัตราสำเร็จการเสริม Grade</CardTitle>
        <CardDescription>
          เฉพาะอาวุธ Lv.5 และเกราะ Lv.2 · Rate Up รอบล่าสุด {RATE_UP_PERIOD} · เสริมสำเร็จแล้วค่าตีบวกกลับเป็น +0
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {GRADE_STEPS.map((step) => (
          <section key={step.to} className="rounded-lg border p-3 space-y-3">
            <h3 className="text-sm font-semibold">{step.from} → Grade {step.to}</h3>
            <table className="w-full text-sm tabular-nums">
              <thead>
                <tr className="border-b text-xs text-muted-foreground">
                  <th className="py-1 text-left font-medium">ตีบวก</th>
                  <th className="py-1 text-right font-medium">ปกติ</th>
                  <th className="py-1 text-right font-medium">Rate Up</th>
                </tr>
              </thead>
              <tbody>
                {step.rates.map((r) => (
                  <tr key={r.refineMin} className="border-b last:border-0">
                    <td className="py-1">
                      +{r.refineMin}{r.refineMax > r.refineMin && ` ถึง +${r.refineMax}`}
                    </td>
                    <td className="py-1 text-right">{r.normal}%</td>
                    <td className="py-1 text-right font-medium text-green-700 dark:text-green-400">{r.event}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <dl className="space-y-1 text-xs">
              {[
                { label: 'ล้มเหลวแล้วแตก', cost: step.risky },
                { label: 'ล้มเหลวแล้วไม่แตก', cost: step.safe },
              ].map(({ label, cost }) => (
                <div key={label} className="flex justify-between gap-3">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="text-right">{step.material} × {cost.qty} + {formatZeny(cost.zeny)}</dd>
                </div>
              ))}
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">เพิ่มโอกาส +1%</dt>
                <dd className="text-right">Blessed Etel Dust × {step.blessedDustPerPercent}</dd>
              </div>
            </dl>
          </section>
        ))}
      </CardContent>
    </Card>
  )
}
