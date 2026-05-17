import { Empresa, Diagnostico, Analise, Anotacao } from './types'

const K = {
  empresas: 'hub2_empresas',
  diagnosticos: 'hub2_diagnosticos',
  analises: 'hub2_analises',
  anotacoes: 'hub2_anotacoes',
}

function get<T>(key: string): T[] {
  if (typeof window === 'undefined') return []
  try { return JSON.parse(localStorage.getItem(key) || '[]') } catch { return [] }
}

function set<T>(key: string, data: T[]): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(key, JSON.stringify(data))
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 7)
}

// ── Empresas ──────────────────────────────────────────
export const getEmpresas = (): Empresa[] => get<Empresa>(K.empresas)
export const getEmpresa = (id: string) => getEmpresas().find(e => e.id === id) ?? null

export function saveEmpresa(e: Empresa) {
  const list = getEmpresas()
  const i = list.findIndex(x => x.id === e.id)
  i >= 0 ? (list[i] = e) : list.push(e)
  set(K.empresas, list)
}

export function deleteEmpresa(id: string) {
  set(K.empresas, getEmpresas().filter(e => e.id !== id))
  set(K.diagnosticos, getDiagnosticos().filter(d => d.empresaId !== id))
  set(K.analises, getAnalises().filter(a => a.empresaId !== id))
}

// ── Diagnósticos ──────────────────────────────────────
export const getDiagnosticos = (): Diagnostico[] => get<Diagnostico>(K.diagnosticos)
export const getDiagnostico = (empresaId: string) => getDiagnosticos().find(d => d.empresaId === empresaId) ?? null

export function saveDiagnostico(d: Diagnostico) {
  const list = getDiagnosticos()
  const i = list.findIndex(x => x.id === d.id)
  i >= 0 ? (list[i] = d) : list.push(d)
  set(K.diagnosticos, list)
}

// ── Análises de Campanhas ─────────────────────────────
export const getAnalises = (): Analise[] => get<Analise>(K.analises)
export const getAnalise = (id: string) => getAnalises().find(a => a.id === id) ?? null
export const getAnalisesByEmpresa = (empresaId: string) => getAnalises().filter(a => a.empresaId === empresaId)

export function saveAnalise(a: Analise) {
  const list = getAnalises()
  const i = list.findIndex(x => x.id === a.id)
  i >= 0 ? (list[i] = a) : list.push(a)
  set(K.analises, list)
}

export const deleteAnalise = (id: string) => set(K.analises, getAnalises().filter(a => a.id !== id))

// ── Anotações ─────────────────────────────────────────
export const getAnotacoes = (): Anotacao[] => get<Anotacao>(K.anotacoes)
export const getAnotacao = (id: string) => getAnotacoes().find(a => a.id === id) ?? null

export function saveAnotacao(a: Anotacao) {
  const list = getAnotacoes()
  const i = list.findIndex(x => x.id === a.id)
  i >= 0 ? (list[i] = a) : list.push(a)
  set(K.anotacoes, list)
}

export const deleteAnotacao = (id: string) => set(K.anotacoes, getAnotacoes().filter(a => a.id !== id))
