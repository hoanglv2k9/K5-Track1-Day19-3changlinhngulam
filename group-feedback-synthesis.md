# Group Feedback Synthesis – Nhóm `3changlinhngulam` (Case 6)

> Tổng hợp từ 3 phiên kiểm thử thực địa độc lập với P1, P2, P3 (không dùng để tuyên bố “validated”).

---

## 1. Bảng đối chiếu 3 phiên kiểm thử

| Nội dung đối chiếu | Feedback 1 – Hiếu (`2A202603402`, P1) | Feedback 2 – Hoàng (`2A202603357`, P2) | Feedback 3 – Huy (`2A202603768`, P3) | Quy luật lặp lại (Pattern) hoặc Điểm đối lập |
|---|---|---|---|---|
| **First Action:** Điểm chạm đầu tiên | Trong option A, tester nhìn field "ghi đầu việc" trước tiên | Đọc kỹ giao diện và kịch bản cuộc họp trước khi thao tác ở cả 3 option (`B → C → A`) | Đọc kỹ từng dòng bản chép lời ở Option C rồi mở xem câu gốc lần lượt từ thẻ đầu tiên; sang Option A bấm ngay "Tìm câu gốc" khi chưa nhập tên việc; ở Option B nhìn thẳng mục 1 để sửa | TODO |
| **Major Breakdown:** Điểm tắc nghẽn lớn nhất | Trong option A, tester không biết điền gì và ấn vào đâu để ghi nhận | Ở Option A ngại gõ tay và bỏ trống tên người phụ trách ở dòng cuối; lấn cấn chung về việc nếu ghi/gán nhầm tên thì giao việc và nhắc hạn sẽ xử lý ra sao | Ở Option C bấm thẳng "Lưu hạn mới" khi chưa chọn chip `Chủ Nhật 20:00` nên vẫn lưu giờ cũ `15:00` dù thẻ báo đã sửa; ở Option A mất nhiều công gõ tay, điền nhầm người/giờ và xóa luôn dòng số liệu 50 form | TODO |
| **Control Taken:** Cách người dùng lấy lại quyền kiểm soát | Tester dùng nút Edit để chỉnh sửa đề xuất của AI ở Option C | Tự đọc và kiểm tra lại kết quả cẩn thận trước khi xác nhận (0 lần hỏi trợ giúp), nhưng cơ chế báo/đổi nhầm tên chưa đủ nổi bật để yên tâm ngay | Ở Option C bấm "Xem câu gốc" cả 3 thẻ, dùng "Đổi hạn" ở thẻ 2 và bấm "Thu hồi thẻ" với thẻ số liệu độ tin cậy thấp rồi chốt ngay (không dùng Hoàn tác toàn bộ); ở Option B bấm nút gợi ý đổi giờ sang `20:00` thành công | TODO |
| **Selected Option:** Phương án được chọn | Option B | Option C | Option C | TODO |
| **Key Trade-off:** Sự đánh đổi then chốt | Tester không tin AI hoàn toàn, chấp nhận đánh đổi thêm một bước review để đảm bảo chính xác câu gốc | Ngại tự nhập liệu nên giao AI điền sẵn 100% (chấp nhận rủi ro AI gán tạm sai), đổi lại bản thân giữ vai trò tự đọc kiểm tra và sửa lại | Chọn C vì AI chia sẵn thẻ việc và lịch nhắc ngay, đỡ tốn công và dễ gõ nhầm như A; chấp nhận rủi ro AI đoán sai chỗ mập mờ miễn là có cảnh báo rõ và cho sửa/thu hồi nhanh từng thẻ | TODO |

---

## 2. Quyết định hành động tiếp theo của cả nhóm (One Next Change)

- **Đúng MỘT Next Change duy nhất nhóm thống nhất chốt cho vòng tiếp theo:**
  > Giữ cơ chế AI tự điền sẵn thẻ việc của **Option C** để giảm công nhập tay, nhưng **chặn tự động chốt/gửi nhắc ở riêng các thẻ có độ tin cậy thấp hoặc xung đột giờ** (kết hợp điểm an toàn của **Option B**): cho phép bấm chip gợi ý giờ là áp dụng ngay 1 chạm (không đánh dấu “đã sửa” nếu chưa đổi giá trị), đồng thời hiển thị nổi bật thao tác đổi người phụ trách hoặc chuyển thẻ mập mờ sang trạng thái *“Chờ hỏi lại nhóm”* thay vì buộc xóa hẳn thẻ.
- **Dữ kiện thực tế cụ thể nào từ 3 cuộc thử nghiệm dẫn dắt nhóm đến quyết định này:**
  > (1) **0/3 tester chọn Option A** vì trở ngại nhập liệu thủ công: P1 lúng túng không rõ cách điền/lưu (cần 2 lần trợ giúp), P2 ngại gõ tay và bỏ trống tên người ở dòng cuối, P3 mất nhiều thời gian gõ tay và điền nhầm người/giờ; (2) **2/3 chọn Option C (P2, P3)** và **1/3 chọn Option B (P1)** nhưng cả 3 đều đọc đối chiếu câu gốc kỹ và đều lo ngại hoặc vướng lỗi ở chỗ AI đoán sai: P1 vẫn phải chỉnh sửa đề xuất của AI ở C và cần chốt trước khi gửi; P2 lấn cấn cách xử lý khi gán nhầm tên người nhận; P3 bị trượt bước đổi hạn 2 chạm ở C (lưu nhầm `15:00` mà thẻ vẫn báo đã sửa) và phải bấm "Thu hồi thẻ" xóa luôn việc số liệu 50 form.
- **Điều quan trọng vẫn CHƯA THỂ CHỨNG MINH ĐƯỢC (Still Unproven) sau 3 phiên test:**
  > TODO
