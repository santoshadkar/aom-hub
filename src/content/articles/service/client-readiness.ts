import type { Article } from '@/schema'

export default {
  orgId: 'service',
  slug: 'client-readiness',
  order: 2,
  navTitle: 'Client readiness',
  title: 'Is the client ready to work this way?',
  execSummary: [
    'A pod can only be as agile as its client allows. Checking this before you sign costs an hour or two. Finding out in week six costs the relationship.',
    'Go through eight areas with the client, agree on a level for each one, and turn every weak area into an action, a contract term or a slower promise.',
  ],
  sections: [
    { id: 'use', heading: 'How to use it', blocks: [
      { type: 'list', items: [
        'Do it with the client, in one conversation of 60 to 90 minutes. Include the person who will set priorities and somebody from IT or security.',
        'Ask for a recent example in each area. "How did your last decision of this kind go?" tells you more than an opinion.',
        'Score yourselves in the same meeting on the same areas. It keeps the talk fair, and clients notice.',
        'Repeat it before each renewal, and whenever the client sponsor changes.',
      ] },
      { type: 'prose', paragraphs: [
        'You can copy the client readiness assessment from the Templates page of this tab and fill it in together.',
      ] },
    ] },
    { id: 'assessment', heading: 'The assessment', blocks: [
      { type: 'table', caption: 'Choose the description that is closest to an ordinary week at the client', columns: ['Area', 'Not ready', 'Partly ready', 'Ready'], rows: [
        ['Product decisions', 'Several people give direction, and nobody can settle a conflict', 'One person is named, but has to ask others about most matters', 'One person decides on priorities, and has a deputy'],
        ['Time from the business', 'Users are met at the start and at the end', 'Users join some reviews when reminded', 'Users give feedback in every cycle'],
        ['Speed of answers', 'Questions wait for the next monthly meeting', 'Most answers arrive within a week', 'Answers arrive within the time that both sides agreed'],
        ['Access and environments', 'Accounts and test systems take months', 'Access works, but each new person waits for weeks', 'A new pod member can work within days'],
        ['Acceptance and release', 'Testing happens once, before a large release', 'The client tests in each cycle and releases rarely', 'Finished work is accepted within days and released often'],
        ['Contract and procurement', 'Each change needs a formal request', 'Small changes are tolerated without a clear rule', 'Similar work can be exchanged without a new contract'],
        ['Other vendors', 'Nobody coordinates the companies involved', 'A client manager passes on messages between them', 'All vendors share a calendar, a contact and one goal'],
        ['Response to bad news', 'Problems lead to blame and more reports', 'Leaders stay calm, and then add another control', 'Leaders ask what is needed, and help to remove the cause'],
      ] },
    ] },
    { id: 'reading', heading: 'Reading the result', blocks: [
      { type: 'prose', paragraphs: [
        'Do not add up the levels into one score. A client can be ready in seven areas and still be blocked by the eighth. Look at the weakest area first.',
      ] },
      { type: 'definitions', items: [
        { term: 'Product decisions or speed of answers are not ready', detail: 'Do not promise a pace. Offer a short first phase with one goal, in which the client tries out the decision role.' },
        { term: 'Access or acceptance is not ready', detail: 'Start with the parts that you control, and make the client\'s steps visible. Leave these waits out of your own commitments.' },
        { term: 'Contract is not ready', detail: 'Work within the present terms, keep a record of what they cost both companies, and propose a change at renewal.' },
        { term: 'Most areas are partly ready', detail: 'This is a normal starting point. Pick two areas, agree on an owner at the client for each, and review them after a quarter.' },
        { term: 'Most areas are ready', detail: 'Offer a complete pod with outcome goals, and agree on how both sides will notice if readiness slips.' },
      ] },
    ] },
    { id: 'actions', heading: 'What to do about a weak area', blocks: [
      { type: 'table', caption: 'Recommended actions for each side', columns: ['Weak area', 'Ask the client to', 'Offer from your side'], rows: [
        ['Product decisions', 'Name one person, with a deputy and a fixed hour each week', 'A proxy with written limits, for a limited time'],
        ['Time from the business', 'Free two users for each review', 'Shorter reviews at a time that suits them'],
        ['Speed of answers', 'Agree on a response time for normal and urgent questions', 'Questions with a proposed answer, so that a yes is enough'],
        ['Access and environments', 'Start requests when the contract is signed', 'A complete list of people, tools and permissions in advance'],
        ['Acceptance and release', 'Test within a few days, with a named tester', 'Test cases and data that are ready to use'],
        ['Response to bad news', 'Have the sponsor hear problems directly, once a month', 'Every problem presented with options and a recommendation'],
      ] },
    ] },
    { id: 'limits', heading: 'When to say no, or not yet', blocks: [
      { type: 'prose', paragraphs: [
        'Our recommendation is to decline, or to price as a traditional project, when nobody at the client can decide, the date and scope are both fixed, and the sponsor does not want to discuss it. An agile label on such a contract harms both companies.',
        'Put the agreed actions into the contract as duties of the client, next to your own. The agile contract checklist helps with the wording. Ask legal counsel to review it.',
      ] },
    ] },
  ],
  sourceIds: [],
} satisfies Article
