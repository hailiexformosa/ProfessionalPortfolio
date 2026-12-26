import { useEffect } from 'react'
import { useAppSelector } from '../../app/hooks'

function ThemeSync() {
  const mode = useAppSelector((state) => state.theme.mode)

  useEffect(() => {
    document.documentElement.dataset.theme = mode

    try {
      localStorage.setItem('portfolio-theme', mode)
    } catch {
      // The theme still works if browser storage is unavailable.
    }
  }, [mode])

  return null
}

export default ThemeSync
