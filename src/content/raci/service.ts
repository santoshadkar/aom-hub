import type { Raci } from '@/schema'

export default {
  orgId: 'service',
  title: 'Roles and RACI for a service engagement',
  execSummary: [
    'Two companies share this table. The client stays accountable for value and priorities, and the firm is accountable for how the work is done and staffed.',
    'Keep commercial decisions away from the pod. Attach the agreed version to the statement of work.',
  ],
  roles: [
    { id: 'sponsor', name: 'Client sponsor', short: 'Client sponsor', purpose: 'Funds the engagement and represents the business goal.', decides: 'Outcomes, budget and whether to continue at each review.' },
    { id: 'client-po', name: 'Client Product Owner', short: 'Client PO', purpose: 'Speaks for the users and gives the pod timely direction.', decides: 'The order of the backlog and the acceptance of finished work.' },
    { id: 'proxy', name: 'Proxy Product Owner', short: 'Proxy PO', purpose: 'Keeps the backlog ready and answers daily questions for the client owner.', decides: 'Clarifications and small swaps, within written limits.' },
    { id: 'account', name: 'Account lead', short: 'Account lead', purpose: 'Looks after the whole relationship with the client.', decides: 'Which opportunities to pursue with this client.' },
    { id: 'delivery', name: 'Delivery lead', short: 'Delivery lead', purpose: 'Answers for delivery, risk and commercial health of the engagement.', decides: 'Pod staffing, risk responses and commercial changes within limits.' },
    { id: 'scrum-master', name: 'Scrum Master', short: 'Scrum Master', purpose: 'Helps the pod and the client to work well together and to remove obstacles.', decides: 'How to coach and facilitate, but not who does which task.' },
    { id: 'pod', name: 'Pod members', short: 'Pod', purpose: 'Analyse, build, test and support the work as one team.', decides: 'How the work is done, and how much to take on.' },
    { id: 'competency', name: 'Competency lead', short: 'Competency lead', purpose: 'Develops skills, standards and careers in one discipline.', decides: 'Skill standards, hiring profile and learning plans.' },
  ],
  roleChanges: [
    { from: 'Project manager', to: 'Delivery lead or Scrum Master', whatChanges: 'Stops assigning tasks. Moves to commercial health and risk, or to coaching the pod.' },
    { from: 'Business analyst', to: 'Proxy Product Owner or pod member', whatChanges: 'Works on small pieces with users throughout, in place of one large document at the start.' },
    { from: 'Technical lead', to: 'Pod member with a coaching role', whatChanges: 'Shares design decisions and teaches others, and no longer checks everything alone.' },
    { from: 'Resource manager', to: 'Capacity planner for pods', whatChanges: 'Plans whole pods and skills over time, not individual bookings by the week.' },
    { from: 'Test manager', to: 'Quality coach in the competency pool', whatChanges: 'Builds testing skill inside pods and stops running a separate phase.' },
  ],
  activities: [
    { activity: 'Set the outcome goal for the engagement', accountable: 'sponsor', responsible: ['client-po', 'account'], consulted: ['delivery'], informed: ['pod', 'proxy'] },
    { activity: 'Order the backlog', accountable: 'client-po', responsible: ['proxy'], consulted: ['pod'], informed: ['delivery', 'scrum-master'] },
    { activity: 'Accept finished work', accountable: 'client-po', responsible: ['client-po'], consulted: ['proxy'], informed: ['delivery', 'pod'] },
    { activity: 'Decide how the work is built', accountable: 'pod', responsible: ['pod'], consulted: ['competency'], informed: ['proxy'] },
    { activity: 'Staff or change the pod', accountable: 'delivery', responsible: ['competency'], consulted: ['account', 'pod'], informed: ['client-po'] },
    { activity: 'Change price, date or contract terms', accountable: 'delivery', responsible: ['account'], consulted: ['sponsor'], informed: ['client-po', 'pod'] },
    { activity: 'Improve the way of working', accountable: 'scrum-master', responsible: ['pod', 'scrum-master'], consulted: ['client-po'], informed: ['delivery'] },
    { activity: 'Provide access, data and test users', accountable: 'sponsor', responsible: ['client-po'], consulted: ['proxy'], informed: ['pod', 'delivery'] },
    { activity: 'Raise and manage delivery risks', accountable: 'delivery', responsible: ['scrum-master', 'pod'], consulted: ['client-po'], informed: ['sponsor', 'account'] },
    { activity: 'Run the monthly steering meeting', accountable: 'account', responsible: ['delivery'], consulted: ['client-po', 'sponsor'], informed: ['pod'] },
    { activity: 'Develop skills and careers', accountable: 'competency', responsible: ['competency'], consulted: ['delivery'], informed: ['pod'] },
  ],
  notes: [
    'If the client has no Product Owner, treat that as a risk of the engagement. Do not quietly move the accountability to the proxy.',
    'Where several vendors work together, add one column for each and agree the table with all of them.',
  ],
  sourceIds: ['scrum-guide-2020'],
} satisfies Raci
