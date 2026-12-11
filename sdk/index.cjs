'use strict';
// Research-only public SDK. The deployed HTML is the current public data source.
const fs = require('node:fs');
const path = require('node:path');
const Lab = require('./core.cjs');
function loadData(htmlPath = path.join(__dirname, '..', 'index.html')) {
  const html = fs.readFileSync(htmlPath, 'utf8');
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  const prefix = 'const LIBRARY=';
  const separator = ';const COOLDOWNS=';
  if (scripts.length !== 4 || !scripts[0].startsWith(prefix) || !scripts[0].endsWith(';') || scripts[0].split(separator).length !== 2) throw new Error('Unsupported laboratory data layout');
  if (scripts[1] !== fs.readFileSync(path.join(__dirname, 'core.cjs'), 'utf8')) throw new Error('SDK and website engine versions differ');
  const [library, cooldown] = scripts[0].split(separator);
  const data = JSON.parse(library.slice(prefix.length));
  data.cooldown = JSON.parse(cooldown.slice(0, -1));
  return data;
}
module.exports = { Lab, loadData, version: '0.6.0' };
