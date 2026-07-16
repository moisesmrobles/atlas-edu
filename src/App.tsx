import { CourseCatalog } from './components/CourseCatalog'
import { EmptyState } from './components/EmptyState'
import { useContentCatalog } from './hooks/useContentCatalog'

function LoadingSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="h-28 rounded-3xl bg-slate-200/70" />
      <div className="h-48 rounded-3xl bg-slate-200/50" />
      <div className="h-48 rounded-3xl bg-slate-200/50" />
    </div>
  )
}

function App() {
  const { data, status, errorMessage } = useContentCatalog()
  const courses = data?.courses ?? []

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-violet-50/30">
      <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <div className="text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-600">
              Atlas Edu
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Plataforma Educativa
            </h1>
          </div>
          <span className="hidden rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700 sm:inline">
            MVP · Google Drive CMS
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        {status === 'loading' && <LoadingSkeleton />}

        {(status === 'error' || status === 'empty') && (
          <EmptyState
            title="Contenido en preparación"
            description={
              errorMessage ??
              'El catálogo aún no está disponible. Vuelve a intentarlo más tarde.'
            }
          />
        )}

        {status === 'success' && courses.length > 0 && (
          <CourseCatalog courses={courses} />
        )}
      </main>

      <footer className="border-t border-slate-200/80 py-6 text-center text-xs text-slate-400">
        Contenidos sincronizados desde Google Drive
      </footer>
    </div>
  )
}

export default App
