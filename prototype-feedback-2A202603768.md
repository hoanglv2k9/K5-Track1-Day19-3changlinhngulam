# Prototype Feedback Note – Nguyễn Quang Huy (2A202603768)

- **Họ tên người phỏng vấn**: Nguyễn Quang Huy
- **Tester / Bối cảnh:** `P3` (người đã phỏng vấn ở Ngày 17 - họp nhóm 4 người trên Google Meet, từng gặp sự cố tin nhắn chia việc trên Zalo bị trôi dẫn đến hiểu nhầm phần số liệu) · Thứ tự trải nghiệm: `C → A → B`

---

## 1. Ghi chép hành vi thực tế (Fact-First)

| Tiêu điểm quan sát hành vi | Ghi chép chi tiết hành vi thực tế (nhìn đâu, bấm gì, nói gì) |
| --- | --- |
| First Action (Hành động đầu tiên): Tester bấm vào đâu, nhìn vào đâu đầu tiên? | - Option C: Đọc khá kỹ từng câu trong bản chép lời (bôi đen theo từng dòng) rồi bấm xem các thẻ việc AI tự đẩy; vào màn 2 bấm mở xem câu gốc lần lượt từ thẻ đầu tiên.<br>- Option A: Vào màn 2 thấy bảng trống, bấm ngay nút "Tìm câu gốc" ở dòng 1 khi chưa nhập tên việc nên hệ thống hiện nhắc phải gõ tên việc trước.<br>- Option B: Mở bảng nháp xong nhìn thẳng vào mục 1, đổi người phụ trách rồi mới xuống sửa mục 2 và mục 3. |
| Hesitation (Điểm do dự, dừng lại hoặc hiểu sai): Chỗ nào khiến tester lúng túng hoặc hiểu lầm? | - Option C: Ở thẻ giao diện demo, P3 bấm "Đổi hạn", rê chuột qua nút gợi ý "Chủ Nhật 20:00" nhưng lại bấm thẳng "Lưu hạn mới" nên giờ vẫn giữ nguyên là 15:00 mà thẻ vẫn báo đã sửa xong.<br>- Option A: Mất khá nhiều thời gian tự gõ lại 3 đầu việc; ở dòng số liệu 50 form P3 sửa đi sửa lại người nhận, ngập ngừng một lúc rồi bấm xóa luôn dòng đó. Khi tự nhập tay cũng bị nhầm người (gán việc slide cho Minh thay vì Tuấn) và gõ lệch giờ.<br>- Option B: Ở mục 1 P3 lại đổi nhầm từ Tuấn sang Minh; ở mục số liệu vẫn tự chọn gán cho Hà và tự điền hạn 18:00 Thứ 6. |
| Evidence Checking (Minh chứng được đọc hay bỏ qua): Tester có kiểm tra nguồn trích dẫn / cảnh báo không? | P3 kiểm tra nguồn khá kỹ: bấm "Xem câu gốc" ở cả 3 thẻ trong Option C, bấm "Tìm câu gốc" và ghim lại ở cả 3 dòng trong Option A, và mở "Xem câu gốc" ở mục số liệu trong Option B. Tuy nhiên khi kiểm tra xong vẫn có lúc chọn nhầm người hoặc bỏ sót bước chọn giờ mới. |
| Control & Recovery (Cách sửa sai hoặc lấy lại quyền kiểm soát): Tester dùng nút nào để khắc phục khi thấy kết quả chưa ưng ý? | - Option C: Dùng "Đổi hạn" ở thẻ 2 và bấm "Thu hồi thẻ" ở thẻ số liệu (độ tin cậy thấp) thay vì gán lại người, sau đó bấm chốt ngay. Không dùng nút "Dừng & Hoàn tác toàn bộ".<br>- Option A: Dùng "Ghim câu gốc" và bấm "Xoá dòng" với mục số liệu chưa rõ, sau đó bấm gửi.<br>- Option B: Bấm thẳng nút gợi ý đổi giờ sang Chủ Nhật 20:00 ở mục 2, tự chọn người và nhập hạn ở mục 3 rồi bấm ghim. |
| Selected Option (Phương án được tester lựa chọn): | Option C |
| Trade-offs (Lý do chọn và sự đánh đổi chấp nhận): Tester sẵn sàng hy sinh điều gì để chọn phương án này? | P3 chọn C vì họp xong AI tự chia sẵn thẻ việc và hẹn lịch nhắc ngay, đỡ mất công tự gõ lại từ đầu như A (vừa lâu vừa dễ gõ nhầm người/giờ). P3 chấp nhận việc AI có thể đoán sai ở chỗ nói mập mờ, miễn là có cảnh báo rõ và cho bấm thu hồi hoặc sửa nhanh từng thẻ trước khi chốt. |
| Counter-evidence (Dữ kiện đi ngược lại kỳ vọng ban đầu của nhóm): Có phát hiện nào bất ngờ làm nhóm ‘vỡ mộng’? | Ban đầu nhóm kỳ vọng người dùng sẽ chọn Option A để nắm toàn quyền kiểm soát và sợ AI tự đẩy việc sai. Thực tế P3 lại chọn Option C; ngược lại khi tự gõ tay ở Option A, chính người dùng lại tốn nhiều thời gian hơn và điền nhầm người phụ trách lẫn hạn nộp. |

---

## 2. Bóc tách 4 Tầng Tư Duy (The 4 Cognitive Layers)

1. **OBSERVED (Quan sát khách quan thuần túy — thao tác & exact quotes):**
   - Ở Option C, P3 mở câu gốc ở cả 3 thẻ, bấm "Đổi hạn" ở thẻ 2 nhưng bấm lưu luôn khi chưa đổi từ 15:00 sang 20:00, và bấm "Thu hồi thẻ" với thẻ số liệu 50 form rồi bấm chốt.
   - Ở Option A, P3 bấm "Tìm câu gốc" trước khi gõ tên việc, mất nhiều thời gian gõ tay, điền nhầm người/hạn ở dòng 1 và 2, cuối cùng xóa dòng số liệu 50 form.
   - Ở Option B, P3 bấm nút gợi ý đổi hạn 20:00 thành công ở mục 2 và tự gán Hà cùng hạn 18:00 Thứ 6 ở mục 3.
2. **INTERPRETED (Diễn giải nguyên nhân tâm lý / rào cản nhận thức):**
   - P3 ưu tiên giảm công sức ghi chép sau họp hơn là tự nhập từ đầu; khi phải tự điền bảng trống ở A, việc vừa nhớ nội dung họp vừa gõ khiến người dùng dễ nhầm lẫn.
   - Ở Option C, thao tác đổi hạn đang tách làm hai bước (chọn gợi ý rồi mới bấm lưu) nên P3 dễ bấm nhầm lưu luôn giá trị cũ 15:00 mà tưởng là đã sửa xong vì thẻ vẫn chuyển sang trạng thái đã kiểm tra.
3. **DECIDED — NEXT CHANGE (Đề xuất thay đổi cụ thể từ phiên thử này):**
   - Ở Option C, cho phép bấm vào gợi ý giờ là áp dụng luôn (hoặc chặn không báo "đã sửa" nếu giá trị lưu giống hệt giá trị cũ), và với thẻ độ tin cậy thấp nên có nút chuyển sang "Chờ hỏi lại nhóm" thay vì chỉ có nút thu hồi xóa hẳn.
4. **STILL UNPROVEN (Điều vẫn chưa thể chứng minh chỉ từ phiên thử này):**
   - Mới thử trên 1 người trong tình huống mô phỏng; chưa biết ngoài thực tế khi họp xong người dùng có kịp mở xem lại trong 15 phút trước khi AI tự chốt hay không, và các thành viên khác trong nhóm có thấy phiền nếu bị AI tự đẩy thẻ nhầm hay không.
