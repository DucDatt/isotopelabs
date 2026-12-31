/** Vai trò trong lab. Thứ tự ở đây là thứ tự hiển thị. */
export const roles = {
  lead: { one: 'Lab Lead', many: 'Lab Lead' },
  advisor: { one: 'Advisor', many: 'Advisors' },
  researcher: { one: 'Researcher', many: 'Researchers' },
  engineer: { one: 'AI Engineer', many: 'AI Engineers' },
  student: { one: 'Student Researcher', many: 'Student Researchers' },
  collaborator: { one: 'Collaborator', many: 'Collaborators' },
  alumni: { one: 'Alumni', many: 'Alumni' },
} as const;
export type Role = keyof typeof roles;

export const publicationTypes = {
  journal: 'Journal',
  conference: 'Conference',
  workshop: 'Workshop',
  preprint: 'Preprint',
  thesis: 'Thesis',
} as const;

export const announcementKinds = {
  news: 'Lab news',
  event: 'Event',
  recruitment: 'Join us',
} as const;

export const honorKinds = {
  award: 'Award',
  recognition: 'Recognition',
  milestone: 'Milestone',
} as const;
