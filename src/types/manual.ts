export type ManualOrigin = 'oficial' | 'complementar';

export type ManualStatus = 'completo' | 'em_desenvolvimento' | 'planeado';

export interface ManualParagraphBlock {
  heading: string;
  origin: ManualOrigin;
  body: string;
  bulletPoints?: string[];
}

export interface ManualTechnicalExample {
  title: string;
  language: string;
  code: string;
  explanation: string;
  origin: ManualOrigin;
}

export interface ManualPracticalCase {
  title: string;
  context: string;
  analysisSteps: string[];
  outcome: string;
  legalSecurityNote: string;
}

export interface ManualDiagramNode {
  id: string;
  label: string;
  sublabel?: string;
  tone?: 'default' | 'primary' | 'accent' | 'success' | 'warning';
}

export interface ManualDiagramSpec {
  id: string;
  title: string;
  caption: string;
  layout: 'stack' | 'flow' | 'layers';
  nodes: ManualDiagramNode[];
}

export interface ManualTable {
  title: string;
  headers: string[];
  rows: string[][];
  note?: string;
}

export interface ManualGlossaryTerm {
  pt: string;
  en: string;
  definition: string;
}

export interface ManualCommonError {
  misconception: string;
  correction: string;
  examTip: string;
}

export interface ManualConsolidationQuestion {
  id: string;
  kind: 'tecnica' | 'desenvolvimento';
  question: string;
  expectedPoints: string[];
}

export interface ManualReference {
  title: string;
  source: string;
  category: 'norma' | 'documentacao_oficial' | 'livro_referencia' | 'artigo_tecnico';
  detail: string;
  url?: string;
}

export interface TechnicalManualModule {
  id: string; // matches curriculum module id, e.g. 'a1-m1'
  code: string; // e.g. 'A1-M1'
  areaNumber: number; // 1..10
  title: string;
  subtitle: string;
  status: ManualStatus;
  estimatedReadingMinutes: number;
  officialScopeNote: string;
  relatedPecArea: number;
  introduction: string[];
  learningObjectives: string[];
  fundamentalConcepts: ManualParagraphBlock[];
  deepExplanation: ManualParagraphBlock[];
  architectureComponents: ManualParagraphBlock[];
  systemOperation: { step: number; title: string; detail: string }[];
  protocolsAndStandards: { name: string; scope: string; relevance: string }[];
  technicalExamples: ManualTechnicalExample[];
  practicalCases: ManualPracticalCase[];
  diagrams: ManualDiagramSpec[];
  comparativeTables: ManualTable[];
  bilingualGlossary: ManualGlossaryTerm[];
  commonErrors: ManualCommonError[];
  summary: string[];
  consolidationQuestions: ManualConsolidationQuestion[];
  references: ManualReference[];
}

export interface ManualSectionNote {
  moduleId: string;
  sectionId: string;
  text: string;
  updatedAt: string;
}

export interface ManualBookmark {
  id: string; // `${moduleId}:${sectionId}`
  moduleId: string;
  moduleCode: string;
  sectionId: string;
  sectionTitle: string;
  createdAt: string;
}

export interface ManualReadingHistoryEntry {
  moduleId: string;
  moduleCode: string;
  moduleTitle: string;
  sectionId: string;
  sectionTitle: string;
  visitedAt: string;
}

export interface ManualProgressState {
  studiedSections: Record<string, string[]>; // moduleId -> sectionIds[]
  bookmarks: ManualBookmark[];
  notes: Record<string, ManualSectionNote>; // key: `${moduleId}:${sectionId}`
  readingHistory: ManualReadingHistoryEntry[];
  lastOpenedModuleId: string | null;
}

export const MANUAL_SECTIONS: { id: string; number: number; title: string }[] = [
  { id: 'introducao', number: 1, title: 'Introdução e enquadramento' },
  { id: 'objetivos', number: 2, title: 'Objetivos de aprendizagem' },
  { id: 'fundamentos', number: 3, title: 'Conceitos fundamentais' },
  { id: 'aprofundamento', number: 4, title: 'Explicação técnica aprofundada' },
  { id: 'arquitetura', number: 5, title: 'Arquiteturas e componentes' },
  { id: 'funcionamento', number: 6, title: 'Funcionamento dos sistemas' },
  { id: 'protocolos', number: 7, title: 'Protocolos, normas e tecnologias' },
  { id: 'exemplos', number: 8, title: 'Exemplos técnicos' },
  { id: 'casos-praticos', number: 9, title: 'Casos práticos' },
  { id: 'diagramas', number: 10, title: 'Diagramas explicativos' },
  { id: 'comparativas', number: 11, title: 'Tabelas comparativas' },
  { id: 'terminologia', number: 12, title: 'Terminologia PT ↔ EN' },
  { id: 'erros-frequentes', number: 13, title: 'Erros frequentes e distinções' },
  { id: 'resumo', number: 14, title: 'Resumo final' },
  { id: 'consolidacao', number: 15, title: 'Questões de consolidação' },
  { id: 'referencias', number: 16, title: 'Referências e fontes técnicas' },
];
