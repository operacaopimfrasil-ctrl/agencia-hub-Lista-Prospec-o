'use client'
import { useEffect, useState } from 'react'
import { Plus, StickyNote, Pencil, Trash2, Tag, Search } from 'lucide-react'
import { Anotacao, AnotacaoStatus, AnotacaoPrioridade } from '@/lib/types'
import { getAnotacoes, getEmpresas, saveAnotacao, deleteAnotacao, generateId } from '@/lib/storage'
import { timeAgo } from '@/lib/utils'
import PageHeader from '@/components/layout/PageHeader'
import Badge from '@/components/ui/Badge'
import Modal from '@/components/ui/Modal'
import { Empresa } from '@/lib/types'

const statusConfig = {
  'pendente':     { label: 'Pendente',      variant: 'yellow' as const },
  'em-andamento': { label: 'Em andamento',  variant: 'blue'   as const },
  'concluido':    { label: 'Concluído',     variant: 'green'  as const },
  'arquivado':    { label: 'Arquivado',     variant: 'gray'   as const },
}
const prioConfig = {
  'baixa':   { label: 'Baixa',   variant: 'green'  as const },
  'media':   { label: 'Média',   variant: 'yellow' as const },
  'alta':    { label: 'Alta',    variant: 'red'    as const },
  'urgente': { label: 'Urgente', variant: 'red'    as const },
}

const emptyForm = () => ({
  titulo: '', conteudo: '', status: 'pendente' as AnotacaoStatus,
  prioridade: 'media' as AnotacaoPrioridade, tags: [] as string[],
  empresaId: '', empresaNome: '', tagInput: '',
})

export default function AnotacoesPage() {
  const [anotacoes, setAnotacoes] = useState<Anotacao[]>([])
  const [empresas, setEmpresas] = useState<Empresa[]>([])
  const [modal, setModal] = useState(false)
  const [editing, setEditing] = useState<Anotacao | null>(null)
  const [form, setForm] = useState(emptyForm())
  const [q, setQ] = useState('')
  const [filterStatus, setFilterStatus] = useState('')

  useEffect(() => {
    setAnotacoes(getAnotacoes())
    setEmpresas(getEmpresas())
  }, [])

  const reload = () => setAnotacoes(getAnotacoes())

  const openNew = () => { setEditing(null); setForm(emptyForm()); setModal(true) }
  const openEdit = (a: Anotacao) => {
    setEditing(a)
    setForm({ titulo: a.titulo, conteudo: a.conteudo, status: a.status, prioridade: a.prioridade,
      tags: [...a.tags], empresaId: a.empresaId, empresaNome: a.empresaNome, tagInput: '' })
    setModal(true)
  }

  const handleSave = () => {
    if (!form.titulo.trim()) return
    const emp = empresas.find(e => e.id === form.empresaId)
    const now = new Date().toISOString()
    const nota: Anotacao = {
      id: editing?.id ?? generateId(),
      titulo: form.titulo, conteudo: form.conteudo, status: form.status,
      prioridade: form.prioridade, tags: form.tags,
      empresaId: form.empresaId, empresaNome: emp?.nome ?? '',
      criadoEm: editing?.criadoEm ?? now, atualizadoEm: now,
    }
    saveAnotacao(nota)
    reload()
    setModal(false)
  }

  const handleDelete = (id: string) => {
    if (!confirm('Excluir esta anotação?')) return
    deleteAnotacao(id)
    reload()
  }

  const addTag = () => {
    const t = form.tagInput.trim()
    if (t && !form.tags.includes(t)) setForm(p => ({ ...p, tags: [...p.tags, t], tagInput: '' }))
    else setForm(p => ({ ...p, tagInput: '' }))
  }
  const removeTag = (t: string) => setForm(p => ({ ...p, tags: p.tags.filter(x => x !== t) }))

  const filtered = anotacoes
    .filter(a => filterStatus ? a.status === filterStatus : true)
    .filter(a => q ? [a.titulo, a.conteudo, ...a.tags].join(' ').toLowerCase().includes(q.toLowerCase()) : true)
    .sort((a, b) => b.atualizadoEm.localeCompare(a.atualizadoEm))

  return (
    <div className="min-h-full">
      <PageHeader
        title="Anotações"
        description={`${anotacoes.length} nota${anotacoes.length !== 1 ? 's' : ''}`}
        actions={
          <button onClick={openNew} className="btn-primary">
            <Plus size={15} /> Nova Anotação
          </button>
        }
      >
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input className="input !pl-9 !py-1.5 !text-xs w-48" placeholder="Buscar..." value={q} onChange={e => setQ(e.target.value)} />
          </div>
          <select className="input !py-1.5 !text-xs w-36" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="">Todos status</option>
            {Object.entries(statusConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </div>
      </PageHeader>

      <div className="p-6">
        {filtered.length === 0 ? (
          <div className="card p-16 flex flex-col items-center text-center max-w-md mx-auto">
            <div className="w-16 h-16 rounded-2xl bg-amber-50 flex items-center justify-center mb-4">
              <StickyNote size={30} className="text-amber-400" />
            </div>
            <h3 className="font-semibold text-gray-800 mb-1">Nenhuma anotação</h3>
            <p className="text-sm text-gray-500 mb-5">Registre insights, estratégias e observações.</p>
            <button onClick={openNew} className="btn-primary"><Plus size={15} /> Nova Anotação</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(a => {
              const sc = statusConfig[a.status]
              const pc = prioConfig[a.prioridade]
              return (
                <div key={a.id} className="card-hover p-4 flex flex-col gap-3 group cursor-pointer" onClick={() => openEdit(a)}>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-gray-900 text-sm leading-snug flex-1">{a.titulo}</h3>
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition shrink-0"
                      onClick={e => e.stopPropagation()}>
                      <button onClick={() => openEdit(a)} className="p-1 rounded text-gray-400 hover:text-gray-600">
                        <Pencil size={13} />
                      </button>
                      <button onClick={() => handleDelete(a.id)} className="p-1 rounded text-gray-400 hover:text-red-500">
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>

                  {a.conteudo && (
                    <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">{a.conteudo}</p>
                  )}

                  <div className="flex flex-wrap gap-1.5">
                    <Badge variant={sc.variant} dot>{sc.label}</Badge>
                    <Badge variant={pc.variant}>{pc.label}</Badge>
                  </div>

                  {a.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {a.tags.map(t => (
                        <span key={t} className="inline-flex items-center gap-1 text-[10px] bg-gray-100 text-gray-500 rounded-full px-2 py-0.5">
                          <Tag size={9} />{t}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between mt-auto pt-1 border-t border-gray-50">
                    {a.empresaNome && <span className="text-[10px] text-gray-400">{a.empresaNome}</span>}
                    <span className="text-[10px] text-gray-300 ml-auto">{timeAgo(a.atualizadoEm)}</span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Modal */}
      <Modal
        open={modal}
        onClose={() => setModal(false)}
        title={editing ? 'Editar Anotação' : 'Nova Anotação'}
        size="lg"
        footer={
          <>
            <button onClick={() => setModal(false)} className="btn-secondary">Cancelar</button>
            <button onClick={handleSave} className="btn-primary"><Save size={15} /> Salvar</button>
          </>
        }
      >
        <div className="space-y-4">
          <div>
            <label className="label">Título *</label>
            <input className="input" value={form.titulo} onChange={e => setForm(p => ({ ...p, titulo: e.target.value }))} placeholder="Título da anotação" />
          </div>
          <div>
            <label className="label">Conteúdo</label>
            <textarea className="input resize-none" rows={5} value={form.conteudo} onChange={e => setForm(p => ({ ...p, conteudo: e.target.value }))} placeholder="Escreva sua anotação, insights, observações..." />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Status</label>
              <select className="input" value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value as AnotacaoStatus }))}>
                {Object.entries(statusConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Prioridade</label>
              <select className="input" value={form.prioridade} onChange={e => setForm(p => ({ ...p, prioridade: e.target.value as AnotacaoPrioridade }))}>
                {Object.entries(prioConfig).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="label">Empresa (opcional)</label>
            <select className="input" value={form.empresaId} onChange={e => setForm(p => ({ ...p, empresaId: e.target.value }))}>
              <option value="">Sem empresa</option>
              {empresas.map(e => <option key={e.id} value={e.id}>{e.nome}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Tags</label>
            <div className="flex gap-2">
              <input
                className="input flex-1"
                value={form.tagInput}
                onChange={e => setForm(p => ({ ...p, tagInput: e.target.value }))}
                onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addTag())}
                placeholder="Digite uma tag e pressione Enter"
              />
              <button type="button" onClick={addTag} className="btn-secondary btn-sm shrink-0">+ Tag</button>
            </div>
            {form.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2">
                {form.tags.map(t => (
                  <button key={t} type="button" onClick={() => removeTag(t)}
                    className="inline-flex items-center gap-1 text-xs bg-indigo-50 text-indigo-600 rounded-full px-2.5 py-1 hover:bg-red-50 hover:text-red-500 transition">
                    {t} ×
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </Modal>
    </div>
  )
}

function Save({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>
    </svg>
  )
}
