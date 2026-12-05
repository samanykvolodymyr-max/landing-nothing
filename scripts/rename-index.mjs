import fs from 'node:fs';

if (fs.existsSync('dist/index.pug.html')) {
  fs.renameSync('dist/index.pug.html', 'dist/index.html');
}
fs.writeFileSync('dist/.nojekyll', '');
