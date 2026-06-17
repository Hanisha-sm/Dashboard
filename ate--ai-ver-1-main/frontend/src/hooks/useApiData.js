/**
 * useApiData — generic hook for fetching API data.
 * Returns { data, loading, error, refetch }
 * Automatically retries once on failure.
 *
 * Usage:
 *   const { data, loading, error } = useApiData(fetchSummary)
 *   const { data } = useApiData(() => fetchSTILVectors(1000, 0))
 */
import { useState, useEffect, useCallback, useRef } from 'react'

export default function useApiData(fetchFn, deps = []) {
  const [data, setData]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)
  const mountedRef = useRef(true)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await fetchFn()
      if (mountedRef.current) setData(result)
    } catch (err) {
      // Single retry after 1 second
      try {
        await new Promise(r => setTimeout(r, 1000))
        const result = await fetchFn()
        if (mountedRef.current) setData(result)
      } catch (retryErr) {
        if (mountedRef.current) setError(retryErr?.response?.data?.detail ?? retryErr.message ?? 'Fetch failed')
      }
    } finally {
      if (mountedRef.current) setLoading(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  useEffect(() => {
    mountedRef.current = true
    load()
    return () => { mountedRef.current = false }
  }, [load])

  return { data, loading, error, refetch: load }
}
