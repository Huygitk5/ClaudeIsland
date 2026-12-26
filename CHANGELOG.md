# Nhật ký thay đổi

## 0.7.0

- **Làm nền desktop:** đảo nằm sau các icon trên màn hình chính, kèm một bảng tổng kết giờ, thời tiết và mức dùng. Bật trong Cài đặt → Hiển thị hoặc menu icon khay. Máy quay tự lùi để thấy trọn đảo. Cần Windows 11 bản 24H2 trở lên.
- Nền tương tác được: bấm vào từng ô của bảng để mở dự báo và biểu đồ, rê chuột vào robot thì nó nhìn theo, vẫy tay và nói. Bấm vào icon vẫn là bấm icon như thường.
- Nền vẫn chuyển động khi mở app, và tự dựng lại theo đảo mới khi bạn đóng app. Desktop bị che thì ngừng vẽ, bị che quá 3 phút thì gỡ cảnh 3D và chỉ giữ một tấm ảnh, app còn khoảng 15–20 MB.
- **Mã nguồn được sắp xếp lại:** định dạng thống nhất, kho món chia theo loại, các file dài tách theo việc, tên file bằng tiếng Anh. Đảo và giao diện giữ nguyên.
- Mục **Tìm món** xếp các món cùng loại liền nhau.
- Bài kiểm tra tự động nằm trong repo; `build.cmd` tự đóng gói lại khi `web-src/` đã đổi.

## 0.6.0

- **Đỡ tốn card đồ họa:** khi bạn dùng app khác, đảo chỉ vẽ 12 hình mỗi giây. Bấm vào hoặc rê chuột qua đảo thì mượt lại ngay.
- **Nhẹ máy khi dùng pin:** tự chuyển sang đồ họa nhẹ, cắm sạc là về mức đã chọn. Tắt được trong Cài đặt → Hiển thị.
- **Mức dùng:** mục mới trong Cài đặt, hoặc bấm dòng "Số liệu lúc…" ở góc dưới. Có dự đoán lúc hết quota, biểu đồ 24 giờ và 7 ngày.
- **Xuất, nhập đảo ra file** trong Cài đặt → Hệ thống. Nhập đảo mới thì đảo đang có được tự lưu lại.
- **Icon khay có vạch mức dùng:** xanh, vàng khi đã dùng từ 75%, đỏ từ 90%.
- File lưu đảo bị hỏng thì app tự lấy bản liền trước.

## 0.5.0

- **Bảng xây dựng chuyển sang bên trái:** một cột danh mục hẹp, bấm danh mục nào thì các món của danh mục đó mở ra bên cạnh, bấm lại thì thu gọn. Đảo tự dời sang phần trống nên không bị bảng che.
- **Cài đặt gọn lại:** chia mục bên trái, nội dung bên phải như Claude Usage Tray. Chỗ hiện số liệu và Địa điểm cũng nằm chung trong bảng này.
- **Góc phải trên chỉ còn ba nút:** cài đặt, thu nhỏ, đóng. Toàn màn hình (`F11`), ẩn bảng (`H`) và về góc ban đầu (phím `Home`, mới) nằm trong Cài đặt → Hiển thị.
- **Ô giờ và thời tiết nhỏ lại;** địa chỉ dài được rút gọn thay vì kéo rộng ô.
- **Bớt tốn bộ nhớ:** bỏ một bộ đệm khung hình bị cấp phát thừa, dùng định dạng màu gọn hơn, và trả bộ đệm lại cho máy khi ẩn đảo.
- **Lăn chuột phóng vào đúng chỗ con trỏ đang chỉ** thay vì luôn vào giữa đảo. Thu nhỏ dần thì đảo trở lại giữa.
- Sửa: nhãn số liệu đè lên bảng dự báo; thanh sửa món tràn mép ở cửa sổ nhỏ; cảnh tự trôi khi để yên sau khi phóng gần; lăn chuột ở mép trên cửa sổ không ăn; đảo không mở lại được sau khi chương trình khác đóng cửa sổ.
- **Khởi động cùng Windows** giờ chỉ nằm ở khay, không bật cửa sổ đảo lên. Bấm icon khay để mở.
- Đóng bảng dự báo thì đồng hồ và trời về lại hiện tại. Thời tiết xem thử tự hết khi ẩn đảo hoặc mở lại app.

## 0.4.0

- **Toàn màn hình:** phím `F11` hoặc nút ở góc phải trên, che cả taskbar. `Esc` hoặc `F11` để thoát; app nhớ chế độ này cho lần mở sau.
- **Tự chọn chỗ hiện số liệu:** hải đăng, hồ, tàu, robot không còn gắn sẵn loại nào. Mỗi chỗ chọn được phiên 5 giờ, quota tuần, giờ đặt lại hoặc trạng thái Claude; món nào bạn đặt cũng gắn được. Lần đầu mở bản này, đảo sẽ hỏi bạn muốn xem ở đâu.
- **12 mẫu đảo** để chọn rồi xây tiếp, và **Đảo của tôi** lưu tới 8 bản. Đảo đang có được tự lưu trước khi đổi mẫu.
- **Thêm 213 món, tổng cộng 321.** Nhóm mới: Phố và xe, Vui chơi, Lễ hội, Nhân vật, Bảng số liệu. Có ô tìm món, gõ không dấu cũng được.
- **Dễ thao tác hơn:**
  - Kéo món nhà cao không còn nhảy chỗ; chỗ không đặt được hiện đỏ và nói lý do.
  - Thêm Làm lại (`Ctrl+Y`), một lần hoàn tác bỏ được cả hàng rào vừa kéo.
  - Xoay, đổi kiểu, đổi cỡ được trước khi đặt. Xóa nhanh bằng cách quét chuột. Giữ `Shift` để đặt chồng.
  - Phím mũi tên dời góc nhìn hoặc dịch món đang chọn. Chuột phải để thôi đặt. Bảng xây dựng thu gọn được. Phóng lại gần hơn.
  - Phím tắt không còn bị liệt sau khi bấm công tắc trong Cài đặt.
- Tuyết và tường trắng không còn cháy sáng ban ngày.
- Nếu app phản hồi chậm lúc mở, trang không ghi đè đảo đã lưu nữa.

## 0.3.1

- Khi đang xây, giữ chuột phải và kéo để xoay đảo đủ 360° trong một lần, bám sát tay; xoay được cả khi đang giữ chuột trái để vẽ.

## 0.3.0

- App độc lập hoàn toàn: bỏ bảng cũ, thanh taskbar, linh vật và phần đọc số liệu của app khác.
- Mọi cài đặt nằm trong bảng của đảo, kể cả nguồn số liệu, chu kỳ cập nhật, sessionKey và tình trạng.
- Sửa lỗi cảnh đứng khi mở lại app sau khi dọn hết đồ trên đảo.
- Icon khay dùng icon của đảo, chuột phải ra menu gọn.

## 0.2.1

- Thêm nhóm **Nước** trong Địa hình: đào hồ, kéo suối và thác, dựng nhanh hồ trên núi có thác, rút nước.
- Vịt, thuyền, hoa sen, cầu đặt được trên hồ.

## 0.2.0

- Xoay đảo đủ 360°, nhìn từ trên xuống, dời góc nhìn bằng chuột phải; nút về góc ban đầu.
- Chế độ **Xây dựng đảo** gộp tất cả vào một chỗ: vẽ địa hình (nâng, hạ, tạo bậc, làm phẳng, làm mượt), sơn 9 loại nền, và kho 108 món có hình đại diện.
- Mọi thứ trên đảo đều chọn, dời, xoay, đổi cỡ, đổi kiểu, nhân bản, xóa được, trừ hải đăng, hồ và bến tàu.
- Bỏ phần nhận quà và giới hạn số lượng.
- Vị trí chi tiết tới tên đường và phường.
- Icon riêng cho app.

## 0.1.1

- Quota hiển thị phần **đã dùng** thay cho phần còn lại.
- Tự lấy vị trí hiện tại cho thời tiết và giờ; hiện tên nơi ở ô góc trái trên. Vẫn chọn tay được.

## 0.1.0

- Thêm hòn đảo 3D: giờ, mặt trời, trăng, thời tiết thật; hải đăng, hồ, tàu và robot theo mức dùng Claude.
- Thêm trồng cây, xây nhà, quà mỗi ngày theo thời tiết.
