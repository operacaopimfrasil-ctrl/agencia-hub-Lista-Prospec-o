import type { Metadata } from 'next'
import './globals.css'
import Sidebar from '@/components/layout/Sidebar'

export const metadata: Metadata = {
  title: { default: 'Agência Hub', template: '%s · Agência Hub' },
  description: 'Painel de análise de campanhas e diagnóstico de empresas',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="flex h-screen overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto bg-[#F4F5F9]">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
