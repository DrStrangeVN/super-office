---
name: super-office
description: Unified Office, Vietnamese Legal Contracts (NĐ 30/2020/NĐ-CP), Word (.docx), Excel (.xlsx), PDF/OCR, and Minimalist Modern PowerPoint/HTML Slides hub. Enforces Vietnamese statutory precision and clean modern deck design without clutter.
---

# super-office

One entry point for creating, auditing, and automating **Word (`.docx`)**, **Excel (`.xlsx`)**, **Minimalist Modern PowerPoint / HTML Slides (`.pptx` / `.html`)**, **PDF / OCR**, and **Vietnamese Administrative Documents & Contracts (Nghị định 30/2020/NĐ-CP)**. Never load all engines at once, never edit `engines/`, and always enforce `overrides/preferences.md`.

`<super-office-dir>` is the directory containing this `SKILL.md`. Resolve all relative paths from `<super-office-dir>`.

## Rule 0 — Progressive Disclosure & Task Selection

1. Read `overrides/preferences.md` first.
2. Run the deterministic recommender for the user's office/legal/slide ask:
   ```bash
   super-office-recommend --query "<office/contract/slide task>" --format <docx|xlsx|pptx|pdf|auto>
   ```
3. Read **only** the selected companion/template + 1–2 lane entry files below.

## Task-to-Office Quick Matrix

| Task / Document Type | Companion / Template | Key Engine | Output Standard |
|---|---|---|---|
| **Công văn / QĐ / Thông báo / Tờ trình VN** | `companions/vn-nghi-dinh-30/SKILL.md` | `engines/vn-docs-nd30/SKILL.md` | A4, lề trái 30mm, Times New Roman Unicode |
| **Hợp đồng Lao động / Dịch vụ / Mua bán / Thuê / NDA** | `companions/vn-contracts/SKILL.md` | `engines/dnd-office-vn/INDEX.md` | Chuẩn NĐ30 + BLDS 2015 / BLLĐ 2019 / LTM 2005 (phạt <= 8%) |
| **Rà soát rủi ro & sửa điều khoản HĐ / Pháp lý Web** | `companions/vn-contracts/SKILL.md` | `engines/vn-law-check/SKILL.md` · `engines/vn-legal-open/INDEX.md` | Báo cáo Đỏ/Vàng/Xanh + câu chữ sửa trực tiếp |
| **Excel Tài chính / Dòng tiền / Bảng lương / Kho** | `companions/excel-vn-standards/SKILL.md` | `engines/oria-excel/INDEX.md` · `engines/anthropic-office/xlsx/SKILL.md` | 100% công thức động, màu 3 lớp, 0 lỗi công thức |
| **PowerPoint / Slide Tối giản Hiện đại** | `companions/minimal-slide-presets/INDEX.md` | `engines/officecli/INDEX.md` · `engines/oria-powerpoint/INDEX.md` · `engines/frontend-slides/SKILL.md` | 16:9, <= 45 từ/slide, max 1 màu nhấn, zero clutter |
| **PDF Parse / OCR / Điền biểu mẫu / Word-to-PDF** | `companions/vn-nghi-dinh-30/SKILL.md` | `engines/docling-local/SKILL.md` · `engines/anthropic-office/pdf/SKILL.md` | Docling layout extraction + kiểm tra render |

## 8-Lane Auto-Routing Table

| Lane | Scope & Intent | Entry File to Read | Notes |
|---|---|---|---|
| **1: VN Nghị định 30 & Admin Docs** | Công văn, Quyết định, Thông báo, Tờ trình, Báo cáo, Biên bản chuẩn NĐ 30/2020/NĐ-CP | `companions/vn-nghi-dinh-30/SKILL.md` · `engines/vn-docs-nd30/SKILL.md` | Đủ bảng cỡ chữ 11 thành phần, Phụ lục II viết hoa, Python validator |
| **2: VN Contracts & Legal Compliance** | 6 mẫu HĐ VN sẵn sàng xuất `.docx`, rà soát điều khoản, BVDLCN 2025, TMĐT, HĐĐT NĐ 70/2025 | `companions/vn-contracts/SKILL.md` · `engines/vn-law-check/SKILL.md` · `engines/vn-legal-open/INDEX.md` · `engines/dnd-office-vn/INDEX.md` | Mở `dnd-office-vn` nhóm `vn-legal-contracts/*` |
| **3: Word & Automation Engines** | Tạo/sửa `.docx` OpenXML, form điền sẵn, track changes, OfficeCLI | `engines/anthropic-office/docx/SKILL.md` · `engines/officecli/INDEX.md` · `engines/office-automation/INDEX.md` | Bảo đảm Unicode tiếng Việt & KeepWithNext chữ ký |
| **4: Excel Financial & Ops Modeling** | P&L, DCF, dòng tiền, bảng lương BHXH/TNCN, Pivot & KPI dashboard | `companions/excel-vn-standards/SKILL.md` · `engines/oria-excel/INDEX.md` · `engines/claude-office-pro/INDEX.md` · `engines/anthropic-office/xlsx/SKILL.md` | Kiểm tra LibreOffice 0 lỗi `#REF!`/`#DIV/0!` |
| **5: Minimalist Modern Slide Presets** | 5 bộ template tối giản: Apple Keynote Dark, Swiss Editorial, Consulting SCQA, Tahoe Glass, Mono Arch | `companions/minimal-slide-presets/INDEX.md` | Chọn 1 preset trước khi dựng `.pptx` hoặc HTML deck |
| **6: PowerPoint & Web Deck Builders** | OfficeCLI PPTX, Oria Consulting Decks, Frontend HTML Slides, OMML math/diagrams | `engines/officecli/officecli-pptx/SKILL.md` · `engines/oria-powerpoint/INDEX.md` · `engines/wshobson-pptx/INDEX.md` · `engines/frontend-slides/SKILL.md` · `engines/powerpoint-rich/SKILL.md` | Cấm clipart/neon; luôn kiểm tra ảnh slide |
| **7: PDF, Docling & Document Ops** | OCR bảng biểu phức tạp, tách/ghép/điền form PDF, biên bản họp, dịch thuật VN-EN | `engines/docling-local/SKILL.md` · `engines/anthropic-office/pdf/SKILL.md` · `engines/dnd-office-vn/INDEX.md` | Mở `dnd-office-vn` nhóm `office-docs-pdf/*` |
| **8: Recommender & QA Audit** | Tự chọn preset/mẫu theo yêu cầu, audit trình bày và đối chiếu số liệu | `companions/recommender/SKILL.md` | Luôn kiểm tra trang PDF/ảnh cuối trước khi giao |

## Hybrid Chaining Patterns

- **Hợp đồng / Công văn VN xuất file Word & PDF sạch:** `super-office-recommend` → `companions/vn-contracts/` + `companions/vn-nghi-dinh-30/SKILL.md` → dựng `.docx` qua `python-docx` / `officecli` → convert PDF kiểm tra không rớt chữ ký.
- **Báo cáo Excel -> Slide Ban Giám đốc tối giản:** `companions/excel-vn-standards/SKILL.md` + `engines/oria-excel/` (chốt số liệu sạch) → `companions/minimal-slide-presets/consulting-scqa-clean.md` + `engines/oria-powerpoint/` (xuất deck `.pptx` Action Title).
- **Rà soát & Xuất lại PDF scan thành Word chuẩn:** `engines/docling-local/SKILL.md` (trích xuất bảng & chữ) → `companions/vn-nghi-dinh-30/SKILL.md` + `engines/anthropic-office/docx/SKILL.md`.

## Maintenance & CLI

- Recommend setup for task: `super-office-recommend --query "..." --format <docx|xlsx|pptx|pdf>`
- Health check: `super-office-doctor`
- Pull repo & re-sync upstreams: `super-office-update --sync`
- Sync one engine: `super-office-sync --engine <name>`
- Validate integrity: `super-office-sync --validate`
