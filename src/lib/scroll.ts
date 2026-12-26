/** Where the router keeps scroll positions, in sessionStorage. */
export const SCROLL_KEY = 'aom-hub:scroll'

/**
 * Old scroll positions help after a reload or the Back button. On a fresh visit they would override the
 * section named in the address, so forget them. Call before the first render.
 */
export function forgetScrollOnFreshVisit(): void {
  try {
    const [entry] = performance.getEntriesByType('navigation') as PerformanceNavigationTiming[]
    // Other types are a reload and the Back button.
    if (entry?.type === 'navigate') sessionStorage.removeItem(SCROLL_KEY)
  } catch {
    // Without storage there is nothing to forget.
  }
}
