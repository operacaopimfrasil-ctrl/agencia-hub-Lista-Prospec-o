export type SimNaoNaoSei = 'Sim' | 'Não' | 'Não sei' | ''

export interface Empresa {
  id: string
  nome: string
  categoria: string
  cnpj: string
  telefone: string
  email: string
  site: string
  instagram: string
  googleMaps: string
  endereco: string
  cidade: string
  estado: string
  observacoes: string
  criadoEm: string
  atualizadoEm: string
}

export interface Diagnostico {
  id: string
  empresaId: string
  temSite: SimNaoNaoSei
  temInstagram: SimNaoNaoSei
  perfilGoogleCompleto: SimNaoNaoSei
  boasAvaliacoes: SimNaoNaoSei
  respondeComentarios: SimNaoNaoSei
  temFotosRecentes: SimNaoNaoSei
  usaWhatsApp: SimNaoNaoSei
  fazAnuncios: SimNaoNaoSei
  observacoes: string
  atualizadoEm: string
}

export interface Campanha {
  id: string
  nome: string
  objetivo: string
  plataforma: string
  diasRodados: string
  valorGasto: string
  alcance: string
  impressoes: string
  cliques: string
  mensagensIniciadas: string
  custoPorMensagem: string
  cpm: string
  ctr: string
  visualizacoesVideo: string
  custoPorVisualizacao: string
  leads: string
  custoPorLead: string
  compras: string
  custoPorCompra: string
  valorConversao: string
  roas: string
  obsOqueFuncionou: string
  obsOqueNaoFuncionou: string
  obsPublico: string
  obsCriativos: string
  obsEstrategia: string
  obsInsights: string
}

export interface Analise {
  id: string
  empresaId: string
  empresaNome: string
  periodo: string
  dataInicial: string
  dataFinal: string
  responsavel: string
  observacoes: string
  campanhas: Campanha[]
  criadoEm: string
  atualizadoEm: string
}

export type AnotacaoStatus = 'pendente' | 'em-andamento' | 'concluido' | 'arquivado'
export type AnotacaoPrioridade = 'baixa' | 'media' | 'alta' | 'urgente'

export interface Anotacao {
  id: string
  titulo: string
  conteudo: string
  status: AnotacaoStatus
  prioridade: AnotacaoPrioridade
  tags: string[]
  empresaId: string
  empresaNome: string
  criadoEm: string
  atualizadoEm: string
}

export const ESTADOS_BR = [
  'AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS',
  'MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC',
  'SP','SE','TO',
]
