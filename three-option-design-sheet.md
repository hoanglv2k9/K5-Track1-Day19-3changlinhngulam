# Three-Option Design Sheet – Nhóm `3changlinhngulam` (Case 6)

---

## Chặng 1 · Khoá giả thuyết từ Insight Summary Ngày 17

- **Insight từ Ngày 17 làm điểm tựa:**
  - *Insight 1 (P1, P2):* Việc và hạn thường không được chốt rõ khi họp kết thúc, người nhận việc phải tự nhớ trong đầu hoặc hôm sau nhắn hỏi lại.
  - *Insight 2 (P1, P3):* Có biên bản dài hoặc tin nhắn tóm tắt trong nhóm chat vẫn chưa đủ vì biên bản dài không ai đọc kỹ, còn tin nhắn ngắn nhanh chóng bị trôi.
  - *Insight 3 (P1, P3):* Hậu quả thực tế là hiểu nhầm/làm trùng phần số liệu, tốn ~20 phút rà lại và ~2 tiếng làm bù.
- **Hypothesis Problem nhóm chọn làm tiếp (đủ 5 thành tố):**
  > Khi buổi họp nhóm vừa kết thúc, thành viên nhận việc gặp khó khi xác định mình phụ trách việc gì và phải hoàn thành khi nào, bởi vì nhóm chưa chốt rõ người phụ trách và hạn cuối cho từng việc, dẫn đến việc họ phải nhắn hỏi lại, có khi còn hiểu nhầm và làm trùng phần việc của nhau.
- **Bằng chứng từ Insight Summary Ngày 17:** *“Họp xong thì mọi người out chứ không ai nói với ai là cần phải làm điều gì cụ thể.”* Rồi: *“Hôm sau mình nhắn nhóm hỏi lại khi nào hết hạn thì mới biết là vào thứ Sáu.”* (Hiếu, P1)
- **Ẩn số then chốt muốn buổi thử prototype trả lời:**
  - Sau khi xem lại nội dung họp, người thử có xác định được hạn cuối cho việc của mình và nhận ra việc nào vẫn cần hỏi lại trước khi gửi kết quả cho nhóm không?

---

## Chặng 2 · Ba Solution Options & Comparison Contract

### 2.1 Những thành tố BẮT BUỘC GIỮ NGUYÊN (70% Invariants across A/B/C)

| Thành phần giữ nguyên | Quyết định thống nhất chung cho cả 3 Option (A / B / C) |
|---|---|
| **Target User (Người dùng mục tiêu)** | Thành viên nhận việc trong nhóm. Lan là tester tham gia nhận việc và rà soát danh sách cho nhóm. |
| **Situation (Bối cảnh phát sinh)** | Lúc 21:45 tối thứ Năm, nhóm 4 người vừa kết thúc buổi Google Meet bàn việc chuẩn bị bài thuyết trình giữa kỳ. Lan cần rà lại những gì cả nhóm vừa thống nhất. |
| **Task (Nhiệm vụ cần thực hiện)** | Trong vai Lan, hãy rà lại ai làm việc gì, hạn nào đã thống nhất và mục nào còn cần xác nhận, rồi lưu hoặc gửi danh sách cho nhóm. |
| **Desired Outcome (Kết quả mong đợi)** | Danh sách ghi đúng Tuấn phụ trách phần mở đầu và khung slide, hạn 22:00 thứ Bảy; Lan phụ trách giao diện demo, hạn đã đổi sang 20:00 Chủ nhật. Với phần số liệu 50 form, danh sách thể hiện rõ nhóm còn phải xác nhận người phụ trách và hạn cụ thể. |
| **Content / Data Fixture (Dữ liệu mẫu dùng chung)** | Bản chép lời 8 lượt thoại cuối buổi họp nhóm 4 người (*Minh, Lan, Tuấn, Hà* — `21:38 → 21:44` trong [`prototypes/shared/fixture.js`](prototypes/shared/fixture.js)): có 1 việc rõ ràng (Tuấn), 1 việc đổi giờ phút chót (`15:00 → 20:00` của Lan) và 1 việc nói lấp lửng chưa chốt người/hạn (tổng hợp số liệu 50 form). |

### 2.2 Những thành tố BẮT BUỘC KHÁC BIỆT (30% Variables across A/B/C)

| Tiêu chí phân kỳ | Option A | Option B | Option C |
|---|---|---|---|
| **Solution Mechanism (Cơ chế vận hành)** | **User-Led + AI Suggest-on-Demand:** Người dùng tự ghi việc / người / deadline; khi nào người dùng muốn tìm câu gốc thì AI trích câu liên quan để người dùng đối chiếu. | **Co-creation Draft & Ambiguity Warning:** AI chuyển bản chép lời thành bảng nháp đầu việc ngắn trong không gian duyệt riêng, tự điền mục rõ ràng nhưng **khoanh vàng dừng lại** ở các mục nói lấp lửng/xung đột giờ để người dùng chốt xong mới ghim lên nhóm. | TODO |
| **User Action (Người dùng làm gì?)** | Tự gõ / ghi chép từng việc, tự chọn người, tự gõ deadline; khi nào muốn tìm câu gốc thì bấm nút tương ứng, tự quyết định chọn hoặc bỏ, xem lại bản xem trước rồi mới bấm gửi. | Mở bảng nháp, đối chiếu câu nói gốc, trực tiếp chọn người phụ trách / điền hoặc sửa hạn ở các mục cảnh báo vàng rồi bấm xác nhận ghim. | TODO |
| **AI Action (AI làm gì?)** | Chỉ tìm và trích nguyên văn câu gốc và mốc giờ khớp tên việc người dùng gõ; có 2 mốc giờ hoặc chưa ai chốt thì cảnh báo; không bịa, không tự điền, không tự gửi. | Trích xuất dự thảo các đầu việc từ lời thoại, đính kèm câu nói gốc theo mốc giờ, phát hiện chỗ xung đột giờ hoặc chưa chốt 1 người nhận để gắn cờ cảnh báo thay vì tự đoán bừa. | TODO |
| **Trigger (Điểm kích hoạt)** | Chỉ khi người dùng bấm nút *“Tìm câu gốc”* (người bấm gọi). | Gợi ý mở bản nháp khi kết thúc họp, nhưng **chỉ sinh không gian nháp riêng khi người dùng bấm mở** và chỉ công bố cho cả nhóm sau khi người dùng bấm xác nhận. | TODO |
| **Primary Trade-off (Sự đánh đổi chính)** | Người dùng toàn quyền, không để AI tự gán nhầm; nhưng phải gõ từ đầu (tốn công) và dễ bỏ sót thông tin. | Giảm công gõ từ đầu (nhanh hơn A) và tránh rủi ro báo nhầm cho cả nhóm (an toàn hơn C), **đánh đổi bằng việc buộc người rà soát tốn 1–2 phút xử lý hết các mục cảnh báo vàng** mới phát hành được. | TODO |

### 2.3 Distance Check (Kiểm tra khoảng cách giải pháp — không nhắc màu sắc/bố cục/câu chữ)

- **Option A khác Option B ở chỗ:** Ở A, người dùng tự viết và AI chỉ chạy khi được gọi, chỉ trả về câu gốc, không đề xuất công việc, người hay deadline; còn ở B, AI soạn sẵn bản nháp trước, người dùng chỉ rà soát, sửa xong rồi chốt.
- **Option B khác Option C ở chỗ:** Option B giữ mọi kết quả trích xuất của AI ở trạng thái bản nháp riêng và chặn chưa cho phát hành khi còn mục mập mờ để con người quyết định trước (*Ask before dispatch*), trong khi Option C để AI chủ động phân phối thẻ việc và lên lịch nhắc ngay sau cuộc họp cho từng thành viên rồi mới cho phép sửa hoặc hoàn tác trong khoảng thời gian chờ (*Act first, review/undo after*).
- **Option A khác Option C ở chỗ:** TODO

---

## Chặng 3 · Human–AI Decision Table (4 Trụ cột thiết kế)

| Trụ cột thiết kế Human–AI | Option A | Option B | Option C |
|---|---|---|---|
| **1. Expectation (Kỳ vọng):** Người dùng hiểu năng lực & giới hạn của AI bằng cách nào trước khi bấm? | Có 1 dòng kỳ vọng ở màn 1: người dùng tự điền, AI chỉ hỗ trợ tìm câu gốc, người dùng tự gửi. Màn 2 gắn nhãn *“AI chỉ chạy khi bấm Tìm câu gốc”*. | Khung thông báo ngay trước nút mở nháp nêu rõ: AI chỉ phác thảo bảng nháp từ lời thoại, **không tự bịa người nhận/deadline cho câu nói lấp lửng** và **chưa gửi gì vào nhóm chat** khi bạn chưa duyệt. | TODO |
| **2. Role & Agency (Phân vai):** AI sẽ *Act*, *Ask* hay *Don't Act* ở khoảnh khắc then chốt? Vì sao? Cái giá khi AI sai? | **Don't Act** với nội dung danh sách cần ghi, **Act** ở mức chỉ đọc (read-only), vì gán sai người/deadline gây hiểu nhầm và làm trùng ~2 tiếng (Day 17). **Cái giá khi sai:** thấp – AI chỉ có thể trích sai hoặc thiếu câu gốc, người dùng vẫn thấy được kết quả trước khi gửi, danh sách không bị AI đụng tới. | **Act** khi gom câu thoại rõ thành dòng nháp; **Ask** khi có 2 mốc giờ xung đột (`15:00` vs `20:00`) và trước khi ghim lên nhóm; **Don't Act** (để trống bắt người chọn) khi cuộc họp nhắc 2 tên (*“Hà với Tuấn xem ai rảnh”*) chưa chốt 1 người — vì gán sai người sẽ gây ỷ lại làm sót việc chung. | TODO |
| **3. Evidence & Uncertainty (Minh chứng & Độ bất định):** Căn cứ trích dẫn câu gốc và cảnh báo chỗ mập mờ/thiếu hạn hiển thị ra sao? | Câu gốc hiện nguyên văn kèm mốc giờ và được tô sáng; có 2 mốc giờ, nhắc nhiều người hoặc không có hạn thì cảnh báo để người dùng tự chọn; không tìm thấy thì báo không tìm thấy. | Nút `🔍 Xem câu gốc` dưới từng mục mở nguyên văn câu thoại kèm mốc giờ và tô sáng dòng tương ứng trên bản chép lời gốc; mục đổi giờ có nhãn cảnh báo + chip gợi ý giờ chốt cuối, mục thiếu người/hạn khoanh viền vàng và đếm số mục cần chốt trên đầu trang. | TODO |
| **4. Control & Recovery (Kiểm soát & Phục hồi):** Người dùng can thiệp (*Preview / Edit / Reject / Stop / Undo*) và quay về thủ công bằng cách nào? | Bỏ qua gợi ý, gỡ câu đã ghim, sửa / xoá / thêm dòng; màn 3 là chỗ xem trước, chưa gửi, có nút quay lại sửa và huỷ danh sách để ghi lại từ đầu; sau khi gửi có nút thu hồi (Undo) và Reset về đầu. **Fallback:** làm thủ công từ đầu, không cần gọi AI. | Xem trước toàn bộ nháp (*Preview*), sửa trực tiếp từng ô (*Edit*), xóa mục sai (*Reject*), khôi phục nháp gốc, hoặc bấm *“Bỏ bản nháp AI → Tự nhập bảng trống thủ công”* (*Fallback*); sau khi ghim vẫn có nút *“Mở lại sửa”*, *“Thu hồi khỏi nhóm chat (Undo)”* và *Reset*. | TODO |

---

## Chặng 5 · Kịch bản Thử nghiệm dùng chung (Test Script)

- **Relevant Context Question (≤ 2 phút đầu):**
  > “Gần đây bạn có từng gặp khó khăn khi **[TODO]** không?”
- **Outcome Task (chỉ nêu đích đến, không chỉ tay vào nút bấm):**
  > “Trong tình huống này, bạn hãy thử sử dụng từng phương án thiết kế để **[TODO]**.”
- **Thứ tự luân phiên A/B/C giữa 3 phiên để chống thiên lệch thứ tự:**
  - Phiên 1 – Đỗ Minh Hiếu (`2A202603402`, Tester P1): `A → B → C`
  - Phiên 2 – Lê Văn Hoàng (`2A202603357`, Tester P2): `B → C → A`
  - Phiên 3 – Nguyễn Quang Huy (`2A202603768`, Tester P3): `C → A → B`
- **Opening Script chuẩn:**
  > “Chào bạn, hôm nay nhóm mình đang thử nghiệm ba phương án thiết kế giao diện tương tác Người – AI khác nhau, hoàn toàn không phải đang kiểm tra năng lực của bạn. Trong buổi này không có câu trả lời nào là đúng hay sai cả. Bạn cứ thoải mái tự do thao tác và nói to những gì mình đang suy nghĩ; mình sẽ chỉ ngồi quan sát và hạn chế tối đa việc can thiệp hay hướng dẫn để xem giao diện có tự thân giải thích được hay không nhé.”
- **3 câu hỏi so sánh sau khi thử đủ A/B/C (phút 14–18):**
  1. “Đặt mình vào tình huống công việc thực tế này, bạn sẽ chọn sử dụng Option A, Option B hay Option C? Vì sao bạn lại đưa ra lựa chọn đó?”
  2. “Ở phương án bạn vừa chọn, bạn muốn tự tay mình làm khâu nào nhất và bạn sẵn lòng giao khoán cho AI tự động làm khâu nào?”
  3. “Điểm nào ở phương án bạn vừa chọn khiến bạn vẫn cảm thấy lấn cấn, lo lắng hoặc chưa thực sự thoải mái?”
