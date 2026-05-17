'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  Building2, BarChart3, ClipboardCheck, StickyNote,
  Plus, ArrowRight, TrendingUp, MapPin, Calendar,
} from 'lucide-react'
import { getEmpresas, getAnalises, getDiagnosticos, getAnotacoes } from '@/lib/storage'
import { Empresa, Analise } from '@/lib/types'
import { timeAgo, formatDateShort } from '@/lib/utils'
import PageHeader from '@/components/layout/PageHeader'

function StatCard({
  label, value, icon: Icon, color, href,
}: {
  label: string; value: number; icon: React.ElementType; color: string; href: string
}) {
  return (
    <Link href={href} className="card-hover p-5 flex items-center gap-4 group cursor-pointer block">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${color}`}>
        <Icon size={22} className="text-white" />
      </div>
      <div className="flex-1">
        <p className="text-2xl font-bold text-gray-900">{value}</p>
        <p className="text-sm text-gray-500">{label}</p>
      </div>
      <ArrowRight size={16} className="text-gray-300 group-hover:text-indigo-500 transition" />
    </Link>
  )
}

export default function DashboardPage() {
  const [empresas, setEmpresas] = useState<Empresa[]>([])
  const [analises, setAnalises] = useState<Analise[]>([])
  const [diagCount, setDiagCount] = useState(0)
  const [notasCount, setNotasCount] = useState(0)

  useEffect(() => {
    setEmpresas(getEmpresas())
    setAnalises(getAnalises())
    setDiagCount(getDiagnosticos().length)
    setNotasCount(getAnotacoes().length)
  }, [])

  const recentEmpresas = [...empresas].sort((a, b) => b.criadoEm.localeCompare(a.criadoEm)).slice(0, 5)
  const recentAnalises = [...analises].sort((a, b) => b.criadoEm.localeCompare(a.criadoEm)).slice(0, 5)
  const totalCampanhas = analises.reduce((sum, a) => sum + a.campanhas.length, 0)

  const now = new Date()
  const greeting = now.getHours() < 12 ? 'Bom dia' : now.getHours() < 18 ? 'Boa tarde' : 'Boa noite'
  const dateStr = now.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <div className="min-h-full">
      <PageHeader
        title="Dashboard"
        description={`${greeting}! ${dateStr.charAt(0).toUpperCase() + dateStr.slice(1)}`}
        actions={
          <Link href="/empresas/nova" className="btn-primary">
            <Plus size={16} />
            Nova Empresa
          </Link>
        }
      />

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard label="Empresas" value={empresas.length} icon={Building2} color="bg-indigo-500" href="/empresas" />
          <StatCard label="Análises" value={analises.length} icon={BarChart3} color="bg-violet-500" href="/campanhas" />
          <StatCard label="Diagnósticos" value={diagCount} icon={ClipboardCheck} color="bg-emerald-500" href="/diagnosticos" />
          <StatCard label="Anotações" value={notasCount} icon={StickyNote} color="bg-amber-500" href="/anotacoes" />
        </div>

        {/* Sub stats */}
        <div className="card p-4 flex items-center gap-6">
          <div className="flex items-center gap-2 text-sm">
            <TrendingUp size={16} className="text-indigo-500" />
            <span className="text-gray-500">Total de campanhas registradas:</span>
            <span className="font-bold text-gray-900">{totalCampanhas}</span>
          </div>
        </div>

        {/* Recent panels */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Últimas empresas */}
          <div className="card overflow-hidden">
            <div className="px-5 pt-4 pb-3 flex items-center justify-between border-b border-gray-100">
              <h3 className="font-semibold text-gray-800 text-sm">Últimas Empresas</h3>
              <Link href="/empresas" className="text-xs text-indigo-600 hover:underline font-medium">
                Ver todas →
              </Link>
            </div>
            {recentEmpresas.length === 0 ? (
              <div className="px-5 py-8 text-center">
                <Building2 size={28} className="text-gray-200 mx-auto mb-2" />
                <p className="text-sm text-gray-400">Nenhuma empresa cadastrada</p>
                <Link href="/empresas/nova" className="btn-primary btn-sm mt-3 inline-flex">
                  <Plus size={13} /> Adicionar
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-gray-50">
                {recentEmpresas.map(emp => (
                  <li key={emp.id}>
                    <Link
                      href={`/empresas/${emp.id}`}
                      className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0">
                        <Building2 size={15} className="text-indigo-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">{emp.nome}</p>
                        <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                          {emp.categoria && <span>{emp.categoria}</span>}
                          {emp.cidade && (
                            <>
                              <span className="text-gray-200">·</span>
                              <MapPin size={10} />
                              {emp.cidade}
                            </>
                          )}
                        </p>
                      </div>
                      <span className="text-xs text-gray-300 shrink-0">{timeAgo(emp.criadoEm)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Últimas análises */}
          <div className="card overflow-hidden">
            <div className="px-5 pt-4 pb-3 flex items-center justify-between border-b border-gray-100">
              <h3 className="font-semibold text-gray-800 text-sm">Últimas Análises de Campanhas</h3>
              <Link href="/campanhas" className="text-xs text-indigo-600 hover:underline font-medium">
                Ver todas →
              </Link>
            </div>
            {recentAnalises.length === 0 ? (
              <div className="px-5 py-8 text-center">
                <BarChart3 size={28} className="text-gray-200 mx-auto mb-2" />
                <p className="text-sm text-gray-400">Nenhuma análise registrada</p>
                <Link href="/campanhas/nova" className="btn-primary btn-sm mt-3 inline-flex">
                  <Plus size={13} /> Adicionar
                </Link>
              </div>
            ) : (
              <ul className="divide-y divide-gray-50">
                {recentAnalises.map(a => (
                  <li key={a.id}>
                    <Link
                      href={`/campanhas/${a.id}`}
                      className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-violet-50 flex items-center justify-center shrink-0">
                        <BarChart3 size={15} className="text-violet-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">
                          {a.empresaNome} — {a.periodo || 'Sem período'}
                        </p>
                        <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                          {a.dataInicial && (
                            <>
                              <Calendar size={10} />
                              {formatDateShort(a.dataInicial)}
                              {a.dataFinal && ` – ${formatDateShort(a.dataFinal)}`}
                            </>
                          )}
                          {a.campanhas.length > 0 && (
                            <span className="ml-1 text-gray-300">· {a.campanhas.length} campanha{a.campanhas.length > 1 ? 's' : ''}</span>
                          )}
                        </p>
                      </div>
                      <span className="text-xs text-gray-300 shrink-0">{timeAgo(a.criadoEm)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Quick actions */}
        <div className="card p-5">
          <p className="section-label">Ações Rápidas</p>
          <div className="flex flex-wrap gap-2">
            <Link href="/empresas/nova" className="btn-secondary btn-sm">
              <Building2 size={14} /> Nova Empresa
            </Link>
            <Link href="/campanhas/nova" className="btn-secondary btn-sm">
              <BarChart3 size={14} /> Nova Análise de Campanhas
            </Link>
            <Link href="/anotacoes" className="btn-secondary btn-sm">
              <StickyNote size={14} /> Nova Anotação
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
