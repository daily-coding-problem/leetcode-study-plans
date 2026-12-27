// Runs every solution's tests, then draws ../banner.png and ../banner.gif from the files that passed.
const fs = require('fs');
const path = require('path');
const { execFileSync, spawnSync } = require('child_process');
const puppeteer = require('puppeteer-core');

const ROOT = path.join(__dirname, '../..');
const PLAN = 'Binary Search';
const OUT = path.join(__dirname, 'out');
const WIDTH = 1600;
const HEIGHT = 800;

// One entry per section of the plan: the folder, then the solution the window shows.
const SECTIONS = [
  { dir: 'Standard Search', file: 'first_bad_version.py', fn: 'first_bad_version', title: 'First Bad Version' },
  { dir: 'Search In Array', label: 'Search in Array', file: 'binary_search.py', fn: 'binary_search', title: 'Binary Search' },
  { dir: 'Rotated Array', file: 'find_minimum_in_rotated_sorted_array.py', fn: 'find_min', title: 'Find Minimum' },
  { dir: 'Tricky Invariant', file: 'h_index_II.py', fn: 'h_index', title: 'H-Index II' },
  { dir: 'On Solution Space', file: 'koko_eating_bananas.py', fn: 'min_eating_speed', title: 'Koko Eating Bananas' },
  { dir: 'Math', file: 'valid_perfect_square.py', fn: 'is_perfect_square', title: 'Valid Perfect Square' },
];

const solutionsIn = (dir) =>
  fs.readdirSync(path.join(ROOT, PLAN, dir)).filter((f) => f.endsWith('.py') && f !== '__init__.py').sort();

// Returns how many tests ran; a failing or untested solution stops the build.
function runTests(dir, file) {
  const run = spawnSync(
    'uv',
    ['run', '--managed-python', '--no-project', '--python', '3.9', 'python', '-m', 'unittest', 'discover',
      '-s', path.join(PLAN, dir), '-p', file],
    { cwd: ROOT, encoding: 'utf8', env: { ...process.env, PYTHONDONTWRITEBYTECODE: '1' } },
  );
  const ran = Number(/^Ran (\d+) tests?/m.exec(run.stderr || '')?.[1] ?? 0);
  if (run.status !== 0 || ran === 0) {
    throw new Error(`${PLAN}/${dir}/${file} did not pass its tests:\n${run.stderr || run.error}`);
  }
  console.log(`${dir}/${file}: ${ran} passed`);
  return ran;
}

// The function as written, without blank and comment-only lines so that it fits the window.
function functionSource(dir, file, fn) {
  const lines = fs.readFileSync(path.join(ROOT, PLAN, dir, file), 'utf8').split('\n');
  const start = lines.findIndex((l) => l.startsWith(`def ${fn}(`));
  if (start < 0) throw new Error(`${fn} is not in ${PLAN}/${dir}/${file}`);
  let end = start + 1;
  // A wrapped signature closes with ")" at column 0, which is still part of the function.
  while (end < lines.length && !/^[^\s)]/.test(lines[end])) end += 1;
  return lines.slice(start, end).filter((l) => l.trim() && !l.trim().startsWith('#'));
}

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const TOKEN = /("[^"]*")|\b(def|return|for|in|if|elif|else|while|not|and|or|None|True|False)\b|\b(\d+)\b/g;

function highlight(line) {
  let html = '';
  let last = 0;
  for (const m of line.matchAll(TOKEN)) {
    const kind = m[1] ? 's' : m[2] ? 'k' : 'n';
    html += `${escapeHtml(line.slice(last, m.index))}<span class="${kind}">${escapeHtml(m[0])}</span>`;
    last = m.index + m[0].length;
  }
  return html + escapeHtml(line.slice(last));
}

const NUMBERS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];

function collect() {
  const listed = SECTIONS.map((s) => s.dir).sort().join(', ');
  const found = fs.readdirSync(path.join(ROOT, PLAN), { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith('__')).map((e) => e.name).sort().join(', ');
  if (listed !== found) throw new Error(`The banner lists ${listed} but ${PLAN} holds ${found}`);

  return SECTIONS.map((section) => {
    const passed = new Map(solutionsIn(section.dir).map((f) => [f, runTests(section.dir, f)]));
    const count = passed.size === 1 ? 'One solution:' : `${NUMBERS[passed.size] ?? passed.size} solutions, including`;
    const tests = passed.get(section.file);
    return {
      label: section.label ?? section.dir,
      caption: `${count} ${section.title}`,
      bar: `<b>› </b>${escapeHtml(`${section.dir}/${section.file}`)}<span class="r">${tests} test${tests === 1 ? '' : 's'} passed</span>`,
      lines: functionSource(section.dir, section.file, section.fn).map(highlight),
    };
  });
}

const CSS = `
@font-face{font-family:LibreFranklin;src:url(../assets/LibreFranklin.ttf);font-weight:100 900}
@font-face{font-family:GeistMono;src:url(../assets/GeistMono-Variable.woff2);font-weight:100 900}
*{box-sizing:border-box;margin:0;padding:0}
body{width:${WIDTH}px;height:${HEIGHT}px;background:#FFCDB8;color:#17121F;font-family:LibreFranklin;overflow:hidden;position:relative;-webkit-font-smoothing:antialiased}
.box{position:absolute;inset:0;border:4px solid #17121F}
.left{position:absolute;left:56px;top:48px;width:392px;bottom:108px}
.org{display:flex;align-items:center;gap:20px;font-size:22px;font-weight:500}
.org img{width:58px;height:58px;display:block;margin:-7px}
.name{font-size:56px;font-weight:800;letter-spacing:-.035em;line-height:1.08;margin-top:22px}
.sub{font-size:26px;line-height:1.25;color:#17121F;margin-top:12px;text-wrap:balance}
.rule{height:4px;background:#17121F;margin:22px 0 18px}
.item{height:62px;display:flex;align-items:center;font-size:31px;font-weight:500;color:#17121F;padding-left:20px;margin-left:-4px}
.item.on{background:#5145DD;color:#fff;font-weight:700;box-shadow:inset 0 0 0 4px #17121F}
.win{position:absolute;left:484px;top:40px;width:1076px;height:644px;box-shadow:0 0 0 2px #17121F;overflow:hidden;border:2px solid #17121F;background:#fff}
.bar{height:60px;display:flex;align-items:center;padding:0 28px;font:500 22px GeistMono;border-bottom:2px solid #17121F;white-space:pre}
.bar b{color:#5145DD;font-weight:600}
.bar .r{margin-left:auto;padding-left:24px;color:#17121F}
.code{padding:18px 24px;font:400 21.8px/32px GeistMono;white-space:pre}
.k{color:#5145DD}.s,.n{color:#A8471C}
.entry{position:absolute;left:56px;bottom:48px;display:flex}
.entry i{width:46px;height:46px;margin:0 -4px 0 0;border:4px solid #17121F;background:#fff;font:800 29px/38px LibreFranklin;text-align:center}
.entry i:last-child{background:linear-gradient(#fff,#fff) 50% 78%/52% 4px no-repeat #5145DD}
.cap{position:absolute;left:484px;width:1076px;top:706px;text-align:center;font-size:31px;font-weight:500;letter-spacing:-.005em}
`;

// shown is the share of the code typed so far, for the moving picture.
function page(items, index, shown) {
  const item = items[index];
  return `<!doctype html><meta charset=utf8><style>${CSS}</style><div class="box"></div>
<div class="left"><div class="org"><img src="../assets/avatar.png">Daily Coding Problem</div><div class="name">Study Plans</div>
<div class="sub">Binary Search in Python, each solution with its own test</div><div class="rule"></div>
${items.map((x, j) => `<div class="item${j === index ? ' on' : ''}">${x.label}</div>`).join('')}</div><div class="entry"><i>S</i><i>T</i><i>U</i><i>D</i><i></i></div>
<div class="win"><div class="bar">${item.bar}</div><div class="code">${item.lines.slice(0, Math.ceil(item.lines.length * shown)).join('\n')}</div></div>
<div class="cap">${item.caption}</div>`;
}

// Text that runs past its box would be cut off in the picture without any other sign.
const overflows = () => {
  const found = [];
  const left = document.querySelector('.left').getBoundingClientRect();
  for (const el of document.querySelectorAll('.item')) {
    if (el.getBoundingClientRect().bottom > left.bottom) found.push(`menu item ${el.textContent}`);
  }
  for (const selector of ['.bar', '.code']) {
    const el = document.querySelector(selector);
    if (el.scrollWidth > el.clientWidth) found.push(`${selector} too wide`);
  }
  const code = document.querySelector('.code');
  if (code.getBoundingClientRect().bottom > document.querySelector('.win').getBoundingClientRect().bottom) {
    found.push('code too tall');
  }
  if (document.querySelector('.cap').offsetHeight > 60) found.push('caption wraps');
  return found;
};

async function main() {
  const items = collect();
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT);
  const browser = await puppeteer.launch({
    ...(process.env.CHROME ? { executablePath: process.env.CHROME } : { channel: 'chrome' }),
    args: ['--allow-file-access-from-files', '--hide-scrollbars'],
    headless: 'shell',
  });
  try {
    const tab = await browser.newPage();
    await tab.setViewport({ width: WIDTH, height: HEIGHT });
    const shoot = async (index, shown, name) => {
      const html = path.join(OUT, 'page.html');
      fs.writeFileSync(html, page(items, index, shown));
      await tab.goto(`file://${encodeURI(html)}`, { waitUntil: 'load' });
      await tab.evaluate(() => document.fonts.ready);
      const problems = shown === 1 ? await tab.evaluate(overflows) : [];
      if (problems.length) throw new Error(`${items[index].label}: ${problems.join(', ')}`);
      await tab.screenshot({ path: path.join(OUT, name) });
    };

    let frames = '';
    let number = 0;
    for (let index = 0; index < items.length; index += 1) {
      await shoot(index, 1, `state-${index}.png`);
      for (const [shown, seconds] of [[0.12, 0.35], [0.4, 0.3], [0.7, 0.3], [1, 2.1]]) {
        const name = `frame-${String(number).padStart(3, '0')}.png`;
        await shoot(index, shown, name);
        frames += `file '${name}'\nduration ${seconds}\n`;
        number += 1;
      }
    }
    // ffmpeg's concat reader ignores the last duration unless the file is named once more.
    frames += `file 'frame-${String(number - 1).padStart(3, '0')}.png'\n`;
    fs.writeFileSync(path.join(OUT, 'frames.txt'), frames);
  } finally {
    await browser.close();
  }

  fs.copyFileSync(path.join(OUT, 'state-0.png'), path.join(__dirname, '../banner.png'));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-i', path.join(OUT, 'frames.txt'), '-vf',
    'fps=10,split[a][b];[a]palettegen=max_colors=96:stats_mode=diff[p];[b][p]paletteuse=dither=none:diff_mode=rectangle',
    path.join(__dirname, '../banner.gif')], { stdio: 'inherit' });
  console.log('Wrote brand/banner.png and brand/banner.gif');
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
