#!/usr/bin/env node

import { readFileSync, writeFileSync } from 'fs';

const CDN_BASE = 'https://cdn.jsdelivr.net/gh/liuzijin/ruaara-images@main';
const HTML_FILE = 'src/routes/+page.svelte';

// Read the HTML file
let content = readFileSync(HTML_FILE, 'utf8');

// Replace local image paths with CDN URLs
content = content.replace(/\/images\/([^.]+)\.webp/g, `${CDN_BASE}/$1.webp`);
content = content.replace(/\/images\/ruaara\.svg/g, `${CDN_BASE}/ruaara.svg`);

// Write the updated file
writeFileSync(HTML_FILE, content);

console.log('✅ Updated all image URLs to use CDN');
console.log('📁 Images will be served from:', CDN_BASE);
console.log('🚀 Next steps:');
console.log('   1. cd cdn-repo');
console.log('   2. git init');
console.log('   3. git add .');
console.log('   4. git commit -m "Add optimized WebP images"');
console.log('   5. git remote add origin https://github.com/liuzijin/ruaara-images.git');
console.log('   6. git push -u origin main');