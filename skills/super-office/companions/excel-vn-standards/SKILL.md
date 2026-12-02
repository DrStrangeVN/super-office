---
name: excel-vn-standards
description: Chuẩn dựng bảng tính Excel (.xlsx) chuyên nghiệp cho tài chính, dòng tiền, bảng lương BHXH/TNCN và dashboard vận hành Việt Nam — 100% công thức động, màu 3 lớp, định dạng VNĐ và kiểm tra lỗi công thức.
---

# Chuẩn Excel & Tài chính Việt Nam (`excel-vn-standards`)

## 1. Kiến trúc 3 Lớp & Quy ước Màu Bắt buộc

| Lớp / Ý nghĩa | Màu chữ (Hex) | Nền khuyên dùng | Quy tắc |
|---|---|---|---|
| **Inputs / Giả định** | `#0000FF` (Xanh dương) | `#F4F7FF` nhạt | Chỉ gõ số gốc (lương cơ bản, thuế suất, giá vốn, tỷ lệ tăng trưởng) ở sheet `Inputs` hoặc vùng đầu vào tách biệt. |
| **Formulas (Cùng sheet)** | `#000000` (Đen) | Trắng / Xen kẽ `#FAFAFA` | Toàn bộ phép cộng, nhân, thuế, biên lợi nhuận phải là công thức (`SUM`, `SUMIFS`, `XLOOKUP`, `IFERROR`). |
| **Cross-Sheet Links** | `#008000` (Xanh lá) | Trắng | Công thức kéo từ sheet khác (ví dụ `=Inputs!C12` hoặc `='BangLuong'!K25`). |
| **Header & Total Row** | Trắng trên `#18181B` hoặc Đen trên `#F2F4F7` | Nền rõ ràng | Hàng tổng cộng luôn có đường viền trên mảnh `thin` và viền dưới kép `double`. |

## 2. Định dạng Số & Ngày chuẩn Việt Nam

- **Tiền Việt Nam đồng (VND):** `#,##0 "₫";(#,##0 "₫");"-"` (số âm đóng ngoặc đơn gọn gàng, số `0` hiện `-`).
- **Phần trăm:** `0.0%` (tăng trưởng, biên lợi nhuận, tỷ lệ BHXH).
- **Ngày tháng:** `dd/mm/yyyy` · **Cột mã/ID:** Text `@`, canh giữa hoặc trái.
- **Độ rộng cột & Chiều cao dòng:** Cộng thêm buffer `+4` ký tự vào độ dài lớn nhất để tránh tuyệt đối lỗi `###`; bật `wrap_text=True` trên header và giữ chiều cao dòng >= `22pt`.

## 3. Công thức Chuẩn cho Nghiệp vụ Việt Nam Phổ biến

- **Bảng lương & Bảo hiểm (tham chiếu quy định hiện hành tại sheet `Inputs`):**
  - Đưa tỷ lệ trích đóng BHXH/BHYT/BHTN (phần DN đóng vs NLĐ đóng) và mức trần lương đóng vào `Inputs` thay vì viết chết trong công thức từng dòng.
  - Giảm trừ gia cảnh (bản thân & người phụ thuộc) để ở `Inputs` để cập nhật 1 chỗ ăn toàn bộ bảng lương 12 tháng.
  - Tính thuế TNCN lũy tiến từng phần dùng công thức bậc thang tham chiếu bảng thuế suất ở `Inputs` (tránh `IF` lồng 7 tầng khó kiểm soát nếu có bảng tra).
- **Báo cáo Kết quả Kinh doanh (P&L) & Dòng tiền:**
  - `Doanh thu thuần = Doanh thu gộp - Giảm trừ`
  - `Lợi nhuận gộp = Doanh thu thuần - Giá vốn (COGS)`
  - `EBITDA = Lợi nhuận gộp - Chi phí bán hàng & QLDN`
  - Dùng `SUMIFS` tổng hợp theo Tháng/Quý/Kênh bán hàng từ sheet `Transactions` thô.

## 4. Cổng Kiểm Tra Bắt buộc Trước Khi Giao File `.xlsx`

1. Chạy `libreoffice --headless --convert-to pdf` (hoặc tính lại công thức qua `openpyxl` / OfficeCLI) để ép tính toán công thức.
2. Quét 100% ô trên mọi sheet: **0** lỗi `#REF!`, `#DIV/0!`, `#VALUE!`, `#NAME?`, `#N/A`, `#NUM!`.
3. Xác nhận **0** ô tổng hợp bị gõ số cứng (mọi ô tổng đều bắt đầu bằng `=`).
4. Thiết lập `Print Area` (Khổ A4 ngang `Landscape`, `fitToWidth = 1`, lặp lại dòng tiêu đề khi sang trang) để khách hàng bấm `Ctrl+P` / `⌘P` in ra đẹp ngay.
