'use client'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ArrowLeft, Save, Building2 } from 'lucide-react'
import { Empresa, ESTADOS_BR } from '@/lib/types'
import { saveEmpresa, generateId } from '@/lib/storage'
import PageHeader from '@/components/layout/PageHeader'
import Link from 'next/link'

export default function NovaEmpresaPage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState({
    nome: '', categoria: '', cnpj: '', telefone: '', email: '',
    site: '', instagram: '', googleMaps: '', endereco: '',
    cidade: '', estado: '', observacoes: '',
  })

  const f = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(p => ({ ...p, [k]: e.target.value }))

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.nome.trim()) return
    setSaving(true)
    const now = new Date().toISOString()
    const emp: Empresa = { id: generateId(), ...form, criadoEm: now, atualizadoEm: now }
    saveEmpresa(emp)
    router.push('/empresas')
  }

  return (
    <div className="min-h-full">
      <PageHeader
        title="Nova Empresa"
        description="Preencha os dados para cadastrar uma nova empresa"
        actions={
          <div className="flex gap-2">
            <Link href="/empresas" className="btn-secondary"><ArrowLeft size={15} /> Voltar</Link>
            <button onClick={submit} disabled={saving} className="btn-primary">
              <Save size={15} /> Salvar Empresa
            </button>
          </div>
        }
      />
      <form onSubmit={submit} className="p-6 max-w-3xl space-y-5">
        <FormCard title="Informações Básicas" icon={<Building2 size={16} className="text-indigo-500" />}>
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <F label="Nome da Empresa *"><input className="input" required value={form.nome} onChange={f('nome')} placeholder="Ex: Barbearia do João" /></F>
            </div>
            <F label="Categoria / Nicho"><input className="input" value={form.categoria} onChange={f('categoria')} placeholder="Barbearia, Clínica, Restaurante..." /></F>
            <F label="CNPJ (opcional)"><input className="input" value={form.cnpj} onChange={f('cnpj')} placeholder="00.000.000/0000-00" /></F>
          </div>
        </FormCard>

        <FormCard title="Contato">
          <div className="grid grid-cols-2 gap-4">
            <F label="Telefone / WhatsApp"><input className="input" value={form.telefone} onChange={f('telefone')} placeholder="(00) 00000-0000" /></F>
            <F label="E-mail"><input type="email" className="input" value={form.email} onChange={f('email')} placeholder="contato@empresa.com" /></F>
            <F label="Site"><input className="input" value={form.site} onChange={f('site')} placeholder="https://empresa.com.br" /></F>
            <F label="Instagram"><input className="input" value={form.instagram} onChange={f('instagram')} placeholder="@empresa" /></F>
          </div>
        </FormCard>

        <FormCard title="Localização">
          <div className="grid grid-cols-2 gap-4">
            <div className="col-span-2">
              <F label="Link do Google Maps"><input className="input" value={form.googleMaps} onChange={f('googleMaps')} placeholder="https://maps.google.com/..." /></F>
            </div>
            <div className="col-span-2">
              <F label="Endereço"><input className="input" value={form.endereco} onChange={f('endereco')} placeholder="Rua, número, bairro" /></F>
            </div>
            <F label="Cidade"><input className="input" value={form.cidade} onChange={f('cidade')} placeholder="São Paulo" /></F>
            <F label="Estado">
              <select className="input" value={form.estado} onChange={f('estado')}>
                <option value="">Selecione...</option>
                {ESTADOS_BR.map(uf => <option key={uf}>{uf}</option>)}
              </select>
            </F>
          </div>
        </FormCard>

        <FormCard title="Observações">
          <textarea className="input resize-none" rows={4} value={form.observacoes} onChange={f('observacoes')} placeholder="Anotações livres sobre a empresa, potencial, histórico..." />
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
      <div className="flex items-center gap-2 mb-4">
        {icon}
        <p className="text-sm font-semibold text-gray-700">{title}</p>
      </div>
      {children}
    </div>
  )
}
