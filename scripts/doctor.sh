#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

if command -v python3 >/dev/null 2>&1; then
  REAL_HOME="$(python3 -c 'import pwd,os; print(pwd.getpwuid(os.getuid()).pw_dir)')"
else
  REAL_HOME="$HOME"
fi

ERRORS=0

check_link() {
  local label="$1"
  local p="$2"
  if [ -L "$p" ] && [ -f "$p/SKILL.md" ]; then
    echo "[OK]      $label: $p -> $(readlink "$p")"
  else
    echo "[MISSING] $label: $p"
    ERRORS=$((ERRORS + 1))
  fi
}

echo "=== super-office Skill Links ==="
check_link "Universal (.agents)" "$REAL_HOME/.agents/skills/super-office"
check_link "Antigravity/Gemini" "$REAL_HOME/.gemini/config/skills/super-office"
check_link "Claude Code" "$REAL_HOME/.claude/skills/super-office"
if [ -d "$REAL_HOME/.codex" ]; then
  check_link "Codex" "$REAL_HOME/.codex/skills/super-office"
fi
if [ "$HOME" != "$REAL_HOME" ] && [ -d "$HOME/.gemini/config/skills" ]; then
  check_link "Active profile" "$HOME/.gemini/config/skills/super-office"
fi

echo ""
echo "=== Companions, VN Contracts & Minimalist Slide Presets ==="
for rel in \
  "recommender/SKILL.md" \
  "recommender/catalog.json" \
  "vn-nghi-dinh-30/SKILL.md" \
  "vn-contracts/SKILL.md" \
  "vn-contracts/templates/hop-dong-lao-dong.md" \
  "vn-contracts/templates/hop-dong-dich-vu-b2b.md" \
  "vn-contracts/templates/hop-dong-mua-ban-hang-hoa.md" \
  "vn-contracts/templates/hop-dong-thue-nha-mat-bang.md" \
  "vn-contracts/templates/thoa-thuan-bao-mat-nda.md" \
  "vn-contracts/templates/bien-ban-nghiem-thu-thanh-ly.md" \
  "vn-admin-templates/INDEX.md" \
  "vn-admin-templates/cong-van-hanh-chinh.md" \
  "vn-admin-templates/quyet-dinh-ban-hanh.md" \
  "vn-admin-templates/to-trinh-de-xuat.md" \
  "vn-admin-templates/thong-bao-chinh-thuc.md" \
  "vn-admin-templates/bien-ban-cuoc-hop.md" \
  "vn-admin-templates/giay-uy-quyen.md" \
  "vn-admin-templates/phu-luc-hop-dong.md" \
  "vn-admin-templates/bao-gia-thuong-mai.md" \
  "google-m365-comms/SKILL.md" \
  "minimal-slide-presets/INDEX.md" \
  "minimal-slide-presets/apple-keynote-dark.md" \
  "minimal-slide-presets/swiss-editorial-deck.md" \
  "minimal-slide-presets/consulting-scqa-clean.md" \
  "minimal-slide-presets/tahoe-glass-product-deck.md" \
  "minimal-slide-presets/mono-architectural-deck.md" \
  "excel-vn-standards/SKILL.md"; do
  if [ -f "$REPO_DIR/skills/super-office/companions/$rel" ]; then
    echo "[OK]      companions/$rel"
  else
    echo "[MISSING] companions/$rel"
    ERRORS=$((ERRORS + 1))
  fi
done

echo ""
echo "=== Vendored Engines (sources.lock.json) ==="
if [ -f "$REPO_DIR/sources.lock.json" ]; then
  node -e '
    const fs = require("fs");
    const path = require("path");
    const root = process.argv[1];
    const lock = JSON.parse(fs.readFileSync(path.join(root, "sources.lock.json"), "utf8"));
    for (const [name, info] of Object.entries(lock.engines || {})) {
      const entry = path.join(root, "skills/super-office/engines", name, info.entrySkill);
      const ok = fs.existsSync(entry);
      const rev = info.sha ? info.sha.slice(0, 10) : (info.version || "?");
      console.log(`${ok ? "[OK]     " : "[MISSING]"} ${name.padEnd(22)} rev=${rev} files=${info.fileCount}`);
      if (!ok) process.exitCode = 1;
    }
  ' "$REPO_DIR" || ERRORS=$((ERRORS + 1))
else
  echo "[MISSING] sources.lock.json"
  ERRORS=$((ERRORS + 1))
fi

echo ""
echo "=== Recommender Self-Test ==="
if node "$REPO_DIR/scripts/recommend.mjs" --self-test; then
  :
else
  ERRORS=$((ERRORS + 1))
fi

echo ""
echo "=== Local Office & Document Runtimes ==="
check_cmd() {
  local level="$1"
  local cmd="$2"
  local note="$3"
  if command -v "$cmd" >/dev/null 2>&1; then
    echo "[OK]      $cmd ($(command -v "$cmd"))"
  else
    echo "[$level] $cmd missing ($note)"
  fi
}

check_cmd "WARN   " node "sync, recommender & pptxgenjs/docx"
check_cmd "WARN   " python3 "python-docx, openpyxl, python-pptx, NĐ30 validator"
check_cmd "INFO   " soffice "LibreOffice headless PDF/formula verification"
check_cmd "INFO   " libreoffice "LibreOffice CLI alias"
check_cmd "INFO   " pandoc "Markdown <-> DOCX/PDF conversion"
check_cmd "INFO   " pdftoppm "Slide/document visual PNG QA"
check_cmd "INFO   " officecli "OfficeCLI native automation"
check_cmd "INFO   " gws "Google Workspace CLI (Docs/Sheets/Slides/Gmail)"
check_cmd "INFO   " typst "Modern PDF typesetting"

if [ "$ERRORS" -gt 0 ]; then
  echo ""
  echo "Doctor finished with $ERRORS error(s)."
  exit 1
fi
echo ""
echo "Doctor finished cleanly."
