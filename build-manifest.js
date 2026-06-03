/**
 * Script tạo file icons-manifest.json chứa danh sách icon theo từng folder.
 * Chạy: node build-manifest.js
 */
const fs = require('fs');
const path = require('path');

const rootDir = __dirname;
const manifestPath = path.join(rootDir, 'icons-manifest.json');
const manifestJsPath = path.join(rootDir, 'icons-manifest.js');

const ignoreDirs = new Set(['.git', 'node_modules']);

const manifest = {};

const items = fs.readdirSync(rootDir, { withFileTypes: true });
for (const item of items) {
  if (!item.isDirectory() || ignoreDirs.has(item.name)) continue;
  const folderPath = path.join(rootDir, item.name);
  const files = fs.readdirSync(folderPath);
  const icons = files
    .filter(f => f.endsWith('.svg'))
    .map(f => f.replace(/\.svg$/i, ''))
    .sort((a, b) => a.localeCompare(b, undefined, { sensitivity: 'base' }));
  manifest[item.name] = icons;
}

const json = JSON.stringify(manifest, null, 0);
fs.writeFileSync(manifestPath, json, 'utf8');
fs.writeFileSync(manifestJsPath, 'window.ICONS_MANIFEST=' + json + ';', 'utf8');
console.log('Đã tạo icons-manifest.json và icons-manifest.js với', Object.keys(manifest).length, 'folder.');
