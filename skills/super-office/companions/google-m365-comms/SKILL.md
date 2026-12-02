---
name: google-m365-comms
description: Playbook cho Google Workspace CLI (Docs, Sheets, Slides, Drive, Gmail, Calendar, Meet, Tasks), Microsoft 365 interop, Email doanh nghiệp Việt/Anh, Biên bản họp, SOP, Kế hoạch kinh doanh và CV/Resume chuẩn ATS.
---

# Google Workspace, Giao tiếp Doanh nghiệp & Hồ sơ Nhân sự (`google-m365-comms`)

## 1. Google Workspace CLI (`engines/google-workspace-cli/INDEX.md`)

- **Docs & Drive:** Đọc/ghi tài liệu Google Docs (`gws-docs`, `gws-docs-write`), quản lý & upload tài liệu (`gws-drive`, `gws-drive-upload`).
- **Sheets:** Đọc bảng tính (`gws-sheets-read`), ghi nối dòng dữ liệu (`gws-sheets-append`), áp dụng cùng kỷ luật công thức động `excel-vn-standards`.
- **Slides:** Tạo/cập nhật Google Slides (`gws-slides`) theo đúng 5 preset tối giản tại `companions/minimal-slide-presets/`.
- **Gmail, Calendar, Meet & Tasks:** Triage hộp thư (`gws-gmail-triage`), soạn/trả lời email (`gws-gmail-send`, `gws-gmail-reply`), xem & đặt lịch (`gws-calendar-agenda`, `gws-calendar-insert`), biến email thành đầu việc (`gws-workflow-email-to-task`).

## 2. Quy chuẩn Email, Memo & SOP Doanh nghiệp

1. **Email giao dịch / Phản hồi khách hàng (Tiếng Việt & Tiếng Anh):**
   - **Tiêu đề rõ ngữ cảnh:** `[Dự án/Mã HĐ] – [Hành động cần làm] – [Mốc thời gian]`.
   - **Mở đầu đi thẳng vấn đề** trong 2 dòng đầu; phần thân tách bullet tối đa 3–5 ý; kết thúc bằng **Next Step + Thời hạn cụ thể**.
2. **Biên bản họp & Weekly Review:**
   - Mọi cuộc họp phải chốt thành bảng **Action Items (Đầu việc · Người phụ trách · Deadline)** dùng `companions/vn-admin-templates/bien-ban-cuoc-hop.md` hoặc `engines/composio-office/meeting-insights-analyzer/SKILL.md`.
3. **SOP (Standard Operating Procedure):**
   - Cấu trúc chuẩn: `Mục tiêu` → `Phạm vi & Vai trò (RACI)` → `Quy trình từng bước (Input → Action → Output)` → `Checklist kiểm tra`.

## 3. Hồ sơ Nhân sự & CV / Resume Chuẩn ATS

- Khi viết CV, Cover Letter hoặc JD tuyển dụng, đọc `engines/dnd-office-vn/hr-comms-biz/executive-resume-writer/SKILL.md`, `resume-ats-optimizer/SKILL.md`, hoặc `engines/composio-office/tailored-resume-generator/SKILL.md`:
  - Dùng bố cục **1 cột sạch** (hoặc 2 cột nhẹ không dùng text-box phức tạp làm hỏng máy quét ATS).
  - Mọi thành tích lượng hóa theo công thức `Action Verb + Metric + Impact` (ví dụ: *"Tối ưu quy trình xử lý đơn giúp giảm 35% thời gian giao hàng"*).
  - Xuất `.docx` hoặc `.pdf` chuẩn A4 font `Inter` / `Calibri` / `Times New Roman` sắc nét.
