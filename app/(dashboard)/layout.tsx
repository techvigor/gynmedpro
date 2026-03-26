import { QueryProvider } from '@/components/providers/query-provider'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <QueryProvider>
      <div className="min-h-screen flex flex-col bg-surface">
        <Navbar />
        <div className="flex-1 pt-[60px]">
          {children}
        </div>
        <Footer />
      </div>
    </QueryProvider>
  )
}
