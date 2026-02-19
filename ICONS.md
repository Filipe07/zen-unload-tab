# Ícones da Extensão

A extensão requer ícones para aparecer corretamente no gestor de extensões. 

## Opções

### Opção 1: Criar ícones simples
Pode criar dois ficheiros PNG:
- `icon48.png` - 48x48 pixels
- `icon96.png` - 96x96 pixels

Pode usar qualquer editor de imagem ou gerador online de ícones.

### Opção 2: Usar ícones temporários
Se não tiver ícones, pode temporariamente remover a secção `"icons"` do `manifest.json` para testar a extensão. A extensão funcionará, mas não terá ícone no gestor.

### Opção 3: Ícones de exemplo
Pode usar ícones simples de um gerador online ou criar um ícone minimalista que represente "unload" ou "discard".

## Estrutura de Pastas

Os ícones devem estar numa pasta `icons/`:
```
zen-unload-tab/
├── manifest.json
├── background.js
├── icons/
│   ├── icon48.png
│   └── icon96.png
└── README.md
```
