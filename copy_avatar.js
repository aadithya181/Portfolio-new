import fs from 'fs';
import path from 'path';

const src = '/Users/aadithyar/.gemini/antigravity-ide/brain/0c124955-0c89-4a08-a298-4ab1be5a7d28/aadithya_3d_avatar_1786536991297.png';
const pub = '/Users/aadithyar/Desktop/portfolio/public';

const targets = [
  path.join(pub, 'second-avatar.png'),
  path.join(pub, 'avatar.png'),
  path.join(pub, 'images', 'aadithya_3d_avatar.png')
];

fs.mkdirSync(path.join(pub, 'images'), { recursive: true });

targets.forEach(t => {
  fs.copyFileSync(src, t);
  console.log('Successfully copied to:', t);
});
