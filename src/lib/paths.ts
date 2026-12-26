import { getArticle, isComponentWritten } from './content'

/** Where an organisation tab leads: the same topic when that tab has it, otherwise its overview. */
export function sameTopicPath(targetOrg: string, pathname: string): string {
  const [, , section, item] = pathname.split('/')
  if (section === 'components') {
    return item && isComponentWritten(targetOrg, item)
      ? `/${targetOrg}/components/${item}`
      : `/${targetOrg}/components`
  }
  if (section === 'canvas' || section === 'roles') return `/${targetOrg}/${section}`
  return `/${targetOrg}/${section && getArticle(targetOrg, section) ? section : 'overview'}`
}
