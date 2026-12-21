'use strict';

// Run with Node.js 18+ against a trusted local portfolio build.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');

const file = process.argv[2] || join(__dirname, 'index.html');
const html = readFileSync(file, 'utf8');
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
const metadata = scripts.find(([, attrs]) => /\bid=["']profile["']/.test(attrs));
assert.ok(metadata, 'Missing profile JSON');
const profile = JSON.parse(metadata[2]);
assert.ok(profile.contact === '', 'Remove contact details from the public build');
const editor = /data-private|id=["'](?:editor|edit-code|open-edit)["']|localStorage/i;
assert.ok(!editor.test(html), 'Private editor found in the public build');
assert.ok(!/[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(html), 'Unexpected email address');
assert.deepEqual(profile.projects.map(p => p.kind), ['ayn-iq', 'cove', 'faceprint', 'gradebook', 'traffic', 'counter']);
const apps = {
  'ayn-iq': ['ayn-iq', 'https://salemio.github.io/ayn-iq/app/'],
  cove: ['cove-health', 'https://covehealth.netlify.app/'],
  faceprint: ['faceprint', 'https://salemio.github.io/faceprint/'],
  gradebook: ['gpa-calculator', 'https://salemio.github.io/gpa-calculator/'],
};
for (const [kind, [slug, live]] of Object.entries(apps)) {
  const project = profile.projects.find(p => p.kind === kind);
  assert.equal(project.live, live);
  assert.equal(project.repo, 'https://github.com/SalemIO/' + slug);
}
const ayn = profile.projects.find(p => p.kind === 'ayn-iq');
assert.equal(ayn.report, 'https://salemio.github.io/ayn-iq/report/');
assert.ok(html.includes('return mountAyn(container)') && html.includes('compare.onclick=()=>openProject(p)'));
assert.ok(html.includes('150 frames from two held-out MOT17 clips') && !html.includes('599 frames'));
for (const kind of ['ayn-iq', 'cove', 'faceprint', 'gradebook', 'traffic', 'counter']) {
  const project = profile.projects.find(item => item.kind === kind);
  assert.ok(project, 'Missing demo: ' + kind);
  for (const key of ['title', 'tools', 'summary']) {
    assert.ok(project[key]?.trim(), 'Missing ' + key + ' for ' + kind);
  }
}
console.log('PASS  Public profile and demo metadata');

const markup = html.replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, '$1</script>');
const ids = [...markup.matchAll(/\sid=["']([^"']+)["']/gi)].map(m => m[1]);
const targets = new Set(ids);
assert.equal(targets.size, ids.length, 'Duplicate HTML ID');
const code = scripts.filter(script => script !== metadata).map(script => script[2]).join('\n');
new vm.Script(code, { filename: file });
for (const [, id] of [
  ...markup.matchAll(/\bhref=["']#([^"']+)["']/g),
  ...markup.matchAll(/\baria-labelledby=["']([^"']+)["']/g),
  ...code.matchAll(/\$\(["']#([\w-]+)["']/g),
]) {
  assert.ok(targets.has(id), 'Missing HTML target: ' + id);
}
console.log('PASS  Script syntax, navigation and element references');

// Run the page's own particle generator without initializing the browser UI.
const source = code.match(/^function constellation\([^)]*\)\s*\{[\s\S]*?^\}/m);
assert.ok(source, 'Particle generator not found');
const constellation = vm.runInNewContext('(' + source[0] + ')');
const shapes = [[1, 0, 0], [0, 1, 0], [0, 0, 1], [0.5, 0.5, 0]];
function checkFrames(mobile) {
  const render = constellation(mobile);
  const frames = shapes.map(weights => {
    // The renderer reuses one buffer, so take a copy before advancing.
    const frame = render(2, weights, 0.4, -0.2, 0.1, 0, 0.2, -0.1, 0.5).slice();
    assert.ok(frame.length > 0 && frame.length % 6 === 0, 'Incomplete vertex data');
    assert.ok(frame.every(Number.isFinite), 'Non-finite vertex data');
    for (let i = 2; i < frame.length; i += 6) {
      assert.ok(frame[i] > 0, 'Particle size must be positive');
    }
    return frame;
  });
  for (const [i, frame] of frames.entries()) {
    assert.equal(frame.length, frames[0].length, 'Particle count changed during a morph');
    for (const prior of frames.slice(0, i)) {
      assert.ok(frame.some((v, k) => k % 6 < 2 && v !== prior[k]), 'Identical shape positions');
    }
  }
  const later = render(3, shapes[0], 0.4, -0.2, 0.1, 0, 0.2, -0.1, 0.5);
  assert.ok(later.some((v, k) => k % 6 < 2 && v !== frames[0][k]), 'Animation did not advance');
  return frames[0].length / 6;
}

const desktop = checkFrames(false);
const mobile = checkFrames(true);
assert.ok(mobile < desktop, 'Mobile rendering should use fewer points');
console.log('PASS  Three shapes and a blend (' + desktop + ' desktop, ' + mobile + ' mobile points)');
