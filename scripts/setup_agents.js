#!/usr/bin/env node
// Installs kaizen for agents that have no plugin of it: one copy of the plugin in ~/.kaizen, the
// skills in each agent's user skills folder, and the working rules as a marked block in its user
// instruction file. Run it again after every update of the plugin.
// Flags: --agents a,b (default: those on PATH), --dry-run, --remove.
const fs = require('fs');
const os = require('os');
const path = require('path');

const HOME = os.homedir();
const CONFIG = process.env.XDG_CONFIG_HOME || path.join(HOME, '.config');
const SRC = path.resolve(__dirname, '..');
const KAIZEN = path.join(HOME, '.kaizen');
const MARK = '.kaizen';
const BLOCK = /\n*<!-- kaizen:rules[^>]*-->[\s\S]*?<!-- \/kaizen:rules -->\n*/;
const COPY = ['skills', 'scripts', 'docs', 'CHANGELOG.md', '.claude-plugin'];

// Each agent: the commands that find it on PATH, its user skills folder, its user instruction file.
const AGENTS = {
  gemini: { bin: ['gemini'], skills: path.join(HOME, '.gemini', 'skills'), rules: path.join(HOME, '.gemini', 'GEMINI.md') },
  opencode: { bin: ['opencode'], skills: path.join(CONFIG, 'opencode', 'skills'), rules: path.join(CONFIG, 'opencode', 'AGENTS.md'),
    note: 'OpenCode reads ~/.claude/CLAUDE.md only while this AGENTS.md is absent' },
  cursor: { bin: ['cursor-agent'], skills: path.join(HOME, '.cursor', 'skills'), rules: null,
    note: 'Cursor CLI has no user instruction file: it reads the rules only from a repo AGENTS.md' },
  amp: { bin: ['amp'], skills: path.join(CONFIG, 'agents', 'skills'), rules: path.join(CONFIG, 'amp', 'AGENTS.md') },
  crush: { bin: ['crush'], skills: path.join(CONFIG, 'agents', 'skills'), rules: path.join(CONFIG, 'crush', 'CRUSH.md') },
  copilot: { bin: ['copilot'], skills: path.join(HOME, '.copilot', 'skills'), rules: path.join(HOME, '.copilot', 'copilot-instructions.md') },
  goose: { bin: ['goose'], skills: path.join(HOME, '.agents', 'skills'), rules: path.join(CONFIG, 'goose', '.goosehints'),
    note: 'Codex reads ~/.agents/skills too, so it lists these skills beside its plugin' },
  kiro: { bin: ['kiro-cli', 'kiro'], skills: path.join(HOME, '.kiro', 'skills'), rules: path.join(HOME, '.kiro', 'steering', 'kaizen.md') },
};

function onPath(bin) {
  const exts = process.platform === 'win32' ? (process.env.PATHEXT || '.EXE;.CMD;.BAT').split(';').concat('') : [''];
  return (process.env.PATH || '').split(path.delimiter).some((dir) => dir && exts.some((e) => fs.existsSync(path.join(dir, bin + e))));
}

const args = process.argv.slice(2);
const dry = args.includes('--dry-run');
const removing = args.includes('--remove');
const at = args.indexOf('--agents');
const picked = at >= 0 ? (args[at + 1] || '').split(',').filter(Boolean) : Object.keys(AGENTS).filter((a) => AGENTS[a].bin.some(onPath));
const unknown = picked.filter((a) => !AGENTS[a]);
if (unknown.length) {
  console.error(`Unknown agent: ${unknown.join(', ')}. Known: ${Object.keys(AGENTS).join(', ')}.`);
  process.exit(1);
}
if (!picked.length) {
  console.log(`No agent found on PATH. Name them with --agents ${Object.keys(AGENTS).join(',')}.`);
  process.exit(0);
}

const act = (line, fn) => { console.log((dry ? 'would ' : '') + line); if (!dry) fn(); };
const ours = (dir) => fs.existsSync(path.join(dir, MARK));
const subdirs = (dir) => (fs.existsSync(dir) ? fs.readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => path.join(dir, d.name)) : []);
const uniq = (list) => [...new Set(list.filter(Boolean))];
const version = JSON.parse(fs.readFileSync(path.join(SRC, '.claude-plugin', 'plugin.json'), 'utf8')).version;
const names = subdirs(path.join(SRC, 'skills')).map((d) => path.basename(d));
const skillDirs = uniq(picked.map((a) => AGENTS[a].skills));
const ruleFiles = uniq(picked.map((a) => AGENTS[a].rules));

function withoutBlock(file) {
  const text = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  return { text, rest: text.replace(BLOCK, '\n').replace(/^\n+/, '').replace(/\n+$/, '\n').replace(/^\n$/, '') };
}

if (removing) {
  for (const dir of skillDirs) for (const d of subdirs(dir).filter(ours)) act(`remove ${d}`, () => fs.rmSync(d, { recursive: true }));
  for (const file of ruleFiles) {
    const { text, rest } = withoutBlock(file);
    if (rest !== text) act(rest ? `remove the rules block from ${file}` : `remove ${file}`, () => (rest ? fs.writeFileSync(file, rest) : fs.unlinkSync(file)));
  }
  const others = uniq(Object.values(AGENTS).map((a) => a.skills)).filter((dir) => !skillDirs.includes(dir));
  if (!others.some((dir) => subdirs(dir).some(ours)) && ours(KAIZEN)) act(`remove ${KAIZEN}`, () => fs.rmSync(KAIZEN, { recursive: true }));
  process.exit(0);
}

if (fs.existsSync(KAIZEN) && !ours(KAIZEN)) {
  console.error(`${KAIZEN} exists and was not made by this script; move it away and run again.`);
  process.exit(1);
}
if (path.resolve(SRC) !== KAIZEN) {
  act(`copy the plugin ${version} to ${KAIZEN}`, () => {
    fs.rmSync(KAIZEN, { recursive: true, force: true });
    for (const entry of COPY) {
      fs.cpSync(path.join(SRC, entry), path.join(KAIZEN, entry), { recursive: true, filter: (p) => !/[\\/](node_modules|\.vitepress[\\/]cache)([\\/]|$)/.test(p) });
    }
    fs.writeFileSync(path.join(KAIZEN, MARK), version);
  });
}

for (const dir of skillDirs) {
  for (const name of names) {
    const dst = path.join(dir, name);
    if (fs.existsSync(dst) && !ours(dst)) { console.log(`skip ${dst}: a skill of that name is not from kaizen`); continue; }
    act(`write ${dst}`, () => {
      fs.rmSync(dst, { recursive: true, force: true });
      fs.cpSync(path.join(SRC, 'skills', name), dst, { recursive: true });
      fs.appendFileSync(path.join(dst, 'SKILL.md'), `\nThis copy was installed by \`setup_agents.js\`: wherever this file says the plugin folder or two levels above this file, use \`${KAIZEN}\`.\n`);
      fs.writeFileSync(path.join(dst, MARK), version);
    });
  }
  for (const d of subdirs(dir).filter((d) => ours(d) && !names.includes(path.basename(d)))) act(`remove ${d}`, () => fs.rmSync(d, { recursive: true }));
}

const block = `<!-- kaizen:rules ${version} -->\n${fs.readFileSync(path.join(SRC, 'hooks', 'rules.md'), 'utf8').replace(/\r\n/g, '\n').trim()}\n<!-- /kaizen:rules -->\n`;
for (const file of ruleFiles) {
  const { rest } = withoutBlock(file);
  act(`write the rules ${version} into ${file}`, () => {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, (rest ? rest + '\n' : '') + block);
  });
}

for (const a of picked) {
  const { skills, rules, note } = AGENTS[a];
  console.log(`${a}: skills ${skills}; rules ${rules || 'none'}${note ? `. ${note}` : ''}`);
}
