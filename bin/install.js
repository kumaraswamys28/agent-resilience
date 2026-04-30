#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const SKILLS_DIR = path.join(__dirname, '..', 'skills');
const TARGET_DIRS = [
  path.join(process.env.HOME || '', '.config', 'opencode', 'skills'),
  path.join(process.env.HOME || '', '.claude', 'skills'),
  path.join(process.env.HOME || '', '.agents', 'skills'),
];

const BANNER = `
╔════════════════════════════════════════════════════╗
║          🧠 Brain Agent Skills                      ║
║    Error Recovery • Context Guardian • Loop Block ║
╚════════════════════════════════════════════════════╝
`;

function log(msg) {
  console.log(`  ${msg}`);
}

function ensureDir(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function copySkill(src, dest) {
  if (!fs.existsSync(src)) {
    log(`⚠️  Source not found: ${src}`);
    return false;
  }
  ensureDir(dest);
  fs.cpSync(src, dest, { recursive: true });
  return true;
}

function install() {
  console.log(BANNER);

  if (!fs.existsSync(SKILLS_DIR)) {
    console.log('\n❌ Skills directory not found. Are you in the right package?');
    process.exit(1);
  }

  const skills = fs.readdirSync(SKILLS_DIR).filter(f =>
    fs.statSync(path.join(SKILLS_DIR, f)).isDirectory()
  );

  log(`Found ${skills.length} skills to install\n`);

  let installed = 0;

  for (const targetDir of TARGET_DIRS) {
    if (!targetDir || targetDir === '/skills') continue;

    ensureDir(targetDir);
    log(`📁 Installing to: ${targetDir}`);

    for (const skill of skills) {
      const src = path.join(SKILLS_DIR, skill);
      const dest = path.join(targetDir, skill);

      if (copySkill(src, dest)) {
        log(`   ✅ ${skill}`);
        installed++;
      }
    }
    log('');
  }

  console.log(`\n✨ Successfully installed ${installed} skill(s)!`);
  console.log('\nUsage in your agent:');
  console.log('  skill: error-recovery-kit');
  console.log('  skill: context-guardian');
  console.log('  skill: loop-interceptor');
}

function list() {
  console.log(BANNER);
  log('Available skills:\n');

  const skills = fs.readdirSync(SKILLS_DIR).filter(f =>
    fs.statSync(path.join(SKILLS_DIR, f)).isDirectory()
  );

  for (const skill of skills) {
    const skillPath = path.join(SKILLS_DIR, skill);
    const manifestPath = path.join(skillPath, 'manifest.json');

    let desc = '';
    if (fs.existsSync(manifestPath)) {
      const manifest = JSON.parse(fs.readFileSync(manifestPath));
      desc = manifest.description || '';
    }

    console.log(`  • ${skill}`);
    console.log(`    ${desc}\n`);
  }
}

const cmd = process.argv[2] || 'install';

if (cmd === 'list') {
  list();
} else {
  install();
}