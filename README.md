# super-office

Unified Office, Vietnamese Legal & Administrative Document, Excel Financial Modeling, and Minimalist Modern Slide hub. One `/super-office` entry point covers **Word (`.docx`)**, **Excel (`.xlsx`)**, **Minimalist PowerPoint / HTML Slides (`.pptx` / `.html`)**, **PDF / OCR**, and **Vietnamese Decree 30/2020/NĐ-CP & Statutory Contracts** — without clutter, clipart, or hardcoded numbers.

## Architecture

```text
super-office/
├── sources.json                          # 14 curated Office/Slide/Legal engines + 10 tracked runtimes
├── sources.lock.json                     # Deterministic locked commits, versions & file counts
├── UPSTREAM-WATCH.md                     # Auto-generated upstream status table (engines + runtime SHAs)
├── skills/super-office/
│   ├── SKILL.md                          # Thin router (< 8 KB): 8-lane routing + task quick matrix
│   ├── overrides/
│   │   ├── preferences.md                # Trí's Office, NĐ30 & Minimalist Deck rules (never overwritten)
│   │   └── local-skills/                 # Staging drop-zone for local-only office skills
│   ├── companions/
│   │   ├── recommender/                  # Deterministic task-to-office recommender (16 archetypes)
│   │   ├── vn-nghi-dinh-30/              # Full NĐ 30/2020/NĐ-CP spec (A4, margins, 11 format blocks)
│   │   ├── vn-contracts/                 # Statutory map + review checklist + 6 ready VN contract templates
│   │   ├── minimal-slide-presets/        # 5 clean modern 16:9 slide presets (zero clutter)
│   │   └── excel-vn-standards/           # 3-layer financial/payroll/VND modeling & LibreOffice audit
│   └── engines/                          # Read-only vendored upstream snapshots (auto-synced)
├── scripts/
│   ├── recommend.mjs                     # Task-to-Office CLI (super-office-recommend)
│   ├── sync.mjs                          # Sparse-clone & sync engines, generate INDEX.md & UPSTREAM-WATCH.md
│   ├── install.sh                        # Symlink skill across agents + install CLI wrappers
│   ├── update.sh                         # Pull latest repo + optional upstream sync + doctor
│   └── doctor.sh                         # Verify symlinks, templates, presets, engines & runtimes
└── .github/workflows/
    ├── validate.yml                      # Validates router, templates, presets, recommender & lockfile
    └── upstream-sync.yml                 # Daily scheduled upstream sync -> PR
```

## 5 Minimalist Modern Slide Presets (Zero Clutter)

| Preset | Style | Best For |
|---|---|---|
| `apple-keynote-dark` | `#0A0B0E` dark stage, crisp Bento cards, single `#0A84FF` accent | Product launches, keynotes, tech demos |
| `swiss-editorial-deck` | Warm `#FAF9F6` paper, 12-col grid, `0.75pt` rules | Strategy, company profile, training |
| `consulting-scqa-clean` | Clean `#FFFFFF`, Action Title conclusions, zero chart gridlines | Board decks, quarterly reviews, finance |
| `tahoe-glass-product-deck` | Rounded `16px` Bento tiles for PPTX & HTML slides | SaaS/app showcases, roadmaps |
| `mono-architectural-deck` | Crisp monochrome `#FFFFFF`/`#18181B`, 90° diagrams, monospace tags | B2B proposals, architecture, tenders |

## 6 Vietnamese Contract Templates (`companions/vn-contracts/templates/`)

- `hop-dong-lao-dong.md` (BLLĐ 2019, NĐ 145/2020, TT 10/2020)
- `hop-dong-dich-vu-b2b.md` (BLDS 2015, LTM 2005 — trần phạt 8%, NĐ 70/2025 HĐĐT)
- `hop-dong-mua-ban-hang-hoa.md` (LTM 2005, VAT, giao nhận & bảo hành)
- `hop-dong-thue-nha-mat-bang.md` (BLDS 2015, Luật Nhà ở 2023 / KDBĐS 2023)
- `thoa-thuan-bao-mat-nda.md` (BLDS 2015, NĐ 13/2023 & Luật BVDLCN 2025)
- `bien-ban-nghiem-thu-thanh-ly.md` (Đối chiếu khối lượng, công nợ & thanh lý)

## 8-Lane Coverage (14 Engines · 10 Tracked Runtimes)

| Lane | Engines / Companions | Focus |
|---|---|---|
| **1** | `vn-nghi-dinh-30`, `vn-docs-nd30` | Nghị định 30/2020/NĐ-CP formatting, Phụ lục I–III & automated `.docx` checker |
| **2** | `vn-contracts`, `vn-law-check`, `vn-legal-open`, `dnd-office-vn` | 6 VN contract templates, clause review/redline, BVDLCN 2025, TMĐT & GDĐT |
| **3** | `anthropic-office`, `officecli`, `office-automation` | Programmatic Word `.docx`, forms, track changes & OpenXML |
| **4** | `excel-vn-standards`, `oria-excel`, `claude-office-pro`, `anthropic-office` | 3-statement/DCF/P&L, VN payroll & BHXH/TNCN, Pivot & KPI dashboards |
| **5** | `minimal-slide-presets` | 5 curated minimalist modern 16:9 presentation presets |
| **6** | `officecli`, `oria-powerpoint`, `wshobson-pptx`, `frontend-slides`, `powerpoint-rich` | `.pptx` & interactive HTML decks, Action Titles, clean data charts |
| **7** | `docling-local`, `anthropic-office/pdf`, `dnd-office-vn` | Docling table/PDF extraction, PDF forms, meeting notes, VN-EN translation |
| **8** | `recommender` | Deterministic query-to-template/engine routing (`super-office-recommend`) |

## Installation & Daily Usage

```bash
git clone https://github.com/DrStrangeVN/super-office.git
cd super-office
./scripts/install.sh
```

Examples:

```bash
super-office-recommend --query "soan cong van hanh chinh chuan nghi dinh 30" --format docx
super-office-recommend --query "hop dong dich vu phan mem b2b" --format docx
super-office-recommend --query "excel dong tien va p&l" --format xlsx
super-office-recommend --query "slide powerpoint toi gian kieu apple" --format pptx
super-office-doctor
super-office-update --sync
```
