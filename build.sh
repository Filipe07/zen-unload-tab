#!/bin/bash

# Script para empacotar a extensão Zen Unload Tab

VERSION=$(grep '"version"' manifest.json | cut -d'"' -f4)
OUTPUT_FILE="zen-unload-tab-${VERSION}.zip"

echo "📦 A empacotar extensão Zen Unload Tab v${VERSION}..."

# Criar o ficheiro ZIP
zip -r "${OUTPUT_FILE}" \
  manifest.json \
  background.js \
  unloaded.html \
  unloaded.js \
  README.md \
  icons/ 2>/dev/null

if [ $? -eq 0 ]; then
  echo "✅ Extensão empacotada: ${OUTPUT_FILE}"
  echo ""
  echo "Para instalar:"
  echo "1. Abra o Zen Browser"
  echo "2. Vá a about:addons"
  echo "3. Clique no ícone de engrenagem → 'Install Add-on From File...'"
  echo "4. Selecione ${OUTPUT_FILE}"
else
  echo "❌ Erro ao empacotar extensão"
  exit 1
fi
