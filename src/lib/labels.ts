/** Vai trò trong lab. Thứ tự ở đây là thứ tự hiển thị. */
export const roles = {
  lead: { one: 'Trưởng lab', many: 'Trưởng lab' },
  advisor: { one: 'Cố vấn', many: 'Cố vấn' },
  researcher: { one: 'Nghiên cứu viên', many: 'Nghiên cứu viên' },
  engineer: { one: 'Kỹ sư AI', many: 'Kỹ sư AI' },
  student: { one: 'Sinh viên nghiên cứu', many: 'Sinh viên nghiên cứu' },
  collaborator: { one: 'Cộng tác viên', many: 'Cộng tác viên' },
  alumni: { one: 'Cựu thành viên', many: 'Cựu thành viên' },
} as const;
export type Role = keyof typeof roles;

export const publicationTypes = {
  journal: 'Tạp chí',
  conference: 'Hội nghị',
  workshop: 'Workshop',
  preprint: 'Bản thảo',
  thesis: 'Luận văn',
} as const;

export const announcementKinds = {
  news: 'Tin lab',
  event: 'Sự kiện',
  recruitment: 'Tuyển thành viên',
} as const;

export const honorKinds = {
  award: 'Giải thưởng',
  recognition: 'Ghi nhận',
  milestone: 'Cột mốc',
} as const;
