---
name: office-recommender
description: Deterministic task-to-office recommendation companion for super-office. Maps Vietnamese & English queries across Word (NĐ30), VN Contracts, Excel financial models, Minimalist PowerPoint/HTML slides, and PDF/OCR parsing to the exact templates, presets, and engine SKILL.md files.
---

# Task-to-Office Recommender (`super-office-recommend`)

Run the deterministic recommender before drafting any document, contract, workbook, or presentation:

```bash
super-office-recommend --query "<office/legal/slide task>" --format <docx|xlsx|pptx|pdf|html|auto>
```

Flags:
- `--format docx|xlsx|pptx|pdf|html|auto`
- `--type <archetype-id>`
- `--json`
- `--list` (list all 16 archetypes, 6 VN contract templates, and 5 slide presets)
