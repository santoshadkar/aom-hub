import type { Template } from '@/schema'

export default {
  id: 'change-communication-plan',
  name: 'Change and communication plan',
  purpose: 'Plans what people need to hear, do and learn at each stage, and how their questions will be answered.',
  fields: [
    { label: 'Reason for change', guidance: 'The case for change in three sentences that anybody could repeat.' },
    { label: 'Who is affected', guidance: 'The groups, and what will differ for each one from which date.' },
    { label: 'Messages', guidance: 'What each group needs to know now, including what is not decided yet.' },
    { label: 'Messenger and channel', guidance: 'Who says it and where. Most people prefer to hear personal effects from their own leader.' },
    { label: 'Practice and support', guidance: 'Training, coaching and time to try the new way of working.' },
    { label: 'Questions and answers', guidance: 'Where people can ask, and how soon they will receive a reply.' },
    { label: 'Signs of progress', guidance: 'What you will see when the change takes hold, and how you will notice if it stalls.' },
    { label: 'Dates', guidance: 'A simple calendar of messages, events and reviews.' },
  ],
  orgNotes: {
    service: 'Agree the messages with the client, so that both companies tell the same story.',
    gcc: 'Release news at all sites on the same day, in working hours for each of them.',
    product: 'Explain which product bets start or stop, and what that means for each team.',
  },
} satisfies Template
