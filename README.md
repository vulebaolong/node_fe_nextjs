zip -r source.zip . \
  -x "node_modules/*" \
     ".next/*" \
     "dist/*" \
     "build/*" \
     ".git/*" \
     ".DS_Store" \
     ".env" \
     ".env*" \
     ".env.prod" \
     ".idea" \
     "*.log"
## API phía client

Luồng gọi API: component → hook TanStack Query (`src/api/tantask`) → service
(`src/api/services`) → Axios (`src/api/core.api.ts`) → backend.

Cấu hình `NEXT_PUBLIC_BASE_DOMAIN_BE` là origin backend; Axios tự thêm `/api/`.
Các request gửi cookie bằng `withCredentials: true`. Backend cần cho phép CORS
với origin frontend và `credentials: true`, đồng thời cấu hình domain, SameSite
và Secure của cookie phù hợp môi trường chạy.

Axios refresh token qua `POST auth/refresh-token` khi nhận 403, dùng chung một
request refresh cho các request đồng thời và chỉ thử lại mỗi request một lần.
Đăng xuất gọi `POST auth/logout` để backend xóa cookie HttpOnly. Callback Google
kiểm tra phiên qua API lấy thông tin người dùng.
