import type { ComponentContent } from '@/schema'

export default {
  componentId: 'vision-strategy-outcomes',
  orgId: 'service',
  execSummary: [
    'A service firm that sells "agile" as a feature of its bids, but still steers itself on hours billed, sends its teams two opposite messages.',
    'We recommend one short case for change that covers both sides of the business: what clients will notice, and how the firm will earn a fair margin by working differently.',
    'Set goals at firm level and at account level. Each account agrees its goals with the client, so the team never has to guess whose success counts.',
  ],
  purpose:
    'Explain why the firm is changing how it delivers, which client and commercial results it expects, and which principles hold on every contract, whatever the client\'s own way of working.',
  designQuestions: [
    { question: 'What do clients lose today because of the way we deliver?', whyItMatters: 'A case built on client pain survives a change of leadership. One built on fashion does not.' },
    { question: 'Which results will we share with clients, and which stay internal?', whyItMatters: 'Margin targets hidden from the client but pressed on the team soon damage trust on both sides.' },
    { question: 'Would we turn down a deal that breaks our principles?', whyItMatters: 'Principles are tested at the point of sale. If every deal is accepted, they are only decoration.' },
    { question: 'How do an account\'s goals connect to the client\'s own objectives?', whyItMatters: 'Without that link, the account can meet every service level and still be replaced at renewal.' },
    { question: 'Which part of our revenue depends on being slow or large?', whyItMatters: 'Some income falls when delivery improves. Leaders should face this before the teams discover it.' },
  ],
  options: [
    {
      name: 'Practice-led change',
      description: 'The delivery or quality function defines a standard agile method and rolls it out to all accounts.',
      pros: ['Gives sales a clear story and a common vocabulary quickly.', 'Makes training and onboarding simpler to organise.'],
      cons: ['Success becomes counting certified people and compliant projects.', 'Commercial leaders can treat it as somebody else\'s programme.'],
      bestWhen: 'The firm has no shared delivery basics and needs a floor before it can aim higher.',
    },
    {
      name: 'Account-led outcomes',
      description: 'Selected accounts agree outcome goals with their clients. The firm learns from them and builds its principles from what works.',
      pros: ['Every goal has a real client who cares about the result.', 'Early evidence comes from paying work, not from an internal pilot.'],
      cons: ['Accounts can drift apart if nobody collects the common lessons.', 'Needs account leads who are willing to have a harder conversation.'],
      bestWhen: 'A few client relationships are strong enough to change how success is defined.',
    },
    {
      name: 'Offer-led repositioning',
      description: 'The firm redefines what it sells, for example a standing team or a managed outcome, and builds the operating model behind that offer.',
      pros: ['Aligns selling, contracting and delivery around one promise.', 'Helps the firm move away from competing on day rates.'],
      cons: ['Existing contracts keep running on the old basis for a long time.', 'Buyers in procurement may have no way to compare the new offer.'],
      bestWhen: 'Growth on the present offers has slowed and leadership is ready to change the sales approach.',
    },
  ],
  recommendedDefault: {
    choice: 'Account-led outcomes, guided by a one-page firm-wide case for change and a handful of principles that apply to every deal.',
    why: 'Client relationships are where a service firm\'s strategy becomes real. Starting there gives credible stories to the sales team and shows commercial leaders how better delivery affects renewals and margin.',
    changeIf: [
      'Delivery basics differ wildly between projects: set a minimum common practice first, for a limited time.',
      'A new type of offer is already agreed at board level: lead with the offer and let accounts follow.',
      'The firm relies on one very large client: write the case for change together with that client.',
    ],
  },
  steps: [
    { title: 'Listen to clients and lost bids', detail: 'Speak to current clients, former clients and prospects who chose someone else. Ask what working with the firm is like.' },
    { title: 'Name the commercial tension', detail: 'List where faster or better delivery would reduce billing under present contracts, and decide what the firm will do about each case.' },
    { title: 'Write the case for change', detail: 'One page: what clients experience now, what must improve, what happens if nothing changes and what will stay the same.' },
    { title: 'Choose principles that cost something', detail: 'Keep five or fewer, each with an example of a deal, a staffing move or a shortcut that it would stop.' },
    { title: 'Set firm-level objectives', detail: 'Choose two or three objectives with measurable key results that balance client value, predictability, margin and people.' },
    { title: 'Agree account goals with clients', detail: 'In each pilot account, write one shared objective with the client and record who supplies the data.' },
    { title: 'Bring the goals into the sales process', detail: 'Add a check at the bid stage that asks whether the proposed deal supports or contradicts the principles.' },
  ],
  inputs: [
    'Client feedback, renewal history and reasons for lost bids',
    'Account profit and loss, including rework that was not billed',
    'Current contract types and their share of revenue',
    'Business objectives of the main clients, where they can be shared',
  ],
  outputs: [
    'One-page case for change that leaders can explain without slides',
    'Short list of delivery principles used in bids and in reviews',
    'Firm-level OKRs and one shared OKR for each pilot account',
    'List of commercial tensions, each with an owner and a decision',
  ],
  owner: {
    accountable: 'Managing Director or business unit head',
    supportedBy: ['Head of Delivery', 'Head of Sales', 'Finance lead', 'Account leads'],
    note: 'It must sit with someone who answers for revenue as well as delivery. Otherwise sales and delivery will each follow their own version.',
  },
  templateIds: ['aom-canvas', 'okr-sheet'],
  example: {
    illustrative: true,
    title: 'A testing services firm changes its promise',
    context: 'A firm that supplies testers finds that clients praise its people but keep asking for lower rates. Renewals are becoming shorter.',
    body: [
      'Conversations with clients show that they want fewer problems after release, not more test cases. The firm rewrites its case for change around that point.',
      'With one logistics client it agrees the objective "Releases stop disrupting the warehouse". The key results track urgent fixes after release and the hours that depots spend on workarounds.',
      'The firm also accepts that this account may bill fewer testing hours. It proposes a fixed capacity fee, so that success does not reduce its income.',
    ],
  },
  antiPatterns: [
    { name: 'Agile on the brochure only', signal: 'Bids promise adaptive delivery, while the attached plan fixes every deliverable for a year.', response: 'Have the delivery lead approve the wording and the plan of each bid together.' },
    { name: 'The secret margin squeeze', signal: 'Teams are told to focus on client value, then questioned every Friday about utilisation.', response: 'Share the commercial goal openly and agree how it is balanced with delivery goals.' },
    { name: 'Certified equals changed', signal: 'Progress reports count training days and badges, and say nothing about clients.', response: 'Replace those counts with one result that a client would recognise.' },
    { name: 'Goals borrowed from the contract', signal: 'The account objective simply repeats the service levels.', response: 'Keep service levels as a minimum, and add an objective about the client\'s own business result.' },
  ],
  measures: [
    { name: 'Shared account objectives', definition: 'Number of accounts with an outcome goal that the client helped to write and still reviews.', readingIt: 'Growth shows that the change has reached clients. Read a sample, since a weak goal also counts.' },
    { name: 'Renewal reasons', definition: 'What clients say when they renew, extend or leave, recorded in their own words.', readingIt: 'Look for a move from price and people to results. Words matter more than the count.' },
    { name: 'Principle in use', definition: 'Bids, staffing moves or contracts that were changed because of a stated principle.', readingIt: 'None in a quarter suggests that the principles are too vague or are being ignored.' },
  ],
  sourceIds: ['okr-what-matters'],
} satisfies ComponentContent
