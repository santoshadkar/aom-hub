import type { ComponentContent } from '@/schema'

export default {
  componentId: 'funding-commercials',
  orgId: 'service',
  execSummary: [
    'The contract is the strongest force in a service firm\'s operating model. If it rewards hours or punishes change, no team practice will overcome it.',
    'We recommend selling a stable pod\'s capacity with outcome goals and fair exit terms, and using fixed price only when the work is truly well understood.',
    'Price learning, risk and improvement time openly, so that better delivery does not reduce the firm\'s income.',
  ],
  purpose:
    'Choose commercial models that let scope change as people learn, share risk fairly between client and firm, and keep a healthy margin without hiding costs from either side.',
  designQuestions: [
    { question: 'Who carries the risk if the first idea of the solution is wrong?', whyItMatters: 'Some solution ideas will be wrong. A contract that ignores this only decides who will argue about it.' },
    { question: 'Would we earn less if the team became twice as effective?', whyItMatters: 'If the answer is yes, the contract works against the improvement you have promised.' },
    { question: 'How may the client reorder or replace work without a formal change?', whyItMatters: 'Free exchange of similar items gives the client flexibility at no added cost.' },
    { question: 'What notice protects the pod if the client stops early?', whyItMatters: 'Fair exit terms let the client commit with confidence and give the firm time to place the team.' },
    { question: 'Where does the money for learning and improvement come from?', whyItMatters: 'If it is not in the price, it will come out of evenings or not happen at all.' },
  ],
  options: [
    {
      name: 'Fixed price for fixed scope',
      description: 'The firm delivers a defined result for an agreed sum and carries the risk of overruns.',
      pros: ['The client knows the cost beforehand.', 'Rewards the firm for efficient delivery of known work.'],
      cons: ['Every lesson that alters scope becomes a negotiation.', 'Risk is hidden in the price or in lower quality.'],
      bestWhen: 'The work is small, familiar and unlikely to change.',
    },
    {
      name: 'Time and material',
      description: 'The client pays for the time used, at agreed rates, usually with a ceiling.',
      pros: ['Scope can change at any moment.', 'Simple to set up and to understand.'],
      cons: ['Attention goes to rates and timesheets.', 'The firm gains nothing from finishing early.'],
      bestWhen: 'The need is unclear and the client is able to direct the work closely.',
    },
    {
      name: 'Pod capacity with outcome goals',
      description: 'The client buys a stable pod for a period, reviews results each cycle and may stop with agreed notice.',
      pros: ['Priorities can change freely within the capacity.', 'Keeps the team together and income predictable.'],
      cons: ['Buyers used to fixed deliverables need reassurance.', 'The client must supply active product ownership.'],
      bestWhen: 'The client expects to learn as it goes and will take part in every cycle.',
    },
    {
      name: 'Managed service or outcome-based fee',
      description: 'The firm runs a service to agreed levels, or part of the fee depends on a measured business result.',
      pros: ['Rewards results and allows the firm to improve methods.', 'Can deepen the partnership and set the firm apart.'],
      cons: ['Outcomes depend on things outside the firm\'s control.', 'Needs reliable baseline data and careful wording.'],
      bestWhen: 'Both sides trust the data, and the firm can influence most of the result.',
    },
  ],
  recommendedDefault: {
    choice: 'Pod capacity with outcome goals, reviewed every quarter, with free exchange of similar work and clear exit terms for both sides.',
    why: 'It pays for a team that can learn, keeps the client in control of priorities and avoids both the change request battle and the race for hours. Outcome fees can be added later, once the data is trusted.',
    changeIf: [
      'The client\'s rules demand a fixed price: split the work into small fixed stages with a decision point after each one.',
      'There is no active Product Owner on the client side: use a smaller first contract to build that role.',
      'The service is stable with steady demand: a managed service with improvement targets may suit both sides better.',
    ],
  },
  steps: [
    { title: 'Review the present contracts', detail: 'For five contracts, note who carries which risk, how changes are handled and whether income rises or falls when delivery improves.' },
    { title: 'Define standard models', detail: 'Choose two or three commercial models, and describe when to offer each and when to refuse it.' },
    { title: 'Write agile clauses with legal', detail: 'Cover exchange of work, Definition of Done, acceptance within a set time, client duties, exit terms and ownership of the results.' },
    { title: 'Price the whole system', detail: 'Include discovery, automation, learning and notice periods. Show the client what each part buys.' },
    { title: 'Prepare the sales conversation', detail: 'Help sales to explain capacity and outcomes to a buyer from procurement, with answers to common worries about control.' },
    { title: 'Begin with a trial period', detail: 'Offer a short first stage with a clear review, after which either side may leave on fair terms.' },
    { title: 'Compare margin with value', detail: 'Each quarter, look at margin, rework and client results together, and adjust the model at the next renewal.' },
  ],
  inputs: [
    'Current contracts, change requests and disputes',
    'Margin and unbilled rework for each engagement',
    'Procurement and legal requirements of target clients',
    'Delivery history of existing pods',
  ],
  outputs: [
    'Two or three standard commercial models with guidance on use',
    'Agile contract checklist and approved clause library',
    'Pricing sheet that includes learning, risk and notice',
    'Account review that shows margin beside client results',
  ],
  owner: {
    accountable: 'Commercial Director',
    supportedBy: ['Head of Delivery', 'Legal counsel', 'Finance lead', 'Head of Sales'],
    note: 'Commercial leads, but no standard model should be approved until the Head of Delivery confirms that a team can work well under it.',
  },
  templateIds: ['agile-contract-checklist', 'funding-sheet'],
  example: {
    illustrative: true,
    title: 'From change requests to capacity',
    context: 'A firm builds a dealer portal for a tyre maker at a fixed price. After five months there have been 14 change requests, and both sides are unhappy.',
    body: [
      'For the next stage they agree on one pod for two quarters. The tyre maker sets the goal "Dealers order without calling us" and may reorder work at every review.',
      'Either side may stop with six weeks\' notice. An item can be exchanged for another of similar size, and only a change in capacity needs paperwork.',
      'The quarterly review looks at calls from dealers, money spent and what to do next. The firm\'s margin is lower than its best projects but no longer swings from month to month.',
    ],
  },
  antiPatterns: [
    { name: 'Fixed everything', signal: 'The contract fixes scope, date, price and team, and describes the method as agile.', response: 'Ask the client which one matters most, and leave scope open to adjust around it.' },
    { name: 'Hidden contingency', signal: 'Estimates are quietly padded, and the client quietly cuts them.', response: 'Show the uncertainty as a range, and agree together how it will be shared.' },
    { name: 'Shared risk in one direction', signal: 'Part of the fee is at risk for outcomes, but there is no gain if results are better than planned.', response: 'Balance the terms, and tie them only to results that the firm can influence.' },
    { name: 'The endless contract', signal: 'Capacity renews automatically, and nobody can say what the last two quarters achieved.', response: 'Make each renewal depend on a short review of outcomes and future need.' },
  ],
  measures: [
    { name: 'Margin stability', definition: 'How much the margin on each engagement varies from what was planned at signature.', readingIt: 'Large swings either way show poor risk sharing. Look first at the contract model.' },
    { name: 'Rework not billed', definition: 'Effort spent on correcting or repeating work that the client did not pay for.', readingIt: 'Trace the causes. Unclear acceptance and late feedback are as common as mistakes in the work.' },
    { name: 'Change negotiation time', definition: 'Elapsed time and effort spent on agreeing commercial changes.', readingIt: 'It should drop sharply under a capacity model. If not, the clauses on exchange are unclear.' },
    { name: 'Revenue by model', definition: 'Share of revenue under each standard commercial model.', readingIt: 'It shows whether the firm sells what it says it prefers. Use it in talks with sales leaders.' },
  ],
  regulatedNote:
    'Regulated clients may need audit rights, exit plans and limits on subcontracting in the contract. Have legal counsel check the clauses for each country.',
  sourceIds: [],
} satisfies ComponentContent
