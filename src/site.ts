/** Thông tin chung của lab. Sửa ở đây là đổi trên toàn website. */
export const site = {
  name: 'IsotopeLabs',
  description:
    'IsotopeLabs is the research lab of Mikademy. We study AI and turn the results into real-world applications.',
  repo: 'https://github.com/akademy-dev/isotopelabs',
  branch: 'main',
  parent: { name: 'Mikademy', url: 'https://mikademy.vn' },
  /** Email liên hệ công khai. Để trống thì website không hiển thị. */
  email: '',
};

export const nav = [
  { href: '/members/', label: 'Members' },
  { href: '/research/', label: 'Research' },
  { href: '/posts/', label: 'Posts' },
  { href: '/announcements/', label: 'Announcements' },
  { href: '/honors/', label: 'Honors' },
];
