# Slide Preset 4: Tahoe Glass Product Deck (Modern Product & SaaS)

- **Canvas:** `16:9` (`13.333 × 7.5 in`), phù hợp cả `.pptx` lẫn HTML Presentation (`frontend-slides`).
- **Màu sắc:**
  - Nền tĩnh: `#ECEFF4` (Light) hoặc `#0E1118` (Dark) — phẳng sạch, không dùng blob cầu vồng.
  - Thẻ Bento: Light `#FFFFFF` (`alpha 0.88`, viền `#CBD5E1` `0.75pt`) / Dark `#161A23` (viền `rgba(255,255,255,0.11)` `0.75pt`), bo góc `14–18px`.
  - Màu nhấn duy nhất: `#0071E3` (Light) / `#0A84FF` (Dark).
- **Bố cục Bento đặc trưng:**
  - **Slide Tổng quan tính năng:** Lưới `2×2` hoặc `3+2` ô Bento đều nhau, góc trái mỗi ô chỉ có 1 icon SVG nét mảnh `1.7px` + tiêu đề 3–5 chữ + mô tả 1 câu.
  - **Slide So sánh Trước / Sau:** 2 thẻ lớn đối xứng (`Trước đây` nền xám nhạt chữ trầm vs `Giải pháp mới` viền nhấn `#0A84FF`).
- **Ghi chú kỹ thuật:** Trong `.pptx`, mô phỏng kính sạch bằng solid surface có độ tương phản cao + viền mảnh sáng cạnh trên để khi trình chiếu trên Windows/macOS đều sắc nét đồng nhất; trong HTML deck (`frontend-slides`), dùng `backdrop-filter: blur(20px)`.
