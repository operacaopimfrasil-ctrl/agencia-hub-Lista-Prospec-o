'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Building2, ClipboardCheck, ChevronRight, CheckCircle2, XCircle, HelpCircle } from 'lucide-react'
import { Empresa, Diagnostico } from '@/lib/types'
import { getEmpresas, getDiagnosticos } from '@/lib/storage'
import PageHeader from '@/components/layout/PageHeader'
import Badge from '@/components/ui/Badge'

const TOTAL = 8

function scoreInfo(score: number) {
  if (score === 0) return { label: 'Sem diagnóstico', variant: 'gray' as const }
  if (score <= 2) return { label: 'Presença fraca', variant: 'red' as const }
  if (score <= 4) return { label: 'Presença básica', variant: 'yellow' as const }
  if (score <= 6) return { label: 'Boa presença', variant: 'blue' as const }
  return { label: 'Excelente', variant: 'green' as const }
}

export default function DiagnosticosPage() {
  const [empresas, setEmpresas] = useState<Empresa[]>([])
  const [diagnosticos, setDiagnosticos] = useState<Diagnostico[]>([])

  useEffect(() => {
    setEmpresas(getEmpresas())
    setDiagnosticos(getDiagnosticos())
  }, [])

  const getDiag = (empresaId: string) => diagnosticos.find(d => d.empresaId === empresaId)

  const getScore = (diag?: Diagnostico) => {
    if (!diag) return -1
    const keys = ['temSite','temInstagram','perfilGoogleCompleto','boasAvaliacoes','respondeComentarios','temFotosRecentes','usaWhatsApp','fazAnuncios'] as const
    return keys.filter(k => diag[k] === 'Sim').length
  }

  return (
    <div className="min-h-full">
      <PageHeader
        title="Diagnósticos"
        description="Avalie a presença digital de cada empresa"
      />

      <div className="p-6">
        {empresas.length === 0 ? (
          <div className="card p-16 flex flex-col items-center text-center max-w-md mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mb-4">
              <ClipboardCheck size={30} className="text-emerald-400" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">Nenhuma empresa cadastrada</h3>
            <p className="text-sm text-gray-500 mb-5">Cadastre empresas primeiro para fazer o diagnóstico.</p>
            <Link href="/empresas/nova" className="btn-primary">Cadastrar Empresa</Link>
          </div>
        ) : (
          <div className="grid gap-3">
            {empresas.map(emp => {
              const diag = getDiag(emp.id)
              const score = getScore(diag)
              const hasDiag = score >= 0
              const info = scoreInfo(hasDiag ? score : 0)
              const pct = hasDiag ? (score / TOTAL) * 100 : 0

              return (
                <Link key={emp.id} href={`/diagnosticos/${emp.id}`} className="card-hover p-4 flex items-center gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                    <Building2 size={20} className="text-emerald-500" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                      <span className="font-semibold text-gray-900 text-sm">{emp.nome}</span>
                      {emp.categoria && <span className="badge bg-gray-100 text-gray-500 text-[10px]">{emp.categoria}</span>}
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 max-w-[160px] h-1.5 rounded-full bg-gray-100 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-emerald-500 transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-400">
                        {hasDiag ? `${score}/${TOTAL}` : 'Não preenchido'}
                      </span>
                      <Badge variant={info.variant} dot>{info.label}</Badge>
                    </div>
                  </div>

                  {hasDiag && (
                    <div className="hidden sm:flex items-center gap-1">
                      {([
                        ['temSite','Site'],['temInstagram','Instagram'],['fazAnuncios','Anúncios'],
                      ] as const).map(([key, label]) => {
                        const val = diag?.[key]
                        return (
                          <div key={key} title={label} className="flex items-center gap-0.5">
                            {val === 'Sim' ? <CheckCircle2 size={14} className="text-emerald-500" /> :
                              val === 'Não' ? <XCircle size={14} className="text-red-400" /> :
                              <HelpCircle size={14} className="text-gray-300" />}
                          </div>
                        )
                      })}
                    </div>
                  )}

                  <ChevronRight size={16} className="text-gray-300 group-hover:text-indigo-500 transition shrink-0" />
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
