'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Analise, Empresa } from '@/lib/types'
import { getAnalise, getEmpresas } from '@/lib/storage'
import PageHeader from '@/components/layout/PageHeader'
import AnaliseForm from '@/components/campanhas/AnaliseForm'

export default function EditarAnalisePage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [analise, setAnalise] = useState<Analise | null>(null)
  const [empresas, setEmpresas] = useState<Empresa[]>([])

  useEffect(() => {
    const a = getAnalise(id)
    if (!a) { router.push('/campanhas'); return }
    setAnalise(a)
    setEmpresas(getEmpresas())
  }, [id])

  if (!analise) return null

  return (
    <div className="min-h-full">
      <PageHeader
        title={`${analise.empresaNome} — ${analise.periodo || 'Análise'}`}
        description="Editar análise de campanhas"
        actions={<Link href="/campanhas" className="btn-secondary"><ArrowLeft size={15} /> Voltar</Link>}
      />
      <AnaliseForm empresas={empresas} initialData={analise} />
    </div>
  )
}
