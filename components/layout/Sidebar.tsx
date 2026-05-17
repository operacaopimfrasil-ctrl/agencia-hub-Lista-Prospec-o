'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Building2, ClipboardCheck,
  BarChart3, StickyNote, FileBarChart2, Zap,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const nav = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/empresas', label: 'Empresas', icon: Building2 },
  { href: '/diagnosticos', label: 'Diagnósticos', icon: ClipboardCheck },
  { href: '/campanhas', label: 'Campanhas', icon: BarChart3 },
  { href: '/anotacoes', label: 'Anotações', icon: StickyNote },
  { href: '/relatorios', label: 'Relatórios', icon: FileBarChart2 },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-[220px] shrink-0 bg-[#1C1E2D] flex flex-col h-screen">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/[0.07]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg">
            <Zap size={15} className="text-white" fill="white" />
          </div>
          <div>
            <p className="text-[13px] font-bold text-white leading-none">Agência Hub</p>
            <p className="text-[10px] text-slate-500 mt-0.5">Analytics & CRM</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">
        <p className="px-3 text-[9px] font-bold text-slate-600 uppercase tracking-[0.15em] mb-3">
          Menu Principal
        </p>
        {nav.map(({ href, label, icon: Icon }) => {
          const active = href === '/dashboard'
            ? pathname === '/dashboard'
            : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all group',
                active
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/30'
                  : 'text-slate-400 hover:text-white hover:bg-white/[0.06]'
              )}
            >
              <Icon
                size={16}
                className={cn(
                  'transition-colors shrink-0',
                  active ? 'text-white' : 'text-slate-500 group-hover:text-slate-300'
                )}
              />
              {label}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-4 border-t border-white/[0.07]">
        <div className="flex items-center gap-2 px-2">
          <div className="w-6 h-6 rounded-full bg-indigo-600/20 flex items-center justify-center">
            <span className="text-[9px] font-bold text-indigo-400">AH</span>
          </div>
          <div>
            <p className="text-[10px] font-medium text-slate-400">localStorage</p>
            <p className="text-[9px] text-slate-600">pronto p/ Supabase</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
