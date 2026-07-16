import type { Course, Subject, Topic } from '../types/content'
import { getEducaPlayUrl, parseTemaFileName } from '../utils/temaParser'

function TopicCard({ topic }: { topic: Topic }) {
  const { displayName, educaPlayId } = parseTemaFileName(topic?.fileName ?? '')

  return (
    <article className="group flex flex-col gap-3 rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm transition hover:border-violet-200 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 text-left">
          <h4 className="truncate font-medium text-slate-800">{displayName}</h4>
          <p className="mt-0.5 text-xs text-slate-400">PDF · Tema educativo</p>
        </div>
        <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-slate-500">
          PDF
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {topic?.url && (
          <a
            href={topic.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-slate-700"
          >
            Ver PDF
          </a>
        )}
        {educaPlayId && (
          <a
            href={getEducaPlayUrl(educaPlayId)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg bg-violet-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-violet-500"
          >
            Jugar
          </a>
        )}
      </div>
    </article>
  )
}

function SubjectSection({ subject }: { subject: Subject }) {
  const topics = subject?.topics ?? []

  return (
    <section className="rounded-2xl border border-slate-200/70 bg-slate-50/50 p-5">
      <h3 className="mb-4 text-left text-base font-semibold text-slate-800">
        {subject?.subjectName?.trim() || 'Asignatura'}
      </h3>

      {topics.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {topics.map((topic) => (
            <TopicCard key={topic?.id ?? topic?.fileName} topic={topic} />
          ))}
        </div>
      ) : (
        <p className="text-left text-sm text-slate-500">Contenido en preparación</p>
      )}
    </section>
  )
}

export function CourseCatalog({ courses }: { courses: Course[] }) {
  return (
    <div className="space-y-8">
      {courses.map((course, index) => {
        const subjects = course?.subjects ?? []

        return (
          <section
            key={`${course?.courseName}-${index}`}
            className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm"
          >
            <header className="border-b border-slate-100 bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-5 text-left">
              <p className="text-xs font-semibold uppercase tracking-widest text-violet-100">
                Curso
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white">
                {course?.courseName?.trim() || 'Curso'}
              </h2>
            </header>

            <div className="space-y-4 p-6">
              {subjects.length > 0 ? (
                subjects.map((subject, subjectIndex) => (
                  <SubjectSection
                    key={`${subject?.subjectName}-${subjectIndex}`}
                    subject={subject}
                  />
                ))
              ) : (
                <p className="text-sm text-slate-500">Contenido en preparación</p>
              )}
            </div>
          </section>
        )
      })}
    </div>
  )
}
