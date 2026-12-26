const KEY = 'aom-hub:reloaded-at'

/**
 * After a new version is published, a page that was already open asks for files that no longer exist. Reload once to
 * get the new version. The time stops a loop when the files are missing for another reason: the error page shows then.
 */
export function reloadAfterUpdate(): void {
  window.addEventListener('vite:preloadError', (event) => {
    try {
      if (Date.now() - Number(sessionStorage.getItem(KEY) ?? 0) < 60_000) return
      sessionStorage.setItem(KEY, String(Date.now()))
    } catch {
      return
    }
    event.preventDefault()
    window.location.reload()
  })
}
