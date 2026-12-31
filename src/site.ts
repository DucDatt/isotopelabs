/** Thông tin chung của lab. Sửa ở đây là đổi trên toàn website. */
export const site = {
  name: 'IsotopeLabs',
  description:
    'IsotopeLabs là lab nghiên cứu trực thuộc Mikademy, nghiên cứu AI và đưa kết quả vào các ứng dụng thực tế.',
  repo: 'https://github.com/akademy-dev/isotopelabs',
  branch: 'main',
  parent: { name: 'Mikademy', url: 'https://mikademy.vn' },
  /** Email liên hệ công khai. Để trống thì website không hiển thị. */
  email: '',
};

export const nav = [
  { href: '/thanh-vien/', label: 'Thành viên' },
  { href: '/nghien-cuu/', label: 'Nghiên cứu' },
  { href: '/bai-viet/', label: 'Bài viết' },
  { href: '/thong-bao/', label: 'Thông báo' },
  { href: '/vinh-danh/', label: 'Vinh danh' },
];
