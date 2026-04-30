#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const SKILLS_DIR = path.join(__dirname, '..', 'skills');

const BANNER = `
╔════════════════════════════════════════════════════╗
║          🧠 Brain Agent Skills                      ║
║    Error Recovery • Context Guardian • Loop Block ║
╚════════════════════════════════════════════════════╝
`;

function log(msg) {
  console.log(`  ${msg}`);
}

function createInterface() {
  return readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
}

function question(rl, prompt) {
  return new Promise(resolve => rl.question(prompt, resolve));
}

function getSkills() {
  return fs.readdirSync(SKILLS_DIR).filter(f =>
    fs.statSync(path.join(SKILLS_DIR, f)).isDirectory()
  );
}

function getSkillInfo(skillName) {
  const manifestPath = path.join(SKILLS_DIR, skillName, 'manifest.json');
  if (fs.existsSync(manifestPath)) {
    return JSON.parse(fs.readFileSync(manifestPath));
  }
  return { description: 'No description', version: '1.0.0' };
}

async function install() {
  console.log(BANNER);

  const skills = getSkills();
  console.log(`\n📦 Found ${skills.length} skills:\n`);

  skills.forEach((skill, i) => {
    const info = getSkillInfo(skill);
    console.log(`  ${i + 1}. ${skill}`);
    console.log(`     ${info.description}\n`);
  });

  const rl = createInterface();

  console.log('─'.repeat(50));
  console.log('\nSelect skills to install (comma-separated, or "all"):');
  const selected = await question(rl, '  > ');

  let toInstall = [];
  if (selected.toLowerCase() === 'all') {
    toInstall = skills;
  } else {
    const indices = selected.split(',').map(s => parseInt(s.trim()) - 1).filter(n => !isNaN(n));
    toInstall = indices.map(i => skills[i]).filter(Boolean);
  }

  if (toInstall.length === 0) {
    console.log('\n❌ No skills selected. Exiting.');
    rl.close();
    return;
  }

  console.log(`\nSelected: ${toInstall.join(', ')}`);

  console.log('\n📍 Install location?');
  console.log('  1. Global (all projects)');
  console.log('  2. Project (current directory)');
  console.log('  3. Both');

  const loc = await question(rl, '  > ');

  const targets = [];

  if (loc === '1' || loc === '3') {
    targets.push({ name: 'OpenCode', path: path.join(process.env.HOME || '', '.config', 'opencode', 'skills') });
    targets.push({ name: 'Claude Code', path: path.join(process.env.HOME || '', '.claude', 'skills') });
    targets.push({ name: 'Cursor', path: path.join(process.env.HOME || '', '.cursor', 'skills') });
    targets.push({ name: 'Copilot', path: path.join(process.env.HOME || '', '.github', 'skills') });
  }

  if (loc === '2' || loc === '3') {
    const pwd = process.cwd();
    targets.push({ name: 'Project (.opencode/skills)', path: path.join(pwd, '.opencode', 'skills') });
    targets.push({ name: 'Project (.claude/skills)', path: path.join(pwd, '.claude', 'skills') });
  }

  console.log('\n' + '─'.repeat(50));

  let installed = 0;

  for (const target of targets) {
    if (!target.path || target.path.includes('undefined')) continue;

    console.log(`\n📁 Installing to ${target.name}:`);
    console.log(`   ${target.path}`);

    for (const skill of toInstall) {
      const src = path.join(SKILLS_DIR, skill);
      const dest = path.join(target.path, skill);

      try {
        fs.mkdirSync(target.path, { recursive: true });
        fs.cpSync(src, dest, { recursive: true });
        console.log(`   ✅ ${skill}`);
        installed++;
      } catch (e) {
        console.log(`   ⚠️  ${skill} (may already exist)`);
      }
    }
  }

  console.log('\n' + '═'.repeat(50));
  console.log(`\n✨ Successfully installed ${installed} skill(s)!`);

  console.log('\n📖 Usage in your agent:');
  for (const skill of toInstall) {
    console.log(`   skill: ${skill}`);
  }

  rl.close();
}

install();