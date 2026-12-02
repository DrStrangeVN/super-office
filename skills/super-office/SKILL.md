---
name: super-office
description: Unified Office, Vietnamese Legal Contracts & NĐ 30/2020/NĐ-CP Admin Docs, Word (.docx), Excel (.xlsx), PDF/OCR, Google Workspace CLI, Executive Comms/HR, and Minimalist Modern Slides (.pptx / Slidev / HTML) hub.
---

# super-office

One entry point for creating, auditing, and automating **Word (`.docx`)**, **Excel (`.xlsx`)**, **Minimalist Modern PowerPoint / Slidev / HTML Slides**, **PDF / OCR**, **Google Workspace**, **Executive Comms / HR**, and **Vietnamese Decree 30/2020/NĐ-CP & Statutory Contracts**. Never load all engines at once, never edit `engines/`, and always enforce `overrides/preferences.md`.

`<super-office-dir>` is the directory containing this `SKILL.md`. Resolve all relative paths from `<super-office-dir>`.

## Rule 0 — Progressive Disclosure & Task Selection

1. Read `overrides/preferences.md` first.
2. Run the deterministic recommender for the user's office/legal/slide ask:
   ```bash
   super-office-recommend --query "<office/contract/slide task>" --format <docx|xlsx|pptx|pdf|html|auto>
   ```
3. Read **only** the selected companion/template + 1–2 lane entry files below.

## Task-to-Office Quick Matrix

| Task / Document Type | Companion / Template | Key Engine | Output Standard |
|---|---|---|---|
| **Công văn / QĐ / Thông báo / Tờ trình VN** | `companions/vn-admin-templates/INDEX.md` · `vn-nghi-dinh-30` | `engines/vn-docs-nd30/SKILL.md` | A4, lề trái 30mm, Times New Roman Unicode |
| **HĐ Lao động / Dịch vụ / Mua bán / Thuê / NDA / Phụ lục** | `companions/vn-contracts/SKILL.md` · `vn-admin-templates` | `engines/dnd-office-vn/INDEX.md` | Chuẩn NĐ30 + BLDS 2015 / BLLĐ 2019 / LTM 2005 (<= 8%) |
| **Rà soát rủi ro HĐ / Pháp lý Web / Báo giá B2B** | `companions/vn-contracts/SKILL.md` | `engines/vn-law-check/SKILL.md` · `vn-legal-open` | Báo cáo Đỏ/Vàng/Xanh + câu chữ sửa trực tiếp |
| **Excel Tài chính / Dòng tiền / Lương / Month-End** | `companions/excel-vn-standards/SKILL.md` | `engines/oria-excel/INDEX.md` · `alireza-office-ops` | 100% công thức động, màu 3 lớp, 0 lỗi công thức |
| **PowerPoint / Slide Tối giản Hiện đại / Slidev** | `companions/minimal-slide-presets/INDEX.md` | `engines/officecli/INDEX.md` · `oria-powerpoint` · `slidev` | 16:9, <= 45 từ/slide, max 1 màu nhấn, zero clutter |
| **Google Workspace (Docs/Sheets/Slides/Gmail/Calendar)** | `companions/google-m365-comms/SKILL.md` | `engines/google-workspace-cli/INDEX.md` | GWS CLI chuẩn hoá từng dịch vụ, xác nhận trước khi gửi |
| **Biên bản họp / Email / SOP / CV chuẩn ATS** | `companions/google-m365-comms/SKILL.md` | `engines/composio-office/INDEX.md` · `dnd-office-vn` | Action Items rõ hạn, CV 1 cột sạch ATS |
| **PDF Parse / OCR / Điền biểu mẫu / Word-to-PDF** | `companions/vn-nghi-dinh-30/SKILL.md` | `engines/docling-local/SKILL.md` · `anthropic-office/pdf` | Docling layout extraction + kiểm tra render |

## 8-Lane Auto-Routing Table

| Lane | Scope & Intent | Entry File to Read | Notes |
|---|---|---|---|
| **1: VN Nghị định 30 & 8 Admin Templates** | Công văn, Quyết định, Thông báo, Tờ trình, Biên bản họp, Ủy quyền, Phụ lục, Báo giá | `companions/vn-nghi-dinh-30/SKILL.md` · `companions/vn-admin-templates/INDEX.md` · `engines/vn-docs-nd30/SKILL.md` | Đủ bảng 11 thành phần thể thức & Python validator |
| **2: VN Contracts & Legal Compliance** | 6 mẫu HĐ VN sẵn sàng xuất `.docx`, rà soát điều khoản, BVDLCN 2025, TMĐT, NĐ 70/2025 | `companions/vn-contracts/SKILL.md` · `engines/vn-law-check/SKILL.md` · `engines/vn-legal-open/INDEX.md` · `engines/dnd-office-vn/INDEX.md` | Mở `dnd-office-vn` nhóm `vn-legal-contracts/*` |
| **3: Word, Google Docs & OpenXML Engines** | Tạo/sửa `.docx`, form điền sẵn, track changes, OfficeCLI, Google Docs/Drive | `engines/anthropic-office/docx/SKILL.md` · `engines/officecli/INDEX.md` · `engines/office-automation/INDEX.md` · `engines/google-workspace-cli/INDEX.md` | Bảo đảm Unicode tiếng Việt & KeepWithNext chữ ký |
| **4: Excel, Finance & Google Sheets** | P&L, DCF, dòng tiền, bảng lương BHXH/TNCN, Month-End Close, Pivot & KPI dashboard | `companions/excel-vn-standards/SKILL.md` · `engines/oria-excel/INDEX.md` · `engines/claude-office-pro/INDEX.md` · `engines/alireza-office-ops/INDEX.md` · `engines/anthropic-office/xlsx/SKILL.md` | Kiểm tra LibreOffice 0 lỗi `#REF!`/`#DIV/0!` |
| **5: Minimalist Modern Slide Presets** | 5 bộ template tối giản: Apple Keynote Dark, Swiss Editorial, Consulting SCQA, Tahoe Glass, Mono Arch | `companions/minimal-slide-presets/INDEX.md` | Chọn 1 preset trước khi dựng `.pptx`, Slidev hoặc HTML deck |
| **6: PowerPoint, Slidev & Web Decks** | OfficeCLI PPTX, Oria Consulting, Investor Decks, Slidev, Frontend HTML Slides, OMML math | `engines/officecli/officecli-pptx/SKILL.md` · `engines/oria-powerpoint/INDEX.md` · `engines/wshobson-pptx/INDEX.md` · `engines/slidev/SKILL.md` · `engines/frontend-slides/SKILL.md` · `engines/powerpoint-rich/SKILL.md` | Cấm clipart/neon; luôn kiểm tra ảnh slide |
| **7: PDF, Comms, HR & Business Ops** | Docling OCR, Nutrient PDF, Email/Gmail, Biên bản họp, SOP, CV chuẩn ATS, Kế hoạch KD | `companions/google-m365-comms/SKILL.md` · `engines/docling-local/SKILL.md` · `engines/ecc-office-pack/INDEX.md` · `engines/composio-office/INDEX.md` · `engines/dnd-office-vn/INDEX.md` | Mở `dnd-office-vn` nhóm `hr-comms-biz/*` & `office-docs-pdf/*` |
| **8: Recommender & QA Audit** | Tự chọn preset/mẫu trong 22 archetype, audit trình bày và đối chiếu số liệu | `companions/recommender/SKILL.md` | Luôn kiểm tra trang PDF/ảnh cuối trước khi giao |

## Hybrid Chaining Patterns

- **Hợp đồng / Công văn / Phụ lục VN xuất Word & PDF sạch:** `super-office-recommend` → `companions/vn-contracts/` + `vn-admin-templates/` + `vn-nghi-dinh-30/SKILL.md` → dựng `.docx` → convert PDF kiểm tra không rớt chữ ký.
- **Báo cáo Excel -> Slide Ban Giám đốc tối giản:** `excel-vn-standards` + `oria-excel` / `alireza-office-ops` → `consulting-scqa-clean.md` + `oria-powerpoint` / `ecc-office-pack/investor-materials`.
- **Google Workspace -> Office -> PDF Archive:** `google-workspace-cli` (`gws-sheets` / `gws-docs` / `gws-gmail`) ↔ `officecli` / `docling-local`.

## Maintenance & CLI

- Recommend setup for task: `super-office-recommend --query "..." --format <docx|xlsx|pptx|pdf|html>`
- Health check: `super-office-doctor`
- Pull repo & re-sync upstreams: `super-office-update --sync`
- Sync one engine: `super-office-sync --engine <name>`
- Validate integrity: `super-office-sync --validate`
