# super-office — Trí's Office, Legal & Minimalist Deck Constitution

This file is user-owned and **never overwritten** by `scripts/sync.mjs`. Read it before generating any Word document, Vietnamese contract, Excel workbook, PDF, or PowerPoint presentation.

## 1. Văn bản hành chính & Hợp đồng Việt Nam (NĐ 30/2020/NĐ-CP)

- **Thể thức bắt buộc cho văn bản hành chính & hợp đồng VN:**
  - Khổ giấy A4 (`210 × 297 mm`), đặt lề chuẩn: **Trái `30–35 mm`**, **Phải `15–20 mm`**, **Trên `20–25 mm`**, **Dưới `20–25 mm`**.
  - Font chữ bắt buộc: **Times New Roman** (Unicode TCVN 6909:2001). Tuyệt đối không dùng font VNI/TCVN3 cũ hoặc Arial/Calibri cho văn bản hành chính/hợp đồng VN.
  - Nội dung chính cỡ `13pt–14pt`, căn đều (`Justify`), lùi đầu dòng đoạn văn `1.0–1.27 cm`, giãn đoạn `Before/After 6pt`, giãn dòng `1.15–1.25`.
  - Quốc hiệu `CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM` (in hoa, đứng, đậm, `12–13pt`), Tiêu ngữ `Độc lập - Tự do - Hạnh phúc` (chữ đầu viết hoa, đứng, đậm, `13–14pt`) kèm đường kẻ ngang mảnh đúng bằng độ dài dòng tiêu ngữ.
- **Kỷ luật pháp lý & điều khoản:**
  - Luôn ghi rõ **căn cứ pháp lý hiện hành** (BLDS 2015, BLLĐ 2019, Luật TM 2005, Luật GDĐT 2023, NĐ 123/2020 & NĐ 70/2025, NĐ 13/2023 & Luật BVDLCN 2025).
  - Kiểm tra trần phạt vi phạm thương mại (**tối đa 8%** phần nghĩa vụ bị vi phạm theo Điều 301 Luật Thương mại 2005), điều khoản bất khả kháng, bảo mật, giải quyết tranh chấp (Tòa án / VIAC), và không để sót placeholder `[...]` chưa điền khi xuất file hoàn chỉnh.

## 2. PowerPoint / Slides Tối Giản Hiện Đại (Anti-Clutter Law)

- **Thẩm mỹ tối giản chuẩn mực:**
  - Áp dụng 1 trong 5 preset tại `companions/minimal-slide-presets/`: `apple-keynote-dark`, `swiss-editorial-deck`, `consulting-scqa-clean`, `tahoe-glass-product-deck`, `mono-architectural-deck`.
  - Tối đa **1 màu nhấn** trên nền trung tính sạch (`#FAF9F6`, `#FFFFFF`, `#0A0B0E`).
  - **Cấm tuyệt đối:** clipart 3D, gradient cầu vồng, phát sáng neon, đổ bóng nặng nề, icon sặc sỡ nhồi mọi dòng bullet, hoặc nhồi > 60 từ lên một slide.
  - **1 slide = 1 thông điệp (Action Title):** Tiêu đề nêu kết luận/ý chính, khoảng trắng >= 30% diện tích slide, font không chân sạch (`SF Pro Display`, `Inter`, `Plus Jakarta Sans`) hỗ trợ đầy đủ dấu tiếng Việt (`line-height >= 1.2`).

## 3. Excel & Tài chính (Zero Hardcoded Totals)

- **Công thức động 100%:** Tuyệt đối không tính tay ngoài rồi gõ số cứng vào ô tổng/lợi nhuận/thuế. Mọi phép tính phải dùng công thức Excel (`SUM`, `SUMIFS`, `XLOOKUP`, `INDEX/MATCH`, `IFERROR`).
- **Quy ước màu 3 lớp:** Nhập liệu (`#0000FF` xanh dương), Công thức nội bộ (`#000000` đen), Tham chiếu sheet khác (`#008000` xanh lá).
- **Định dạng Việt Nam:** Tiền tệ `#,##0 "₫"`, ngày `dd/mm/yyyy`, cột số dùng font canh phải sạch sẽ.

## 4. Cổng Kiểm Tra Bắt Buộc Trước Khi Giao File

- Render kiểm tra thị giác (convert sang PDF/ảnh via LibreOffice + `pdftoppm` khi có trên máy) để bảo đảm không tràn lề, không rớt chữ ký sang trang trắng riêng lẻ, không lỗi `#REF!`/`#DIV/0!`/`#VALUE!`/`#NAME?` trong Excel, và không vỡ dấu tiếng Việt.
