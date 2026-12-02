# Three-Option Design Sheet – Nhóm `3changlinhngulam` (Case 6)

---

## Chặng 1 · Khoá giả thuyết từ Insight Summary Ngày 17

- **Insight từ Ngày 17 làm điểm tựa:**
  - *Insight 1 (P1, P2):* Việc và hạn thường không được chốt rõ khi họp kết thúc, người nhận việc phải tự nhớ trong đầu hoặc hôm sau nhắn hỏi lại.
  - *Insight 2 (P1, P3):* Có biên bản dài hoặc tin nhắn tóm tắt trong nhóm chat vẫn chưa đủ vì biên bản dài không ai đọc kỹ, còn tin nhắn ngắn nhanh chóng bị trôi.
  - *Insight 3 (P1, P3):* Hậu quả thực tế là hiểu nhầm/làm trùng phần số liệu, tốn ~20 phút rà lại và ~2 tiếng làm bù.
- **Hypothesis Problem nhóm chọn làm tiếp (đủ 5 thành tố):**
  > Khi **[TODO: Situation]**, **[TODO: User]** gặp khó khi **[TODO: Job]** bởi vì **[TODO: Barrier]**, dẫn đến **[TODO: Consequence]**.
- **Ẩn số then chốt muốn buổi thử prototype trả lời:**
  - TODO

---

## Chặng 2 · Ba Solution Options & Comparison Contract

### 2.1 Những thành tố BẮT BUỘC GIỮ NGUYÊN (70% Invariants across A/B/C)

| Thành phần giữ nguyên | Quyết định thống nhất chung cho cả 3 Option (A / B / C) |
|---|---|
| **Target User (Người dùng mục tiêu)** | TODO |
| **Situation (Bối cảnh phát sinh)** | TODO |
| **Task (Nhiệm vụ cần thực hiện)** | TODO |
| **Desired Outcome (Kết quả mong đợi)** | TODO |
| **Content / Data Fixture (Dữ liệu mẫu dùng chung)** | TODO *(cùng 1 đoạn nội dung/transcript cuộc họp mẫu chân thực)* |

### 2.2 Những thành tố BẮT BUỘC KHÁC BIỆT (30% Variables across A/B/C)

| Tiêu chí phân kỳ | Option A | Option B | Option C |
|---|---|---|---|
| **Solution Mechanism (Cơ chế vận hành)** | TODO | TODO | **Proactive Auto-Dispatch + 1-Click Recovery:** Ngay khi họp kết thúc, AI tự trích xuất, gán thẻ việc cá nhân hóa và hẹn lịch nhắc cho từng người ngay lập tức, kèm trạng thái *“Tự động chốt sau 15 phút – có 1 mục độ tin cậy thấp”* để người dùng giám sát và sửa/hoàn tác 1 chạm nếu sai. |
| **User Action (Người dùng làm gì?)** | TODO | TODO | Không cần tự tạo hay điền việc từ đầu; chỉ rà soát nhanh danh sách thẻ việc AI đã đẩy ra và bấm can thiệp ở mục sai/mập mờ (**Báo nhầm người / Đổi hạn / Dừng & Hoàn tác toàn bộ**) trước khi hết 15 phút tự chốt. |
| **AI Action (AI làm gì?)** | TODO | TODO | Tự động đọc bản chép lời, tạo và đẩy thẻ việc + lịch nhắc ngay khi cuộc họp kết thúc, đính kèm câu nói gốc theo mốc giờ, gắn nhãn độ tin cậy thấp cho mục thiếu hạn/mập mờ người nhận và đếm ngược 15 phút tự động chốt. |
| **Trigger (Điểm kích hoạt)** | TODO | TODO | **AI tự kích hoạt (Push)** ngay tại thời điểm tắt phòng họp, không cần người dùng bấm gọi hay xác nhận trước. |
| **Primary Trade-off (Sự đánh đổi chính)** | TODO | TODO | Gần như không tốn công khởi tạo sau họp (giải quyết tình trạng họp xong out luôn không ai ghi), **đánh đổi bằng rủi ro AI gán nhầm người hoặc đặt sai giờ nhắc** nếu người dùng bỏ qua cảnh báo trong 15 phút. |

### 2.3 Distance Check (Kiểm tra khoảng cách giải pháp — không nhắc màu sắc/bố cục/câu chữ)

- **Option A khác Option B ở chỗ:** TODO
- **Option B khác Option C ở chỗ:** TODO
- **Option A khác Option C ở chỗ:** Option A đặt người dùng ở vai trò khởi tạo và quyết định trước (AI hoàn toàn bị động, chỉ trích dẫn gợi ý khi người dùng bấm gọi ở từng dòng), còn Option C để AI tự động thực thi và phân phối thẻ việc kèm lịch nhắc ngay sau họp rồi trao quyền giám sát, sửa sai hoặc hoàn tác sau cho người dùng (*Pull & Opt-in* đối lập *Push & Opt-out*).

---

## Chặng 3 · Human–AI Decision Table (4 Trụ cột thiết kế)

| Trụ cột thiết kế Human–AI | Option A | Option B | Option C |
|---|---|---|---|
| **1. Expectation (Kỳ vọng):** Người dùng hiểu năng lực & giới hạn của AI bằng cách nào trước khi bấm? | TODO | TODO | Thông báo ngay trước khi vào màn hình thẻ việc nêu rõ: AI đã tự tạo và đẩy trước danh sách việc + lịch nhắc từ lời thoại họp, có thể bắt nhầm giờ đổi phút chót hoặc người nói lấp lửng nên sẽ chờ **15 phút** trước khi chốt cứng để bạn sửa hoặc hoàn tác. |
| **2. Role & Agency (Phân vai):** AI sẽ *Act*, *Ask* hay *Don't Act* ở khoảnh khắc then chốt? Vì sao? Cái giá khi AI sai? | TODO | TODO | **Act-first có thời gian chờ:** AI tự tạo thẻ việc và lên lịch nhắc ngay cho các đầu việc (kể cả tự đoán nháp ở mục mập mờ) để không ai bị quên sau họp, nhưng **giữ trạng thái chờ 15 phút** để con người sửa/thu hồi; **Cái giá khi sai:** nếu người dùng không kiểm tra, AI có thể nhắc sai giờ (`15:00` thay vì `20:00`) hoặc gán nhầm 1 người cho phần số liệu làm cả nhóm hiểu nhầm/làm trùng (~2 tiếng làm bù như Day 17). |
| **3. Evidence & Uncertainty (Minh chứng & Độ bất định):** Căn cứ trích dẫn câu gốc và cảnh báo chỗ mập mờ/thiếu hạn hiển thị ra sao? | TODO | TODO | Mỗi thẻ việc đính kèm trích dẫn nguyên văn câu thoại gốc có mốc giờ (`[21:38]`–`[21:44]`) để đối chiếu ngay; đồng thời hiển thị badge **Độ tin cậy thấp** và bộ đếm *“Có 1 mục độ tin cậy thấp”* cho phần tổng hợp số liệu 50 form (chưa chốt người/hạn) và mục đổi giờ phút chót. |
| **4. Control & Recovery (Kiểm soát & Phục hồi):** Người dùng can thiệp (*Preview / Edit / Reject / Stop / Undo*) và quay về thủ công bằng cách nào? | TODO | TODO | Can thiệp trực tiếp 1 chạm trên từng thẻ bằng nút **Báo nhầm người**, **Đổi hạn** (*Edit*) hoặc bỏ thẻ (*Reject*); có nút **Dừng & Hoàn tác toàn bộ (Undo)** để thu hồi toàn bộ thẻ việc + lịch nhắc AI vừa đẩy và quay về tự ghi thủ công; kèm nút **Reset** đưa prototype về trạng thái ban đầu. |

---

## Chặng 5 · Kịch bản Thử nghiệm dùng chung (Test Script)

- **Relevant Context Question (≤ 2 phút đầu):**
  > “Gần đây bạn có từng gặp khó khăn khi **chốt lại ai làm việc gì và hạn khi nào sau một buổi họp nhóm online** không?”
- **Outcome Task (chỉ nêu đích đến, không chỉ tay vào nút bấm):**
  > “Trong tình huống này, bạn hãy thử sử dụng từng phương án thiết kế để **trong vai Lan, chốt lại danh sách công việc chính xác cho cả nhóm (ai làm việc gì, hạn cụ thể khi nào — đặc biệt đảm bảo phần việc của bạn và phần tổng hợp số liệu khảo sát không bị sai giờ, hiểu nhầm người làm hoặc thiếu hạn) rồi lưu/gửi cho nhóm**.”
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
