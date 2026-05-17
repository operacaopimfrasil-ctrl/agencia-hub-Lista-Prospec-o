'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Building2, Plus, Search, Pencil, Trash2, ClipboardCheck, BarChart3, MapPin, Phone, Globe } from 'lucide-react'
import { Empresa } from '@/lib/types'
import { getEmpresas, deleteEmpresa } from '@/lib/storage'
import PageHeader from '@/components/layout/PageHeader'

export default function EmpresasPage() {
  const [empresas, setEmpresas] = useState<Empresa[]>([])
  const [q, setQ] = useState('')

  useEffect(() => { setEmpresas(getEmpresas()) }, [])

  const filtered = empresas.filter(e =>
    [e.nome, e.categoria, e.cidade, e.estado].join(' ').toLowerCase().includes(q.toLowerCase())
  )

  const handleDelete = (id: string) => {
    if (!confirm('Excluir empresa e todos os dados relacionados?')) return
    deleteEmpresa(id)
    setEmpresas(getEmpresas())
  }

  return (
    <div className="min-h-full">
      <PageHeader
        title="Empresas"
        description={`${empresas.length} ${empresas.length === 1 ? 'empresa cadastrada' : 'empresas cadastradas'}`}
        actions={
          <Link href="/empresas/nova" className="btn-primary">
            <Plus size={15} /> Nova Empresa
          </Link>
        }
      >
        <div className="relative max-w-sm">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="input !pl-10 !py-2"
            placeholder="Buscar por nome, nicho, cidade..."
            value={q}
            onChange={e => setQ(e.target.value)}
          />
        </div>
      </PageHeader>

      <div className="p-6">
        {filtered.length === 0 ? (
          <div className="card p-16 flex flex-col items-center text-center max-w-md mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center mb-4">
              <Building2 size={30} className="text-indigo-400" />
            </div>
            <h3 className="font-semibold text-gray-800 text-base mb-1">
              {q ? 'Nenhuma empresa encontrada' : 'Nenhuma empresa cadastrada'}
            </h3>
            <p className="text-sm text-gray-500 mb-5">
              {q ? 'Tente outro termo.' : 'Cadastre sua primeira empresa para começar.'}
            </p>
            {!q && (
              <Link href="/empresas/nova" className="btn-primary">
                <Plus size={15} /> Cadastrar Empresa
              </Link>
            )}
          </div>
        ) : (
          <div className="grid gap-3">
            {filtered.map(emp => (
              <div key={emp.id} className="card-hover p-4 flex items-center gap-4 group">
                {/* Avatar */}
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-50 to-indigo-100 flex items-center justify-center shrink-0">
                  <Building2 size={20} className="text-indigo-500" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-gray-900 text-sm">{emp.nome}</span>
                    {emp.categoria && (
                      <span className="badge bg-indigo-50 text-indigo-600 text-[10px]">{emp.categoria}</span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-400 flex-wrap">
                    {emp.cidade && (
                      <span className="flex items-center gap-1">
                        <MapPin size={10} /> {emp.cidade}{emp.estado && `, ${emp.estado}`}
                      </span>
                    )}
                    {emp.telefone && (
                      <span className="flex items-center gap-1">
                        <Phone size={10} /> {emp.telefone}
                      </span>
                    )}
                    {emp.site && (
                      <span className="flex items-center gap-1">
                        <Globe size={10} /> {emp.site.replace(/^https?:\/\//, '')}
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Link
                    href={`/diagnosticos/${emp.id}`}
                    className="btn-ghost btn-icon btn-sm text-gray-400 hover:text-emerald-600 hover:bg-emerald-50"
                    title="Diagnóstico"
                  >
                    <ClipboardCheck size={15} />
                  </Link>
                  <Link
                    href={`/campanhas?empresa=${emp.id}`}
                    className="btn-ghost btn-icon btn-sm text-gray-400 hover:text-violet-600 hover:bg-violet-50"
                    title="Campanhas"
                  >
                    <BarChart3 size={15} />
                  </Link>
                  <Link
                    href={`/empresas/${emp.id}`}
                    className="btn-ghost btn-icon btn-sm text-gray-400 hover:text-gray-700"
                    title="Editar"
                  >
                    <Pencil size={15} />
                  </Link>
                  <button
                    onClick={() => handleDelete(emp.id)}
                    className="btn-ghost btn-icon btn-sm text-gray-400 hover:text-red-600 hover:bg-red-50"
                    title="Excluir"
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
