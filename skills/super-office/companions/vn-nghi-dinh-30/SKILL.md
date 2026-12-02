---
name: vn-nghi-dinh-30
description: Quy chuẩn thể thức và kỹ thuật trình bày văn bản hành chính Việt Nam theo Nghị định 30/2020/NĐ-CP (A4, lề chuẩn, Times New Roman Unicode, 11 thành phần thể thức, viết hoa Phụ lục II, ký số & đóng dấu).
---

# Quy chuẩn Thể thức Văn bản Hành chính — Nghị định 30/2020/NĐ-CP

Dùng cho mọi Công văn, Quyết định, Thông báo, Tờ trình, Báo cáo, Biên bản, Hợp đồng & Phụ lục chuẩn Việt Nam khi xuất `.docx` hoặc `.pdf`.

## 1. Khổ giấy, Lề trang & Font chữ (Điều 8, Phụ lục I NĐ 30/2020/NĐ-CP)

| Thông số | Quy chuẩn bắt buộc | Giá trị OOXML / CSS quy đổi |
|---|---|---|
| **Khổ giấy** | A4 (`210 × 297 mm`) | `w=11906, h=16838` twips |
| **Lề trên** | `20 – 25 mm` (khuyến nghị `20 mm`) | `1134 twips` |
| **Lề dưới** | `20 – 25 mm` (khuyến nghị `20 mm`) | `1134 twips` |
| **Lề trái** | `30 – 35 mm` (khuyến nghị `30 mm`) | `1701 twips` |
| **Lề phải** | `15 – 20 mm` (khuyến nghị `20 mm`) | `1134 twips` |
| **Font chữ** | **Times New Roman** (Unicode TCVN 6909:2001) | Màu đen `#000000` |
| **Giãn dòng** | Tối thiểu đơn (`1.0`), tối đa `1.5` (khuyến nghị `1.15–1.25`) | `line=276..300` |
| **Khoảng cách đoạn** | Tối thiểu `6pt` (`Before` hoặc `After = 6pt`) | `spaceAfter=120` twips |
| **Thụt đầu dòng** | `1.0 cm` hoặc `1.27 cm` (`1 default tab`) | `firstLine=720` twips |
| **Đánh số trang** | Cỡ `13–14pt` đứng, căn giữa lề trên hoặc dưới, **không hiển thị trang 1** | `differentFirstPage=true` |

## 2. Bảng Cỡ chữ & Kiểu chữ 11 Thành phần Thể thức (Phụ lục I)

Khối đầu trang dùng bảng 2 cột không viền (`border: none`), cột trái ~`42%` (Tên cơ quan & Số/Ký hiệu), cột phải ~`58%` (Quốc hiệu, Tiêu ngữ, Địa danh & Ngày tháng).

| Thành phần | Cỡ chữ | Kiểu chữ | Trình bày & Đường kẻ |
|---|---|---|---|
| **1. Quốc hiệu** | `12 – 13 pt` | IN HOA, đứng, **Đậm** | `CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM` |
| **2. Tiêu ngữ** | `13 – 14 pt` | In thường (viết hoa chữ đầu), đứng, **Đậm** | `Độc lập - Tự do - Hạnh phúc` + gạch ngang nét liền dưới dòng, dài bằng độ dài chữ |
| **3. Cơ quan chủ quản** | `12 – 13 pt` | IN HOA, đứng, Thường | Căn giữa cột trái (nếu có) |
| **4. Cơ quan ban hành** | `12 – 13 pt` | IN HOA, đứng, **Đậm** | Đường kẻ ngang dưới dài `1/3 – 1/2` chiều dài dòng tên cơ quan |
| **5. Số, ký hiệu** | `13 pt` | In thường, đứng | `Số: .../CV-CÔNGTY` (`Số:` thường, ký hiệu IN HOA) |
| **6. Địa danh, ngày tháng** | `13 – 14 pt` | In thường, *Nghiêng* | `Hà Nội, ngày 02 tháng 12 năm 2026` (thêm số `0` trước ngày `1–9`, tháng `1–2`) |
| **7. Tên loại & Trích yếu** | `13 – 14 pt` | Tên loại IN HOA **Đậm**; Trích yếu thường **Đậm** | Căn giữa; dưới trích yếu có đường kẻ ngang `1/3 – 1/2` độ dài dòng (Công văn ghi `V/v ...` dưới Số/Ký hiệu, cỡ `12–13pt`, đứng) |
| **8. Nội dung văn bản** | `13 – 14 pt` | In thường, đứng, Căn đều (`Justify`) | Phần/Chương/Mục/Điều in đậm; Điều `13–14pt` đậm |
| **9. Quyền hạn, chức vụ** | `13 – 14 pt` | IN HOA, đứng, **Đậm** | `TM.`, `KT.`, `TL.`, `TUQ.` đứng đậm; họ tên người ký **Đậm**, cách chức vụ 3–4 dòng trống để ký |
| **10. Nơi nhận** | `12 pt` (`Nơi nhận:`) / `11 pt` (danh sách) | `Nơi nhận:` *Nghiêng*, **Đậm**; danh sách thường | Gạch đầu dòng từng nơi nhận, kết thúc bằng dấu `;`, dòng cuối `Lưu: VT, ...` |
| **11. Phụ lục** | `14 pt` (`Phụ lục`) / `13–14 pt` tiêu đề | `Phụ lục` **Đậm**; tiêu đề IN HOA **Đậm** | Ghi góc trên bên phải hoặc căn giữa đầu trang phụ lục; đánh số trang riêng |

## 3. Bảng Viết Tắt Tên Loại Văn Bản (Phụ lục III NĐ 30)

- `QĐ`: Quyết định · `CV`: Công văn (không ghi chữ Công văn trên tiêu đề, viết tắt trong Số/Ký hiệu) · `TB`: Thông báo · `TTr`: Tờ trình · `BC`: Báo cáo · `BB`: Biên bản · `KH`: Kế hoạch · `HD`: Hướng dẫn · `NQ`: Nghị quyết · `QC`: Quy chế · `HĐ`: Hợp đồng · `PLHĐ`: Phụ lục hợp đồng · `UQ`: Giấy ủy quyền.

## 4. Quy tắc Viết hoa (Phụ lục II) & Bảo vệ Dấu Chữ ký

1. **Viết hoa đúng chuẩn NĐ30:**
   - Viết hoa chữ cái đầu âm tiết thứ nhất của tên cơ quan, tổ chức khi nói chung hoặc tên riêng (`Công ty Cổ phần...`, `Ủy ban nhân dân...`, `Sở Tài chính...`, `Giám đốc`, `Chủ tịch Hội đồng quản trị` chỉ viết hoa chức danh nhà nước/Chính phủ/cơ quan theo ngữ cảnh chính xác).
   - Danh từ riêng chỉ tên người, địa danh hành chính viết hoa tất cả các âm tiết tạo thành tên riêng (`Thành phố Hồ Chí Minh`, `tỉnh Quảng Ninh`).
2. **Không bao giờ để mồ côi khối chữ ký (`KeepWithNext`):**
   - Bảng 2 cột ký tên (`ĐẠI DIỆN BÊN A` / `ĐẠI DIỆN BÊN B` hoặc `Nơi nhận` / `Chức vụ ký`) phải giữ cùng ít nhất 2 dòng nội dung cuối hoặc đoạn kết luận, tuyệt đối không để rớt trơ trọi trang cuối.
3. **Ký số điện tử (Khoản 2 Điều 13 & Phụ lục I):**
   - Ảnh chữ ký số màu xanh/đen sắc nét đặt tại vùng trống chữ ký, không đóng khung viền quanh ảnh, kèm timestamp & tên người ký theo chuẩn Thông tư/NĐ 30 nếu là bản điện tử.
