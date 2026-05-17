'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { BarChart3, Plus, Pencil, Trash2, Calendar, User, Layers, Filter } from 'lucide-react'
import { Analise, Empresa } from '@/lib/types'
import { getAnalises, getEmpresas, deleteAnalise } from '@/lib/storage'
import { formatDateShort, timeAgo } from '@/lib/utils'
import PageHeader from '@/components/layout/PageHeader'

export default function CampanhasPage() {
  const [analises, setAnalises] = useState<Analise[]>([])
  const [empresas, setEmpresas] = useState<Empresa[]>([])
  const [filtroEmpresa, setFiltroEmpresa] = useState('')

  useEffect(() => {
    setAnalises(getAnalises())
    setEmpresas(getEmpresas())
  }, [])

  const filtered = filtroEmpresa
    ? analises.filter(a => a.empresaId === filtroEmpresa)
    : analises

  const sorted = [...filtered].sort((a, b) => b.criadoEm.localeCompare(a.criadoEm))

  const handleDelete = (id: string) => {
    if (!confirm('Excluir esta análise?')) return
    deleteAnalise(id)
    setAnalises(getAnalises())
  }

  return (
    <div className="min-h-full">
      <PageHeader
        title="Análises de Campanhas"
        description={`${analises.length} análise${analises.length !== 1 ? 's' : ''} registrada${analises.length !== 1 ? 's' : ''}`}
        actions={
          <Link href="/campanhas/nova" className="btn-primary">
            <Plus size={15} /> Nova Análise
          </Link>
        }
      >
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-gray-400" />
          <select
            className="input !py-1.5 !text-xs max-w-[220px]"
            value={filtroEmpresa}
            onChange={e => setFiltroEmpresa(e.target.value)}
          >
            <option value="">Todas as empresas</option>
            {empresas.map(e => <option key={e.id} value={e.id}>{e.nome}</option>)}
          </select>
        </div>
      </PageHeader>

      <div className="p-6">
        {sorted.length === 0 ? (
          <div className="card p-16 flex flex-col items-center text-center max-w-md mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-violet-50 flex items-center justify-center mb-4">
              <BarChart3 size={30} className="text-violet-400" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">Nenhuma análise ainda</h3>
            <p className="text-sm text-gray-500 mb-5">Registre sua primeira análise de campanhas.</p>
            <Link href="/campanhas/nova" className="btn-primary">
              <Plus size={15} /> Nova Análise
            </Link>
          </div>
        ) : (
          <div className="grid gap-3">
            {sorted.map(a => (
              <div key={a.id} className="card-hover p-4 flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-violet-50 flex items-center justify-center shrink-0">
                  <BarChart3 size={20} className="text-violet-500" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-gray-900 text-sm">{a.empresaNome || 'Empresa'}</span>
                    {a.periodo && (
                      <span className="badge bg-violet-50 text-violet-600 text-[10px]">{a.periodo}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-400 flex-wrap">
                    {a.dataInicial && (
                      <span className="flex items-center gap-1">
                        <Calendar size={10} />
                        {formatDateShort(a.dataInicial)}
                        {a.dataFinal && ` – ${formatDateShort(a.dataFinal)}`}
                      </span>
                    )}
                    {a.responsavel && (
                      <span className="flex items-center gap-1"><User size={10} />{a.responsavel}</span>
                    )}
                    <span className="flex items-center gap-1">
                      <Layers size={10} />
                      {a.campanhas.length} campanha{a.campanhas.length !== 1 ? 's' : ''}
                    </span>
                    <span className="text-gray-300">{timeAgo(a.criadoEm)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Link
                    href={`/campanhas/${a.id}`}
                    className="btn-ghost btn-icon btn-sm text-gray-400 hover:text-gray-700"
                  >
                    <Pencil size={15} />
                  </Link>
                  <button
                    onClick={() => handleDelete(a.id)}
                    className="btn-ghost btn-icon btn-sm text-gray-400 hover:text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
