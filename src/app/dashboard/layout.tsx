import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { redirect } from 'next/navigation'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect('/login')
  }

  const role = (session as any).user?.role

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="flex-1 px-gutter-md md:px-page-margin py-gutter-md">
        {children}
      </main>
      <Footer />
    </div>
  )
}
