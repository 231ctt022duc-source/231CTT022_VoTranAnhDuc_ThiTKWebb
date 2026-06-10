==========================================================================
                      BÁO CÁO QUÁ TRÌNH THỰC HIỆN DỰ ÁN
                            SUNSHINE COFFEE
==========================================================================

1. CÔNG CỤ AI ĐÃ SỬ DỤNG
--------------------------------------------------------------------------
- Mô hình ngôn ngữ lớn: Gemini 
- Vai trò: Trợ lý lập trình, hỗ trợ rà soát lỗi logic và tối ưu hóa giao diện.

2. CÁC PROMPT CHÍNH ĐÃ SỬ DỤNG
--------------------------------------------------------------------------
- "phần này tôi cần lấy ảnh của tôi thì làm sao k cần url cho chuỗi mã hóa VietQR"
- "phần sidebar đơn hàng tôi cần list kéo xuống chứ k phải là kéo nguyên cái trang web xuống fix lại cho tôi"
- "khi hiển thị thông báo thanh toán thành công thì sẽ hiển thị thông báo ngay dưới gốc phải cuối màn hình, tiêu đề là tiệm cf..."
- "hiện tại bấm vào xác nhận đặt hàng thì k hiển thị bất kì thông báo nào cả và đang bị bug là bấm 2 lần xác nhận là k hiển thị gì cả nữa luôn, hãy fix lỗi này"
- "làm như vậy thì hiển thị thông báo nhưng nó k ăn css và hiển thị theo hệ thống chứ không phải theo style thiết kế, cần fix lại"

3. NHỮNG PHẦN TỰ THỰC HIỆN
--------------------------------------------------------------------------
- Lên ý tưởng thiết kế giao diện cấu trúc trang web bán hàng (Header, Menu, Sidebar, Footer).
- Thiết kế và phân loại danh mục cấu trúc dữ liệu cho hơn 50 sản phẩm đồ uống.
- Tạo phôi giao diện HTML tĩnh cho danh sách sản phẩm và form Pop-up (Modal) lựa chọn size/topping.
- Chuẩn bị tài nguyên hình ảnh cục bộ (ảnh sản phẩm, ảnh QR tĩnh cá nhân ngân hàng).
- Thực hiện triển khai (Deploy) sản phẩm hoàn thiện lên hosting miễn phí GitHub Pages.

4. NHỮNG PHẦN THAM KHẢO VÀ TỐI ƯU CÙNG AI
--------------------------------------------------------------------------
- JavaScript logic: Thuật toán xử lý giỏ hàng, tính toán tổng tiền động dựa trên số lượng ly + giá trị cộng thêm của size và topping được tích chọn.
- Xử lý CSS nâng cao: Kỹ thuật `overscroll-behavior: contain;` để cô lập vùng cuộn giỏ hàng, ngăn hiện tượng cuộn lan làm trượt cả trang web nền.
- Trải nghiệm người dùng (UX): Thay thế hàm alert() mặc định của hệ thống bằng cách viết mã JS tự động sinh cấu trúc DOM để tạo hộp thông báo Toast Notification chuyển động mượt mà ăn theo CSS ở góc dưới bên phải màn hình.
- Cơ chế bắt lỗi: Bọc các điều kiện kiểm tra an toàn (Null-check) cho các phần tử HTML để chống hiện tượng lỗi crash script dây chuyền khi bấm nút nhiều lần.

5. KHÓ KHĂN GẶP PHẢI VÀ CÁCH GIẢI QUYẾT
--------------------------------------------------------------------------
- Khó khăn 1: Khi danh sách giỏ hàng quá dài, người dùng cuộn chuột bị kéo tuột cả trang web xuống dưới, làm mất phông nền cố định.
  -> Giải quyết: Giới hạn `max-height` cho danh sách và tùy biến thanh cuộn scrollbar độc lập bằng CSS.
  
- Khó khăn 2: Khi cập nhật tính năng thông báo Toast mới, nút bấm bị "trơ" và không phản hồi do file HTML cũ thiếu thẻ chứa hoặc JavaScript bị crash vì không tìm thấy ID phần tử của phương thức thanh toán khác.
  -> Giải quyết: Tái cấu trúc lại hàm checkout(), đưa lệnh sinh thông báo lên đầu và thiết lập cơ chế tự động tạo thẻ bằng JavaScript nếu giao diện chưa có sẵn, đồng thời dùng từ khóa `!important` trong CSS để ép trình duyệt nhận diện đúng style thiết kế của tiệm.

6. LINK LIVE WEB (GITHUB PAGES)
--------------------------------------------------------------------------
- Đường dẫn sản phẩm: https://[TÊN_TÀI_KHOẢN_GITHUB_CỦA_BẠN].github.io/[TÊN_THƯ_MỤC_DỰ_ÁN]/