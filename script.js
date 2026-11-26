/* ================= CONFIG (change rewards here) ================= */
const CFG = { xp: { quiz: 10, output: 15, debug: 20, quizBonus: 25, daily: 30 }, time: 30 };
const LANGS = ['C++', 'Python', 'JavaScript'];
const M = {
  quiz: { name: 'Quiz Arena', icon: '🧠', diff: 'Beginner' },
  output: { name: 'Predict the Output', icon: '💻', diff: 'Intermediate' },
  debug: { name: 'Debugging Challenge', icon: '🐞', diff: 'Advanced' }
};
const NAV = [['dash', '🏠', 'Dashboard'], ['quiz', '🧠', 'Quiz Arena'], ['output', '💻', 'Output'], ['debug', '🐞', 'Debugging'], ['ach', '🏆', 'Badges'], ['lb', '📊', 'Leaderboard'], ['prof', '👤', 'Profile']];

/* ================= DATA =================
   Item format: [question, code, [options], explanation]
   The FIRST option is always the correct one (options are shuffled when shown).
   To add content, push a new array into the right list. */
const D = {
  quiz: {
    'C++': [
      ['Which symbol ends a C++ statement?', '', [';', ':', '.', ','], 'Every C++ statement ends with a semicolon.'],
      ['Which header provides cout?', '', ['<iostream>', '<stdio.h>', '<string>', '<vector>'], '<iostream> declares cout and cin.'],
      ['Which type stores decimal numbers?', '', ['double', 'int', 'char', 'bool'], 'double (and float) store numbers with fractional parts.']
    ],
    Python: [
      ['Which keyword defines a function?', '', ['def', 'func', 'function', 'fn'], 'Python uses def to define functions.'],
      ['What does len([1, 2, 3]) return?', '', ['3', '2', '4', 'Error'], 'len counts the items in the list: 3.'],
      ['Which is a valid list?', '', ['[1, 2, 3]', '(1, 2, 3)', '{1, 2, 3}', '<1, 2, 3>'], 'Square brackets make a list. Parentheses make a tuple, braces a set.']
    ],
    JavaScript: [
      ['Which keyword declares a block-scoped constant?', '', ['const', 'var', 'static', 'final'], 'const declares a block-scoped variable that cannot be reassigned.'],
      ['What does typeof 42 return?', '', ['"number"', '"integer"', '"int"', '"float"'], 'JavaScript has one number type, so typeof gives "number".'],
      ['Which method adds an item to the end of an array?', '', ['push()', 'add()', 'append()', 'insert()'], 'Array.push() appends to the end.']
    ]
  },
  output: {
    'C++': [
      ['', '#include <iostream>\nusing namespace std;\nint main() {\n  int x = 5, y = 3;\n  cout << x + y;\n}', ['8', '53', '2', '15'], 'x + y is integer addition: 5 + 3 = 8.'],
      ['', '#include <iostream>\nusing namespace std;\nint main() {\n  for (int i = 0; i < 3; i++)\n    cout << i;\n}', ['012', '123', '0123', '321'], 'i runs 0, 1, 2 and stops before 3, so it prints 012.'],
      ['', '#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n  string s = "Hi";\n  cout << s + "!";\n}', ['Hi!', 'Hi !', 'Hi', '!Hi'], 'The + operator joins strings, giving Hi!.']
    ],
    Python: [
      ['', 'x = [1, 2, 3]\nprint(len(x) * 2)', ['6', '3', '123', 'Error'], 'len(x) is 3 and 3 * 2 is 6.'],
      ['', 's = "Hi"\nprint(s * 3)', ['HiHiHi', 'Hi3', 'Hi Hi Hi', 'Error'], 'Multiplying a string repeats it.'],
      ['', 'print(10 // 3)', ['3', '3.33', '4', '3.0'], '// is floor division, so 10 // 3 is 3.']
    ],
    JavaScript: [
      ['', 'let a = "5";\nlet b = 2;\nconsole.log(a + b);', ['52', '7', 'Error', 'NaN'], 'With a string operand, + concatenates: "5" + 2 gives "52".'],
      ['', 'console.log(3 > 2 && 2 > 5);', ['false', 'true', 'undefined', 'null'], '3 > 2 is true but 2 > 5 is false. true && false is false.'],
      ['', 'let n = 0;\nwhile (n < 3) {\n  n++;\n}\nconsole.log(n);', ['3', '2', '0', '4'], 'The loop adds 1 until n reaches 3, then stops.']
    ]
  },
  debug: {
    'C++': [
      ['What is the bug?', 'int x = 5\ncout << x;', ['Missing semicolon after 5', 'cout needs parentheses', 'x must be a float', 'int is not a type'], 'A C++ statement must end with ; so the first line is a syntax error.'],
      ['The program prints "five" even though x is 3. Why?', 'int x = 3;\nif (x = 5)\n  cout << "five";', ['= assigns; it should be ==', 'Missing else branch', 'x must be a string', 'if needs braces'], 'x = 5 assigns 5 to x (true). Use == to compare.'],
      ['This loop reads outside the array. What is the fix?', 'int arr[3] = {1, 2, 3};\nfor (int i = 0; i <= 3; i++)\n  cout << arr[i];', ['Use i < 3', 'Use i > 3', 'Replace cout with printf', 'Start i at 1 and keep <= 3'], 'Valid indexes are 0 to 2. i <= 3 reads arr[3], which does not exist.']
    ],
    Python: [
      ['What is the bug?', 'def greet()\n    print("hi")', ['Missing colon after def line', 'print needs a semicolon', 'def must be capitalised', 'Indentation is wrong'], 'Python needs a colon at the end of a def line.'],
      ['What is the bug?', 'x = 3\nif x = 3:\n    print("three")', ['Use == to compare, not =', 'x must be a string', 'if needs parentheses', 'Missing else'], '= assigns. Use == inside a condition.'],
      ['Why does this raise a TypeError?', 'print("Total: " + 5)', ['A string and an int cannot be added; use str(5)', 'print needs two arguments', 'Quotes must be single', '5 must be 5.0'], 'Python will not mix str and int with +. Convert with str(5).']
    ],
    JavaScript: [
      ['Why does this throw an error?', 'const x = 1;\nx = 2;', ['const variables cannot be reassigned; use let', 'x must be a string', 'Missing semicolon', 'x = 2 needs var'], 'A const binding cannot be reassigned. Declare with let instead.'],
      ['What is the bug?', 'if (a == 1 {\n  console.log("one");\n}', ['Missing closing parenthesis', 'Missing semicolon', '== must be ===', 'console needs capital C'], 'The if condition is missing its closing ).'],
      ['add(2, 3) returns undefined. Why?', 'function add(a, b) {\n  a + b;\n}', ['The function never returns the sum', 'Parameters need types', 'Function needs a name', 'Missing semicolon'], 'Without return the function gives back undefined. Use return a + b.']
    ]
  }
};

const MOT = ['Every bug you fix makes you stronger.', 'Small steps beat big plans. Play one challenge today.', 'Keep your streak alive!', 'Ready to climb the leaderboard?'];

const BADGES = [
  { id: 'first', i: '🎯', n: 'First Steps', d: 'Complete your first challenge.', f: () => total() >= 1 },
  { id: 'quiz', i: '🧠', n: 'Quiz Master', d: 'Complete 5 quizzes.', f: () => S.quizzes >= 5 },
  { id: 'debug', i: '🕵️', n: 'Debug Detective', d: 'Complete 5 debugging challenges.', f: () => S.done.debug >= 5 },
  { id: 'out', i: '🔮', n: 'Output Oracle', d: 'Complete 5 output challenges.', f: () => S.done.output >= 5 },
  { id: 'xp', i: '⚡', n: 'XP Hunter', d: 'Earn 500 XP.', f: () => S.xp >= 500 },
  { id: 'lvl', i: '🚀', n: 'Level Up', d: 'Reach Level 5.', f: () => lvl(S.xp) >= 5 },
  { id: 'daily', i: '🔥', n: 'Daily Warrior', d: 'Complete 3 daily challenges.', f: () => S.daily.length >= 3 }
];

const DEMO = [
  ['NovaByte', 1240, 210, 640, 96],
  ['PixelPanda', 880, 150, 410, 71],
  ['ByteKnight', 640, 90, 300, 52],
  ['LoopLord', 410, 120, 260, 38],
  ['SyntaxSam', 260, 60, 140, 24],
  ['NullPointer', 120, 30, 90, 12]
];

/* ================= STATE & STORAGE ================= */
const BASE_KEY = 'codequest_v1';
const ACCOUNTS_KEY = 'codequest_accounts_v1';
const SESSION_KEY = 'codequest_session_v1';

let activeEmail = '';
let KEY = BASE_KEY;

try {
  activeEmail = localStorage.getItem(SESSION_KEY) || '';
  KEY = activeEmail ? BASE_KEY + ':' + encodeURIComponent(activeEmail) : BASE_KEY;
} catch (e) {}

const fresh = () => ({
  name: '',
  email: '',
  xp: 0,
  done: { quiz: 0, output: 0, debug: 0 },
  ok: [],
  right: 0,
  seen: 0,
  quizzes: 0,
  quizBonuses: [],
  hist: [],
  badges: [],
  streak: 0,
  last: '',
  daily: [],
  results: []
});

function load() {
  try {
    const d = JSON.parse(localStorage.getItem(KEY));
    if (!d || typeof d !== 'object') return fresh();

    const f = fresh();
    const s = { ...f, ...d };
    s.done = { ...f.done, ...(d.done || {}) };

    ['ok', 'hist', 'badges', 'daily', 'results', 'quizBonuses'].forEach(k => {
      if (!Array.isArray(s[k])) s[k] = [];
    });

    s.xp = Math.max(0, Number(s.xp) || 0);
    s.name = String(s.name || '');
    s.email = String(s.email || '');

    ['quiz', 'output', 'debug'].forEach(k => {
      s.done[k] = Math.max(0, Number(s.done[k]) || 0);
    });

    ['right', 'seen', 'quizzes', 'streak'].forEach(k => {
      s[k] = Math.max(0, Number(s[k]) || 0);
    });

    return s;
  } catch (e) {
    return fresh();
  }
}

const save = () => {
  try {
    localStorage.setItem(KEY, JSON.stringify(S));
  } catch (e) {}
};

let S = activeEmail ? load() : fresh();

/* ================= HELPERS ================= */
const $ = s => document.querySelector(s);

const esc = s => String(s)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;');

const hl = s => esc(s).replace(
  /("[^"\n]*")|\b(int|double|string|def|const|let|var|if|for|while|return|print|cout|console|include|using|namespace|std|range|len|function)\b|\b(\d+)\b/g,
  (m, a, b, c) => a ? `<i class=s>${a}</i>` : b ? `<i class=k>${b}</i>` : `<i class=n>${c}</i>`
);

const sh = a => {
  a = [...a];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.random() * (i + 1) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const ymd = d => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();

const th = n => n < 2 ? 0 : 25 * (n - 1) * (n + 2);

const lvl = xp => {
  let n = 1;
  while (xp >= th(n + 1)) n++;
  return n;
};

const total = () => S.done.quiz + S.done.output + S.done.debug;

const bar = p => `<div class=prog><div style="width:${Math.max(0, Math.min(100, p))}%"></div></div>`;

function toast(m) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = m;
  $('#toasts').appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

function modal(h) {
  $('#modal').innerHTML = `<div class=back onclick=closeModal()><div class=box onclick=event.stopPropagation()><button class=x aria-label=Close onclick=closeModal()>×</button>${h}</div></div>`;
}

function closeModal() {
  $('#modal').innerHTML = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

const streakNow = () =>
  (S.last === ymd(new Date()) || S.last === ymd(new Date(Date.now() - 864e5)))
    ? S.streak : 0;

/* ================= GAMIFICATION ================= */
function gain(a, label, ok) {
  const l0 = lvl(S.xp);
  S.xp += a;

  S.hist.unshift({ t: Date.now(), label, xp: a, ok });
  S.hist = S.hist.slice(0, 500);

  if (a) toast('+' + a + ' XP ✨');

  const l1 = lvl(S.xp);

  BADGES.forEach(b => {
    if (!S.badges.includes(b.id) && b.f()) {
      S.badges.push(b.id);
      toast('🏆 Badge unlocked: ' + b.n);
    }
  });

  save();
  mini();

  if (l1 > l0) {
    modal(`<h1>🎉</h1><h2>Level Up!</h2><p class=mut>You reached</p><h1>Level ${l1}</h1><div class=row style="justify-content:center"><button class=btn onclick=closeModal()>Keep going</button></div>`);
  }
}

function touchStreak() {
  const t = ymd(new Date());
  if (S.last === t) return;

  S.streak = S.last === ymd(new Date(Date.now() - 864e5))
    ? S.streak + 1 : 1;

  S.last = t;
}

function mini() {
  const l = lvl(S.xp);
  $('#mini').innerHTML = S.name
    ? `<b style="color:var(--txt);font-size:1rem">${esc(S.name)}</b><br>Level ${l} · ${S.xp} XP${bar((S.xp - th(l)) / (th(l + 1) - th(l)) * 100)}<button class="btn ghost" style="width:100%;margin-top:.7rem;padding:.45rem" onclick="logout()">Log out</button>`
    : '';
}

/* ================= NAVIGATION ================= */
$('#links').innerHTML = NAV.map(n =>
  `<a href="#" data-v="${n[0]}" onclick="go('${n[0]}');return false"><span>${n[1]}</span>${n[2]}</a>`
).join('');
const R = {
  dash: renderDash,
  ach: renderAch,
  lb: () => renderLB('all'),
  prof: renderProf,
  quiz: () => setup('quiz'),
  output: () => setup('output'),
  debug: () => setup('debug')
};

function go(v) {
  if (v !== 'home' && !S.name) return askName(v);

  if (G) clearInterval(G.t);

  document.querySelectorAll('main > section').forEach(s => {
    s.hidden = s.id !== 'v-' + v;
  });

  document.body.classList.toggle('landing', v === 'home');

  document.querySelectorAll('#links a').forEach(a => {
    a.classList.toggle('on', a.dataset.v === v);
  });

  if (R[v]) R[v]();
  mini();
  scrollTo(0, 0);
}

function start(t) {
  const target = t || 'dash';

  // No active account session: always open the full signup form.
  if (!activeEmail) {
    showAuth('signup', target);
    return;
  }

  // A session exists, but its saved profile is incomplete.
  if (!S.name) {
    showAuth('signup', target);
    return;
  }

  go(target);
}

function getAccounts() {
  try {
    const a = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '{}');
    return a && typeof a === 'object' ? a : {};
  } catch (e) {
    return {};
  }
}

function saveAccounts(a) {
  localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(a));
}

function showAuth(mode = 'signup', target = 'dash') {
  const signup = mode === 'signup';

  modal(`<h2>${signup ? 'Create your CodeQuest account' : 'Welcome back!'}</h2>
    <p class=mut>${signup ? 'Create an account to save your learning progress in this browser.' : 'Log in to continue your coding journey.'}</p>
    ${signup ? `<label class=auth-label for=authName>Username</label><input id=authName maxlength=16 autocomplete=username placeholder="Choose a username">` : ''}
    <label class=auth-label for=authEmail>Email address</label><input id=authEmail type=email autocomplete=email placeholder="you@example.com">
    <label class=auth-label for=authPass>Password</label><input id=authPass type=password autocomplete=${signup ? 'new-password' : 'current-password'} placeholder="${signup ? 'At least 8 characters' : 'Your password'}">
    ${signup ? `<label class=auth-label for=authConfirm>Confirm password</label><input id=authConfirm type=password autocomplete=new-password placeholder="Re-enter your password">` : ''}
    <p class=auth-note>Demo account system: accounts are saved only in this browser. This is not a cloud account.</p>
    <button class=btn style="width:100%" onclick="${signup ? `createAccount('${target}')` : `loginAccount('${target}')`}">${signup ? 'Create account' : 'Log in'}</button>
    <p class=auth-switch>${signup ? 'Already have an account?' : 'New to CodeQuest?'} <a href="#" onclick="showAuth('${signup ? 'login' : 'signup'}','${target}');return false">${signup ? 'Log in' : 'Sign up'}</a></p>`);
}

async function passwordHash(password, salt) {
  if (!window.crypto?.subtle) {
    throw new Error('Secure password hashing is unavailable in this browser. Open the site using localhost or HTTPS.');
  }

  const bytes = new TextEncoder().encode(salt + password);
  const digest = await crypto.subtle.digest('SHA-256', bytes);

  return Array.from(new Uint8Array(digest), b =>
    b.toString(16).padStart(2, '0')
  ).join('');
}

async function createAccount(target) {
  const name = ($('#authName')?.value || '').trim();
  const email = ($('#authEmail')?.value || '').trim().toLowerCase();
  const password = $('#authPass')?.value || '';
  const confirm = $('#authConfirm')?.value || '';

  if (name.length < 2) return toast('Username must have at least 2 characters.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return toast('Enter a valid email address.');
  if (password.length < 8) return toast('Password must be at least 8 characters.');
  if (password !== confirm) return toast('Passwords do not match.');

  const accounts = getAccounts();

  if (accounts[email]) {
    return toast('An account with this email already exists. Please log in.');
  }

  try {
    const salt = Array.from(
      crypto.getRandomValues(new Uint8Array(16)),
      b => b.toString(16).padStart(2, '0')
    ).join('');

    const hash = await passwordHash(password, salt);

    accounts[email] = {
      name,
      salt,
      hash,
      createdAt: Date.now()
    };

    saveAccounts(accounts);
    activateAccount(email, name, target, true);
  } catch (e) {
    toast(e.message || 'Could not create account. Please try again.');
  }
}

async function loginAccount(target) {
  const email = ($('#authEmail')?.value || '').trim().toLowerCase();
  const password = $('#authPass')?.value || '';
  const account = getAccounts()[email];

  if (!account) return toast('No account found. Please sign up first.');

  try {
    const hash = await passwordHash(password, account.salt);

    if (hash !== account.hash) {
      return toast('Incorrect email or password.');
    }

    activateAccount(email, account.name, target, false);
  } catch (e) {
    toast(e.message || 'Could not log in.');
  }
}

function activateAccount(email, name, target, isNew) {
  activeEmail = email;
  KEY = BASE_KEY + ':' + encodeURIComponent(email);

  try {
    localStorage.setItem(SESSION_KEY, email);
  } catch (e) {
    toast('Could not save your login session.');
  }

  S = load();

  if (isNew || !S.name) {
    S.name = name;
    S.email = email;
    save();
  }

  closeModal();
  toast(isNew ? 'Account created. Welcome to CodeQuest!' : 'Logged in successfully.');
  go(target);
}

function logout() {
  if (G) clearInterval(G.t);

  try {
    localStorage.removeItem(SESSION_KEY);
  } catch (e) {}

  activeEmail = '';
  KEY = BASE_KEY;
  S = fresh();

  closeModal();
  go('home');
  toast('You have been logged out.');
  mini();
}

function askName(target) {
  showAuth('signup', target);
}

function setName(target) {
  showAuth('signup', target);
}

/* ================= GAME ENGINE (quiz / output / debug) ================= */
let G = null;

function setup(mode) {
  G = null;

  $('#v-' + mode).innerHTML = `<h2>${M[mode].icon} ${M[mode].name}</h2><p class=mut>Choose a language to begin.</p>
  <div class=grid3>${LANGS.map(l => `<button class=card onclick="play('${mode}','${l}')"><h3>${l}</h3><span class=mut>${D[mode][l].length} challenges · +${CFG.xp[mode]} XP each</span></button>`).join('')}</div>`;
}

function play(mode, lang, only) {
  if (!M[mode] || !LANGS.includes(lang) || !D[mode]?.[lang]) {
    return toast('This challenge is unavailable.');
  }

  if (G) clearInterval(G.t);

  const items = only
    ? [only]
    : sh(D[mode][lang].map((x, i) => ({
        x,
        id: mode + '|' + lang + '|' + i
      })));

  G = {
    mode,
    lang,
    items,
    i: 0,
    score: 0,
    xp: 0,
    daily: !!only,
    sel: null,
    locked: false,
    finished: false,
    o: [],
    t: null
  };

  question();
}

function question() {
  clearInterval(G.t);

  const g = G;
  const { x } = g.items[g.i];
  const m = g.mode;
  const n = g.items.length;

  g.locked = false;
  g.sel = null;
  g.o = sh(x[2].map((t, i) => ({ t, ok: i === 0 })));

  $('#v-' + m).innerHTML = `<div class=bar><span>${g.lang} · Question ${g.i + 1}/${n}</span>${m === 'quiz' ? `<span id=tm>⏱ ${CFG.time}s</span>` : ''}<span>Score ${g.score}</span></div>
  <div class=prog><div id=pg style="width:${g.i / n * 100}%"></div></div>
  <div class=card><h3>${esc(x[0] || (m === 'output' ? 'What is the output?' : 'Find the bug.'))}</h3>
  ${x[1] ? `<pre class=code>${hl(x[1])}</pre>` : ''}
  <div id=opts>${g.o.map((o, i) => `<button class=opt onclick="pickOpt(${i})">${esc(o.t)}</button>`).join('')}</div>
  <div id=fb></div><div class=row><button class=btn id=sub onclick="submit()">Submit Answer</button></div></div>`;

  if (m === 'quiz') {
    g.end = Date.now() + CFG.time * 1000;

    g.t = setInterval(() => {
      if (G !== g || g.locked) return clearInterval(g.t);

      const s = Math.max(0, Math.ceil((g.end - Date.now()) / 1000));
      const e = $('#tm');

      if (e) {
        e.textContent = '⏱ ' + s + 's';
        e.classList.toggle('warn', s <= 5);
      }

      if (s <= 0) submit(true);
    }, 250);
  }
}

function pickOpt(i) {
  if (G.locked) return;

  G.sel = i;

  document.querySelectorAll('.opt').forEach((b, j) => {
    b.classList.toggle('sel', j === i);
  });
}

function submit(timeout) {
  if (!G || G.locked) return;

  if (G.sel === null && !timeout) {
    return toast('Select an answer first.');
  }

  G.locked = true;
    clearInterval(G.t);

  const it = G.items[G.i];
  const answered = G.sel !== null;
  const ok = answered && G.o[G.sel].ok;
  const right = G.o.find(o => o.ok).t;

  document.querySelectorAll('.opt').forEach((b, j) => {
    b.disabled = true;
    b.classList.remove('sel');

    if (G.o[j].ok) b.classList.add('ok');
    else if (j === G.sel) b.classList.add('bad');
  });

  S.seen++;
  touchStreak();

  let amt = 0;

  if (ok) {
    G.score++;
    S.right++;

    // A challenge can be solved repeatedly, but its base XP/count are awarded once.
    const alreadySolved = S.ok.includes(it.id);

    if (!alreadySolved) {
      S.ok.push(it.id);
      S.done[G.mode]++;
      amt += CFG.xp[G.mode];
    }

    // Daily bonus is separate and can be earned once per calendar day.
    const t = ymd(new Date());

    if (G.daily && !S.daily.includes(t)) {
      S.daily.push(t);
      amt += CFG.xp.daily;
      toast('⭐ Daily challenge bonus!');
    }
  }

  G.xp += amt;

  const pg = $('#pg');
  if (pg) pg.style.width = (G.i + 1) / G.items.length * 100 + '%';

  $('#fb').innerHTML = `<div class=fb><b>${ok ? '✅ Correct!' : !answered ? '⏰ Time is up.' : '❌ Not quite.'}</b>${ok ? '' : ` Correct answer: <code>${esc(right)}</code>.`}<br>${esc(it[3] || 'Review this concept and try again.')}</div>`;

  const last = G.i === G.items.length - 1;
  const b = $('#sub');

  b.textContent = last
    ? (G.mode === 'quiz' ? 'Finish Quiz' : 'Finish')
    : 'Next ' + (G.mode === 'quiz' ? 'Question' : 'Challenge');

  b.onclick = next;

  gain(amt, `${G.lang} · ${M[G.mode].name}`, ok);
}

function next() {
  if (!G || !G.locked || G.finished) return;

  G.i++;

  G.i >= G.items.length ? finish() : question();
}

function finish() {
  if (!G || G.finished) return;

  G.finished = true;

  const g = G;
  const { mode, lang, items, score } = g;
  const n = items.length;

  let bonus = 0;

  if (mode === 'quiz' && !g.daily) {
    S.quizzes++;

    // Completion XP is granted once per language, preventing restart farming.
    if (!S.quizBonuses.includes(lang)) {
      S.quizBonuses.push(lang);
      bonus = CFG.xp.quizBonus;
      g.xp += bonus;
    }
  }

  S.results.unshift({
    t: Date.now(),
    mode,
    lang,
    score,
    total: n,
    xp: g.xp,
    daily: g.daily
  });

  S.results = S.results.slice(0, 50);

  if (bonus) {
    gain(bonus, lang + ' · Quiz completed (bonus)', true);
  } else {
    save();
  }

  const pct = Math.round(score / n * 100);

  $('#v-' + mode).innerHTML = `<div class="card" style="text-align:center"><h1>${pct >= 70 ? '🏁' : '💪'}</h1><h2>Results</h2>
  <p class=mut>${lang} · ${M[mode].name}${bonus ? ` · includes +${bonus} XP first-completion bonus` : (mode === 'quiz' && !g.daily ? ' · completion bonus already claimed for this language' : '')}</p>
  <div class=grid3><div class=stat><b>${score}/${n}</b>Score</div><div class=stat><b>${pct}%</b>Accuracy</div><div class=stat><b>+${g.xp}</b>XP earned</div></div>
  <div class=row style="justify-content:center"><button class=btn onclick="play('${mode}','${lang}')">Restart</button><button class="btn ghost" onclick="setup('${mode}')">Change language</button><button class="btn ghost" onclick="go('dash')">Dashboard</button></div></div>`;

  G = null;
}

/* ================= DAILY CHALLENGE ================= */
function daily() {
  const pool = [];

  Object.keys(M).forEach(mode => {
    LANGS.forEach(lang => {
      D[mode][lang].forEach((x, i) => {
        pool.push({
          mode,
          lang,
          it: { x, id: mode + '|' + lang + '|' + i }
        });
      });
    });
  });

  return pool[Math.floor(new Date().setHours(0, 0, 0, 0) / 864e5) % pool.length];
}

function startDaily() {
  const today = ymd(new Date());

  if (S.daily.includes(today)) {
    return toast('You have already completed today’s challenge.');
  }

  const d = daily();
  go(d.mode);
  play(d.mode, d.lang, d.it);
}

/* ================= PAGES ================= */
function renderDash() {
  const l = lvl(S.xp);
  const a = th(l);
  const b = th(l + 1);
  const d = daily();
  const done = S.daily.includes(ymd(new Date()));

  const prog = lg => Math.round(
    new Set(S.ok.filter(k => k.split('|')[1] === lg)).size /
    (Object.keys(M).length * 3) * 100
  );

  $('#v-dash').innerHTML = `<h2>Welcome back, ${esc(S.name)}!</h2><p class=mut>${MOT[new Date().getDate() % MOT.length]}</p>
  <div class=card><b>Level ${l}</b> · ${S.xp} XP · ${b - S.xp} XP to Level ${l + 1}${bar((S.xp - a) / (b - a) * 100)}</div>
  <div class=grid4>
    <div class="card stat"><b>${S.xp}</b>Total XP</div><div class="card stat"><b>${l}</b>Level</div>
    <div class="card stat"><b>${total()}</b>Challenges</div><div class="card stat"><b>🔥 ${streakNow()}</b>Day streak</div></div>
  <div class=grid2>
    <div class=card><h3>Learning Progress</h3>${LANGS.map(g => `<div>${g} · ${prog(g)}%${bar(prog(g))}</div>`).join('')}</div>
    <div class=card><h3>⭐ Daily Challenge</h3><p><b>${M[d.mode].name}</b> in ${d.lang}</p>
      <p class=mut>Difficulty: ${M[d.mode].diff} · Reward: ${CFG.xp[d.mode] + CFG.xp.daily} XP</p>
      <div class=row><button class="btn" ${done ? 'disabled aria-disabled="true"' : ''} onclick="startDaily()">${done ? 'Completed today ✓' : 'Start Challenge'}</button></div></div></div>
  <h3 style="margin-top:1rem">Quick Access</h3>
  <div class=grid4>${[['quiz', '🧠', 'Quiz Arena'], ['output', '💻', 'Predict the Output'], ['debug', '🐞', 'Debugging'], ['ach', '🏆', 'Achievements']].map(q => `<button class=card onclick="go('${q[0]}')"><h3>${q[1]}</h3>${q[2]}</button>`).join('')}</div>
  <h3 style="margin-top:1rem">Recent Activity</h3>
  <div class=card>${S.hist.length ? S.hist.slice(0, 6).map(h => `<div class=row style="justify-content:space-between;margin:.3rem 0"><span>${h.ok ? '✅' : '❌'} ${esc(h.label)}</span><span class=mut>+${h.xp} XP · ${new Date(h.t).toLocaleDateString()}</span></div>`).join('') : '<div class=empty>No activity yet. Start a challenge to earn your first XP.</div>'}</div>`;
}

function renderAch() {
  $('#v-ach').innerHTML = `<h2>🏆 Achievements</h2><p class=mut>${S.badges.length}/${BADGES.length} unlocked</p>
  <div class=grid3>${BADGES.map(b => {
    const u = S.badges.includes(b.id);

    return `<div class="card badge ${u ? 'on' : 'locked'}"><div class=ic>${u ? b.i : '🔒'}</div><h3>${b.n}</h3><p class=mut>${b.d}</p><b>${u ? 'Unlocked' : 'Locked'}</b></div>`;
  }).join('')}</div>`;
}

function renderLB(tab) {
  const idx = { all: 1, week: 2, month: 3 }[tab];
  const now = Date.now();
  const win = tab === 'week' ? 7 : 30;

  const mine = tab === 'all'
    ? S.xp
    : S.hist.filter(h => now - h.t < win * 864e5).reduce((s, h) => s + h.xp, 0);

  const rows = DEMO.map(p => ({
    n: p[0],
    xp: p[idx],
    all: p[1],
    c: p[4],
    me: 0
  }));

  rows.push({
    n: S.name,
    xp: mine,
    all: S.xp,
    c: total(),
    me: 1
  });

  rows.sort((a, b) => b.xp - a.xp);

  $('#v-lb').innerHTML = `<h2>📊 Leaderboard</h2><div class=row>${[['all', 'All Players'], ['week', 'Weekly'], ['month', 'Monthly']].map(t => `<button class="tab ${t[0] === tab ? 'on' : ''}" onclick="renderLB('${t[0]}')">${t[1]}</button>`).join('')}</div>
  <p class=mut style="margin-top:.6rem">Local, simulated leaderboard. Other players are demo data${tab === 'all' ? '' : '; your ' + (tab === 'week' ? 'weekly' : 'monthly') + ' XP is calculated from your own activity history'}.</p>
  <div class="card tbl"><table><tr><th>Rank</th><th>Player</th><th>XP</th><th>Level</th><th>Challenges</th></tr>
  ${rows.map((r, i) => `<tr class="${r.me ? 'me' : ''}"><td>${i + 1}</td><td>${esc(r.n)}${r.me ? ' (you)' : ''}</td><td>${r.xp}</td><td>${lvl(r.all)}</td><td>${r.c}</td></tr>`).join('')}</table></div>`;
}

function renderProf() {
  const l = lvl(S.xp);
  const acc = S.seen ? Math.round(S.right / S.seen * 100) : 0;

  const prog = lg => Math.round(
    new Set(S.ok.filter(k => k.split('|')[1] === lg)).size / 9 * 100
  );

  $('#v-prof').innerHTML = `<h2>👤 ${esc(S.name)}</h2><p class=mut>${esc(S.email || '')} · Level ${l} · ${S.xp} XP</p>
  <div class=grid4><div class="card stat"><b>${total()}</b>Challenges</div><div class="card stat"><b>${S.quizzes}</b>Quizzes done</div><div class="card stat"><b>${S.right}/${S.seen}</b>Correct (${acc}%)</div><div class="card stat"><b>${S.badges.length}</b>Badges</div></div>
  <div class=grid2><div class=card><h3>Progress by language</h3>${LANGS.map(g => `<div>${g} · ${prog(g)}%${bar(prog(g))}</div>`).join('')}</div>
  <div class=card><h3>Challenges by type</h3>${Object.keys(M).map(k => `<p>${M[k].icon} ${M[k].name}: <b>${S.done[k]}</b></p>`).join('')}</div></div>
  <div class=card><h3>Recent sessions</h3>${S.results.filter(r => r && M[r.mode]).slice(0, 5).map(r => `<div class=row style="justify-content:space-between;margin:.3rem 0"><span>${M[r.mode].icon} ${esc(r.lang)} · ${M[r.mode].name}</span><span class=mut>${r.score}/${r.total} · +${r.xp} XP</span></div>`).join('') || '<div class=empty>No finished sessions yet. Complete a run to see it here.</div>'}</div>
  <div class=card><h3>Edit username</h3><input id=un maxlength=16 value="${esc(S.name)}"><button class=btn onclick="rename()">Save username</button></div>
  <div class=card><h3>Account</h3><p class=mut>Signed in as ${esc(S.email || S.name)}.</p><button class="btn ghost" onclick="logout()">Log out</button></div>
  <div class=card><h3>Danger zone</h3><button class="btn danger" onclick="confirmReset()">Reset progress</button></div>`;
}

function rename() {
  const v = $('#un').value.trim();

  if (!v) return toast('Username cannot be empty.');

  S.name = v;
  save();
  toast('Username updated.');
  renderProf();
  mini();
}

function confirmReset() {
  modal(`<h2>Reset all progress?</h2><p class=mut>This deletes your XP, badges and history. It cannot be undone.</p><div class=row style="justify-content:center"><button class="btn danger" onclick="doReset()">Yes, reset</button><button class="btn ghost" onclick="closeModal()">Cancel</button></div>`);
}

function doReset() {
  const identity = { name: S.name, email: S.email };

  try {
    localStorage.removeItem(KEY);
  } catch (e) {}

  S = { ...fresh(), ...identity };
  save();

  closeModal();
  toast('Progress reset. Your account is still signed in.');
  go('dash');
}

/* ================= DATA SELF-CHECK ================= */
function validateData() {
  Object.keys(M).forEach(m => {
    LANGS.forEach(l => {
      (D[m][l] || []).forEach((x, i) => {
        const bad = !Array.isArray(x[2]) ||
          x[2].length !== 4 ||
          x[2].some(v => typeof v !== 'string' || !v.trim()) ||
          new Set(x[2]).size !== 4 ||
          !x[3] ||
          (m === 'quiz' ? !x[0] : !x[1]);

        if (bad) console.warn('CodeQuest: invalid challenge', m, l, i);
      });
    });
  });
}

/* ================= INIT ================= */
validateData();
mini();