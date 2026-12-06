#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
// The joke: "AI took my job" lands as a promotion to supervising the machine that replaced me.
const text =
  'By 2027 AI does my job in 40 seconds; I now supervise it full-time, ' +
  'which is just my old job with extra steps and worse pay.\n';

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'entry.txt'), text, 'utf8');
