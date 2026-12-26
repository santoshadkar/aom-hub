import type { Template } from '@/schema'

export default {
  id: 'tool-data-map',
  name: 'Tool and data map',
  purpose: 'Shows which tool holds which facts, who owns them and who may see them, so that gaps and duplicates become visible.',
  fields: [
    { label: 'Tool', guidance: 'The name, its purpose and the person who looks after it.' },
    { label: 'Data it holds', guidance: 'The main facts stored there, and whether they include personal or confidential data.' },
    { label: 'True source', guidance: 'Whether this tool is the original, or a copy of another one.' },
    { label: 'Data owner', guidance: 'The person who answers for meaning and quality.' },
    { label: 'Access', guidance: 'Which roles may read or change the data, and from where.' },
    { label: 'Connections', guidance: 'Which other tools send or receive data, and how.' },
    { label: 'Keep, change or close', guidance: 'The decision for this tool, with a date.' },
  ],
  orgNotes: {
    service: 'Prepare one map for each client, and add what happens to the data when the contract ends.',
    gcc: 'Add the countries in which the data is stored and read, and the reason for every restriction.',
    product: 'Add the questions about customers that each data set helps to answer.',
  },
} satisfies Template
