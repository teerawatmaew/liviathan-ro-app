import { Link, useRouteError, isRouteErrorResponse } from 'react-router-dom'
import { House, RefreshCw, TriangleAlert } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PATHS } from '@/routes/paths'

export default function ErrorPage() {
  const error = useRouteError()

  let message = 'เปิดหน้านี้ไม่สำเร็จ ลองโหลดใหม่อีกครั้ง หากยังไม่หายแจ้งผู้พัฒนาพร้อมข้อความด้านล่าง'
  // ข้อความจากระบบเป็นภาษาอังกฤษ — แสดงตัวเล็กไว้ใช้แจ้งปัญหา
  let detail: string | null = null

  if (isRouteErrorResponse(error)) {
    if (error.status === 404) {
      // Redirect to NotFoundPage via wildcard route handles this,
      // but keep as fallback
      message = 'ไม่พบหน้าที่คุณต้องการ'
    } else {
      message = `${error.status} — ${error.statusText}`
    }
  } else if (error instanceof Error) {
    detail = error.message
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-6 text-center bg-background">
      <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center">
        <TriangleAlert className="size-8 text-destructive" />
      </div>
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">เกิดข้อผิดพลาด</h1>
        <p className="text-muted-foreground max-w-sm mx-auto">{message}</p>
        {detail && (
          <p className="font-mono text-xs text-muted-foreground max-w-md mx-auto break-words">{detail}</p>
        )}
      </div>
      <div className="flex flex-wrap justify-center gap-3">
        <Button onClick={() => window.location.reload()}>
          <RefreshCw className="size-4" />
          โหลดใหม่
        </Button>
        <Button variant="outline" asChild>
          <Link to={PATHS.HOME}>
            <House className="size-4" />
            กลับหน้าหลัก
          </Link>
        </Button>
      </div>
    </div>
  )
}
