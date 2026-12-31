---
title: Thêm nội dung vào website IsotopeLabs
summary: Hướng dẫn thêm hồ sơ thành viên, công bố, bài viết, thông báo và vinh danh chỉ bằng một file Markdown.
date: 2026-12-31
tags: [Hướng dẫn]
---

Toàn bộ nội dung của website là các file Markdown trong [repo GitHub](https://github.com/akademy-dev/isotopelabs). Bạn không cần cài đặt gì, sửa ngay trên GitHub cũng được.

## Nội dung nằm ở đâu

| Thư mục | Nội dung |
| --- | --- |
| `content/members` | Hồ sơ thành viên |
| `content/publications` | Nghiên cứu đã công bố |
| `content/posts` | Bài viết |
| `content/announcements` | Thông báo |
| `content/honors` | Vinh danh |
| `content/areas` | Hướng nghiên cứu ở trang chủ |

## Thêm một mục mới

1. Mở thư mục tương ứng, sao chép nội dung file `_mau.md`.
2. Tạo file mới. Tên file không dấu, nối bằng gạch ngang, và cũng là địa chỉ trang trên website.
3. Điền phần thông tin giữa hai dòng `---`, rồi viết nội dung bên dưới.
4. Tạo pull request. GitHub sẽ build thử và báo lỗi nếu có trường nào điền sai.

Khi pull request được gộp vào nhánh `main`, website tự kéo về và cập nhật sau vài phút.

## Nhắc tới một thành viên

Ở các trường `authors` và `recipients`, viết `@` cùng tên file hồ sơ để tạo liên kết. Tác giả ngoài lab thì viết tên đầy đủ:

```yaml
authors: ['@nguyen-van-a', 'Tác giả ngoài lab']
```
