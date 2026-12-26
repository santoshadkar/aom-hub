import type { Source } from '@/schema'

/** Only sources that someone has opened and read. Update lastVerified each time you check one. */
export const sources: Source[] = [
  {
    id: 'scrum-guide-2020',
    title: 'The 2020 Scrum Guide',
    publisher: 'Ken Schwaber and Jeff Sutherland',
    url: 'https://scrumguides.org/scrum-guide.html',
    versionOrDate: 'November 2020',
    lastVerified: '2026-12-26',
    licence: 'Creative Commons Attribution Share-Alike',
    usedFor: 'Guidance that a Scrum Team is cross-functional and typically has 10 or fewer people.',
  },
  {
    id: 'team-topologies-key-concepts',
    title: 'Team Topologies: Key Concepts',
    publisher: 'Team Topologies',
    url: 'https://teamtopologies.com/key-concepts',
    versionOrDate: 'Web page, undated',
    lastVerified: '2026-12-26',
    licence: 'No content licence seen on the page. Summarised here in our own words.',
    usedFor: 'The names and meaning of the four team types and the three interaction modes.',
  },
  {
    id: 'team-topologies-book-2e',
    title: 'Team Topologies, second edition',
    publisher: 'Matthew Skelton and Manuel Pais, IT Revolution',
    url: 'https://teamtopologies.com/book',
    versionOrDate: 'Second edition, 2025',
    lastVerified: '2026-12-26',
    licence: 'Copyrighted book. Only its publication details were checked, not its text.',
    usedFor: 'Further reading on team design. No statement in this portal is attributed to the book text.',
  },
]
