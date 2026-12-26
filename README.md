# Claude Island

Một hòn đảo 3D trên desktop Windows: trời trên đảo theo giờ và thời tiết thật ở chỗ bạn, và bạn tự chọn chỗ nào trên đảo cho biết mức dùng Claude.

## Chạy

1. Nhấp đúp `build.cmd`. Script dùng `csc.exe` có sẵn của Windows, không cần cài thêm gì, kết quả nằm trong `app\`.
2. Đảo tự lấy vị trí hiện tại. Nếu Windows đang tắt định vị thì ước lượng theo mạng; muốn chính xác, bật Settings → Privacy & security → Location và mục cho desktop app. Vào Cài đặt → **Địa điểm** để chọn thành phố khác.

Cần Microsoft Edge WebView2 Runtime (Windows 11 có sẵn).

## Đọc hòn đảo

| Trên đảo | Ý nghĩa |
| --- | --- |
| Bầu trời, mặt trời, trăng, mưa, gió, tuyết | Giờ và thời tiết thật ở vị trí hiện tại, hoặc thành phố bạn chọn |
| Robot | Gõ máy khi Claude Code đang chạy, câu cá khi rảnh, ngủ khi hết quota phiên |

### Chọn chỗ hiện số liệu

Vào Cài đặt → **Chỗ hiện số liệu**. Hải đăng, hồ, tàu và robot đều chọn được một trong các loại: phiên 5 giờ, quota tuần, giờ đặt lại phiên, giờ đặt lại tuần, Claude đang làm gì, hoặc không hiện.

- Hải đăng tối dần, hồ cạn dần, tàu tiến gần bến theo mức còn lại của loại bạn chọn. Còn từ 10% trở xuống thì hải đăng nhấp nháy.
- Muốn gắn lên món khác: vào Xây dựng đảo, bấm chọn món rồi chọn số liệu trên thanh công cụ. Nhóm **Bảng số liệu** có cột pin, nhiệt kế, đồng hồ cát, cờ, bảng gỗ và tháp đèn tự đầy vơi theo mức thật.

## Thao tác

- Kéo chuột để xoay, lăn chuột để phóng vào chỗ con trỏ đang chỉ. Bấm vào hải đăng, hồ, tàu, robot để xem số.
- Bấm ô thời tiết: dự báo và thanh tua thời gian. Đóng bảng là về lại hiện tại.
- `F11` bật/tắt toàn màn hình, `Esc` để thoát.
- Chuột phải kéo hoặc phím mũi tên để dời góc nhìn. Phím `Home` đưa về góc ban đầu.
- **Xây dựng đảo** (phím `B`): cột danh mục nằm bên trái. Bấm một danh mục để mở các món bên trong, bấm lại để thu gọn và nhìn trọn đảo; món đang cầm vẫn đặt tiếp được.
  - *Mẫu đảo:* chọn một trong 12 mẫu rồi xây tiếp. Đảo đang có được tự lưu vào **Đảo của tôi**, nơi bạn lưu thêm được 8 bản.
  - *Địa hình:* giữ chuột trái để vẽ, giữ chuột phải và kéo để xoay đảo 360° (kể cả khi đang giữ chuột trái), `[` `]` đổi cỡ cọ. Vẽ ra tới biển để mở rộng đảo hoặc tạo đảo mới. Đất quanh hải đăng, hồ và bến tàu được giữ nguyên.
  - *Nước:* **Hồ nước** giữ và kéo để đào. **Suối, thác** kéo từ hồ hoặc chỗ cao xuống thấp, bấm một cái thì nước tự tìm đường; chỗ dốc thành thác, cỡ cọ là bề rộng. **Hồ và thác mẫu** dựng sẵn bằng một cú bấm. **Rút nước** để xóa. Hồ gốc cạnh hải đăng luôn được giữ.
  - *Đặt đồ:* chọn danh mục, hoặc bấm **Tìm món** để gõ tên, chọn hình rồi bấm lên đảo; `R` `E` `V` `+` `-` chỉnh trước khi đặt, giữ `Shift` để đặt chồng, chuột phải để thôi. Rào, tường, đường đá: giữ và kéo để đặt thành hàng.
  - *Sửa đồ:* bấm vào vật rồi kéo để dời; `R` `E` xoay, `+` `-` đổi cỡ, `V` đổi kiểu, `D` nhân bản, `Delete` xóa, `PageUp` `PageDown` nâng hạ, phím mũi tên dịch từng chút. **Xóa nhanh:** quét chuột qua các món.
  - `Ctrl+Z` hoàn tác, `Ctrl+Y` làm lại, `H` đóng hoặc mở cột món. Nút thùng rác (**Dọn đảo**) để dọn đồ hoặc về đảo ban đầu.
- Số quota trên bảng là phần **đã dùng**.
- **Mức dùng:** bấm dòng "Số liệu lúc…" ở góc phải dưới, hoặc Cài đặt → **Mức dùng**. Có dự đoán lúc hết quota (theo tốc độ 90 phút gần nhất với phiên, 2 ngày gần nhất với tuần), biểu đồ 24 giờ và 7 ngày. App chỉ ghi được lúc đang chạy.
- **Làm nền desktop:** Cài đặt → **Hiển thị**, hoặc chuột phải vào icon khay. Đảo nằm sau các icon trên màn hình chính, kèm một bảng tổng kết giờ, thời tiết và mức dùng. Bấm vào từng ô để xem dự báo, biểu đồ phiên và tuần; hai nút bên phải để làm mới số liệu và mở đảo. Rê chuột vào robot thì nó vẫy tay và nói, bấm để nghe số liệu khác; hải đăng, hồ, tàu cũng hiện số liệu khi rê vào. Muốn xây thì mở app như thường, đóng app là nền dựng lại theo đảo mới. Desktop bị che thì nền tự nghỉ để đỡ tốn máy. Cần Windows 11 bản 24H2 trở lên.
- **Sao lưu đảo:** Cài đặt → **Hệ thống** → **Xuất ra file** hoặc **Nhập từ file**. File không kèm vị trí của bạn.
- Góc phải trên chỉ có ba nút: cài đặt, thu nhỏ, đóng. `H` ẩn/hiện bảng. Kéo mép trên để dời cửa sổ, kéo cạnh để đổi cỡ.
- Icon khay có vạch mức dùng, lấy phiên hoặc tuần, cái nào đã dùng nhiều hơn: xanh, vàng từ 75%, đỏ từ 90%. Chuột trái mở/ẩn đảo, chuột phải ra menu (mở đảo, làm mới, cài đặt, khởi động cùng Windows, thoát). Khi tự khởi động, app chỉ nằm ở khay. Mọi cài đặt nằm trong bảng bánh răng của đảo, chia theo mục: Hiển thị, Mức dùng, Chỗ hiện số liệu, Địa điểm, Dữ liệu Claude, Hệ thống.

## Dữ liệu

- **Claude:** đọc từ đăng nhập Claude Code trên máy (`%USERPROFILE%\.claude\.credentials.json`), hoặc `sessionKey` của claude.ai bạn tự nhập. App dùng endpoint **không chính thức** của Anthropic nên có thể ngừng chạy bất cứ lúc nào. Khi token hết hạn, app làm mới và ghi lại vào đúng file đó như Claude Code vẫn làm; tắt được trong Cài đặt.
- **Thời tiết:** [Open-Meteo](https://open-meteo.com/), CC BY 4.0, miễn phí cho mục đích phi thương mại. Tọa độ gửi đi được làm tròn khoảng 1 km.
- **Địa chỉ:** Nominatim, © OpenStreetMap contributors. App gửi tọa độ chính xác của máy, và chỉ hỏi lại khi đã dời hơn 80 m. Dịch vụ công cộng này có [chính sách sử dụng](https://operations.osmfoundation.org/policies/nominatim/): tối đa 1 yêu cầu mỗi giây cho toàn bộ người dùng của app, phải tự xưng tên app, ghi nguồn, không gợi ý theo từng chữ, không tra hàng loạt. Dùng cá nhân thì ổn; nếu phát hành rộng, hãy chuyển sang máy chủ riêng hoặc dịch vụ trả phí.
- **Khi không có định vị:** [BigDataCloud](https://www.bigdatacloud.com/) ước lượng thành phố theo địa chỉ IP.
- Cấu hình và đảo lưu ở `%APPDATA%\ClaudeIsland` (`config.json`, `island.json`, lịch sử mức dùng 35 ngày ở `history.csv`).
- Trang 3D không nhận được token hay sessionKey, chỉ nhận phần trăm và giờ đặt lại.

## Cấu trúc

```
src/App.cs           icon khay, lấy số liệu, cài đặt
src/IslandWindow.cs  cửa sổ đảo (WebView2) và cầu nối với trang 3D
src/TrayIcon.cs      icon khay có vạch mức dùng
src/IslandWeb.cs     dựng WebView2, dùng chung cho cửa sổ đảo và nền desktop
src/DesktopIsland.cs nền desktop: khi nào chạy, khi nào chỉ để ảnh
src/DesktopThread.cs luồng riêng cho nền desktop
src/DesktopLayer.cs  đặt cửa sổ ra sau icon, dò desktop có bị che không
src/Data/            lịch sử mức dùng, đọc mức dùng Claude, nhận biết Claude Code đang chạy
web-src/        mã nguồn đảo 3D (Three.js)
  Main.js         khởi động, nối các phần, vòng vẽ
  Store.js        trạng thái được lưu; Host.js: cầu nối với app Windows
  world/          cảnh 3D: đất, biển, trời theo giờ, đèn, hiệu ứng, máy quay
  items/          kho món, mỗi loại một file (Trees.js, Houses.js, Animals.js…)
  editor/         đặt món, vẽ địa hình, mẫu đảo, các bản đã lưu
  input/          chuột, lăn chuột, phím tắt
  data/           thời tiết, vị trí, số liệu và lịch sử mức dùng
  ui/, styles/    các bảng và kiểu dáng của chúng
web/            bản đã đóng gói, build.cmd chép vào app\
tests/          bài kiểm tra tự động (cần Chrome hoặc Edge)
tools/          việc phụ cho build.cmd
lib/webview2/   Microsoft WebView2 SDK 1.0.3856.49
```

Sửa đảo: `cd web-src`, `npm install` (một lần), sửa xong thì chạy lại `build.cmd`, nó tự đóng gói khi thấy `web-src/` đã đổi. `npm test` để kiểm tra, `npm run format` để định dạng lại code.

Thêm một món: thêm một khối `def(…)` vào file đúng loại trong `web-src/items/`, theo mẫu các món có sẵn.

Mở `web/index.html` bằng trình duyệt để xem với số liệu mẫu.

Thư viện: three.js (MIT), Lucide (ISC), Microsoft WebView2 (giấy phép của Microsoft).
