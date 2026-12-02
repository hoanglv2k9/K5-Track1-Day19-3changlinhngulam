# Thư mục chứa mã nguồn 3 Micro-prototypes (A / B / C)

Cả 3 Option A, B, C bắt buộc nhúng chung `../shared/styles.css` và `../shared/fixture.js` để giữ đúng **70% Invariants** (cùng bối cảnh, cùng đoạn transcript 8 câu thoại, cùng nhiệm vụ Outcome Task và cùng hệ thống nút/màu sắc).

## Cách dùng nhanh cho Hiếu (`option-a`) và Huy (`option-c`)

Trong `option-a/index.html` hoặc `option-c/index.html`:
```html
<link rel="stylesheet" href="../shared/styles.css" />
<script src="../shared/fixture.js"></script>
<script>
  // Dựng tự động Màn hình 1 (Common Context) giống hệt nhau ở cả 3 Option:
  window.LAB19_SHARED.renderCommonContext(document.getElementById("screen-1"), {
    optionBadge: "Option A · Tự trị thấp (User-Led)",
    expectationText: "Mô tả ngắn 1 câu cho người dùng hiểu rõ AI làm gì và KHÔNG làm gì trước khi bấm.",
    ctaLabel: "Bắt đầu chốt đầu việc →",
    onStart: function () { /* chuyển sang Màn hình 2 */ }
  });
</script>
```

- Xem mẫu hoàn chỉnh tại `option-b/index.html` (của Hoàng).
