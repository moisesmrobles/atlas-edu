export interface Topic {
  id: string
  fileName: string
  url: string
}

export interface Subject {
  subjectName: string
  topics?: Topic[]
}

export interface Course {
  courseName: string
  subjects?: Subject[]
}

export interface CatalogResponse {
  lastUpdate?: string
  courses?: Course[]
}

export type FetchStatus = 'idle' | 'loading' | 'success' | 'error' | 'empty'
