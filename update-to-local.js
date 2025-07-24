#!/usr/bin/env node

import { readFileSync, writeFileSync } from 'fs';

const HTML_FILE = 'src/routes/+page.svelte';

// Read the HTML file
let content = readFileSync(HTML_FILE, 'utf8');

// Replace CDN URLs with local paths
content = content.replace(/https:\/\/cdn\.jsdelivr\.net\/gh\/liuzijin\/ruaara-images@main\//g, '/images/');

// Write the updated file
writeFileSync(HTML_FILE, content);

console.log('✅ Reverted to local image URLs');