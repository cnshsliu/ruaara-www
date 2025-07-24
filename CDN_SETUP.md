# 🚀 GitHub + jsDelivr CDN Setup

Your website is now configured to use jsDelivr CDN for all images. Here's how to set up the GitHub repository:

## 📁 Setup Steps

1. **Create GitHub Repository**:
   ```bash
   cd cdn-repo
   git init
   git add .
   git commit -m "Add optimized WebP images for Ruaara CDN"
   git remote add origin https://github.com/liuzijin/ruaara-images.git
   git push -u origin main
   ```

2. **Verify CDN URLs** (after push):
   - `https://cdn.jsdelivr.net/gh/liuzijin/ruaara-images@main/top.webp`
   - `https://cdn.jsdelivr.net/gh/liuzijin/ruaara-images@main/scene-1.webp`
   - All other images follow the same pattern

## 🔄 Switching Back to Local Images

If you need to switch back to local images, run:
```bash
node update-to-local.js
```

## 📊 CDN Benefits

- **Global CDN**: Images served from 750+ locations worldwide
- **Automatic compression**: jsDelivr optimizes delivery
- **Cache headers**: 1-year cache for performance
- **Free**: No bandwidth or request limits
- **HTTPS**: Secure delivery

## 🎯 Current Image URLs

All images now use the format:
```
https://cdn.jsdelivr.net/gh/liuzijin/ruaara-images@main/{filename}.webp
```

## 🚀 Deploy with CDN

```bash
pnpm build
pnpm deploy
```

Your website will load much faster with CDN images!