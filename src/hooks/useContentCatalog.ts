import { useEffect, useState } from 'react'
import type { CatalogResponse, FetchStatus } from '../types/content'

const API_URL = import.meta.env.VITE_CONTENT_API_URL ?? ''

interface UseContentCatalogResult {
  data: CatalogResponse | null
  status: FetchStatus
  errorMessage: string | null
}

export function useContentCatalog(): UseContentCatalogResult {
  const [data, setData] = useState<CatalogResponse | null>(null)
  const [status, setStatus] = useState<FetchStatus>('idle')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  useEffect(() => {
    if (!API_URL) {
      setStatus('empty')
      setErrorMessage('Configura VITE_CONTENT_API_URL en tu archivo .env')
      return
    }

    const controller = new AbortController()

    async function loadCatalog() {
      setStatus('loading')
      setErrorMessage(null)

      try {
        const response = await fetch(API_URL, { signal: controller.signal })

        if (!response.ok) {
          throw new Error(`Error ${response.status}: no se pudo cargar el contenido`)
        }

        const json = (await response.json()) as CatalogResponse
        const hasCourses = (json?.courses?.length ?? 0) > 0

        setData(json)
        setStatus(hasCourses ? 'success' : 'empty')
      } catch (error) {
        if (controller.signal.aborted) return

        const message =
          error instanceof Error
            ? error.message
            : 'No se pudo conectar con el servidor de contenidos'

        setData(null)
        setStatus('error')
        setErrorMessage(message)
      }
    }

    void loadCatalog()

    return () => controller.abort()
  }, [])

  return { data, status, errorMessage }
}
