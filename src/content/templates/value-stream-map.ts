import type { Template } from '@/schema'

export default {
  id: 'value-stream-map',
  name: 'Value stream map',
  purpose: 'Shows how one kind of request travels from need to use, and where it waits. Complete it from real examples.',
  fields: [
    { label: 'Stream and customer', guidance: 'Which request is being followed, and who benefits at the end.' },
    { label: 'Start and end events', guidance: 'The events that start and stop the clock, agreed by everyone in the session.' },
    { label: 'Steps', guidance: 'Each step in order, with the role or team that performs it.' },
    { label: 'Active time and waiting time', guidance: 'For each step, the time spent working and the time spent waiting before it.' },
    { label: 'Decision points', guidance: 'Who decides at each point, and what information that person needs.' },
    { label: 'Repeated work', guidance: 'Steps that often send work back, and the usual reason.' },
    { label: 'First improvement', guidance: 'One wait to reduce, the change to test and the date to look again.' },
  ],
  orgNotes: {
    service: 'Mark the company that owns each step: client, your firm or another vendor.',
    gcc: 'Record the site of each step, and mark separately who performs it and who decides.',
    product: 'Begin with the insight and not with the build request, and end when customers use the change.',
  },
} satisfies Template
