/** workflow-forge 团队包自检:JSON 合法、名册与 agent 文件一致。 */
const fs = require('fs');
const path = require('path');

const root = process.argv[2];
let bad = 0;

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)],
  );

const files = walk(root).filter((f) => !f.includes('node_modules'));
for (const f of files.filter((f) => f.endsWith('.json'))) {
  try {
    JSON.parse(fs.readFileSync(f, 'utf8'));
  } catch (e) {
    bad += 1;
    console.log('BAD JSON', path.relative(root, f), e.message);
  }
}

const roster = JSON.parse(fs.readFileSync(path.join(root, 'roster.json'), 'utf8'));
if (roster.members.length !== 14) {
  bad += 1;
  console.log('ROSTER COUNT', roster.members.length);
}
const ids = new Set();
for (const m of roster.members) {
  if (ids.has(m.agent_id)) {
    bad += 1;
    console.log('DUPLICATE ID', m.agent_id);
  }
  ids.add(m.agent_id);
  const p = path.join(root, m.file);
  if (!fs.existsSync(p)) {
    bad += 1;
    console.log('MISSING FILE', m.file);
    continue;
  }
  const head = fs.readFileSync(p, 'utf8').split('\n').slice(0, 8).join('\n');
  if (!head.includes(`name: ${m.agent_id}`)) {
    bad += 1;
    console.log('NAME MISMATCH', m.file);
  }
}

const agentFiles = fs.readdirSync(path.join(root, 'agents')).filter((f) => f.endsWith('.md'));
if (agentFiles.length !== roster.members.length) {
  bad += 1;
  console.log('AGENT FILE COUNT', agentFiles.length);
}

console.log(bad ? `SELF-CHECK FAIL (${bad})` : 'SELF-CHECK PASS');
process.exit(bad ? 1 : 0);
