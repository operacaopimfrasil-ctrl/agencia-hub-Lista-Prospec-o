'use client'
import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Save, CheckCircle2 } from 'lucide-react'
import { Empresa, Diagnostico, SimNaoNaoSei } from '@/lib/types'
import { getEmpresa, getDiagnostico, saveDiagnostico, generateId } from '@/lib/storage'
import PageHeader from '@/components/layout/PageHeader'

const PERGUNTAS = [
  { key: 'temSite' as const, label: 'Tem site?', desc: 'Site ativo e funcional' },
  { key: 'temInstagram' as const, label: 'Tem Instagram ativo?', desc: 'Perfil com publicações regulares' },
  { key: 'perfilGoogleCompleto' as const, label: 'Perfil Google completo?', desc: 'Google Meu Negócio atualizado' },
  { key: 'boasAvaliacoes' as const, label: 'Tem boas avaliações?', desc: 'Avaliações positivas no Google/Facebook' },
  { key: 'respondeComentarios' as const, label: 'Responde comentários?', desc: 'Interage com avaliações online' },
  { key: 'temFotosRecentes' as const, label: 'Tem fotos recentes?', desc: 'Fotos atualizadas nos perfis' },
  { key: 'usaWhatsApp' as const, label: 'Usa WhatsApp?', desc: 'WhatsApp Business ou comum para atendimento' },
  { key: 'fazAnuncios' as const, label: 'Faz anúncios?', desc: 'Anúncios pagos no Meta, Google etc.' },
]

const OPT: SimNaoNaoSei[] = ['Sim', 'Não', 'Não sei']

const optStyle = {
  'Sim': 'bg-emerald-500 text-white border-emerald-500',
  'Não': 'bg-red-500 text-white border-red-500',
  'Não sei': 'bg-gray-400 text-white border-gray-400',
  '': '',
}

type DiagKeys = Omit<Diagnostico, 'id' | 'empresaId' | 'atualizadoEm'>

export default function DiagnosticoPage() {
  const { empresaId } = useParams<{ empresaId: string }>()
  const router = useRouter()
  const [empresa, setEmpresa] = useState<Empresa | null>(null)
  const [saved, setSaved] = useState(false)
  const [form, setForm] = useState<DiagKeys>({
    temSite: '', temInstagram: '', perfilGoogleCompleto: '', boasAvaliacoes: '',
    respondeComentarios: '', temFotosRecentes: '', usaWhatsApp: '', fazAnuncios: '',
    observacoes: '',
  })

  useEffect(() => {
    const e = getEmpresa(empresaId)
    if (!e) { router.push('/diagnosticos'); return }
    setEmpresa(e)
    const d = getDiagnostico(empresaId)
    if (d) {
      const { id: _i, empresaId: _e, atualizadoEm: _a, ...rest } = d
      setForm(rest)
    }
  }, [empresaId])

  const score = PERGUNTAS.filter(p => form[p.key] === 'Sim').length

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    const existing = getDiagnostico(empresaId)
    saveDiagnostico({
      id: existing?.id ?? generateId(),
      empresaId,
      ...form,
      atualizadoEm: new Date().toISOString(),
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  if (!empresa) return null

  return (
    <div className="min-h-full">
      <PageHeader
        title={`Diagnóstico — ${empresa.nome}`}
        description="Avalie a presença digital desta empresa"
        actions={
          <div className="flex items-center gap-2">
            {saved && (
              <span className="flex items-center gap-1.5 text-sm text-emerald-600 font-medium">
                <CheckCircle2 size={15} /> Salvo!
              </span>
            )}
            <Link href="/diagnosticos" className="btn-secondary"><ArrowLeft size={15} /> Voltar</Link>
            <button onClick={handleSave} className="btn-primary"><Save size={15} /> Salvar</button>
          </div>
        }
      />

      <form onSubmit={handleSave} className="p-6 max-w-2xl space-y-5">
        {/* Score */}
        <div className="card p-4 flex items-center gap-5">
          <div className="text-center shrink-0">
            <div className="text-4xl font-bold text-indigo-600">{score}</div>
            <div className="text-xs text-gray-400 font-medium">de {PERGUNTAS.length}</div>
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-700 mb-1.5">Presença Digital</p>
            <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                style={{ width: `${(score / PERGUNTAS.length) * 100}%` }}
              />
            </div>
            <p className="text-xs text-gray-400 mt-1.5">
              {score === 0 ? 'Sem dados' : score <= 2 ? 'Presença fraca — boa oportunidade' :
               score <= 4 ? 'Presença básica — pode melhorar' :
               score <= 6 ? 'Boa presença digital' : 'Excelente presença digital!'}
            </p>
          </div>
        </div>

        {/* Questions */}
        <div className="card divide-y divide-gray-50 overflow-hidden">
          {PERGUNTAS.map((p, i) => (
            <div key={p.key} className="flex items-center justify-between px-5 py-4 gap-4">
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-gray-100 text-gray-400 text-[11px] font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                <div>
                  <p className="text-sm font-medium text-gray-800">{p.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{p.desc}</p>
                </div>
              </div>
              <div className="flex gap-1.5 shrink-0">
                {OPT.map(opt => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setForm(prev => ({ ...prev, [p.key]: opt }))}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                      form[p.key] === opt
                        ? optStyle[opt]
                        : 'bg-white text-gray-400 border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Obs */}
        <div className="card p-5">
          <label className="label">Observações Gerais</label>
          <textarea
            className="input resize-none"
            rows={4}
            value={form.observacoes}
            onChange={e => setForm(p => ({ ...p, observacoes: e.target.value }))}
            placeholder="Pontos de atenção, oportunidades identificadas, contexto da empresa..."
          />
        </div>
      </form>
    </div>
  )
}
