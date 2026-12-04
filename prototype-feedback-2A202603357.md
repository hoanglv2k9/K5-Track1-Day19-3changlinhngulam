# Prototype Feedback Note – Lê Văn Hoàng (2A202603357)

- **Người điều phối (Facilitator):** Lê Văn Hoàng (`2A202603357`)
- **Tester / Bối cảnh:** `P2` (học viên ngoài nhóm đã phỏng vấn ở Ngày 17) · **Thứ tự thử:** `B → C → A`
- **Xác thực bối cảnh (0–2 phút đầu):** *“Gần đây bạn có từng gặp khó khăn khi chốt hoặc nhớ lại ai làm việc gì, hạn khi nào sau buổi họp nhóm không?”* → **Trả lời của P2:** Có — P2 xác nhận vẫn hay gặp tình huống sau buổi họp không ghi lại hết hoặc hạn/người phụ trách chưa rõ ràng *(khớp với bối cảnh đã chia sẻ ở Ngày 17)*.

---

## 1. Phiếu ghi nhận hành vi thực tế (Fact-First)

| Tiêu điểm quan sát hành vi | Ghi chép chi tiết hành vi thực tế (Fact-First) |
|---|---|
| **First Action (Hành động đầu tiên):** Tester nhìn vào đâu, bấm vào đâu đầu tiên? | - **Option B:** Đọc kỹ giao diện và kịch bản cuộc họp trước khi bấm mở bảng nháp.<br>- **Option C:** Đọc kỹ giao diện và kịch bản trước khi xem các thẻ việc AI tự đẩy.<br>- **Option A:** Đọc kỹ giao diện và kịch bản rồi mới bắt đầu nhập vào bảng trống. |
| **Hesitation / Misunderstanding (Điểm do dự >3s hoặc hiểu sai):** Chỗ nào khiến tester lúng túng hoặc hiểu nhầm cơ chế? | - **Tổng thể:** P2 thao tác qua cả 3 prototype khá mượt, hiểu luồng chuyển giữa các màn hình mà không bị kẹt.<br>- **Điểm lấn cấn chung:** P2 băn khoăn về tình huống **nếu ghi/gán nhầm tên người phụ trách thì việc giao việc (và nhắc việc) sau đó sẽ diễn ra thế nào**.<br>- **Option A:** Ở mục cuối cùng, P2 **không điền tên người phụ trách** (để trống phần người được chọn). |
| **Evidence Checking (Minh chứng được đọc hay bỏ qua):** Tester có bấm xem câu gốc / kiểm tra kết quả cẩn thận không? | - **Option B & C:** P2 đọc và **kiểm tra lại kết quả khá cẩn thận** trước khi xác nhận, đối chiếu các đầu việc và thông tin chi tiết với kịch bản cuộc họp.<br>- **Option A:** P2 tự rà soát các mục dựa trên kịch bản đã đọc, nhưng bỏ trống ô chọn người phụ trách ở dòng cuối. |
| **Control & Recovery (Sửa sai / lấy lại quyền kiểm soát):** Tester dùng nút nào? *(Số lần hỏi trợ giúp: `0` lần — tự thao tác mượt)* | - P2 đi hết luồng thao tác ở cả B, C, A trơn tru, chủ động rà soát kết quả trước khi chốt; tuy nhiên vẫn đặt câu hỏi/lấn cấn về **hậu quả và cách xử lý khi lỡ ghi nhầm tên người nhận việc** (chứng tỏ cơ chế sửa/báo nhầm tên chưa đủ nổi bật để P2 yên tâm ngay). |
| **Selected Option (Phương án được tester lựa chọn):** | **Option C** *(Proactive Auto-Dispatch + 1-Click Recovery)* |
| **Trade-offs (Lý do chọn & sự đánh đổi chấp nhận):** Chọn vì sao, muốn tự làm khâu nào vs. giao AI khâu nào, còn lấn cấn gì? | - **Lý do & đánh đổi:** P2 chia sẻ khá lười việc phải tự nhập liệu từ đầu, nên chọn để **AI tự làm thay sẵn luôn** vì đằng nào P2 cũng có thói quen **tự đọc lại để kiểm tra (check) kết quả** — sẵn sàng chấp nhận rủi ro AI gán tạm chưa chuẩn để đổi lấy việc không phải tự gõ tay.<br>- **Tự làm vs. giao AI:** Giao AI làm toàn bộ khâu trích xuất và điền sẵn thông tin; con người chỉ giữ khâu **đọc rà soát lại và sửa khi thấy sai**.<br>- **Điểm còn lấn cấn:** Lo lắng trường hợp **ghi/gán nhầm tên người phụ trách** thì luồng giao việc và nhắc hạn cho người bị gán nhầm sẽ xử lý ra sao. |
| **Counter-evidence (Dữ kiện ngược kỳ vọng ban đầu của nhóm):** Phát hiện nào bất ngờ? | - Ở **Option A**, dù nhóm kỳ vọng người dùng tự điền bảng 3 cột sẽ kiểm soát đầy đủ nhất, thực tế P2 thấy ngại gõ tay và đến **phần cuối không điền tên người được chọn**.<br>- Nhóm từng lo người dùng sẽ ngại mức tự trị cao của **Option C**, nhưng P2 lại chọn **Option C** vì tin rằng bản thân dù sao cũng tự đọc kiểm lại nên ưu tiên giảm công nhập liệu tối đa. |

---

## 2. Bóc tách 4 Tầng Tư Duy (The 4 Cognitive Layers)

1. **OBSERVED *(Quan sát khách quan thuần túy — thao tác & phản hồi thật của P2, không suy đoán)*:**
   - Ở cả 3 option (`B → C → A`), hành động đầu tiên của P2 đều là đọc kỹ giao diện và kịch bản cuộc họp trước khi thao tác; quá trình bấm dùng phần mềm diễn ra mượt mà.
   - P2 kiểm tra lại kết quả ở các option khá cẩn thận trước khi hoàn tất.
   - Ở phần cuối của **Option A**, P2 **không điền tên người phụ trách** cho đầu việc.
   - P2 nêu thắc mắc/lấn cấn: nếu **ghi nhầm tên người phụ trách** thì việc giao việc sẽ như thế nào.
   - P2 chọn **Option C** với lý do ngại tự nhập tay, muốn AI làm thay sẵn luôn vì bản thân dù gì cũng đọc lại để kiểm tra.

2. **INTERPRETED *(Diễn giải nhận định từ góc nhìn sản phẩm)*:**
   - Hành vi **chọn Option C** và **bỏ trống tên người ở cuối Option A** nhất quán chặt chẽ với nhau: với nhóm người dùng ngại thao tác nhập liệu lặp lại sau họp, công sức gõ tay (*input effort*) là rào cản lớn nhất; họ muốn AI *điền sẵn 100%* để chuyển vai trò của mình từ “người nhập liệu” sang “người rà soát (reviewer)”.
   - Tuy nhiên, P2 vẫn **rất thận trọng về trách nhiệm cá nhân (accountability)** trong nhóm: việc ghi/gán nhầm tên kéo theo nguy cơ giao nhầm việc và nhắc nhầm người, nên dù chuộng tốc độ của Option C, P2 vẫn lấn cấn nếu cơ chế đổi tên và chặn gửi nhắc nhầm chưa thật sự rõ ràng.

3. **DECIDED — NEXT CHANGE *(Đề xuất 1 thay đổi cụ thể nhất rút ra từ phiên thử với P2)*:**
   - **Giữ cơ chế AI điền sẵn như Option C để giảm tối đa công nhập tay, nhưng làm thật rõ cơ chế bảo vệ khi gán nhầm tên:** hiển thị nổi bật ngay trên từng thẻ việc nút **“Đổi người phụ trách / Báo nhầm tên”** kèm thông báo minh bạch rằng *lịch nhắc sẽ chưa gửi đi nếu người bị gán nhầm bấm báo lại trong thời gian chờ*, đồng thời không cho phép bỏ trống tên người nhận (phải chọn rõ người hoặc trạng thái *“Chưa chốt — Chờ xác nhận”*).

4. **STILL UNPROVEN *(Điều vẫn chưa thể chứng minh chỉ từ phiên thử với P2)*:**
   - Chưa chứng minh được trong một buổi họp thật dài 45–60 phút (không có sẵn bản kịch bản ngắn 8 câu đọc trước), P2 có còn đủ kiên nhẫn đọc rà soát lại kết quả cẩn thận như trong buổi thử nghiệm này không.
   - Chưa kiểm chứng được phản ứng từ phía **người bị gán nhầm tên** khi nhận thông báo trong nhóm chat thật.
