# Prototype Feedback Note – Đỗ Minh Hiếu (2A202603402)

- **Người điều phối (Facilitator):** Đỗ Minh Hiếu (`2A202603402`)
- **Tester / Bối cảnh:** `P1` (người đã phỏng vấn ở Ngày 17) · Thứ tự trải nghiệm: `A → B → C`
- **Xác thực bối cảnh đầu buổi (Relevant Context Question):** Bối cảnh đã được nhóm cung cấp "Nhóm bạn họp online, kết thúc lúc 21h45, nội dung chia việc và deadline cho từng người chưa rõ ràng, 3 options cho P1 chọn. P1 sẽ đi từ A -> B -> C và chọn ra option P1 ưng nhất." Facilitator đã không hỏi câu hỏi bối cảnh, chỉ giới thiệu bối cảnh trong thử nghiệm. 

---

## 1. Ghi chép hành vi thực tế (Fact-First)

| Tiêu điểm quan sát hành vi | Ghi chép chi tiết hành vi thực tế (nhìn đâu, bấm gì, nói gì) |
|---|---|
| **First Action (Hành động đầu tiên):** Tester nhìn vào đâu, bấm vào đâu đầu tiên ở từng option? | P1 đọc context trước, lướt qua từng option A, B, C rồi click A và làm theo hướng dẫn trong link. Trong option A, P1 nhìn vào ô "ghi đầu việc" trước, sau đó nhìn sang text gốc. |
| **Hesitation / Misunderstanding (Điểm do dự >3s hoặc hiểu sai):** Chỗ nào khiến tester lúng túng hoặc hiểu nhầm cơ chế? | Trong phần option A P1 khá lúng túng vì chưa rõ cơ chế của option (chưa rõ cần điền gì vào field đầu việc, ghi xong thì ấn vào đâu để ghi nhận), sau khi giải thích lại thì đã hiểu và thao tác được với các nút và chức năng |
| **Evidence Checking (Đọc hay bỏ qua minh chứng):** Tester có kiểm tra câu trích dẫn gốc / cảnh báo độ bất định không? | Có, P1 đọc trích câu gốc, đối chiếu với text gốc trong cả 3 option. |
| **Control & Recovery (Sửa sai / lấy lại quyền kiểm soát):** Tester dùng nút nào (*Edit / Undo / Reject / Reset*) khi kết quả chưa ưng ý? *(Số lần hỏi trợ giúp: 2*) | P1 test cả 3 trong 1 lượt, sử dụng nút Edit để chỉnh sửa đề xuất của AI trong option C. P1 cần 2 lần trợ giúp ở option A do chưa rõ cơ chế. |
| **Selected Option (Phương án được chọn):** | Option B |
| **Trade-offs (Lý do chọn & sự đánh đổi chấp nhận):** Tester sẵn sàng hy sinh điều gì để chọn phương án này? | P1 không chấp nhận để AI tự chủ hoàn toàn để đảm bảo độ chính xác của câu gốc, ở option C P1 dù được AI đề xuất nhưng vẫn kiểm tra lại và sửa đề xuất, sau đó quyết định chọn B |
| **Counter-evidence (Dữ kiện ngược kỳ vọng của nhóm):** Phát hiện nào bất ngờ hoặc đi ngược dự đoán ban đầu? | Nhóm dự đoán option A sẽ được chọn, nhưng tester không chọn A. P1 ở option C dù được đề xuất đầy đủ nhưng vẫn kiểm tra và sửa lại theo ý P1 |

---

## 2. Bóc tách 4 Tầng Tư Duy (The 4 Cognitive Layers)

1. **OBSERVED (Quan sát khách quan thuần túy — thao tác & exact quotes):**
   - P1 quan sát layout page, kiểm tra từng option và cơ chế/chức năng trước khi thực hiện. P1 hỏi về bối cảnh, hỏi về cơ chế, thao tác trên các field của từng option, đọc text gốc và đối chiếu ở từng option, sửa 1 đề xuất của AI trong option C, cuối cùng chọn B. Điều phối viên không ghi lại nguyên văn lời nói của P1.
2. **INTERPRETED (Diễn giải nguyên nhân tâm lý / rào cản nhận thức):**
   - P1 có thể đã gặp khó khăn ở A do trở ngại trong việc điền item vào field và điền xong ấn vào đâu để ghi nhận bởi không biết field có auto-save
3. **DECIDED — NEXT CHANGE (Đề xuất thay đổi cụ thể từ phiên thử này):**
   - Thêm chức năng/indicator thông báo đã tự động lưu để user không cần tìm nút ghi nhận thay đổi.
4. **STILL UNPROVEN (Điều vẫn chưa thể chứng minh chỉ từ phiên thử này):**
   - Chưa thể chắc chắn rằng B là tốt nhất chỉ từ P1. Có thể là personal preferences của P1.
