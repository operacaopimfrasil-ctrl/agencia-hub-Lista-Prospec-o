'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save, Building2 } from 'lucide-react'
import { Empresa, ESTADOS_BR } from '@/lib/types'
import { getEmpresa, saveEmpresa } from '@/lib/storage'
import PageHeader from '@/components/layout/PageHeader'

export default function EditarEmpresaPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [form, setForm] = useState<Omit<Empresa, 'id' | 'criadoEm' | 'atualizadoEm'> | null>(null)
  const [empresa, setEmpresa] = useState<Empresa | null>(null)

  useEffect(() => {
    const e = getEmpresa(id)
    if (!e) { router.push('/empresas'); return }
    setEmpresa(e)
    const { id: _i, criadoEm: _c, atualizadoEm: _a, ...rest } = e
    setForm(rest)
  }, [id])

  if (!form || !empresa) return null

  const f = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(p => p ? { ...p, [k]: e.target.value } : p)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.nome.trim()) return
    saveEmpresa({ ...empresa, ...form, atualizadoEm: new Date().toISOString() })
    router.push('/empresas')
  }

  return (
    <div className="min-h-full">
      <PageHeader
        title={empresa.nome}
        description="Editar dados da empresa"
        actions={
          <div className="flex gap-2">
            <Link href="/empresas" className="btn-secondary"><ArrowLeft size={15} /> Voltar</Link>
            <button onClick={submit} className="btn-primary"><Save size={15} /> Salvar</button>
          </div>
        }
      />
      <form onSubmit={submit} className="p-6 max-w-3xl space-y-5">
        <FormCard title="Informações Básicas" icon={<Building2 size={16} className="text-indigo-500" />}>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <F label="Nome da Empresa *"><input className="input" required value={form.nome} onChange={f('nome')} /></F>
            </div>
            <F label="Categoria / Nicho"><input className="input" value={form.categoria} onChange={f('categoria')} /></F>
            <F label="CNPJ"><input className="input" value={form.cnpj} onChange={f('cnpj')} /></F>
          </div>
        </FormCard>

        <FormCard title="Contato">
          <div className="grid grid-cols-2 gap-4">
            <F label="Telefone"><input className="input" value={form.telefone} onChange={f('telefone')} /></F>
            <F label="E-mail"><input type="email" className="input" value={form.email} onChange={f('email')} /></F>
            <F label="Site"><input className="input" value={form.site} onChange={f('site')} /></F>
            <F label="Instagram"><input className="input" value={form.instagram} onChange={f('instagram')} /></F>
          </div>
        </FormCard>

        <FormCard title="Localização">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <F label="Link do Google Maps"><input className="input" value={form.googleMaps} onChange={f('googleMaps')} /></F>
            </div>
            <div className="col-span-2">
              <F label="Endereço"><input className="input" value={form.endereco} onChange={f('endereco')} /></F>
            </div>
            <F label="Cidade"><input className="input" value={form.cidade} onChange={f('cidade')} /></F>
            <F label="Estado">
              <select className="input" value={form.estado} onChange={f('estado')}>
                <option value="">Selecione...</option>
                {ESTADOS_BR.map(uf => <option key={uf}>{uf}</option>)}
              </select>
            </F>
          </div>
        </FormCard>

        <FormCard title="Observações">
          <textarea className="input resize-none" rows={4} value={form.observacoes} onChange={f('observacoes')} placeholder="Anotações livres..." />
        </FormCard>
      </form>
    </div>
  )
}

function F({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><label className="label">{label}</label>{children}</div>
}
function FormCard({ title, icon, children }: { title: string; icon?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="card p-5">
      <div className="flex items-center gap-2 mb-4">{icon}<p className="text-sm font-semibold text-gray-700">{title}</p></div>
      {children}
    </div>
  )
}
