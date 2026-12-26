import type { ComponentContent } from '@/schema'

export default {
  componentId: 'people-capability',
  orgId: 'product',
  execSummary: [
    'Early product companies promote their best builders into management and lose twice: a strong expert disappears and a reluctant manager appears.',
    'We recommend two parallel paths of equal standing, communities that keep each craft strong across teams, and reviews that value outcomes and collaboration.',
    'Hire for curiosity about customers. Tools change faster than that trait does.',
  ],
  purpose:
    'Grow the crafts of product, design and engineering while people work in separate teams, give experts and managers equal chances, and reward learning and shared results as the company becomes larger.',
  designQuestions: [
    { question: 'Can an expert earn as much respect and pay as a manager?', whyItMatters: 'If not, people will take a job that they do not want, and others will be managed by them.' },
    { question: 'Who looks after a designer who is the only one in a team?', whyItMatters: 'Small crafts can become lonely, and quality suffers without honest critique from peers.' },
    { question: 'How do we judge someone who stopped a bad idea?', whyItMatters: 'If only launches count, nobody will bring evidence against their own project.' },
    { question: 'What did our early employees do that we no longer have a name for?', whyItMatters: 'Generalists hold young companies together and are easily lost when roles become formal.' },
    { question: 'How quickly can a new person make a useful change?', whyItMatters: 'Fast growth multiplies any weakness in onboarding by the number of people hired.' },
  ],
  options: [
    {
      name: 'Informal growth',
      description: 'No levels or formal reviews. Founders know everyone and decide case by case.',
      pros: ['Personal and flexible.', 'No time is spent on process.'],
      cons: ['Fairness depends on being noticed.', 'Pay and titles drift apart without anyone intending it.'],
      bestWhen: 'The company has only a few dozen people.',
    },
    {
      name: 'Parallel paths with craft leads',
      description: 'Levels exist for experts and managers. Craft leads in product, design and engineering set standards and coach.',
      pros: ['Keeps experts in expert work.', 'Clear expectations support fair decisions.'],
      cons: ['Levels can turn into a checklist.', 'Needs calibration between teams.'],
      bestWhen: 'The company has several teams and is hiring regularly.',
    },
    {
      name: 'Team-owned development',
      description: 'Teams handle feedback, hiring and growth themselves, with light support from HR.',
      pros: ['High trust and fast decisions.', 'Feedback is close to the real work.'],
      cons: ['Quality varies greatly from team to team.', 'Hard topics may be avoided among friends.'],
      bestWhen: 'Teams are experienced and stable, and have training in feedback.',
    },
  ],
  recommendedDefault: {
    choice: 'Parallel paths for experts and managers, craft communities led by practitioners, and growth talks separate from pay decisions.',
    why: 'It lets people advance without leaving the work they do best. Communities keep standards alive between separate teams, and separate talks make honest feedback easier.',
    changeIf: [
      'You have fewer than about 40 people: write simple expectations for each role, and postpone the levels.',
      'One craft has only two or three people: join an outside community, and arrange a mentor from another company.',
      'Teams are changing often: let craft leads carry the growth talks until teams are stable again.',
    ],
  },
  steps: [
    { title: 'Describe good work', detail: 'Collect real examples of strong contributions from each craft, including quiet ones such as stopping an idea or improving a tool.' },
    { title: 'Sketch the two paths', detail: 'Define four or five levels by scope and influence, not by years. Compare expert and manager levels side by side.' },
    { title: 'Appoint craft leads', detail: 'Choose practitioners who like to teach. Give them real time for it, and reduce their other duties.' },
    { title: 'Start the communities', detail: 'Hold regular critique sessions, shared examples and small standards. Let members choose the topics.' },
    { title: 'Separate growth from pay', detail: 'Hold growth talks every month or two, and pay reviews at another time with several people involved.' },
    { title: 'Improve onboarding', detail: 'Aim for a small real change and a customer conversation in the first two weeks. Ask each newcomer what was missing.' },
  ],
  inputs: [
    'Examples of excellent work from every craft',
    'Present pay, titles and unwritten expectations',
    'Hiring plan and product strategy',
    'Experience of people who joined in the last six months',
  ],
  outputs: [
    'Expert and manager paths with matching levels',
    'Skills matrix for each craft, used in growth talks',
    'Active communities for product, design and engineering',
    'Onboarding that includes a customer and a real release',
  ],
  owner: {
    accountable: 'Head of People, with the heads of product, design and engineering as co-authors',
    supportedBy: ['Craft leads', 'Team managers', 'Finance lead', 'Founders'],
    note: 'Craft leaders write the content, or else it will not be credible. The Head of People keeps the system fair and consistent.',
  },
  templateIds: ['skills-matrix'],
  example: {
    illustrative: true,
    title: 'A manager returns to code',
    context: 'A company that makes software for choirs has grown to 70 people. Its best engineer was made a manager and is now unhappy, and so is the team.',
    body: [
      'The company introduces an expert path. The engineer moves to it at the same level and pay, and takes on the audio engine that others were afraid to touch.',
      'Another colleague, who has long organised the team\'s learning, becomes the manager and receives coaching.',
      'The design community begins a weekly critique with three members from separate teams. In the spring review, a product manager is praised for ending a project after two weeks of evidence.',
    ],
  },
  antiPatterns: [
    { name: 'Management as the only prize', signal: 'Experts ask for a team because it is the only way to a higher salary.', response: 'Publish equal levels, and make the first senior expert promotion visible to all.' },
    { name: 'Rewarding launches', signal: 'Reviews list what someone shipped and do not mention what happened afterwards.', response: 'Ask for the customer result and the lesson, including work that was stopped.' },
    { name: 'Community by decree', signal: 'Attendance at the monthly craft meeting is required, and laptops stay open.', response: 'Make it voluntary, begin with someone\'s real problem and end the series if nobody comes.' },
    { name: 'Hiring for sameness', signal: 'Candidates are rejected for "fit", and new people resemble the old ones.', response: 'Define the behaviours you need, ask everyone the same questions and compare written notes.' },
  ],
  measures: [
    { name: 'Senior experts', definition: 'People on the expert path at each senior level, compared with managers at the same level.', readingIt: 'If the expert side is empty, the two paths are equal only on paper.' },
    { name: 'Time to first useful change', definition: 'Days until a new colleague releases a small improvement or completes a comparable first contribution.', readingIt: 'Long times show problems with access, documents or support, not with the person.' },
    { name: 'Growth conversations held', definition: 'People who had a useful talk about their development in the last two months, in their own judgement.', readingIt: 'Ask the person and not the manager. Help managers who find such talks difficult.' },
  ],
  sourceIds: [],
} satisfies ComponentContent
