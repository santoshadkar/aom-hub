import { getArticle, isComponentWritten } from './content'

/** Pages that every organisation tab has. */
const COMMON_SECTIONS = ['canvas', 'roles', 'cadence', 'metrics', 'risks', 'assessment', 'roadmap', 'templates', 'builder']

/** Where an organisation tab leads: the same topic when that tab has it, otherwise its overview. */
export function sameTopicPath(targetOrg: string, pathname: string): string {
  const [, first, section, item] = pathname.split('/')
  if (first === 'compare' && section) return sameTopicPath(targetOrg, `/${targetOrg}/components/${section}`)
  if (section === 'components') {
    return item && isComponentWritten(targetOrg, item)
      ? `/${targetOrg}/components/${item}`
      : `/${targetOrg}/components`
  }
  if (section && COMMON_SECTIONS.includes(section)) return `/${targetOrg}/${section}`
  return `/${targetOrg}/${section && getArticle(targetOrg, section) ? section : 'overview'}`
}
