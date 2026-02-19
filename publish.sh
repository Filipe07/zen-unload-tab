#!/bin/bash

# Script to help publish Zen Unload Tab to GitHub

set -e

echo "🚀 Zen Unload Tab - Publishing Helper"
echo "======================================"
echo ""

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📦 Initializing git repository..."
    git init
    echo "✅ Git repository initialized"
    echo ""
fi

# Check if .gitignore exists
if [ ! -f ".gitignore" ]; then
    echo "📝 Creating .gitignore..."
    cat > .gitignore << EOF
*.zip
.DS_Store
node_modules/
EOF
    echo "✅ .gitignore created"
    echo ""
fi

# Check current git status
echo "📊 Current git status:"
git status --short
echo ""

# Ask if user wants to proceed
read -p "Do you want to add all files and create initial commit? (y/n) " -n 1 -r
echo ""
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "❌ Aborted"
    exit 1
fi

# Add all files
echo "📦 Adding all files..."
git add .
echo "✅ Files added"
echo ""

# Create commit
echo "💾 Creating commit..."
git commit -m "Initial commit: Zen Unload Tab extension v1.0.0"
echo "✅ Commit created"
echo ""

# Check if remote exists
if git remote get-url origin &>/dev/null; then
    REMOTE_URL=$(git remote get-url origin)
    echo "🔗 Remote already configured: $REMOTE_URL"
    echo ""
    read -p "Do you want to push to existing remote? (y/n) " -n 1 -r
    echo ""
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git branch -M main
        git push -u origin main
        echo "✅ Pushed to GitHub"
    fi
else
    echo "🔗 No remote configured yet"
    echo ""
    echo "Next steps:"
    echo "1. Create a repository on GitHub: https://github.com/new"
    echo "2. Repository name: zen-unload-tab"
    echo "3. Make it Public"
    echo "4. DO NOT initialize with README, .gitignore, or license"
    echo "5. Copy the repository URL"
    echo ""
    read -p "Enter your GitHub repository URL (or press Enter to skip): " REPO_URL
    if [ ! -z "$REPO_URL" ]; then
        git remote add origin "$REPO_URL"
        git branch -M main
        git push -u origin main
        echo "✅ Pushed to GitHub"
    else
        echo "⏭️  Skipped. You can add the remote later with:"
        echo "   git remote add origin https://github.com/YOUR_USERNAME/zen-unload-tab.git"
        echo "   git push -u origin main"
    fi
fi

echo ""
echo "✨ Done!"
echo ""
echo "Next steps:"
echo "1. Create a release on GitHub (v1.0.0)"
echo "2. Submit to Zen Mods via Discord or GitHub"
echo ""
echo "See PUBLISHING.md for detailed instructions."
