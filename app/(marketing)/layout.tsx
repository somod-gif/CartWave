
// src/app/(marketing)/layout.tsx
import Navbar from '@/app/_components/layout/navbar';
import { Footer } from '@/app/_components/layout/footer';

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Navbar />
      {/* Main content wrapper with horizontal padding */}
      <main className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
      <Footer />
    </>
  )
}