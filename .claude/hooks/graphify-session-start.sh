#!/usr/bin/env bash
# Ensures the graphify CLI is installed and graphify-out/graph.json is built,
# so Claude Code can query the code graph instead of reading/grepping files.
# Building is AST-only (tree-sitter): local, no LLM calls, a few seconds.
set -u
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/../..}" || exit 0

export PATH="$HOME/.local/bin:$PATH"

if ! command -v graphify >/dev/null 2>&1; then
  # Only auto-install in Claude Code cloud sessions; locally, print a hint.
  if [ "${CLAUDE_CODE_REMOTE:-}" = "true" ]; then
    if command -v uv >/dev/null 2>&1; then
      uv tool install --quiet 'graphifyy[sql]' >/dev/null 2>&1
    elif command -v pipx >/dev/null 2>&1; then
      pipx install 'graphifyy[sql]' >/dev/null 2>&1
    fi
  fi
  if ! command -v graphify >/dev/null 2>&1; then
    echo "graphify not installed; install with: uv tool install 'graphifyy[sql]'" >&2
    exit 0
  fi
fi

# Build the graph if missing (it's gitignored); otherwise refresh incrementally.
graphify update . >/dev/null 2>&1 || true
exit 0
