'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Empresa } from '@/lib/types'
import { getEmpresas } from '@/lib/storage'
import PageHeader from '@/components/layout/PageHeader'
import AnaliseForm from '@/components/campanhas/AnaliseForm'

export default function NovaCampanhaPage() {
  const [empresas, setEmpresas] = useState<Empresa[]>([])
  useEffect(() => { setEmpresas(getEmpresas()) }, [])

  return (
    <div className="min-h-full">
      <PageHeader
        title="Nova Análise de Campanhas"
        description="Registre manualmente as métricas do gerenciador de anúncios"
        actions={<Link href="/campanhas" className="btn-secondary"><ArrowLeft size={15} /> Voltar</Link>}
      />
      <AnaliseForm empresas={empresas} />
    </div>
  )
}
