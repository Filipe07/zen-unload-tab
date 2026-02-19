# Publishing Guide - Zen Unload Tab

Complete guide to publish on GitHub and submit to Zen Mods.

## Step 1: Prepare Git Repository

### Initialize Git

```bash
cd /Users/filipegoncalves/Personal/zen-unload-tab

# Initialize git repository
git init

# Create .gitignore
cat > .gitignore << EOF
*.zip
.DS_Store
node_modules/
EOF

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Zen Unload Tab extension v1.0.0"
```

## Step 2: Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Fill in the form:
   - **Repository name**: `zen-unload-tab`
   - **Description**: `Zen Browser extension to unload tabs with Shift+Cmd+S keyboard shortcut`
   - **Visibility**: Choose **Public** (required for Zen Mods)
   - **DO NOT** check "Add a README file" (we already have one)
   - **DO NOT** check "Add .gitignore" (we already have one)
   - **DO NOT** check "Choose a license" (we already have LICENSE file)
4. Click **"Create repository"**

## Step 3: Push to GitHub

After creating the repository on GitHub, run these commands:

```bash
# Add remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/zen-unload-tab.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

**Note**: Replace `YOUR_USERNAME` with your actual GitHub username.

## Step 4: Create GitHub Release

1. Go to your repository on GitHub: `https://github.com/YOUR_USERNAME/zen-unload-tab`
2. Click **"Releases"** (on the right sidebar)
3. Click **"Create a new release"**
4. Fill in:
   - **Tag version**: `v1.0.0` (click "Create new tag: v1.0.0")
   - **Release title**: `Zen Unload Tab v1.0.0`
   - **Description**:
     ```markdown
     ## Features
     - Unload tabs with Shift+Cmd+S (macOS) or Shift+Ctrl+S (Windows/Linux)
     - Toggle between unload/reload with the same shortcut
     - Beautiful unloaded page with original tab title preserved
     - Automatic memory management
     - Preserves tab titles in the tab bar
     
     ## Installation
     See README.md for installation instructions.
     
     ## Usage
     Press `Shift+Cmd+S` (macOS) or `Shift+Ctrl+S` (Windows/Linux) to unload/reload the current tab.
     ```
5. Click **"Publish release"**

## Step 5: Submit to Zen Mods

Based on the [Zen Mods page](https://zen-browser.app/mods/), mods are community-submitted. Here's how to submit:

### Option A: Via GitHub (Recommended)

1. Make sure your repository is **Public** on GitHub
2. Ensure you have:
   - ✅ Complete README.md
   - ✅ LICENSE file
   - ✅ All source files
   - ✅ A release created (v1.0.0)

### Option B: Contact Zen Team

Since Zen Mods appears to be curated, you may need to:

1. **Join Discord**: The Zen Browser has a Discord community mentioned on their site
2. **Contact via GitHub**: Check if Zen Browser has a GitHub Discussions or Issues section
3. **Email/Direct Contact**: Look for contact information on their website

### Submission Information

When submitting, provide:

- **Name**: `Zen Unload Tab`
- **Description**: `Extension to unload tabs with a keyboard shortcut (Shift+Cmd+S), freeing up memory while preserving tab titles. Features a beautiful unloaded page and automatic memory management.`
- **GitHub Repository**: `https://github.com/YOUR_USERNAME/zen-unload-tab`
- **Category**: Extension / Utility
- **Tags**: `tabs`, `memory`, `keyboard-shortcut`, `performance`, `unload`
- **Version**: `1.0.0`
- **License**: `MIT`
- **Author**: `Filipe Gonçalves`

## Step 6: Verify Installation

After publishing, users should be able to install via:

1. **From GitHub Release**:
   - Download the ZIP from releases
   - Install via `about:addons` → Gear icon → "Install Add-on From File..."

2. **From Source**:
   - Clone the repository
   - Load via `about:debugging` → "Load Temporary Add-on..."

## Repository Checklist

Before submitting, ensure you have:

- [x] `manifest.json` - Extension manifest
- [x] `background.js` - Background script
- [x] `unloaded.html` - Unloaded page HTML
- [x] `unloaded.js` - Unloaded page script
- [x] `README.md` - Complete documentation
- [x] `LICENSE` - MIT License
- [x] `.gitignore` - Git ignore file
- [x] `build.sh` - Build script
- [ ] `icons/icon48.png` - 48x48 icon (optional but recommended)
- [ ] `icons/icon96.png` - 96x96 icon (optional but recommended)

## Quick Commands Summary

```bash
# Initialize and commit
git init
git add .
git commit -m "Initial commit: Zen Unload Tab extension v1.0.0"

# Connect to GitHub (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/zen-unload-tab.git
git branch -M main
git push -u origin main

# Create release tag
git tag v1.0.0
git push origin v1.0.0
```

## Next Steps After Publishing

1. ✅ Share the GitHub repository link
2. ✅ Create a release on GitHub
3. ✅ Contact Zen Browser team via Discord or GitHub
4. ✅ Wait for approval/listing on Zen Mods
5. ✅ Update README with installation instructions

## Support

If you need help:
- Check [Zen Browser Documentation](https://docs.zen-browser.app)
- Join [Zen Browser Discord](https://discord.gg/zen-browser)
- Check [Zen Browser GitHub](https://github.com/zen-browser)
