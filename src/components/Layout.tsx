import { Menu, Monitor, Moon, Search, Sun } from 'lucide-react'
import { useEffect, useRef, type CSSProperties } from 'react'
import { Link, NavLink, Outlet, ScrollRestoration, useLocation, useNavigation } from 'react-router'
import { ORGS } from '@/lib/content'
import { sameTopicPath } from '@/lib/paths'
import { SCROLL_KEY } from '@/lib/scroll'
import { THEMES, useTheme, type Theme } from '@/lib/theme'
import type { Org } from '@/schema'

export const accentStyle = (org: Org) =>
  ({ '--accent-light': org.accent.light, '--accent-dark': org.accent.dark }) as CSSProperties

const THEME_UI: Record<Theme, { label: string; Icon: typeof Sun }> = {
  system: { label: 'Match system theme', Icon: Monitor },
  light: { label: 'Light theme', Icon: Sun },
  dark: { label: 'Dark theme', Icon: Moon },
}

function ThemeSwitch() {
  const { theme, choose } = useTheme()
  return (
    <div role="group" aria-label="Theme" className="flex rounded-md border border-line p-0.5">
      {THEMES.map((t) => {
        const { label, Icon } = THEME_UI[t]
        return (
          <button
            key={t}
            type="button"
            aria-label={label}
            title={label}
            aria-pressed={theme === t}
            onClick={() => choose(t)}
            className="grid size-8 place-items-center rounded text-muted hover:text-ink aria-pressed:bg-surface aria-pressed:text-ink forced-color-adjust-none forced-colors:aria-pressed:bg-[Highlight] forced-colors:aria-pressed:text-[HighlightText]"
          >
            <Icon size={16} aria-hidden />
          </button>
        )
      })}
    </div>
  )
}

const SHARED_PAGES = [
  { to: '/builder', label: 'Builder' },
  { to: '/frameworks', label: 'Frameworks' },
  { to: '/compare', label: 'Compare' },
  { to: '/glossary', label: 'Glossary' },
  { to: '/sources', label: 'Sources' },
]

function SharedLinks({ className }: { className: string }) {
  return SHARED_PAGES.map((p) => (
    <li key={p.to}>
      <NavLink to={p.to} className={`text-sm font-medium text-muted hover:text-ink aria-[current=page]:text-ink ${className}`}>
        {p.label}
      </NavLink>
    </li>
  ))
}

/**
 * Moves focus after navigation, so keyboard and screen reader users start in the right place:
 * to the chosen section, or on a new page to its main field or heading.
 */
function useFocusOnNavigate() {
  const { pathname, hash, key } = useLocation()
  const previous = useRef({ pathname, key })
  useEffect(() => {
    const last = previous.current
    if (last.key === key) return
    previous.current = { pathname, key }
    const section = hash ? document.getElementById(hash.slice(1)) : null
    if (section) {
      if (section.tabIndex < 0) section.tabIndex = -1
      section.focus({ preventScroll: true })
    } else if (last.pathname !== pathname) {
      const target = document.querySelector<HTMLElement>('[data-autofocus]') ?? document.querySelector('h1')
      target?.focus({ preventScroll: true })
    }
  }, [pathname, hash, key])
}

export function Layout() {
  const { pathname } = useLocation()
  const busy = useNavigation().state === 'loading'
  useFocusOnNavigate()

  return (
    <div className="accent-scope flex min-h-dvh flex-col">
      <a
        href="#main"
        // A plain hash link would share one remembered scroll position. See forgetScrollOnFreshVisit.
        onClick={(e) => {
          e.preventDefault()
          document.getElementById('main')?.focus()
        }}
        className="sr-only z-50 bg-page p-3 focus:not-sr-only focus:absolute">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-page">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-8 px-4 sm:px-6">
          <Link to="/" className="py-3 text-lg font-bold tracking-tight">
            AOM Hub
          </Link>
          <nav
            aria-label="Organisation types"
            className="order-last -mx-4 w-[calc(100%+2rem)] border-t border-line px-2 sm:order-none sm:mx-0 sm:w-auto sm:border-0 sm:px-0"
          >
            <ul className="flex">
              {ORGS.map((org) => (
                <li key={org.id} className="accent-scope flex-1 sm:flex-none" style={accentStyle(org)}>
                  <NavLink
                    to={sameTopicPath(org.id, pathname)}
                    className={() => {
                      const active = pathname.split('/')[1] === org.id
                      return `block border-b-3 px-3 py-3 text-center text-sm font-semibold whitespace-nowrap sm:px-4 ${
                        active ? 'border-accent text-accent' : 'border-transparent text-muted hover:text-ink'
                      }`
                    }}
                    aria-current={pathname.split('/')[1] === org.id ? 'true' : undefined}
                  >
                    <span className="sm:hidden">{org.shortName}</span>
                    <span className="hidden sm:inline">{org.id === 'gcc' ? org.shortName : org.name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-4 py-2">
            <nav aria-label="Shared pages" className="hidden xl:block">
              <ul className="flex gap-5">
                <SharedLinks className="" />
              </ul>
            </nav>
            <NavLink
              to="/search"
              aria-label="Search"
              title="Search"
              className="grid size-9 place-items-center rounded text-muted hover:text-ink aria-[current=page]:text-ink"
            >
              <Search size={18} aria-hidden />
            </NavLink>
            <ThemeSwitch />
            {/* The key closes the menu when the page changes. */}
            <details key={pathname} className="relative xl:hidden">
              <summary
                aria-label="More pages"
                className="grid size-9 cursor-pointer list-none place-items-center rounded text-muted hover:text-ink [&::-webkit-details-marker]:hidden"
              >
                <Menu size={20} aria-hidden />
              </summary>
              <nav
                aria-label="Shared pages"
                className="absolute right-0 z-50 mt-2 w-44 rounded-md border border-line bg-page py-2 shadow-lg"
              >
                <ul>
                  <SharedLinks className="block px-4 py-2" />
                </ul>
              </nav>
            </details>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1} aria-busy={busy} className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 outline-none sm:px-6 print:max-w-none print:p-0">
        <Outlet />
      </main>
      <footer className="border-t border-line">
        <p className="mx-auto max-w-7xl px-4 py-6 text-sm text-muted sm:px-6">
          Recommendations are professional opinion to adapt, and examples are illustrative. Framework names belong to
          their owners. See <Link className="link" to="/sources">sources</Link>.
        </p>
      </footer>
      {/* Every fresh load has the key 'default', so use the address there or pages share one position. */}
      <ScrollRestoration storageKey={SCROLL_KEY} getKey={(l) => (l.key === 'default' ? l.pathname + l.hash : l.key)} />
    </div>
  )
}
