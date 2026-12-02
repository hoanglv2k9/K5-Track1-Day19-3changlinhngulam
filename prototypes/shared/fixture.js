/**
 * Dữ liệu mẫu & Khung bối cảnh dùng chung (70% Invariants) — Nhóm 3changlinhngulam (Case 6)
 * Cả 3 Option A, B, C đều nhúng file này để đảm bảo cùng đối tượng, cùng tình huống,
 * cùng nhiệm vụ (Outcome Task) và cùng bản chép lời cuộc họp (Transcript).
 */
window.LAB19_SHARED = {
  teamName: "3changlinhngulam",
  caseTitle: "Case 6 — Biên bản & chia việc sau họp nhóm",
  scenario: {
    meetingTitle: "Họp chốt bài thuyết trình giữa kỳ (Nhóm 4 người)",
    platform: "Google Meet · Thời lượng 42 phút · Vừa kết thúc lúc 21:45 Thứ Năm",
    role: "Lan (thành viên tham gia cuộc họp, phụ trách rà soát lại đầu việc cho nhóm)",
    contextSummary:
      "Nhóm 4 người (Minh, Lan, Tuấn, Hà) vừa tắt phòng họp Google Meet lúc 21:45 tối Thứ Năm sau khi bàn nhanh các phần việc chuẩn bị cho buổi duyệt bài thuyết trình cuối tuần.",
    outcomeTask:
      "Trong vai Lan, bạn hãy sử dụng công cụ này để chốt lại danh sách công việc chính xác cho cả nhóm (ai làm việc gì, hạn cụ thể khi nào — đặc biệt đảm bảo phần việc của bạn và phần tổng hợp số liệu khảo sát không bị sai giờ, hiểu nhầm người làm hoặc thiếu hạn) rồi lưu/gửi cho nhóm."
  },
  members: [
    "Minh (Nhóm trưởng)",
    "Lan (Bạn)",
    "Tuấn",
    "Hà",
    "Chưa chốt — Cần hỏi lại nhóm"
  ],
  transcript: [
    {
      id: "t1",
      time: "21:38",
      speaker: "Minh",
      text: "Ok vậy phần mở đầu với khung slide lý thuyết Tuấn nhận nhé, tối Thứ Bảy 22:00 gửi bản nháp lên folder chung nha."
    },
    {
      id: "t2",
      time: "21:39",
      speaker: "Tuấn",
      text: "Ok chốt Thứ Bảy 22:00 mình nộp phần khung slide lý thuyết."
    },
    {
      id: "t3",
      time: "21:40",
      speaker: "Minh",
      text: "Còn phần thiết kế lại giao diện demo thì Lan làm giúp nhóm nhé, kịp trước buổi duyệt chiều Chủ Nhật 15:00 được không?"
    },
    {
      id: "t4",
      time: "21:41",
      speaker: "Lan (Bạn)",
      text: "Được nha, nhưng chắc tối Chủ Nhật 20:00 mình mới xong bản hoàn chỉnh vì chiều Chủ Nhật mình vướng ca học."
    },
    {
      id: "t5",
      time: "21:41",
      speaker: "Minh",
      text: "À ok thế chốt theo giờ tối Chủ Nhật của Lan nhé."
    },
    {
      id: "t6",
      time: "21:42",
      speaker: "Hà",
      text: "Ơ còn phần tổng hợp số liệu khảo sát 50 form thì sao? Hôm trước mình tải file thô về rồi mà chưa lọc biểu đồ."
    },
    {
      id: "t7",
      time: "21:43",
      speaker: "Minh",
      text: "Ừ phần số liệu đó quan trọng đấy, Hà với Tuấn xem ai rảnh thì xử lý sớm giúp nhóm trước khi ghép slide nhé."
    },
    {
      id: "t8",
      time: "21:44",
      speaker: "Hà",
      text: "Để mai mình xem lịch thế nào rồi nhắn lại trên Zalo nha. Thôi muộn rồi mình out trước nhé, bye mọi người!"
    }
  ],

  /**
   * Hàm dựng sẵn Màn hình 1 (Common Context) dùng chung cho cả Option A, B, C
   */
  renderCommonContext: function (containerEl, config) {
    if (!containerEl) return;
    var s = this.scenario;
    var linesHtml = this.transcript
      .map(function (line) {
        return (
          '<div class="transcript-line" id="ctx-' +
          line.id +
          '">' +
          '<span class="transcript-time">[' +
          line.time +
          "]</span> " +
          '<strong class="transcript-speaker">' +
          line.speaker +
          ":</strong> " +
          '<span class="transcript-text">“' +
          line.text +
          "”</span>" +
          "</div>"
        );
      })
      .join("");

    containerEl.innerHTML =
      '<div class="card context-card">' +
      '  <div class="badge-row">' +
      '    <span class="pill pill-neutral">Màn hình 1/3 · Bối cảnh dùng chung (70% Invariant)</span>' +
      '    <span class="pill pill-option">' +
      (config.optionBadge || "Option") +
      "</span>" +
      "  </div>" +
      '  <h2 class="section-title">' +
      s.meetingTitle +
      "</h2>" +
      '  <p class="meta-line">' +
      s.platform +
      " · <strong>Vai của bạn:</strong> " +
      s.role +
      "</p>" +
      '  <div class="task-callout">' +
      '    <div class="task-callout-title">Nhiệm vụ của bạn (Outcome Task — giống nhau ở cả A, B, C):</div>' +
      "    <p>" +
      s.outcomeTask +
      "</p>" +
      "  </div>" +
      '  <div class="transcript-box">' +
      '    <div class="transcript-header">Đoạn cuối cuộc họp vừa diễn ra (Bản chép lời thô — 21:38 → 21:44)</div>' +
      linesHtml +
      "  </div>" +
      '  <div class="expectation-banner">' +
      '    <strong>Trước khi tiếp tục (' +
      (config.optionBadge || "Phương án này") +
      "):</strong> " +
      (config.expectationText || "") +
      "  </div>" +
      '  <div class="action-bar right">' +
      '    <button type="button" class="btn btn-primary" id="btn-start-option">' +
      (config.ctaLabel || "Tiếp tục sang bước xử lý đầu việc →") +
      "</button>" +
      "  </div>" +
      "</div>";

    var btn = containerEl.querySelector("#btn-start-option");
    if (btn && typeof config.onStart === "function") {
      btn.addEventListener("click", config.onStart);
    }
  }
};
