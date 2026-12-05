[README.md](https://github.com/user-attachments/files/35906828/README.md)
# PTITTEST — Hệ thống Thi Trắc Nghiệm Trực Tuyến

> **Bài tập lớn cuối kỳ môn Lập trình Web — Đề tài 2**  
> Ứng dụng Full-stack xây dựng bằng **React 18 (Vite) + Tailwind CSS + Redux Toolkit + Context API + Recharts** kết hợp **Node.js + Express + MongoDB (Mongoose Aggregation Pipeline) + JWT + Bcrypt + Nodemailer SMTP**.

---

## Mục lục
1. [Giới thiệu hệ thống & Tính năng theo 3 vai trò](#1-giới-thiệu-hệ-thống--tính-năng-theo-3-vai-trò)
2. [Kiến trúc & Cấu trúc thư mục dự án](#2-kiến-trúc--cấu-trúc-thư-mục-dự-án)
3. [Hướng dẫn cài đặt & Chạy trên máy cục bộ (Local)](#3-hướng-dẫn-cài-đặt--chạy-trên-máy-cục-bộ-local)
4. [Hướng dẫn chạy Script Seed nạp dữ liệu mẫu](#4-hướng-dẫn-chạy-script-seed-nạp-dữ-liệu-mẫu)
5. [Danh sách Tài khoản Demo & Mã đề thi mẫu](#5-danh-sách-tài-khoản-demo--mã-đề-thi-mẫu)
6. [Hướng dẫn sử dụng Web chi tiết cho từng vai trò](#6-hướng-dẫn-sử-dụng-web-chi-tiết-cho-từng-vai-trò)
7. [Hướng dẫn Triển khai (Deploy) lên Internet & Gắn tên miền](#7-hướng-dẫn-triển-khai-deploy-lên-internet--gắn-tên-miền)

---

## 1. Giới thiệu hệ thống & Tính năng theo 3 vai trò

**PTITTEST** giải quyết trọn vẹn bài toán tổ chức thi trắc nghiệm trực tuyến an toàn, minh bạch cho các cơ sở đào tạo: từ biên soạn ngân hàng câu hỏi (thủ công hoặc nhập hàng loạt Excel/CSV chuẩn UTF-8), tạo đề chọn tay hoặc bốc ngẫu nhiên theo ma trận độ khó, trộn đề riêng từng thí sinh, đồng hồ đếm ngược chuẩn máy chủ chống F5, giám sát rời tab, chấm điểm tuyệt đối tại server cho tới phân tích phổ điểm trực quan bằng **MongoDB Aggregation Pipeline** và khôi phục mật khẩu bằng **mã OTP xác minh email thật**.

### 1.1. Tóm tắt chức năng theo 3 vai trò

| Vai trò | Các chức năng chính |
| :--- | :--- |
| **Thí sinh (`thi_sinh`)** | • Xem danh sách kỳ thi đang mở / sắp mở / đã đóng, lọc theo môn học và tìm kiếm chống rung (debounce) theo tên hoặc mã đề.<br>• Vào thi nhanh bằng **Mã đề** (ví dụ `LTW2026`, `CSDL2026`) ngay từ Trang chủ hoặc trang Kỳ thi.<br>• Làm bài với bảng điều hướng phân màu trực quan: **đã làm (xanh lá)**, **chưa làm (xám)**, **xem lại (vàng có cờ)**, **đang chọn (viền xanh)**.<br>• Hỗ trợ cả câu **1 đáp án đúng (radio)** và **nhiều đáp án đúng (checkbox)**.<br>• Đồng hồ đếm ngược chuẩn giờ máy chủ (**F5 không reset giờ**, hết giờ tự động nộp).<br>• Lưu nháp 2 tầng (**Redux Toolkit + `localStorage`** và đồng bộ tự động lên MongoDB mỗi 3 giây).<br>• Cảnh báo và ghi nhận số lần rời tab trình duyệt (`visibilitychange` & `blur`).<br>• Nộp bài, xem điểm ngay, đối chiếu đáp án chi tiết kèm giải thích và tra cứu lịch sử các lần thi. |
| **Giảng viên (`giang_vien`)** | • Quản lý ngân hàng câu hỏi CRUD theo môn học, 3 mức độ khó (`Dễ`, `Trung bình`, `Khó`) và 2 loại câu hỏi (`1 đáp án`, `nhiều đáp án`).<br>• **Nhập (Import) hàng loạt câu hỏi từ Excel (`.xlsx`, `.xls`) / CSV (UTF-8)** kèm tải file mẫu `.xlsx` chuẩn cột và báo lỗi chi tiết từng dòng.<br>• Tạo/sửa đề thi bằng **2 chế độ**: chọn thủ công từng câu hoặc **bốc ngẫu nhiên theo cơ cấu độ khó** (MongoDB `$sample`).<br>• Cấu hình thời gian làm bài, khung giờ mở/đóng đề, số lần thi tối đa, điểm đạt, bật/tắt trộn câu & trộn đáp án.<br>• Xem **điểm trung bình, tỷ lệ đạt, biểu đồ cột phổ điểm 7 khoảng (Recharts)** và **bảng xếp hạng/bảng điểm** có tìm kiếm, sắp xếp đa cột và phân trang phía server. |
| **Quản trị viên (`admin`)** | • Quản lý tài khoản người dùng: tạo mới, sửa thông tin, phân vai trò (`thi_sinh`, `giang_vien`, `admin`), đặt lại mật khẩu, **khóa/mở khóa tài khoản 1 chạm**, xóa an toàn có kiểm tra ràng buộc dữ liệu.<br>• Quản lý danh mục môn học CRUD kèm số lượng câu hỏi & đề thi của từng môn.<br>• Giám sát tổng quan chỉ số hệ thống, ngân hàng câu hỏi, đề thi và phổ điểm. |
| **Chung (Mọi vai trò)** | • Giao diện nhận diện **PTITTEST** + logo PTIT tương thích tốt cả máy tính và điện thoại (Responsive).<br>• Chế độ **Sáng / Tối (Dark/Light Mode)** lưu lâu dài.<br>• Nút con mắt **Ẩn / Hiện mật khẩu** tích hợp trên toàn bộ biểu mẫu mật khẩu.<br>• **Quên mật khẩu & Đặt lại mật khẩu 2 bước** qua mã OTP 6 chữ số gửi về email thật (băm SHA-256, hạn 10 phút, khóa sau 5 lần nhập sai). |

### 1.2. Điểm nổi bật về kỹ thuật & bảo mật
- **Chống gian lận tại Backend:** Khi trạng thái lượt thi là `dang_lam`, API xóa sạch trường `laDapAnDung` và `giaiThich` trước khi trả về trình duyệt; mọi bài nộp quá hạn hoặc ngoài khung giờ mở/đóng đề đều bị từ chối bằng HTTP `400`.
- **Xác thực & Phân quyền (RBAC):** Mật khẩu băm `bcrypt` qua Mongoose `pre('save')`, JWT mang payload tối giản `{ id, vaiTro }`, kiểm tra quyền ở tầng Middleware trên từng tuyến API (`401`/`403`).
- **Tách bạch quản lý State:** **Context API** cho Đăng nhập (`XacThuc_Context`) & Giao diện Sáng/Tối (`GiaoDienSangToi_Context`); **Redux Toolkit** (`BaiThiDangLam_ReduxStore`) cho phòng thi trực tuyến.
- **4 Custom Hooks tái sử dụng (`client/src/hook/`):** `useLuuTruCucBo_Hook.js`, `useChongRungTimKiem_Hook.js`, `useCanhBaoRoiTab_Hook.js`, `useGoiDuLieu_Hook.js`.

---

## 2. Kiến trúc & Cấu trúc thư mục dự án

```text
04_LTW_CuoiKy/
├── README.md                                        # Tài liệu dự án, hướng dẫn cài đặt & sử dụng
├── .gitignore                                       # Chặn node_modules, .env, dist
├── server/                                          # BACKEND (Node.js + Express + MongoDB)
│   ├── package.json                                 # Khai báo thư viện & lệnh start, dev, seed
│   ├── .env.example                                 # Mẫu biến môi trường (copy thành .env khi chạy)
│   ├── MayChuChinh_Server.js                        # Khởi tạo Express, CORS, gắn 7 router & xử lý lỗi
│   ├── cau_hinh/
│   │   ├── BienMoiTruong_Config.js                  # Đọc cấu hình PORT, MongoDB, JWT, SMTP từ .env
│   │   └── KetNoiCSDL_Config.js                     # Kết nối & đóng kết nối MongoDB an toàn
│   ├── mo_hinh/                                     # 5 Collection MongoDB
│   │   ├── NguoiDung_ModelDB.js                     # Collection nguoidungs (bcrypt, 3 vai trò, OTP hash)
│   │   ├── MonHoc_ModelDB.js                        # Collection monhocs (danh mục môn học)
│   │   ├── CauHoi_ModelDB.js                        # Collection cauhois (lồng danhSachDapAn)
│   │   ├── DeThi_ModelDB.js                         # Collection dethis (tham chiếu CauHoi, khung giờ)
│   │   └── LuotThi_ModelDB.js                       # Collection luotthis (lồng cấu trúc trộn, trả lời, rời tab)
│   ├── xu_ly_logic/
│   │   ├── LoiUngDung_Logic.js                      # Custom Error & wrapper bắt lỗi async
│   │   ├── TaoMaTokenJWT_Logic.js                   # Ký & xác minh JWT
│   │   ├── GuiEmailXacMinh_Logic.js                 # Sinh OTP CSPRNG, băm SHA-256 & gửi mail Nodemailer SMTP
│   │   ├── TronCauHoiVaDapAn_Logic.js               # Thuật toán trộn Fisher-Yates bất biến
│   │   ├── TinhDiemVaChamBai_Logic.js               # Ẩn đáp án khi đang thi & chấm điểm tập trung tại server
│   │   ├── NhapCauHoiExcel_Logic.js                 # Đọc Excel/CSV (UTF-8 BOM) & tạo tệp mẫu .xlsx
│   │   └── ThongKePhoDiem_Aggregation.js            # MongoDB Aggregation Pipeline ($facet/$group/$switch/$lookup)
│   ├── trung_gian/
│   │   ├── XacThucVaPhanQuyen_Middleware.js         # Kiểm tra JWT, chặn tài khoản khóa & phân quyền RBAC
│   │   ├── KiemTraDuLieuDauVao_Middleware.js        # Validation dữ liệu đầu vào & ObjectId
│   │   ├── TaiLenTepExcel_Middleware.js             # Multer memoryStorage lọc .xlsx/.xls/.csv <= 5MB
│   │   └── XuLyLoiTapTrung_Middleware.js            # Bắt 404 & chuẩn hóa lỗi JSON 400/401/403/404/409/500
│   ├── dieu_khien/                                  # 7 Controllers xử lý nghiệp vụ
│   │   ├── XacThuc_Controller.js                    # Đăng ký, đăng nhập, quên/đặt lại MK OTP, hồ sơ, đổi MK
│   │   ├── NguoiDung_Controller.js                  # CRUD người dùng, khóa/mở khóa (Admin)
│   │   ├── MonHoc_Controller.js                     # CRUD môn học kèm thống kê câu hỏi/đề thi
│   │   ├── CauHoi_Controller.js                     # CRUD câu hỏi, thống kê độ khó, import Excel/CSV, tải mẫu
│   │   ├── DeThi_Controller.js                      # CRUD đề thi (thủ công & bốc ngẫu nhiên), tra cứu mã đề
│   │   ├── LuotThi_Controller.js                    # Bắt đầu/khôi phục thi, lưu nháp, rời tab, nộp bài, lịch sử
│   │   └── ThongKe_Controller.js                    # Tổng quan hệ thống, phổ điểm & bảng xếp hạng
│   ├── tuyen_duong/                                 # 7 RESTful Routers (/api/...)
│   │   ├── XacThuc_RouteAPI.js                      # /api/auth
│   │   ├── NguoiDung_RouteAPI.js                    # /api/users
│   │   ├── MonHoc_RouteAPI.js                       # /api/subjects
│   │   ├── CauHoi_RouteAPI.js                       # /api/questions
│   │   ├── DeThi_RouteAPI.js                        # /api/exams
│   │   ├── LuotThi_RouteAPI.js                      # /api/attempts
│   │   └── ThongKe_RouteAPI.js                      # /api/statistics
│   └── du_lieu_mau/
│       └── tao_du_lieu_mau_Seed.js                  # Script seed 8 user, 4 môn, 36 câu hỏi, 4 đề, 12 lượt thi
│
└── client/                                          # FRONTEND (React 18 + Vite + Tailwind + Redux Toolkit)
    ├── package.json / vite.config.js / tailwind.config.js / postcss.config.js / vercel.json
    ├── public/logo-ptit.jpg                         # Logo PTIT hiển thị trên Favicon, Header, Drawer & Footer
    ├── index.html                                   # HTML gốc trỏ tới /src/KhoiDongUngDung_Main.jsx
    └── src/
        ├── KhoiDongUngDung_Main.jsx                 # Bọc Redux Provider + 2 Context Providers + BrowserRouter
        ├── UngDungChinh_App.jsx                     # 15 Routes (Nested Outlet, Dynamic Params, Protected Routes, 404)
        ├── GiaoDienChinh_Style.css                  # Tailwind directives & lớp tiện ích giao diện
        ├── tien_ich/DinhDangDuLieu_Logic.js         # Định dạng ngày giờ VN, thời lượng, nhãn vai trò/lỗi
        ├── ngu_canh/                                # 2 Context API (XacThuc_Context, GiaoDienSangToi_Context)
        ├── kho_redux/                               # Redux Toolkit (KhoLuuTruChinh, BaiThiDangLam)
        ├── hook/                                    # 4 Custom Hooks (useLuuTruCucBo, useChongRungTimKiem, useCanhBaoRoiTab, useGoiDuLieu)
        ├── dich_vu_api/                             # Axios Interceptors (MayKhachAxios_API) + 7 dịch vụ API
        ├── thanh_phan/                              # 25 Component tái sử dụng (*_UIUX.jsx, có nút mắt ẩn/hiện mật khẩu)
        └── trang/                                   # 15 Trang màn hình (gồm TrangQuenMatKhau_UIUX.jsx)
```

---

## 3. Hướng dẫn cài đặt & Chạy trên máy cục bộ (Local)

### 3.1. Yêu cầu môi trường
- **Node.js:** phiên bản `18.x` trở lên (khuyến nghị `20.x` hoặc `22.x`).
- **MongoDB:** MongoDB Community Server chạy cục bộ tại cổng `27017` **hoặc** chuỗi kết nối miễn phí từ [MongoDB Atlas](https://www.mongodb.com/atlas).

### 3.2. Bước 1 — Cài đặt & Cấu hình Backend (`server/`)

Mở cửa sổ Terminal (PowerShell / Bash) thứ nhất tại thư mục gốc dự án:

```powershell
cd server
npm install
```

Tạo file `server/.env` (copy từ `server/.env.example` nếu có, hoặc tạo mới file tên `.env` trong thư mục `server/`) với nội dung sau:

```env
PORT=5000
NODE_ENV=development

# Dùng MongoDB cục bộ hoặc thay bằng chuỗi mongodb+srv://... của MongoDB Atlas
MONGODB_URI=mongodb://127.0.0.1:27017/he_thong_thi_trac_nghiem

# Khóa bí mật ký JWT (đổi sang chuỗi dài ngẫu nhiên khi deploy thật)
JWT_SECRET=khoa_bi_mat_jwt_ptittest_2026_bao_mat_cao
JWT_EXPIRES_IN=7d

# Danh sách domain Frontend được phép gọi CORS (phân tách bằng dấu phẩy)
CLIENT_URLS=http://localhost:5173,http://127.0.0.1:5173

# Biên độ trễ mạng (giây) dành riêng cho luồng tự nộp bài khi đồng hồ về 00:00
THOI_GIAN_AN_HAN_GIAY=5

# (Tùy chọn) Cấu hình SMTP gửi mã OTP thật khi Quên mật khẩu (dùng Gmail App Password 16 ký tự)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
SMTP_FROM=PTITTEST <no-reply@ptittest.vn>
```

> **Lưu ý về tính năng Quên mật khẩu qua Email OTP:**
> - Nếu để trống `SMTP_USER` và `SMTP_PASS` khi chạy `NODE_ENV=development`, hệ thống sẽ **tự động in mã OTP 6 chữ số ra cửa sổ Terminal của Backend** để bạn kiểm thử nhanh.
> - Để gửi **email OTP thật về hộp thư Gmail**: bật **Xác minh 2 bước** trên tài khoản Gmail gửi thư → vào https://myaccount.google.com/apppasswords tạo **Mật khẩu ứng dụng 16 ký tự** → điền email vào `SMTP_USER`, điền 16 ký tự vào `SMTP_PASS`, điền `PTITTEST <email_cua_ban@gmail.com>` vào `SMTP_FROM` rồi khởi động lại Backend.

### 3.3. Bước 2 — Nạp dữ liệu mẫu & Khởi chạy Backend

Nạp dữ liệu mẫu lần đầu (chi tiết xem [Mục 4](#4-hướng-dẫn-chạy-script-seed-nạp-dữ-liệu-mẫu)):
```powershell
npm run seed
```

Khởi chạy máy chủ Backend (cổng `5000`):
```powershell
# Chế độ phát triển (tự khởi động lại khi sửa code)
npm run dev

# Hoặc chạy chế độ thông thường:
npm start
```

Kiểm tra Backend đã hoạt động bằng cách mở trình duyệt tới: **`http://localhost:5000/api/health`** (trả về JSON `thanhCong: true`).

### 3.4. Bước 3 — Cài đặt & Khởi chạy Frontend (`client/`)

Mở một cửa sổ Terminal thứ hai tại thư mục gốc dự án:

```powershell
cd client
npm install
```

Tạo file `client/.env` với nội dung:
```env
# Dùng /api để đi qua Vite proxy sang localhost:5000 (chạy tốt cả máy local lẫn Cloudflare Tunnel)
VITE_API_BASE_URL=/api
```
*(Nếu chạy riêng không qua Vite proxy, có thể đặt `VITE_API_BASE_URL=http://localhost:5000/api`.)*

Khởi chạy giao diện React (Vite, cổng `5173`):
```powershell
npm run dev
```

Mở trình duyệt và truy cập: **`http://localhost:5173`**

### 3.5. (Tùy chọn) Mở link công khai cho máy khác / điện thoại truy cập thử
Khi cả 2 cửa sổ Backend (`5000`) và Frontend (`5173`, có `VITE_API_BASE_URL=/api`) đang chạy, mở cửa sổ Terminal thứ ba và chạy:
```powershell
cloudflared tunnel --url http://localhost:5173
```
Hệ thống sẽ cấp 1 đường link dạng `https://xxxx-xxxx.trycloudflare.com` để mở trên điện thoại hoặc máy khác (CORS & `allowedHosts` của dự án đã hỗ trợ sẵn đuôi `.trycloudflare.com` ở chế độ dev).

---

## 4. Hướng dẫn chạy Script Seed nạp dữ liệu mẫu

Dự án cung cấp sẵn script khởi tạo dữ liệu mẫu tại `server/du_lieu_mau/tao_du_lieu_mau_Seed.js` (khai báo trong `server/package.json` dưới lệnh `npm run seed`).

### 4.1. Cách chạy Script Seed
Đảm bảo **MongoDB đang bật** và `MONGODB_URI` trong `server/.env` chính xác, sau đó chạy trong thư mục `server/`:

```powershell
cd server
npm run seed
```

### 4.2. Script Seed sẽ thực hiện những gì?
1. Kết nối tới MongoDB theo `MONGODB_URI`.
2. **Xóa sạch dữ liệu cũ** trên cả 5 collection (`nguoidungs`, `monhocs`, `cauhois`, `dethis`, `luotthis`) để tránh trùng lặp.
3. Tạo mới bộ dữ liệu liên kết chuẩn chỉnh gồm:
   - **8 tài khoản người dùng** (1 Admin, 2 Giảng viên, 5 Thí sinh — mật khẩu tự động băm bằng `bcrypt`).
   - **4 môn học** (`INT1434` Lập trình Web, `INT1313` Cơ sở dữ liệu, `INT1306` Cấu trúc dữ liệu & Giải thuật, `INT1336` Mạng máy tính).
   - **36 câu hỏi trắc nghiệm** phân bổ đủ 3 mức độ khó (`Dễ`, `Trung bình`, `Khó`) và cả 2 loại (`1 đáp án`, `nhiều đáp án`).
   - **4 đề thi mẫu** phủ đủ cả 3 trạng thái thời gian: **Đang mở** (`LTW2026`, `CSDL2026`), **Sắp mở** (`CTDL2026`) và **Đã đóng** (`LTW2025`).
   - **12 lượt thi đã chấm điểm** (7 lượt cho `LTW2026`, 5 lượt cho `CSDL2026`) trải đều phổ điểm `2.2` → `10.0` kèm số lần rời tab để xem ngay biểu đồ Recharts & bảng xếp hạng.
4. Tự động ngắt kết nối MongoDB và in bảng tổng kết ra Terminal:
   ```text
   ==================== HOÀN TẤT NẠP DỮ LIỆU MẪU ====================
   - Người dùng: 8 tài khoản (Mật khẩu chung: 123456)
     + Admin      : admin@ptit.edu.vn / 123456
     + Giảng viên : giangvien@ptit.edu.vn / 123456
     + Thí sinh   : thisinh@ptit.edu.vn / 123456
   - Môn học    : 4 môn
   - Câu hỏi    : 36 câu hỏi
   - Đề thi     : 4 đề thi (Mã mở: LTW2026, CSDL2026 | Sắp mở: CTDL2026 | Đã đóng: LTW2025)
   - Lượt thi   : 12 lượt thi đã chấm mẫu
   ===================================================================
   ```

> **Cảnh báo:** Lệnh `npm run seed` sẽ **xóa trắng dữ liệu hiện có** trong database cấu hình ở `MONGODB_URI` rồi nạp lại từ đầu. Chỉ chạy khi cài đặt lần đầu hoặc khi cần làm mới dữ liệu sạch trước buổi demo/bảo vệ.

---

## 5. Danh sách Tài khoản Demo & Mã đề thi mẫu

Sau khi chạy `npm run seed`, tất cả tài khoản bên dưới đều dùng chung mật khẩu **`123456`**. Tại trang Đăng nhập (`/dang-nhap`), bạn cũng có thể bấm trực tiếp **3 nút điền nhanh tài khoản Demo** (`Thí sinh` / `Giảng viên` / `Admin`).

### 5.1. Tài khoản Demo cho từng vai trò

| Vai trò | Họ và tên | Email đăng nhập | Mật khẩu | Mã số | Phân hệ truy cập chính |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **Quản trị viên (`admin`)** | Nguyễn Quản Trị | `admin@ptit.edu.vn` | `123456` | `AD001` | Quản lý Người dùng, Môn học, Câu hỏi, Đề thi, Thống kê |
| **Giảng viên 1 (`giang_vien`)** | TS. Trần Minh Khoa | `giangvien@ptit.edu.vn` | `123456` | `GV001` | Ngân hàng câu hỏi, Import Excel/CSV, Quản lý đề thi, Phổ điểm |
| **Giảng viên 2 (`giang_vien`)** | ThS. Lê Thu Hương | `giangvien2@ptit.edu.vn` | `123456` | `GV002` | Ngân hàng câu hỏi, Quản lý đề thi, Phổ điểm |
| **Thí sinh 1 (`thi_sinh`)** | Nguyễn Văn An | `thisinh@ptit.edu.vn` | `123456` | `B22DCCN001` | Vào thi, Làm bài, Xem kết quả & Lịch sử (có sẵn 2 lượt mẫu) |
| **Thí sinh 2 (`thi_sinh`)** | Trần Thị Bình | `thisinh2@ptit.edu.vn` | `123456` | `B22DCCN002` | Đã có bài làm mẫu (điểm cao, phục vụ bảng xếp hạng) |
| **Thí sinh 3 (`thi_sinh`)** | Lê Hoàng Cường | `thisinh3@ptit.edu.vn` | `123456` | `B22DCCN003` | Đã có 2 lượt thi `LTW2026` & 1 lượt `CSDL2026` |
| **Thí sinh 4 (`thi_sinh`)** | Phạm Ngọc Dung | `thisinh4@ptit.edu.vn` | `123456` | `B22DCCN004` | Có ghi nhận rời tab & điểm dưới trung bình để test phổ điểm |
| **Thí sinh 5 (`thi_sinh`)** | Hoàng Minh Đức | `thisinh5@ptit.edu.vn` | `123456` | `B22DCCN005` | Có bài làm mẫu cho cả `LTW2026` và `CSDL2026` |

### 5.2. Mã đề thi mẫu để kiểm thử nhanh

| Mã đề | Tên kỳ thi | Môn học | Trạng thái | Mục đích kiểm thử |
| :--- | :--- | :--- | :--- | :--- |
| **`LTW2026`** | Kiểm tra Giữa kỳ — Lập trình Web Full-stack | Lập trình Web | **Đang mở** (15 phút, 10 câu, tối đa 3 lượt) | Test vào thi bằng mã đề, trộn câu/đáp án, F5 giữ giờ & nháp, cảnh báo rời tab, chấm điểm & phổ điểm (7 bài mẫu) |
| **`CSDL2026`** | Đánh giá kiến thức Cơ sở dữ liệu & MongoDB | Cơ sở dữ liệu | **Đang mở** (20 phút, 9 câu bốc ngẫu nhiên 3-3-3, 2 lượt) | Test câu nhiều đáp án (checkbox), đề bốc ngẫu nhiên theo ma trận độ khó & phổ điểm (5 bài mẫu) |
| **`CTDL2026`** | Thi Cuối kỳ — Cấu trúc dữ liệu và Giải thuật | CTDL & Giải thuật | **Sắp mở** (mở sau 5 ngày) | Kiểm thử server chặn vào thi trước giờ mở đề (`400 KY_THI_CHUA_MO`) |
| **`LTW2025`** | Đề ôn tập Lập trình Web (Học kỳ trước) | Lập trình Web | **Đã đóng** (đã đóng 2 ngày trước) | Kiểm thử server chặn vào thi & chặn nộp bài quá hạn (`400 KY_THI_DA_DONG`) |

---

## 6. Hướng dẫn sử dụng Web chi tiết cho từng vai trò

### 6.1. Thao tác chung cho mọi người dùng
- **Trang chủ (`/`):**
  - Dùng **Thanh môn học nhanh** ngay dưới Header để lọc nhanh các kỳ thi đang mở theo môn.
  - Dùng ô **Vào thi nhanh bằng Mã đề** bên phải Hero Banner để nhập thẳng `LTW2026` hoặc `CSDL2026`.
  - Bấm biểu tượng **Mặt trăng / Mặt trời** trên thanh Header để chuyển đổi chế độ **Tối / Sáng** (tự động lưu trạng thái).
- **Đăng nhập (`/dang-nhap`) & Đăng ký (`/dang-ky`):**
  - Có thể bấm **1 trong 3 nút điền nhanh Demo** (`Thí sinh`, `Giảng viên`, `Admin`) hoặc tự đăng ký tài khoản thí sinh mới bằng email thật.
  - Bấm biểu tượng **con mắt** ở góc phải ô mật khẩu để xem/ẩn ký tự đang gõ.
- **Quên mật khẩu (`/quen-mat-khau`):**
  1. Từ trang Đăng nhập, bấm **Quên mật khẩu?**.
  2. **Bước 1:** Nhập email tài khoản đã đăng ký → bấm **Gửi mã xác minh OTP**.
  3. **Bước 2:** Lấy mã OTP 6 chữ số từ hộp thư Gmail *(hoặc cửa sổ Terminal của Server nếu chạy local chưa cấu hình SMTP)*, nhập mã OTP + Mật khẩu mới → bấm **Xác nhận đặt lại mật khẩu** (sau khi thành công hệ thống tự chuyển về trang Đăng nhập).
- **Hồ sơ cá nhân (`/ho-so`):** Cập nhật Họ tên, Mã số sinh viên/giảng viên hoặc Đổi mật khẩu (yêu cầu nhập đúng mật khẩu hiện tại).

---

### 6.2. Hướng dẫn cho Thí sinh (`thisinh@ptit.edu.vn` / `123456`)
1. **Tìm và vào thi:**
   - Sau khi đăng nhập, vào mục **Kỳ thi (`/ky-thi`)** (hoặc ngay tại **Trang chủ**): tìm kiếm theo tên/mã đề, lọc môn học, hoặc nhập mã đề `LTW2026` / `CSDL2026` rồi bấm **Vào làm bài**.
2. **Thao tác trong Phòng thi trực tuyến (`/lam-bai-thi/:luotThiId`):**
   - **Trả lời câu hỏi:** Tích chọn 1 phương án (câu radio) hoặc nhiều phương án (câu checkbox).
   - **Đánh dấu xem lại:** Bấm nút **Đánh dấu xem lại** ở đầu câu hỏi để gắn cờ vàng, tiện rà soát trước khi nộp.
   - **Bảng điều hướng câu hỏi (cột phải):** Nhìn màu sắc biết ngay câu nào đã làm (xanh lá), chưa làm (xám), xem lại (vàng) và bấm thẳng số câu để nhảy nhanh.
   - **Lưu nháp & Chống F5:** Mọi lựa chọn được lưu tức thì vào Redux + `localStorage` và đồng bộ lên server mỗi 3 giây. Bạn có thể thử bấm **F5 (Tải lại trang)** — đồng hồ vẫn đếm tiếp đúng giờ máy chủ và các đáp án đã chọn vẫn giữ nguyên.
   - **Giám sát rời tab:** Nếu chuyển sang tab khác hoặc mở cửa sổ ứng dụng khác, hệ thống sẽ hiện hộp thoại cảnh báo và ghi nhận số lần rời tab lên server.
3. **Nộp bài & Xem kết quả:**
   - Bấm **Nộp bài thi** → xác nhận trong hộp thoại (hoặc khi đồng hồ về `00:00`, hệ thống tự động nộp).
   - Xem ngay điểm số (thang 10), trạng thái **Đạt / Chưa đạt**, số câu đúng, số lần rời tab và đối chiếu chi tiết từng câu kèm phần **Giải thích** tại `/ket-qua/:luotThiId`.
   - Truy cập **Lịch sử thi (`/lich-su-thi`)** để xem toàn bộ các bài đã thi hoặc bấm **Tiếp tục làm bài** nếu còn lượt thi dang dở còn thời hạn.

---

### 6.3. Hướng dẫn cho Giảng viên (`giangvien@ptit.edu.vn` / `123456`)
1. **Quản lý Ngân hàng Câu hỏi (`/giang-vien/cau-hoi`):**
   - Lọc câu hỏi theo Môn học, Độ khó (`Dễ` / `Trung bình` / `Khó`), Loại câu hỏi và ô tìm kiếm từ khóa.
   - Bấm **+ Thêm câu hỏi** để soạn thủ công (hỗ trợ động từ 2 đến 6 phương án, chọn 1 hoặc nhiều đáp án đúng, nhập giải thích và điểm).
   - **Nhập hàng loạt từ Excel / CSV:**
     1. Bấm nút **Nhập Excel/CSV** → bấm **Tải tệp mẫu .xlsx** để lấy file đúng chuẩn cột (`noi_dung`, `loai_cau_hoi`, `do_kho`, `dap_an_a`..`dap_an_d`, `dap_an_dung`, `giai_thich`, `diem`).
     2. Chọn **Môn học**, tải tệp `.xlsx`, `.xls` hoặc `.csv` (UTF-8) lên rồi bấm **Bắt đầu nhập**.
     3. Hệ thống sẽ thêm tất cả các dòng hợp lệ vào ngân hàng và liệt kê rõ từng số dòng bị lỗi (nếu có) để giảng viên chỉnh sửa lại.
2. **Quản lý & Tạo Đề thi (`/giang-vien/de-thi`):**
   - Bấm **+ Tạo đề thi mới**, chọn Môn học, điền Tiêu đề, Mã đề (hoặc để trống cho hệ thống tự sinh), Thời gian làm bài, Số lượt thi tối đa, Điểm đạt và Khung giờ Mở/Đóng đề.
   - Chọn 1 trong 2 chế độ sinh đề:
     - **Chọn thủ công:** Tìm và tích chọn trực tiếp từng câu hỏi từ ngân hàng của môn đó.
     - **Bốc ngẫu nhiên theo độ khó:** Nhập số câu `Dễ`, `Trung bình`, `Khó` (hệ thống hiển thị sẵn số câu hiện có của từng mức và tự dùng MongoDB `$sample` bốc đề).
   - Bật/tắt tùy chọn **Trộn thứ tự câu hỏi**, **Trộn thứ tự đáp án**, **Cho phép xem đáp án sau khi nộp** → bấm **Lưu đề thi**.
3. **Xem Thống kê Phổ điểm & Bảng xếp hạng (`/giang-vien/de-thi/:deThiId/thong-ke`):**
   - Tại trang Quản lý đề thi, bấm nút **Thống kê** ở bất kỳ đề nào (thử ngay với `LTW2026` hoặc `CSDL2026`).
   - Quan sát 4 thẻ KPI (Tổng lượt nộp, Điểm trung bình, Tỷ lệ đạt, Điểm cao nhất / thấp nhất), **Biểu đồ cột phổ điểm 7 khoảng (Recharts)** và **Bảng xếp hạng thí sinh** (có ô tìm kiếm thí sinh, sắp xếp theo Điểm / Thời gian làm / Số lần rời tab, phân trang server và nút **Xem bài** để kiểm tra chi tiết từng câu làm của thí sinh).

---

### 6.4. Hướng dẫn cho Quản trị viên (`admin@ptit.edu.vn` / `123456`)
1. **Quản lý Tài khoản Người dùng (`/admin/nguoi-dung`):**
   - Tìm kiếm người dùng theo tên, email, mã số; lọc theo Vai trò và Trạng thái (`Hoạt động` / `Bị khóa`).
   - Bấm **+ Tạo người dùng** để cấp tài khoản mới cho Thí sinh, Giảng viên hoặc Admin.
   - Bấm **Sửa** để đổi vai trò hoặc đặt lại mật khẩu mới cho người dùng.
   - Bấm nút **Khóa / Mở khóa** để vô hiệu hóa hoặc khôi phục quyền truy cập tài khoản ngay lập tức (tài khoản bị khóa sẽ bị chặn ở cả bước Đăng nhập lẫn mọi API đang giữ token cũ).
2. **Quản lý Danh mục Môn học (`/admin/mon-hoc`):**
   - Thêm mới, chỉnh sửa hoặc xóa môn học (`Mã môn`, `Tên môn`, `Số tín chỉ`, `Mô tả`) và theo dõi số lượng câu hỏi / đề thi gắn với từng môn.
3. **Giám sát toàn hệ thống:** Tài khoản `admin` có toàn quyền truy cập cả phân hệ **Ngân hàng câu hỏi**, **Quản lý đề thi** và **Thống kê phổ điểm** trên thanh menu trái.

---

## 7. Hướng dẫn Triển khai (Deploy) lên Internet & Gắn tên miền

Kiến trúc triển khai thực tế miễn phí, chạy HTTPS đầy đủ:
```text
Người dùng (Trình duyệt)
   ├── https://tenmien.com       ──▶ Vercel (Frontend React/Vite SPA)
   └── https://api.tenmien.com   ──▶ Render (Backend Node.js/Express REST API)
                                        └──▶ MongoDB Atlas (Cloud Database)
```

### 7.1. Tạo cơ sở dữ liệu Cloud trên MongoDB Atlas
1. Truy cập [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas) → tạo Cluster miễn phí gói **M0 Free** (chọn vùng **Singapore `ap-southeast-1`**).
2. Vào **Security → Database Access** tạo User có quyền `Read and write to any database`.
3. Vào **Security → Network Access** thêm IP `0.0.0.0/0` để Render kết nối được.
4. Bấm **Connect → Drivers (Node.js)** lấy chuỗi `mongodb+srv://...` và chèn tên DB `/he_thong_thi_trac_nghiem` trước dấu `?`.
5. Dán tạm chuỗi này vào `server/.env` trên máy local rồi chạy `npm run seed` để nạp sẵn dữ liệu mẫu lên Atlas.

### 7.2. Deploy Backend (`server/`) lên Render
1. Đẩy code lên GitHub → vào [https://render.com](https://render.com) → chọn **New + → Web Service** kết nối repo.
2. Cấu hình:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. Thêm các biến môi trường tại mục **Environment Variables**:
   - `NODE_ENV` = `production`
   - `MONGODB_URI` = chuỗi MongoDB Atlas ở bước 7.1
   - `JWT_SECRET` = chuỗi bí mật ngẫu nhiên dài >= 32 ký tự
   - `JWT_EXPIRES_IN` = `7d`
   - `CLIENT_URLS` = domain Vercel / tên miền chính của Frontend (không có `/` ở cuối)
   - `THOI_GIAN_AN_HAN_GIAY` = `5`
   - `SMTP_HOST` = `smtp.gmail.com`, `SMTP_PORT` = `587`, `SMTP_USER`, `SMTP_PASS` (App Password 16 ký tự), `SMTP_FROM` = `PTITTEST <email_cua_ban@gmail.com>`
4. Sau khi trạng thái chuyển **Live**, kiểm tra tại `https://<ten-service>.onrender.com/api/health`.

### 7.3. Deploy Frontend (`client/`) lên Vercel
1. Vào [https://vercel.com](https://vercel.com) → **Add New... → Project** → chọn cùng repo GitHub.
2. Cấu hình: **Framework Preset** = `Vite`, **Root Directory** = `client`, **Build Command** = `npm run build`, **Output Directory** = `dist`.
3. Thêm biến môi trường: `VITE_API_BASE_URL` = `https://<ten-service>.onrender.com/api`.
4. Bấm **Deploy** (`client/vercel.json` đã cấu hình sẵn `rewrites` về `/index.html` chống lỗi 404 khi F5 trên route động). Sau đó quay lại Render bổ sung domain Vercel vừa nhận vào biến `CLIENT_URLS` và lưu lại.

### 7.4. Gắn tên miền riêng & HTTPS (Tùy chọn)
- **Frontend (Vercel → Settings → Domains):** trỏ bản ghi DNS `A` (`@` → `76.76.21.21`) và `CNAME` (`www` → `cname.vercel-dns.com`).
- **Backend (Render → Settings → Custom Domains):** trỏ bản ghi `CNAME` (`api` → `<ten-service>.onrender.com`).
- Cả Vercel và Render đều tự cấp chứng chỉ SSL/HTTPS miễn phí (Let's Encrypt). Cuối cùng cập nhật lại `CLIENT_URLS` trên Render và `VITE_API_BASE_URL` trên Vercel về tên miền riêng rồi Redeploy.
