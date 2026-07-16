import type { ReactNode } from 'react'

interface EmptyStateProps {
  title: string
  description?: string
  icon?: ReactNode
}

export function EmptyState({ title, description, icon }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-white/60 px-8 py-16 text-center backdrop-blur-sm">
      {icon ?? (
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-violet-50 text-2xl">
          📚
        </div>
      )}
      <h2 className="text-lg font-semibold text-slate-800">{title}</h2>
      {description && (
        <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">
          {description}
        </p>
      )}
    </div>
  )
}
