/* =========================================================================
   AUDIO CLEANUP UTILITY
   Removes orphaned .mp3 files in public/assets/audio/ not in src/audioMap.js
   ========================================================================= */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { audioMap } from '../src/audioMap.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const audioDir = path.join(rootDir, 'public', 'assets', 'audio');

if (!fs.existsSync(audioDir)) {
  console.log('No audio directory found.');
  process.exit(0);
}

const activeFiles = new Set(Object.values(audioMap).map(p => path.basename(p)));
const files = fs.readdirSync(audioDir).filter(f => f.endsWith('.mp3'));

let removed = 0;
for (const file of files) {
  if (!activeFiles.has(file)) {
    fs.unlinkSync(path.join(audioDir, file));
    console.log(`🗑️  Removed orphaned audio: ${file}`);
    removed++;
  }
}
console.log(`✅ Cleanup complete. Removed ${removed} orphaned file(s).`);
