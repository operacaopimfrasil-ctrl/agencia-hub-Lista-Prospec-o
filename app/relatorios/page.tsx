'use client'
import { useEffect, useState } from 'react'
import { FileBarChart2, Building2, BarChart3, CheckCircle2, XCircle, HelpCircle } from 'lucide-react'
import { Empresa, Analise, Diagnostico } from '@/lib/types'
import { getEmpresas, getAnalises, getDiagnosticos } from '@/lib/storage'
import PageHeader from '@/components/layout/PageHeader'
import Badge from '@/components/ui/Badge'

const DIAG_KEYS = ['temSite','temInstagram','perfilGoogleCompleto','boasAvaliacoes',
  'respondeComentarios','temFotosRecentes','usaWhatsApp','fazAnuncios'] as const

function scoreEmpresa(diag?: Diagnostico): number {
  if (!diag) return -1
  return DIAG_KEYS.filter(k => diag[k] === 'Sim').length
}

export default function RelatoriosPage() {
  const [empresas, setEmpresas] = useState<Empresa[]>([])
  const [analises, setAnalises] = useState<Analise[]>([])
  const [diagnosticos, setDiagnosticos] = useState<Diagnostico[]>([])

  useEffect(() => {
    setEmpresas(getEmpresas())
    setAnalises(getAnalises())
    setDiagnosticos(getDiagnosticos())
  }, [])

  const getDiag = (id: string) => diagnosticos.find(d => d.empresaId === id)
  const getAnalisesByEmp = (id: string) => analises.filter(a => a.empresaId === id)
  const totalCampanhas = analises.reduce((s, a) => s + a.campanhas.length, 0)

  return (
    <div className="min-h-full">
      <PageHeader
        title="Relatórios"
        description="Visão geral de todos os dados registrados"
      />

      <div className="p-6 space-y-6">
        {/* Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Empresas', value: empresas.length, color: 'bg-indigo-50 text-indigo-600' },
            { label: 'Análises', value: analises.length, color: 'bg-violet-50 text-violet-600' },
            { label: 'Campanhas', value: totalCampanhas, color: 'bg-blue-50 text-blue-600' },
            { label: 'Diagnósticos', value: diagnosticos.length, color: 'bg-emerald-50 text-emerald-600' },
          ].map(s => (
            <div key={s.label} className="card p-4">
              <p className="text-xs font-semibold text-gray-500 mb-1">{s.label}</p>
              <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
            </div>
          ))}
        </div>

        {/* Diagnósticos por empresa */}
        {empresas.length > 0 && (
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
              <Building2 size={16} className="text-indigo-500" />
              <h3 className="font-semibold text-gray-800 text-sm">Diagnóstico por Empresa</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500">Empresa</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">Nicho</th>
                    <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500">Site</th>
                    <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500">Instagram</th>
                    <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500">Google</th>
                    <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500">Anúncios</th>
                    <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500">Score</th>
                    <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500">Análises</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {empresas.map(emp => {
                    const diag = getDiag(emp.id)
                    const score = scoreEmpresa(diag)
                    const analyses = getAnalisesByEmp(emp.id)

                    const icon = (val: string | undefined) =>
                      val === 'Sim' ? <CheckCircle2 size={14} className="text-emerald-500 mx-auto" /> :
                      val === 'Não' ? <XCircle size={14} className="text-red-400 mx-auto" /> :
                      <HelpCircle size={14} className="text-gray-300 mx-auto" />

                    return (
                      <tr key={emp.id} className="hover:bg-gray-50/50 transition">
                        <td className="px-5 py-3 font-medium text-gray-800">{emp.nome}</td>
                        <td className="px-3 py-3 text-gray-500 text-xs">{emp.categoria || '—'}</td>
                        <td className="px-3 py-3 text-center">{icon(diag?.temSite)}</td>
                        <td className="px-3 py-3 text-center">{icon(diag?.temInstagram)}</td>
                        <td className="px-3 py-3 text-center">{icon(diag?.perfilGoogleCompleto)}</td>
                        <td className="px-3 py-3 text-center">{icon(diag?.fazAnuncios)}</td>
                        <td className="px-3 py-3 text-center">
                          {score >= 0
                            ? <span className={`inline-block font-bold text-xs ${score >= 6 ? 'text-emerald-600' : score >= 4 ? 'text-blue-600' : score >= 2 ? 'text-amber-600' : 'text-red-500'}`}>
                                {score}/8
                              </span>
                            : <span className="text-gray-300 text-xs">—</span>
                          }
                        </td>
                        <td className="px-3 py-3 text-center">
                          <span className="badge bg-violet-50 text-violet-600">{analyses.length}</span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Campanhas */}
        {analises.length > 0 && (
          <div className="card overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
              <BarChart3 size={16} className="text-violet-500" />
              <h3 className="font-semibold text-gray-800 text-sm">Análises de Campanhas</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500">Empresa</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">Período</th>
                    <th className="text-left px-3 py-3 text-xs font-semibold text-gray-500">Responsável</th>
                    <th className="text-center px-3 py-3 text-xs font-semibold text-gray-500">Campanhas</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {[...analises].sort((a,b) => b.criadoEm.localeCompare(a.criadoEm)).map(a => (
                    <tr key={a.id} className="hover:bg-gray-50/50 transition">
                      <td className="px-5 py-3 font-medium text-gray-800">{a.empresaNome || '—'}</td>
                      <td className="px-3 py-3 text-gray-600">{a.periodo || '—'}</td>
                      <td className="px-3 py-3 text-gray-500 text-xs">{a.responsavel || '—'}</td>
                      <td className="px-3 py-3 text-center">
                        <span className="badge bg-violet-50 text-violet-600">{a.campanhas.length}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {empresas.length === 0 && analises.length === 0 && (
          <div className="card p-16 flex flex-col items-center text-center max-w-md mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center mb-4">
              <FileBarChart2 size={30} className="text-gray-300" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">Sem dados ainda</h3>
            <p className="text-sm text-gray-500">Cadastre empresas e análises para visualizar o relatório.</p>
          </div>
        )}
      </div>
    </div>
  )
}
