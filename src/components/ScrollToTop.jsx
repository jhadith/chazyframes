import { useEffect, useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  useLayoutEffect(() => {
    if (hash) {
      // Esperar a que el DOM se renderice antes de buscar el elemento
      setTimeout(() => {
        const id = hash.replace('#', '')
        const element = document.getElementById(id)
        if (element) {
          // Desplazarse suavemente hasta la tarjeta específica, el CSS scroll-mt-32 se encarga del offset
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 150)
    } else {
      // Si no hay hash, ir al inicio de la página (soluciona el problema de retención de scroll)
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return null
}
