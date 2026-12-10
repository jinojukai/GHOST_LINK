# GHOST LINK

GHOST LINK là cổng trung gian tạo và mở VuotNhanh Quick Link cho các nút tải game của GHOST HUB.

## Các tệp

- `index.html`: giao diện Gateway.
- `assets/style.css`: giao diện responsive.
- `assets/config.js`: cấu hình VuotNhanh Quick Link.
- `assets/app.js`: tạo link và xử lý trang trung gian.

## Bật GitHub Pages

Vào **Settings → Pages**:
1. Chọn **Deploy from a branch**.
2. Chọn branch `main`.
3. Chọn thư mục `/ (root)`.
4. Lưu và chờ GitHub Pages xuất bản.

URL dự kiến: https://jinojukai.github.io/GHOST_LINK/

## Cách dùng

### Tạo Quick Link
Mở trang Gateway không có tham số URL, nhập URL tải game HTTPS rồi chọn **TẠO QUICK LINK**. Sao chép kết quả và có thể thử mở.

### Trang trung gian
GHOST HUB chuyển đến:

`https://jinojukai.github.io/GHOST_LINK/?url=<URL_HTTPS>`

Trang sẽ hiển thị URL đích để người dùng kiểm tra. Khi người dùng nhấn **TIẾP TỤC ĐẾN VUOTNHANH**, trang tạo địa chỉ theo định dạng Quick Link mà VuotNhanh cung cấp.

## Gắn với GHOST HUB

Các nút tải game trong thẻ game và cửa sổ xem trước của GHOST HUB đã được cập nhật để đi qua GHOST LINK. Lobby, Library, tìm kiếm và bộ lọc không bị thay đổi.

Chỉ URL HTTPS hợp lệ mới được đưa qua Gateway. Hãy dùng các URL tải game mà bạn có quyền chia sẻ và kiểm tra nguồn tải trước khi công khai.

## Giới hạn hiện tại

- Đây là phiên bản frontend tĩnh, chưa có webhook/callback server-side.
- Chưa xác minh được trạng thái vượt link; giao diện không tự tuyên bố người dùng đã vượt thành công.
- Không ghi nhận doanh thu và không cộng tiền vào ví.
- Mã Quick Link được hiển thị trong URL phía trình duyệt theo đúng định dạng Quick Link do VuotNhanh cung cấp. Nếu VuotNhanh xác nhận đây là bí mật truy cập thay vì mã công khai, cần thay bằng cơ chế server-side.
