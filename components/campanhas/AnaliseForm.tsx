'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Save, Plus, Trash2, ArrowLeft } from 'lucide-react'
import { Analise, Campanha, Empresa } from '@/lib/types'
import { saveAnalise, generateId } from '@/lib/storage'
import { cn } from '@/lib/utils'

interface Props {
  empresas: Empresa[]
  initialData?: Analise
}

function emptyCampanha(n: number): Campanha {
  return {
    id: generateId(), nome: `Campanha ${n}`, objetivo: '', plataforma: '',
    diasRodados: '', valorGasto: '', alcance: '', impressoes: '', cliques: '',
    mensagensIniciadas: '', custoPorMensagem: '', cpm: '', ctr: '',
    visualizacoesVideo: '', custoPorVisualizacao: '', leads: '', custoPorLead: '',
    compras: '', custoPorCompra: '', valorConversao: '', roas: '',
    obsOqueFuncionou: '', obsOqueNaoFuncionou: '', obsPublico: '',
    obsCriativos: '', obsEstrategia: '', obsInsights: '',
  }
}

function F({ label, children, span }: { label: string; children: React.ReactNode; span?: number }) {
  return (
    <div className={span ? `col-span-${span}` : ''}>
      <label className="label">{label}</label>
      {children}
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="section-label">{title}</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">{children}</div>
    </div>
  )
}

export default function AnaliseForm({ empresas, initialData }: Props) {
  const router = useRouter()
  const isEdit = !!initialData

  const [empresaId, setEmpresaId] = useState(initialData?.empresaId ?? '')
  const [periodo, setPeriodo] = useState(initialData?.periodo ?? '')
  const [dataInicial, setDataInicial] = useState(initialData?.dataInicial ?? '')
  const [dataFinal, setDataFinal] = useState(initialData?.dataFinal ?? '')
  const [responsavel, setResponsavel] = useState(initialData?.responsavel ?? '')
  const [observacoes, setObservacoes] = useState(initialData?.observacoes ?? '')
  const [campanhas, setCampanhas] = useState<Campanha[]>(
    initialData?.campanhas?.length ? initialData.campanhas : [emptyCampanha(1)]
  )
  const [activeTab, setActiveTab] = useState(0)

  const c = campanhas[activeTab]
  const setC = (field: keyof Campanha) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setCampanhas(prev => prev.map((x, i) => i === activeTab ? { ...x, [field]: e.target.value } : x))

  const addCampanha = () => {
    setCampanhas(p => [...p, emptyCampanha(p.length + 1)])
    setActiveTab(campanhas.length)
  }
  const removeCampanha = (idx: number) => {
    if (campanhas.length <= 1) return
    setCampanhas(p => p.filter((_, i) => i !== idx))
    setActiveTab(t => Math.min(t, campanhas.length - 2))
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    const emp = empresas.find(x => x.id === empresaId)
    const now = new Date().toISOString()
    const analise: Analise = {
      id: initialData?.id ?? generateId(),
      empresaId,
      empresaNome: emp?.nome ?? '',
      periodo, dataInicial, dataFinal, responsavel, observacoes,
      campanhas,
      criadoEm: initialData?.criadoEm ?? now,
      atualizadoEm: now,
    }
    saveAnalise(analise)
    router.push('/campanhas')
  }

  return (
    <form onSubmit={handleSave} className="p-6 max-w-5xl space-y-5">
      {/* Dados da análise */}
      <div className="card p-5">
        <p className="text-sm font-semibold text-gray-700 mb-4">Dados da Análise</p>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="col-span-2 lg:col-span-3">
            <F label="Empresa *">
              <select className="input" required value={empresaId} onChange={e => setEmpresaId(e.target.value)}>
                <option value="">Selecione a empresa...</option>
                {empresas.map(e => <option key={e.id} value={e.id}>{e.nome}</option>)}
              </select>
            </F>
          </div>
          <div className="col-span-2">
            <F label="Período da Análise">
              <input className="input" value={periodo} onChange={e => setPeriodo(e.target.value)} placeholder="Ex: Janeiro 2024, Q1 2024..." />
            </F>
          </div>
          <F label="Responsável">
            <input className="input" value={responsavel} onChange={e => setResponsavel(e.target.value)} placeholder="Seu nome" />
          </F>
          <F label="Data Inicial">
            <input type="date" className="input" value={dataInicial} onChange={e => setDataInicial(e.target.value)} />
          </F>
          <F label="Data Final">
            <input type="date" className="input" value={dataFinal} onChange={e => setDataFinal(e.target.value)} />
          </F>
          <div className="col-span-2 lg:col-span-3">
            <F label="Observações Gerais da Análise">
              <textarea className="input resize-none" rows={2} value={observacoes} onChange={e => setObservacoes(e.target.value)} placeholder="Contexto geral, conclusões, próximos passos..." />
            </F>
          </div>
        </div>
      </div>

      {/* Campanhas */}
      <div className="card overflow-hidden">
        {/* Tab header */}
        <div className="flex items-center gap-0 border-b border-gray-200 bg-gray-50/70 px-4 pt-3 overflow-x-auto">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mr-4 pb-3 shrink-0">
            Campanhas
          </span>
          {campanhas.map((camp, idx) => (
            <div
              key={camp.id}
              onClick={() => setActiveTab(idx)}
              className={cn(
                'group flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold cursor-pointer border-b-2 transition-all whitespace-nowrap mr-1',
                idx === activeTab
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-gray-400 hover:text-gray-700'
              )}
            >
              <span>{camp.nome || `Campanha ${idx + 1}`}</span>
              {campanhas.length > 1 && (
                <button
                  type="button"
                  onClick={ev => { ev.stopPropagation(); removeCampanha(idx) }}
                  className="opacity-0 group-hover:opacity-100 hover:text-red-500 transition"
                >
                  <Trash2 size={11} />
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={addCampanha}
            className="flex items-center gap-1 px-3 py-2.5 text-xs text-gray-400 hover:text-indigo-600 transition ml-1 whitespace-nowrap"
          >
            <Plus size={13} /> Adicionar
          </button>
        </div>

        {/* Campaign fields */}
        {c && (
          <div className="p-5 space-y-6">
            <Section title="Configuração Básica">
              <div className="col-span-2">
                <F label="Nome da Campanha">
                  <input className="input" value={c.nome} onChange={setC('nome')} placeholder="Ex: Campanha Verão 2024" />
                </F>
              </div>
              <F label="Objetivo">
                <input className="input" value={c.objetivo} onChange={setC('objetivo')} placeholder="Conversão, Lead, Alcance..." />
              </F>
              <F label="Plataforma">
                <input className="input" value={c.plataforma} onChange={setC('plataforma')} placeholder="Meta, Google, TikTok..." />
              </F>
              <F label="Dias Rodados">
                <input className="input" value={c.diasRodados} onChange={setC('diasRodados')} placeholder="Ex: 14" />
              </F>
              <F label="Valor Gasto (R$)">
                <input className="input" value={c.valorGasto} onChange={setC('valorGasto')} placeholder="Ex: 500,00" />
              </F>
            </Section>

            <div className="divider !my-0" />

            <Section title="Alcance & Impressões">
              <F label="Alcance">
                <input className="input" value={c.alcance} onChange={setC('alcance')} placeholder="Ex: 15.000" />
              </F>
              <F label="Impressões">
                <input className="input" value={c.impressoes} onChange={setC('impressoes')} placeholder="Ex: 25.000" />
              </F>
              <F label="Cliques no Link">
                <input className="input" value={c.cliques} onChange={setC('cliques')} placeholder="Ex: 320" />
              </F>
              <F label="CPM (R$)">
                <input className="input" value={c.cpm} onChange={setC('cpm')} placeholder="Ex: 20,00" />
              </F>
              <F label="CTR (%)">
                <input className="input" value={c.ctr} onChange={setC('ctr')} placeholder="Ex: 1,28" />
              </F>
            </Section>

            <div className="divider !my-0" />

            <Section title="Mensagens & Engajamento">
              <F label="Mensagens Iniciadas">
                <input className="input" value={c.mensagensIniciadas} onChange={setC('mensagensIniciadas')} placeholder="Ex: 45" />
              </F>
              <F label="Custo por Mensagem (R$)">
                <input className="input" value={c.custoPorMensagem} onChange={setC('custoPorMensagem')} placeholder="Ex: 11,11" />
              </F>
            </Section>

            <div className="divider !my-0" />

            <Section title="Vídeo">
              <F label="Visualizações de Vídeo">
                <input className="input" value={c.visualizacoesVideo} onChange={setC('visualizacoesVideo')} placeholder="Ex: 8.500" />
              </F>
              <F label="Custo por Visualização (R$)">
                <input className="input" value={c.custoPorVisualizacao} onChange={setC('custoPorVisualizacao')} placeholder="Ex: 0,05" />
              </F>
            </Section>

            <div className="divider !my-0" />

            <Section title="Conversões & Resultados">
              <F label="Leads / Cadastros">
                <input className="input" value={c.leads} onChange={setC('leads')} placeholder="Ex: 30" />
              </F>
              <F label="Custo por Lead (R$)">
                <input className="input" value={c.custoPorLead} onChange={setC('custoPorLead')} placeholder="Ex: 16,66" />
              </F>
              <F label="Compras / Clientes">
                <input className="input" value={c.compras} onChange={setC('compras')} placeholder="Ex: 8" />
              </F>
              <F label="Custo por Compra (R$)">
                <input className="input" value={c.custoPorCompra} onChange={setC('custoPorCompra')} placeholder="Ex: 62,50" />
              </F>
              <F label="Valor de Conversão (R$)">
                <input className="input" value={c.valorConversao} onChange={setC('valorConversao')} placeholder="Ex: 2.400,00" />
              </F>
              <F label="ROAS">
                <input className="input" value={c.roas} onChange={setC('roas')} placeholder="Ex: 4,8" />
              </F>
            </Section>

            <div className="divider !my-0" />

            {/* Observações detalhadas */}
            <div>
              <p className="section-label">Observações da Campanha</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {([
                  ['obsOqueFuncionou', '✅ O que funcionou'],
                  ['obsOqueNaoFuncionou', '❌ O que não funcionou'],
                  ['obsPublico', '👥 Público'],
                  ['obsCriativos', '🎨 Criativos'],
                  ['obsEstrategia', '🎯 Estratégia'],
                  ['obsInsights', '💡 Insights'],
                ] as const).map(([key, label]) => (
                  <div key={key}>
                    <label className="label">{label}</label>
                    <textarea
                      className="input resize-none"
                      rows={3}
                      value={c[key]}
                      onChange={setC(key)}
                      placeholder={`Anote sobre ${label.split(' ').slice(1).join(' ').toLowerCase()}...`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Bottom bar */}
        <div className="flex items-center justify-between px-5 py-4 bg-gray-50 border-t border-gray-200">
          <button type="button" onClick={addCampanha} className="btn-secondary btn-sm">
            <Plus size={14} /> Adicionar Campanha
          </button>
          <button type="submit" className="btn-primary">
            <Save size={15} /> Salvar Análise
          </button>
        </div>
      </div>
    </form>
  )
}
