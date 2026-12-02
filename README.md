# super-office

Unified Office, Vietnamese Legal & Administrative Document, Excel Financial Modeling, Google Workspace, Executive Comms/HR, and Minimalist Modern Slide hub. One `/super-office` entry point covers **Word (`.docx`)**, **Excel (`.xlsx`)**, **Minimalist PowerPoint / Slidev / HTML Slides**, **PDF / OCR**, **Google Workspace CLI**, and **Vietnamese Decree 30/2020/NĐ-CP & Statutory Contracts** — without clutter, clipart, or hardcoded numbers.

## Architecture

```text
super-office/
├── sources.json                          # 19 curated Office/Workspace/Slide/Legal engines + 12 tracked runtimes
├── sources.lock.json                     # Deterministic locked commits, versions & file counts
├── UPSTREAM-WATCH.md                     # Auto-generated upstream status table (engines + runtime SHAs)
├── skills/super-office/
│   ├── SKILL.md                          # Thin router (< 8 KB): 8-lane routing + task quick matrix
│   ├── overrides/
│   │   ├── preferences.md                # Trí's Office, NĐ30 & Minimalist Deck rules (never overwritten)
│   │   └── local-skills/                 # Staging drop-zone for local-only office skills
│   ├── companions/
│   │   ├── recommender/                  # Deterministic task-to-office recommender (22 archetypes)
│   │   ├── vn-nghi-dinh-30/              # Full NĐ 30/2020/NĐ-CP spec (A4, margins, 11 format blocks)
│   │   ├── vn-admin-templates/           # 8 ready VN admin & business templates (CV, QĐ, TTr, TB, BB, GUQ, PLHĐ, BG)
│   │   ├── vn-contracts/                 # Statutory map + review checklist + 6 ready VN contract templates
│   │   ├── google-m365-comms/            # Google Workspace CLI, M365 interop, Email, SOP, ATS Resume playbook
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

## 14 Ready Vietnamese Legal & Admin Templates

- **6 Hợp đồng chuẩn (`companions/vn-contracts/templates/`):** `hop-dong-lao-dong.md`, `hop-dong-dich-vu-b2b.md`, `hop-dong-mua-ban-hang-hoa.md`, `hop-dong-thue-nha-mat-bang.md`, `thoa-thuan-bao-mat-nda.md`, `bien-ban-nghiem-thu-thanh-ly.md`.
- **8 Văn bản hành chính & giao dịch (`companions/vn-admin-templates/`):** `cong-van-hanh-chinh.md`, `quyet-dinh-ban-hanh.md`, `to-trinh-de-xuat.md`, `thong-bao-chinh-thuc.md`, `bien-ban-cuoc-hop.md`, `giay-uy-quyen.md`, `phu-luc-hop-dong.md`, `bao-gia-thuong-mai.md`.

## 8-Lane Coverage (19 Engines · 12 Tracked Runtimes)

| Lane | Engines / Companions | Focus |
|---|---|---|
| **1** | `vn-nghi-dinh-30`, `vn-admin-templates`, `vn-docs-nd30` | Nghị định 30/2020/NĐ-CP formatting, 8 admin templates & `.docx` checker |
| **2** | `vn-contracts`, `vn-law-check`, `vn-legal-open`, `dnd-office-vn` | 6 VN contract templates, clause review/redline, BVDLCN 2025, TMĐT & NĐ 70/2025 |
| **3** | `anthropic-office`, `officecli`, `office-automation`, `google-workspace-cli` | Programmatic Word `.docx`, Google Docs, forms, track changes & OpenXML |
| **4** | `excel-vn-standards`, `oria-excel`, `claude-office-pro`, `alireza-office-ops`, `anthropic-office` | 3-statement/DCF/P&L, Month-End Close, VN payroll & BHXH/TNCN, Google Sheets |
| **5** | `minimal-slide-presets` | 5 curated minimalist modern 16:9 presentation presets |
| **6** | `officecli`, `oria-powerpoint`, `wshobson-pptx`, `slidev`, `frontend-slides`, `powerpoint-rich` | `.pptx`, Slidev & HTML decks, Action Titles, investor materials, clean charts |
| **7** | `google-m365-comms`, `docling-local`, `ecc-office-pack`, `composio-office`, `dnd-office-vn` | Docling OCR, Gmail/Calendar, meeting notes, SOPs, business plans, ATS resumes |
| **8** | `recommender` | Deterministic query-to-template/engine routing across 22 archetypes (`super-office-recommend`) |

## Installation & Daily Usage

```bash
git clone https://github.com/DrStrangeVN/super-office.git
cd super-office
./scripts/install.sh
```

Examples:

```bash
super-office-recommend --query "soan cong van hanh chinh chuan nghi dinh 30" --format docx
super-office-recommend --query "lam giay uy quyen va phu luc hop dong" --format docx
super-office-recommend --query "excel dong tien va p&l" --format xlsx
super-office-recommend --query "slide powerpoint toi gian kieu apple" --format pptx
super-office-recommend --query "doc va ghi du lieu google sheets va gmail" --format xlsx
super-office-doctor
super-office-update --sync
```
