import { lazy, Suspense } from 'react'
import { PageLoader } from '@/components/ui/page-loader'
import { withReload } from './load-or-reload'

export const HomePage               = lazy(withReload(() => import('@/pages/home/HomePage')))
export const ContentPage            = lazy(withReload(() => import('@/pages/content/ContentPage')))
export const GalleryPage            = lazy(withReload(() => import('@/pages/gallery/GalleryPage')))
export const StatCalculatorPage     = lazy(withReload(() => import('@/pages/tools/stat/StatCalculatorPage')))
export const DamageCalculatorPage   = lazy(withReload(() => import('@/pages/tools/damage/DamageCalculatorPage')))
export const CentralLabHelperPage   = lazy(withReload(() => import('@/pages/tools/central-lab-helper/CentralLabHelperPage')))
export const ItemCostCalculatorPage = lazy(withReload(() => import('@/pages/tools/item-cost-calculator/ItemCostCalculatorPage')))
export const MpJigsawCalculatorPage = lazy(withReload(() => import('@/pages/tools/mp-jigsaw-calculator/MpJigsawCalculatorPage')))
export const RefineSimulatorPage    = lazy(withReload(() => import('@/pages/tools/refine-simulator/RefineSimulatorPage')))
export const ZenyCalculatorPage     = lazy(withReload(() => import('@/pages/tools/zeny-calculator/ZenyCalculatorPage')))
export const ChangelogPage          = lazy(withReload(() => import('@/pages/changelog/ChangelogPage')))
export const ComingSoonPage         = lazy(withReload(() => import('@/pages/coming-soon/ComingSoonPage')))
export const NotFoundPage           = lazy(withReload(() => import('@/pages/not-found/NotFoundPage')))

export function Lazy({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>
}
