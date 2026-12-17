import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const webDir = path.join(rootDir, 'www');
const staticFiles = ['index.html', 'manifest.json', 'sw.js', 'icon-192.png', 'icon-512.png'];

fs.rmSync(webDir, { recursive: true, force: true });
fs.mkdirSync(webDir, { recursive: true });

for (const file of staticFiles) {
  const src = path.join(rootDir, file);
  const dest = path.join(webDir, file);
  if (fs.existsSync(src)) fs.copyFileSync(src, dest);
}

const iconSrc = path.join(rootDir, 'icon-512.png');
const androidResDir = path.join(rootDir, 'android', 'app', 'src', 'main', 'res');
if (fs.existsSync(iconSrc) && fs.existsSync(androidResDir)) {
  const anyDpiDir = path.join(androidResDir, 'mipmap-anydpi-v26');
  if (fs.existsSync(anyDpiDir)) fs.rmSync(anyDpiDir, { recursive: true, force: true });
  for (const d of ['mipmap-mdpi', 'mipmap-hdpi', 'mipmap-xhdpi', 'mipmap-xxhdpi', 'mipmap-xxxhdpi']) {
    const t = path.join(androidResDir, d);
    if (fs.existsSync(t)) {
      fs.copyFileSync(iconSrc, path.join(t, 'ic_launcher.png'));
      fs.copyFileSync(iconSrc, path.join(t, 'ic_launcher_round.png'));
    }
  }
}
