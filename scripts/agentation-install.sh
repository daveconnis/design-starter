#!/usr/bin/env bash
set -euo pipefail

# ── Agentation installer ────────────────────────────────────────────────────
# Run from the project root. Installs Agentation, patches the root layout,
# and registers the MCP server.
# Usage: bash /path/to/design-starter/scripts/agentation-install.sh

LAYOUT="app/layout.tsx"
BOLD="\033[1m"
GREEN="\033[32m"
YELLOW="\033[33m"
RED="\033[31m"
RESET="\033[0m"

ok()   { echo -e "${GREEN}✓${RESET} $1"; }
warn() { echo -e "${YELLOW}△${RESET} $1"; }
fail() { echo -e "${RED}✕${RESET} $1"; }
info() { echo -e "  $1"; }

echo ""
echo -e "${BOLD}Agentation install${RESET}"
echo "────────────────────────────────────"

# ── 1. Sanity check ──────────────────────────────────────────────────────────

if [ ! -f "package.json" ]; then
  fail "No package.json found. Run this from your project root."
  exit 1
fi

if ! grep -q '"next"' package.json 2>/dev/null; then
  warn "This doesn't look like a Next.js project — continuing anyway."
fi

# ── 2. Install packages ──────────────────────────────────────────────────────

echo ""
echo "Installing packages..."

if command -v pnpm &>/dev/null && [ -f "pnpm-lock.yaml" ]; then
  pnpm add -D agentation agentation-mcp
elif command -v yarn &>/dev/null && [ -f "yarn.lock" ]; then
  yarn add -D agentation agentation-mcp
else
  npm install -D agentation agentation-mcp
fi

ok "agentation + agentation-mcp installed"

# ── 3. Patch root layout ─────────────────────────────────────────────────────

echo ""
echo "Patching $LAYOUT..."

if [ ! -f "$LAYOUT" ]; then
  warn "$LAYOUT not found — skipping layout patch."
  warn "Add this manually:"
  info "  import { Agentation } from 'agentation'"
  info "  {process.env.NODE_ENV === 'development' && <Agentation />}"
else
  # Check if already installed
  if grep -q "Agentation" "$LAYOUT" 2>/dev/null; then
    ok "Agentation already present in $LAYOUT — skipping."
  else
    # Add import after the last import line
    if sed -i "s/^import \(.*\) from '\(.*\)'$/import \1 from '\2'\nimport { Agentation } from 'agentation'/" "$LAYOUT" 2>/dev/null; then
      # Remove duplicate imports if sed ran multiple times (keep only one)
      # Use awk to only insert after the LAST import line
      awk '
        /^import .* from / { last_import = NR; lines[NR] = $0; next }
        { lines[NR] = $0 }
        END {
          for (i = 1; i <= NR; i++) {
            if (i == last_import + 1 && lines[i] ~ /Agentation/) next
            print lines[i]
          }
        }
      ' "$LAYOUT" > "$LAYOUT.tmp" && mv "$LAYOUT.tmp" "$LAYOUT"
    fi

    # Safer approach: just prepend the import at top if not already there
    if ! grep -q "from 'agentation'" "$LAYOUT" 2>/dev/null; then
      # Insert import after the last existing import line
      python3 - "$LAYOUT" <<'PYEOF'
import re, sys

path = sys.argv[1]
with open(path) as f:
    content = f.read()

if "from 'agentation'" in content:
    sys.exit(0)

# Find position after the last import line
lines = content.split('\n')
last_import_idx = -1
for i, line in enumerate(lines):
    if re.match(r"^import ", line):
        last_import_idx = i

if last_import_idx == -1:
    lines.insert(0, "import { Agentation } from 'agentation'")
else:
    lines.insert(last_import_idx + 1, "import { Agentation } from 'agentation'")

with open(path, 'w') as f:
    f.write('\n'.join(lines))
PYEOF
    fi

    # Add <Agentation /> before </body>
    if grep -q "</body>" "$LAYOUT" 2>/dev/null; then
      python3 - "$LAYOUT" <<'PYEOF'
import sys

path = sys.argv[1]
with open(path) as f:
    content = f.read()

if '<Agentation' in content:
    sys.exit(0)

tag = "        {process.env.NODE_ENV === 'development' && <Agentation />}\n"
content = content.replace('</body>', tag + '      </body>')

with open(path, 'w') as f:
    f.write(content)
PYEOF
      ok "$LAYOUT patched — import added, <Agentation /> wired before </body>"
    else
      warn "Could not find </body> in $LAYOUT."
      warn "Add manually before your closing body tag:"
      info "  {process.env.NODE_ENV === 'development' && <Agentation />}"
    fi
  fi
fi

# ── 4. Register MCP server ───────────────────────────────────────────────────

echo ""
echo "Registering MCP server..."

if npx add-mcp "npx -y agentation-mcp server" 2>/dev/null; then
  ok "agentation-mcp registered"
else
  warn "add-mcp failed — register manually:"
  info "  npx add-mcp \"npx -y agentation-mcp server\""
fi

# ── Done ─────────────────────────────────────────────────────────────────────

echo ""
echo "────────────────────────────────────"
echo -e "${BOLD}Done.${RESET} Start your dev server, then look for the Agentation toolbar in the bottom-right corner of your app."
echo ""
