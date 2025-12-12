// src/app/layout.tsx
import type { Metadata } from 'next'

import './globals.css'


export const metadata: Metadata = {
  title: 'CartWave - Build Your African Store in Minutes',
  description: 'CartWave helps African entrepreneurs create beautiful online stores, accept payments, and grow their business—no coding required.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {/* No navbar here - we'll add it only to specific pages */}
        <main>{children}</main>
      </body>
    </html>
  )
}