// src/sablon.html + src/heykel.png -> app/index.html (heykel resmi içine gömülür)
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
const h = fs.readFileSync(path.join(R, 'src', 'sablon.html'), 'utf8');
if (!h.includes('__HEYKEL__')) throw new Error('src/sablon.html içinde __HEYKEL__ yok');
const b64 = fs.readFileSync(path.join(R, 'src', 'heykel.png')).toString('base64');
fs.writeFileSync(path.join(R, 'app', 'index.html'), h.replace('__HEYKEL__', b64), 'utf8');
console.log('app/index.html hazır');
