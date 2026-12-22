import { mkdir, copyFile, access } from 'node:fs/promises';

await mkdir('www', { recursive: true });
for (const file of ['index.html', 'sw.js']) {
  await access(file);
  await copyFile(file, `www/${file}`);
}
console.log('Noctune web assets prepared for Android.');
