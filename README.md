# CPC — Coding Practice Challenge

Demo frontend cho nền tảng luyện tập và thi đấu lập trình C/C++.

## Chức năng hiện có trong demo

- Dashboard học tập
- Danh sách bài tập, tìm kiếm và lọc độ khó
- Trang chi tiết bài tập với editor dạng textarea
- Mô phỏng Run / Submit (chưa biên dịch code thật)
- Cuộc thi, tiến độ học tập và bảng xếp hạng
- Responsive cho màn hình nhỏ

## Yêu cầu

- Node.js 18+

## Chạy local

```bash
npm install
npm run dev
```

Mở URL Vite in ra trong terminal (thường là http://localhost:5173).

## Build production

```bash
npm run build
npm run preview
```

## Đưa lên GitHub

1. Tạo repository mới trên GitHub, ví dụ `cpc-programming-challenge`.
2. Giải nén project này.
3. Mở terminal tại thư mục project và chạy:

```bash
git init
git add .
git commit -m "Initial CPC frontend demo"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/cpc-programming-challenge.git
git push -u origin main
```

Thay `YOUR_USERNAME` bằng username GitHub của bạn.

## Deploy demo bằng GitHub Pages

Với Vite, cần đặt `base` trong `vite.config.js` thành tên repository, ví dụ:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/cpc-programming-challenge/',
})
```

Sau đó build và cấu hình GitHub Actions để publish thư mục `dist`.

## Việc cần làm để thành sản phẩm thật

Bản này là frontend prototype. Các số liệu, tài khoản, contest và kết quả Run/Submit hiện là dữ liệu demo.

Cần bổ sung:
- Backend Node.js/Express và PostgreSQL
- Đăng nhập thật, hash mật khẩu, phân quyền
- API bài tập, submissions, contests, leaderboard
- Monaco Editor (hiện dùng textarea để giữ demo nhẹ)
- Judge0 hoặc Judge Engine riêng để biên dịch và chấm C/C++
- Hàng đợi xử lý submission
- Sandbox an toàn, giới hạn CPU/RAM/thời gian, tắt network trong container
- Test cases ẩn phải chỉ được truy cập từ Judge service

**Cảnh báo bảo mật:** Không bao giờ chạy mã nguồn do người dùng gửi trực tiếp bằng `exec`/shell trên backend chính. Không đưa API key bí mật vào frontend hoặc repository công khai.
