import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Metron3D',
  description: '3D Print Order & Delivery',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de">
      <body className="min-h-screen antialiased">
        <div className="mx-auto max-w-5xl px-4 py-6">
          <header className="flex items-center justify-between py-4">
            <a href="/" className="text-xl font-semibold">Metron3D</a>
            <nav className="space-x-4 text-sm">
              <a href="/order/new" className="hover:underline">Bestellen</a>
              <a href="/admin/orders" className="hover:underline">Admin</a>
            </nav>
          </header>
          {children}
        </div>
      </body>
    </html>
  )
}

