#!/usr/bin/env bash
# Client Portal — launcher (Linux / macOS)
set -e
cd "$(dirname "$0")"
echo "🦉  Búho Client Portal — Búho Labs"
command -v node >/dev/null 2>&1 || { echo "   ✗ Node.js required: https://nodejs.org"; exit 1; }
echo "   Starting on http://localhost:4173"
node server.js
