# IsotopeLabs

Website của IsotopeLabs, lab nghiên cứu AI trực thuộc [Mikademy](https://mikademy.vn): <https://isotopelabs.mikademy.vn>

Toàn bộ nội dung là file Markdown trong thư mục [`content/`](content). Bạn có thể đóng góp ngay trên GitHub, không cần cài gì.

**Bạn muốn:** [viết bài](#viết-bài-post) · [đăng thông báo](#đăng-thông-báo-announcement) · [cập nhật hồ sơ](#cập-nhật-hồ-sơ-profile) · [thêm ảnh](#thêm-ảnh) · [sửa lỗi build](#khi-kiểm-tra-báo-lỗi)

## Quy trình chung

1. Mở link tạo file hoặc sửa file ở từng phần bên dưới. Bạn cần đăng nhập GitHub.
2. Điền thông tin giữa hai dòng `---`, rồi viết nội dung bên dưới.
3. Bấm **Commit changes**, chọn tạo nhánh mới và mở pull request. Nếu bạn không có quyền ghi vào repo, GitHub sẽ tự tạo bản fork cho bạn.
4. Chờ mục kiểm tra `check` trong pull request chuyển xanh, rồi nhờ người trong lab duyệt.
5. Sau khi pull request được gộp vào `main`, website tự cập nhật trong vài phút.

Quy ước:

- **Viết bằng tiếng Anh**, vì cả website dùng tiếng Anh. Tên người viết không dấu, họ trước: `Nguyen Van An`.
- **Tên file** viết thường, không dấu, nối bằng gạch ngang, đuôi `.md`. Tên file là địa chỉ trang: `content/posts/icit-2026.md` thành `/posts/icit-2026/`. Đừng đổi tên file đã đăng, vì link cũ sẽ hỏng.
- **Ngày** viết theo dạng `năm-tháng-ngày`: `2026-10-16`.
- **Giá trị có dấu hai chấm** phải đặt trong ngoặc kép: `title: "Deep Packet: one year later"`.
- **Repo này công khai.** Chỉ đăng ảnh, email và thông tin của người khác khi họ đã đồng ý. Nội dung đã đẩy lên vẫn còn trong lịch sử git kể cả khi xoá.

## Viết bài (post)

Dùng cho bài dài: chuyến hội nghị, ghi chép kỹ thuật, câu chuyện phía sau một nghiên cứu.

**[Tạo bài mới](https://github.com/akademy-dev/isotopelabs/new/main/content/posts)**, đặt tên file rồi dán mẫu này vào:

```markdown
---
title: What we learned at ICIT 2026
summary: One sentence, shown on the post card and when the link is shared.
date: 2026-10-16
authors: ['@tran-minh-quan', 'Guest Author']
tags: [Conference, Cybersecurity]
---

Opening paragraph.

## A section heading

Text with a [link](https://example.com).
```

| Trường | Bắt buộc | Ý nghĩa |
| --- | --- | --- |
| `title` | Có | Tiêu đề |
| `summary` | Có | Một câu tóm tắt |
| `date` | Có | Ngày đăng, bài mới nhất đứng đầu |
| `authors` | Không | `'@ten-file-ho-so'` với thành viên lab, tên đầy đủ với người ngoài lab |
| `tags` | Không | Chủ đề |
| `cover` | Không | Ảnh bìa, xem [Thêm ảnh](#thêm-ảnh). Không có thì website dùng nhân vật đồng vị. Ảnh này cũng hiện khi chia sẻ link |
| `coverAlt` | Không | Mô tả ảnh bìa bằng tiếng Anh, nên có khi dùng `cover` |

Khi dùng `@`, phải có dấu nháy bao quanh. Tên sau `@` là tên file trong [`content/members`](content/members), bỏ đuôi `.md`. Bài viết sẽ tự hiện trong hồ sơ của người đó.

Bài tham khảo: [`content/posts/icit-2025.md`](content/posts/icit-2025.md).

## Đăng thông báo (announcement)

Dùng cho tin ngắn: bài được nhận, seminar, tuyển thành viên.

**[Tạo thông báo mới](https://github.com/akademy-dev/isotopelabs/new/main/content/announcements)**, đặt tên file rồi dán mẫu này vào:

```markdown
---
title: Open seminar on edge AI
date: 2027-01-15
kind: event
pinned: false
---

Time, place, speaker and how to join.
```

| Trường | Bắt buộc | Ý nghĩa |
| --- | --- | --- |
| `title` | Có | Tiêu đề |
| `date` | Có | Ngày đăng thông báo. Ngày diễn ra sự kiện thì ghi trong nội dung |
| `kind` | Có | `news` (tin của lab), `event` (sự kiện) hoặc `recruitment` (tuyển thành viên) |
| `pinned` | Không | `true` để ghim lên đầu. Nhớ đổi lại `false` khi tin đã cũ |

Trang chủ hiện 3 thông báo đầu tiên, tính cả thông báo được ghim.

Thông báo tham khảo: [`content/announcements/taimma-2027-accepted-papers.md`](content/announcements/taimma-2027-accepted-papers.md).

## Cập nhật hồ sơ (profile)

**Đã có hồ sơ:** mở file của bạn trong [`content/members`](content/members) và bấm biểu tượng bút chì. Một số trường đang được tắt bằng dấu `#` ở đầu dòng: xoá dấu `#` và khoảng trắng ngay sau nó, rồi điền thông tin.

**Chưa có hồ sơ:** [tạo file mới](https://github.com/akademy-dev/isotopelabs/new/main/content/members) với tên bạn, ví dụ `nguyen-van-an.md`, rồi dán mẫu này vào:

```markdown
---
name: Nguyen Van An
role: student
title: Student Researcher
email: an@example.com
orcid: 0000-0002-1825-0097
almaMater: [Ho Chi Minh City University of Technology]
degrees: ['Bachelor of Computer Science, 2026']
expertise: [Computer Vision, Edge AI]
skills: [Python, PyTorch]
links:
  github: https://github.com/username
  scholar: https://scholar.google.com/citations?user=ID
---

Two or three sentences about you and what you work on.
```

Chỉ `name` và `role` là bắt buộc. Trường nào chưa có thông tin thì xoá cả dòng, đừng để trống.

| Trường | Ý nghĩa |
| --- | --- |
| `name` | Họ tên |
| `role` | `lead`, `advisor`, `researcher`, `engineer`, `student`, `collaborator` hoặc `alumni` |
| `title` | Chức danh hiển thị, nếu muốn khác tên vai trò |
| `prefix` | Học hàm, học vị trước tên, ví dụ `Dr.` |
| `photo` | Ảnh thật, xem [Thêm ảnh](#thêm-ảnh) |
| `email` | Email công khai |
| `orcid` | Chỉ ghi mã, không ghi cả đường link |
| `almaMater`, `degrees` | Trường đã học và bằng cấp |
| `expertise`, `skills` | Lĩnh vực chuyên môn và kỹ năng |
| `links` | `website`, `github`, `scholar`, `linkedin`. Ghi đầy đủ `https://` |
| `order` | Thứ tự hiển thị, số nhỏ đứng trước. Để quản trị viên của lab điền |

Mỗi người có một nhân vật đồng vị do website tự vẽ. Nếu có `photo`, nhân vật sẽ lật sang ảnh thật khi rê chuột vào.

## Thêm ảnh

Ảnh phải nằm **cùng nhánh** với bài viết. Trong pull request, bấm vào tên nhánh của bạn, mở thư mục ảnh rồi chọn **Add file → Upload files** và commit vào chính nhánh đó. Trước khi ảnh được tải lên, mục kiểm tra sẽ báo đỏ. Đó là điều bình thường.

| Dùng cho | Thư mục | Cách ghi |
| --- | --- | --- |
| Ảnh bìa bài viết | `content/posts/images/` | `cover: ./images/icit-2026-team.jpg` |
| Ảnh trong bài viết | `content/posts/images/` | `![Mô tả ảnh bằng tiếng Anh](./images/icit-2026-talk.jpg)` |
| Ảnh hồ sơ | `content/members/avatars/` | `photo: ./avatars/nguyen-van-an.jpg` |

- Dùng JPG, PNG hoặc WebP, cạnh dài khoảng 2000 px là đủ. Website tự nén và đổi kích thước.
- Tên file ảnh phải khớp từng chữ hoa, chữ thường với tên ghi trong bài.
- Ảnh hồ sơ được cắt vuông từ mép trên, nên chọn ảnh có khuôn mặt ở nửa trên.
- Ảnh chụp bằng điện thoại có thể chứa vị trí GPS. Hãy xoá thông tin này trước khi tải lên.
- Hai ảnh viết ở hai dòng liền nhau sẽ xếp cạnh nhau. Một dòng *in nghiêng* ngay sau ảnh, cách một dòng trống, sẽ thành chú thích.

## Khi kiểm tra báo lỗi

Bấm **Details** cạnh mục kiểm tra màu đỏ để xem lỗi.

| Lỗi | Cách sửa |
| --- | --- |
| `data does not match collection schema` | Một trường bị thiếu hoặc sai. Tên trường được ghi ngay bên dưới dòng lỗi |
| `không có thành viên "@..."` | Tên sau `@` không khớp file nào trong `content/members` |
| `Could not find requested image` | Ảnh chưa được tải lên nhánh này, hoặc sai tên hay đường dẫn |
| `Nested mappings are not allowed` | Giá trị có dấu hai chấm chưa được đặt trong ngoặc kép |
| `Plain value cannot start with reserved character @` | Thiếu dấu nháy quanh `'@ten-file-ho-so'` |

## Nội dung khác

| Thư mục | Nội dung | Trang |
| --- | --- | --- |
| `content/publications` | Nghiên cứu đã công bố | `/research/` |
| `content/honors` | Vinh danh | `/honors/` |
| `content/areas` | Hướng nghiên cứu | Trang chủ |

Sao chép `_template.md` trong thư mục tương ứng rồi điền thông tin. File có tên bắt đầu bằng `_` không hiện trên website. Thư mục `examples/` giữ vài mẫu vinh danh để tham khảo, website không đọc thư mục này.

## Chạy trên máy

Không bắt buộc, nhưng tiện khi muốn xem trước. Cần Node.js 22.23.4 trở lên.

```bash
npm install
npm run dev     # xem thử tại http://localhost:4321
npm run check   # kiểm tra kiểu
npm run build   # build như website thật
```

Mục nào có `sample: true` chỉ hiện khi chạy `npm run dev` hoặc `npm run build:demo`, không lên website thật. Tên các vai trò và nhãn khai báo ở `src/lib/labels.ts`, thông tin chung ở `src/site.ts`.

## Website tự cập nhật thế nào

Pod trên Kubernetes có hai container dùng chung một ổ đĩa:

- `sync` ([docker/sync.sh](docker/sync.sh)) kiểm tra nhánh `main` mỗi 60 giây. Có commit mới thì kéo về, build ra thư mục riêng, rồi đổi symlink sang bản mới.
- `nginx` phục vụ bản mà symlink đang trỏ tới.

Build lỗi thì website giữ nguyên bản đang chạy và thử lại sau 10 phút. Commit đang chạy ghi ở chân trang và ở `/version.json`.

Sửa nội dung, giao diện hay dependency đều không cần deploy lại. Chỉ cần deploy lại khi sửa `Dockerfile`, `docker/` hoặc `deploy/`.

Ai gộp được code vào `main` thì chạy được code trong pod `sync`, nên hãy bật branch protection cho `main`.

## Triển khai lần đầu

1. Push lên `main`. GitHub Actions build image `ghcr.io/akademy-dev/isotopelabs`.
2. Để package này ở chế độ public trong phần Packages của tổ chức trên GitHub, để cluster kéo được image.
3. Áp dụng manifest:

```bash
kubectl apply -k deploy/k8s
kubectl -n isotopelabs rollout status deploy/web
```

Manifest cần `ingressClassName: nginx` và ClusterIssuer `letsencrypt` có sẵn trong cluster. Khi image đổi:

```bash
kubectl -n isotopelabs rollout restart deploy/web
```
