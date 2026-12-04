# K5-Track1-Day19 – 3changlinhngulam

> Báo cáo nhóm Lab Ngày 19 (*Three Prototypes, One Next Change*) – Nhóm `3changlinhngulam`.

## 1. Case của nhóm

- **Case nghiên cứu (giữ nguyên từ Ngày 17):** **Case 6 – Meeting notes: Biên bản và chia việc tự động.**
- **Danh sách thành viên:** Xem [TEAM.md](TEAM.md) (`Đỗ Minh Hiếu – 2A202603402`, `Lê Văn Hoàng – 2A202603357`, `Nguyễn Quang Huy – 2A202603768`).
- **Tài liệu thiết kế chi tiết (Chặng 1–3 & Chặng 5):** Xem [three-option-design-sheet.md](three-option-design-sheet.md).

---

## 2. Hypothesis Problem

- **Phát biểu giả thuyết vấn đề (5 thành tố):**
  > Khi buổi họp nhóm vừa kết thúc, thành viên nhận việc gặp khó khi xác định mình phụ trách việc gì và phải hoàn thành khi nào, bởi vì nhóm chưa chốt rõ người phụ trách và hạn cuối cho từng việc, dẫn đến việc họ phải nhắn hỏi lại, có khi còn hiểu nhầm và làm trùng phần việc của nhau.
- **Bằng chứng kế thừa từ Insight Summary Ngày 17:** *“Họp xong thì mọi người out chứ không ai nói với ai là cần phải làm điều gì cụ thể.”* Rồi: *“Hôm sau mình nhắn nhóm hỏi lại khi nào hết hạn thì mới biết là vào thứ Sáu.”* (Hiếu, P1)
- **Ẩn số then chốt cần buổi thử hôm nay trả lời:** Sau khi xem lại nội dung họp, người thử có xác định được hạn cuối cho việc của mình và nhận ra việc nào vẫn cần hỏi lại trước khi gửi kết quả cho nhóm không?

---

## 3. Three Solution Options

> Cả 3 phương án dùng chung 70% bối cảnh, nhiệm vụ và dữ liệu mẫu; phân kỳ 30% ở cơ chế vận hành và mức độ tự trị Người – AI. Đường dẫn tổng hợp xem thêm tại [prototype-link.md](prototype-link.md).

| Phương án | Cơ chế vận hành & Phân vai Người – AI | Phụ trách dựng | Link Prototype |
|---|---|---|---|
| **Option A** | **User-Led + AI Suggest-on-Demand (Tự trị thấp):** Người dùng tự ghi việc / người / deadline; chỉ khi người dùng bấm *“Tìm câu gốc”* thì AI mới trích câu liên quan để đối chiếu; xem trước rồi tự gửi, có Thu hồi (Undo) & Reset. | Đỗ Minh Hiếu (`2A202603402`) | [Mở Option A](https://hoanglv2k9.github.io/K5-Track1-Day19-3changlinhngulam/prototypes/option-a/) *(mã nguồn: [`prototypes/option-a/`](prototypes/option-a/))* |
| **Option B** | **Co-creation Draft & Ambiguity Warning (Tự trị vừa):** AI phác thảo sẵn bảng nháp đầu việc kèm trích dẫn câu nói gốc, nhưng khoanh vàng dừng lại ở các mục nói lấp lửng/xung đột giờ để người dùng tự rà soát, điền chốt xong mới ghim lên nhóm chat (có chỉnh sửa tại chỗ, bỏ nháp nhập tay & thu hồi Undo). | Lê Văn Hoàng (`2A202603357`) | [Mở Option B](https://hoanglv2k9.github.io/K5-Track1-Day19-3changlinhngulam/prototypes/option-b/) *(mã nguồn: [`prototypes/option-b/`](prototypes/option-b/))* |
| **Option C** | **Proactive Auto-Dispatch + 1-Click Recovery (Tự trị cao):** Ngay khi kết thúc họp, AI tự động trích xuất, đẩy thẻ việc cá nhân hóa và hẹn lịch nhắc kèm đồng hồ đếm ngược 15 phút tự chốt & cảnh báo mục độ tin cậy thấp; người dùng giám sát và sửa/hoàn tác 1 chạm (*Báo nhầm người / Đổi hạn / Dừng & Hoàn tác toàn bộ Undo / Fallback thủ công*). | Nguyễn Quang Huy (`2A202603768`) | [Mở Option C](https://hoanglv2k9.github.io/K5-Track1-Day19-3changlinhngulam/prototypes/option-c/) *(mã nguồn: [`prototypes/option-c/`](prototypes/option-c/))* |

---

## 4. Đóng góp của từng thành viên

### Đỗ Minh Hiếu – 2A202603402
- **Option phụ trách dựng:** Option A ([`prototypes/option-a/index.html`](prototypes/option-a/index.html)).
- **Đóng góp vào Human–AI Decision Table & Thiết kế chung:** Viết 5 parts giả thuyết chặng 1 + bảng 2.1 (70% invariant) + 5 tiêu chí option A (2.2) + distance check A-B + 4 trụ cột cho option A (chặng 3) trong [three-option-design-sheet.md](three-option-design-sheet.md)
- **Kiểm thử thực địa & Hỗ trợ đồng đội:** Điều phối phiên thử trọn bộ A/B/C với Tester P1 ([prototype-feedback-2A202603402.md](prototype-feedback-2A202603402.md)); TODO.

### Lê Văn Hoàng – 2A202603357
- **Option phụ trách dựng:** **Option B – Co-creation Draft & Ambiguity Warning** ([`prototypes/option-b/index.html`](prototypes/option-b/index.html)).
- **Đóng góp vào Human–AI Decision Table & Thiết kế chung:** Thiết kế cột Option B trong bảng *30% Variables*, viết đối chiếu *Distance Check (Option B vs Option C)* và 4 trụ cột *Expectation, Role & Agency (Act/Ask/Don't Act), Evidence & Uncertainty, Control & Recovery* cho Option B trong [three-option-design-sheet.md](three-option-design-sheet.md).
- **Kiểm thử thực địa & Hỗ trợ đồng đội:** Khởi tạo cấu trúc repo nhóm, chia task lên GitHub Issues và dựng toàn bộ bộ khung 70% dùng chung ([`prototypes/shared/fixture.js`](prototypes/shared/fixture.js), [`styles.css`](prototypes/shared/styles.css), trang điều hướng [`prototypes/index.html`](prototypes/index.html)) để cả 3 Option dùng chung bối cảnh & dữ liệu mẫu; điều phối phiên thử trọn bộ A/B/C với Tester P2 ([prototype-feedback-2A202603357.md](prototype-feedback-2A202603357.md)).

### Nguyễn Quang Huy – 2A202603768
- **Option phụ trách dựng:** **Option C – Proactive Auto-Dispatch + 1-Click Recovery** ([`prototypes/option-c/index.html`](prototypes/option-c/index.html)).
- **Đóng góp vào Human–AI Decision Table & Thiết kế chung:** Thiết kế cột Option C trong bảng *30% Variables* (mục 2.2), viết đối chiếu *Distance Check (Option A vs Option C)* (mục 2.3), hoàn thiện 4 trụ cột *Expectation, Role & Agency, Evidence & Uncertainty, Control & Recovery* cho Option C (Chặng 3), và soạn *Relevant Context Question* + *Outcome Task* dùng chung (Chặng 5) trong [three-option-design-sheet.md](three-option-design-sheet.md).
- **Kiểm thử thực địa & Hỗ trợ đồng đội:** Điều phối phiên thử trọn bộ A/B/C theo thứ tự `C → A → B` với Tester P3 ([prototype-feedback-2A202603768.md](prototype-feedback-2A202603768.md)).

---

## 5. Dữ liệu kiểm thử & Bài học

> Chi tiết từng phiên xem tại: [Hiếu – P1](prototype-feedback-2A202603402.md) · [Hoàng – P2](prototype-feedback-2A202603357.md) · [Huy – P3](prototype-feedback-2A202603768.md) và bản tổng hợp đầy đủ tại [group-feedback-synthesis.md](group-feedback-synthesis.md).

### 5.1 Tóm tắt 3 phiên kiểm thử

| Nội dung đối chiếu | Phiên 1 – Hiếu (P1) | Phiên 2 – Hoàng (P2) | Phiên 3 – Huy (P3) | Quy luật lặp lại / Điểm đối lập |
|---|---|---|---|---|
| **First Action** | TODO | TODO | TODO | TODO |
| **Major Breakdown** | TODO | TODO | TODO | TODO |
| **Control Taken** | TODO | TODO | TODO | TODO |
| **Selected Option** | TODO | TODO | TODO | TODO |
| **Key Trade-off** | TODO | TODO | TODO | TODO |

### 5.2 Quyết định Next Change & Ẩn số còn lại
- **Đúng MỘT Next Change duy nhất cho vòng tiếp theo:** Giữ cơ chế AI tự điền sẵn thẻ việc của **Option C** để giảm công nhập tay, nhưng **chặn tự động chốt/gửi nhắc ở riêng các thẻ có độ tin cậy thấp hoặc xung đột giờ** (kết hợp điểm an toàn của **Option B**): cho phép bấm chip gợi ý giờ là áp dụng ngay 1 chạm (không đánh dấu “đã sửa” nếu chưa đổi giá trị), đồng thời hiển thị nổi bật thao tác đổi người phụ trách hoặc chuyển thẻ mập mờ sang trạng thái *“Chờ hỏi lại nhóm”* thay vì buộc xóa hẳn thẻ.
- **Dữ kiện thực tế từ 3 phiên test dẫn tới quyết định này:** (1) **0/3 tester chọn Option A** vì trở ngại nhập liệu thủ công (P1 lúng túng cần 2 lần trợ giúp, P2 ngại gõ tay bỏ trống tên dòng cuối, P3 mất nhiều thời gian gõ tay và điền nhầm người/giờ); (2) **2/3 chọn Option C (P2, P3)** và **1/3 chọn Option B (P1)** nhưng cả 3 đều đọc đối chiếu câu gốc kỹ và lo ngại/vướng lỗi ở chỗ AI đoán sai (P1 vẫn phải sửa đề xuất của AI ở C và muốn duyệt trước khi gửi; P2 lấn cấn xử lý khi gán nhầm tên; P3 trượt lưu giờ `15:00` ở bước đổi hạn 2 chạm và phải thu hồi xóa luôn thẻ số liệu 50 form).
- **Still Unproven (Điều vẫn chưa thể chứng minh sau 3 phiên thử):** TODO

---

## 6. AI Support Log

> Bản đầy đủ xem tại [ai-support-log.md](ai-support-log.md).

- **Lê Văn Hoàng (`2A202603357`):** Dùng Antigravity để tạo khung repo nhóm, dữ liệu cuộc họp mẫu & CSS dùng chung (`prototypes/shared/`), viết mã HTML/CSS/JS cho **Micro-prototype Option B** (`prototypes/option-b/`), nháp cột thiết kế Option B và sắp xếp lại ghi chú quan sát thực tế phiên test P2 vào biểu mẫu; tự rà soát dữ liệu mẫu sát với sự cố Ngày 17, tự sửa bug logic cảnh báo xung đột giờ ở Option B và giữ toàn bộ quan sát từ phiên thử thực tế.
- **Đỗ Minh Hiếu (`2A202603402`):** Dùng Claude Code để soạn nháp các ô Option A, câu Hypothesis Problem và viết mã Micro-prototype Option A (`prototypes/option-a/`); tự điền lại toàn bộ từ draft và rà lại cho khớp dữ liệu mẫu chung; không dùng AI cho phần đóng góp cá nhân và phiếu feedback.
- **Nguyễn Quang Huy (`2A202603768`):** Dùng Antigravity để rà soát yêu cầu Lab Ngày 19 & dữ liệu kế thừa Ngày 17, soạn nháp cột thiết kế Option C + *Distance Check (A vs C)* + câu hỏi Chặng 5 trong `three-option-design-sheet.md`, viết mã HTML/CSS/JS cho **Micro-prototype Option C** (`prototypes/option-c/index.html`) dùng chung `prototypes/shared/`, tự kiểm tra khớp dữ liệu mẫu chung, không dùng AI viết báo cáo cá nhân và phiếu feedback.
- **Những điểm AI gợi ý chưa sát / sai sót và nhóm đã tự tay chỉnh sửa:** Tự rà soát kịch bản dữ liệu mẫu để bám sát đúng 3 sự cố Ngày 17 (không dùng mẫu chung chung); Hoàng tự phát hiện và sửa bug logic ở Option B (trước đó sửa tên việc lại vô tình xóa mất cảnh báo xung đột giờ `15:00 vs 20:00` ở Mục #2); Hiếu rà soát lại toàn bộ Chặng 1 & bảng 2.1 cho khớp `fixture.js` và đối chiếu trích dẫn nguyên văn từ Insight Summary Ngày 17; Huy tự chạy thử đối chiếu luồng A/B/C và giữ toàn bộ phiếu kiểm thử thực địa từ quan sát thật.
