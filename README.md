# IsotopeLabs

Website của IsotopeLabs, lab nghiên cứu AI trực thuộc [Mikademy](https://mikademy.vn): <https://isotopelabs.mikademy.vn>

## Thêm nội dung

Mỗi mục là một file Markdown trong `content/`. Sao chép `_mau.md` trong thư mục tương ứng rồi điền thông tin.

| Thư mục | Nội dung | Trang |
| --- | --- | --- |
| `content/members` | Hồ sơ thành viên | `/thanh-vien/` |
| `content/publications` | Nghiên cứu đã công bố | `/nghien-cuu/` |
| `content/posts` | Bài viết | `/bai-viet/` |
| `content/announcements` | Thông báo | `/thong-bao/` |
| `content/honors` | Vinh danh | `/vinh-danh/` |
| `content/areas` | Hướng nghiên cứu | Trang chủ |

- Tên file (không dấu, nối bằng gạch ngang) là địa chỉ trang.
- Trong `authors` và `recipients`, `@ten-file` trỏ tới hồ sơ thành viên. Tác giả ngoài lab thì ghi tên đầy đủ.
- File có `sample: true` là nội dung minh hoạ: chỉ hiện khi chạy `npm run dev`, không lên website thật. Xoá các file `mau-*.md` khi đã có nội dung thật.
- Vai trò và các nhãn khác khai báo ở `src/lib/labels.ts`, thông tin chung ở `src/site.ts`.

## Chạy trên máy

Cần Node.js 22.23.4 trở lên.

```bash
npm install
npm run dev         # http://localhost:4321, có nội dung mẫu
npm run check       # kiểm tra kiểu
npm run build       # bản như website thật
npm run build:demo  # bản có nội dung mẫu
```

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
