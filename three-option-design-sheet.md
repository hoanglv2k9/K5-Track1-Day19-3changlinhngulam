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
| **Solution Mechanism (Cơ chế vận hành)** | TODO | TODO | TODO |
| **User Action (Người dùng làm gì?)** | TODO | TODO | TODO |
| **AI Action (AI làm gì?)** | TODO | TODO | TODO |
| **Trigger (Điểm kích hoạt)** | TODO | TODO | TODO |
| **Primary Trade-off (Sự đánh đổi chính)** | TODO | TODO | TODO |

### 2.3 Distance Check (Kiểm tra khoảng cách giải pháp — không nhắc màu sắc/bố cục/câu chữ)

- **Option A khác Option B ở chỗ:** TODO
- **Option B khác Option C ở chỗ:** TODO
- **Option A khác Option C ở chỗ:** TODO

---

## Chặng 3 · Human–AI Decision Table (4 Trụ cột thiết kế)

| Trụ cột thiết kế Human–AI | Option A | Option B | Option C |
|---|---|---|---|
| **1. Expectation (Kỳ vọng):** Người dùng hiểu năng lực & giới hạn của AI bằng cách nào trước khi bấm? | TODO | TODO | TODO |
| **2. Role & Agency (Phân vai):** AI sẽ *Act*, *Ask* hay *Don't Act* ở khoảnh khắc then chốt? Vì sao? Cái giá khi AI sai? | TODO | TODO | TODO |
| **3. Evidence & Uncertainty (Minh chứng & Độ bất định):** Căn cứ trích dẫn câu gốc và cảnh báo chỗ mập mờ/thiếu hạn hiển thị ra sao? | TODO | TODO | TODO |
| **4. Control & Recovery (Kiểm soát & Phục hồi):** Người dùng can thiệp (*Preview / Edit / Reject / Stop / Undo*) và quay về thủ công bằng cách nào? | TODO | TODO | TODO |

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
