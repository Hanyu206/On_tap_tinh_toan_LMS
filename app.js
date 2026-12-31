(function () {
  const STORE_KEY = 'tdd_on_tap_state_v1';
  const defaultState = {
    theme: 'light',
    sidebarRail: false,
    activeSubjectId: 'truyen-dong-dien',
    starredFormulas: [],
    correctTheoryIds: [],
    wrongTheoryIds: [],
    correctExtraIds: [],
    wrongExtraIds: [],
    solvedCalcIds: [],
    genSolvedCount: 0,
    customSubjects: [],
    deletedRepoIds: [],
    subjectProgress: {}
  };

  const BUILTIN_SUBJECT_ID = 'truyen-dong-dien';
  const emptyProgress = () => ({
    starredFormulas: [],
    correctTheoryIds: [],
    wrongTheoryIds: [],
    correctExtraIds: [],
    wrongExtraIds: [],
    solvedCalcIds: [],
    genSolvedCount: 0
  });

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return { ...defaultState, customSubjects: [], deletedRepoIds: [], subjectProgress: {} };
      const parsed = JSON.parse(raw);
      return {
        ...defaultState,
        ...parsed,
        customSubjects: Array.isArray(parsed.customSubjects) ? parsed.customSubjects : [],
        deletedRepoIds: Array.isArray(parsed.deletedRepoIds) ? parsed.deletedRepoIds : [],
        subjectProgress: parsed.subjectProgress && typeof parsed.subjectProgress === 'object' ? parsed.subjectProgress : {}
      };
    } catch {
      return { ...defaultState, customSubjects: [], deletedRepoIds: [], subjectProgress: {} };
    }
  }
  function saveState() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch {}
    updateBadges();
  }

  // ===== Active Subject Data Helpers =====
  function isBuiltinSubject(id = state.activeSubjectId) {
    return id === BUILTIN_SUBJECT_ID;
  }
  function getCustomSubjects() {
    const map = new Map();
    const deleted = new Set(state.deletedRepoIds || []);
    (window.CUSTOM_SUBJECTS || []).forEach((s) => {
      if (s && s.id && !deleted.has(s.id)) {
        map.set(s.id, { ...s, isCustom: true, fromRepo: true });
      }
    });
    (state.customSubjects || []).forEach((s) => {
      if (s && s.id) {
        map.set(s.id, { ...s, isCustom: true, fromRepo: map.has(s.id) });
      }
    });
    return Array.from(map.values());
  }
  function hasUnsyncedSubjectChanges() {
    return (state.customSubjects || []).length > 0 || (state.deletedRepoIds || []).length > 0;
  }
  function getAllSubjects() {
    return [...(window.SUBJECTS || []), ...getCustomSubjects()];
  }
  function getActiveSubject() {
    const all = getAllSubjects();
    return all.find((s) => s.id === state.activeSubjectId) || all[0] || { id: BUILTIN_SUBJECT_ID, name: 'Truyền Động Điện', icon: 'bolt', ready: true };
  }
  function getProgress(subjId = state.activeSubjectId) {
    if (isBuiltinSubject(subjId)) return state;
    if (!state.subjectProgress || typeof state.subjectProgress !== 'object') state.subjectProgress = {};
    if (!state.subjectProgress[subjId] || typeof state.subjectProgress[subjId] !== 'object') {
      state.subjectProgress[subjId] = emptyProgress();
    }
    const p = state.subjectProgress[subjId];
    ['starredFormulas', 'correctTheoryIds', 'wrongTheoryIds', 'correctExtraIds', 'wrongExtraIds', 'solvedCalcIds'].forEach((k) => {
      if (!Array.isArray(p[k])) p[k] = [];
    });
    if (typeof p.genSolvedCount !== 'number') p.genSolvedCount = 0;
    return p;
  }
  function getActiveLessons() {
    const s = getActiveSubject();
    return isBuiltinSubject(s.id) ? (window.LESSONS || []) : (s.lessons || []);
  }
  function getActiveFormulas() {
    const s = getActiveSubject();
    return isBuiltinSubject(s.id) ? (window.FORMULA_SECTIONS || []) : (s.formulas || []);
  }
  function getActiveTheoryBank() {
    const s = getActiveSubject();
    return isBuiltinSubject(s.id) ? (window.THEORY_BANK || []) : (s.theory || []);
  }
  function getActiveExtraBank() {
    const s = getActiveSubject();
    return isBuiltinSubject(s.id) ? (window.EXTRA_BANK || []) : (s.extra || []);
  }
  function getActivePdfProblems() {
    const s = getActiveSubject();
    return isBuiltinSubject(s.id) ? (window.PDF_PROBLEMS || []) : (s.pdfProblems || []);
  }
  function getActiveGenerators() {
    const s = getActiveSubject();
    return isBuiltinSubject(s.id) ? (window.PROBLEM_GENERATORS || []) : (s.generators || []);
  }

  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => Array.from(el.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ===== Math formatter (an toàn: escape HTML trước, sau đó định dạng phân số/chỉ số đẹp như Kho công thức) =====
  const fracHtml = (num, den) =>
    `<span class="frac"><span class="num">${num.trim()}</span><span class="den">${den.trim()}</span></span>`;

  const SUB_PAIRS = [
    ['Mcđm', 'M<sub>cđm</sub>'], ['ωcđm', 'ω<sub>cđm</sub>'], ['Mcmax', 'M<sub>cmax</sub>'],
    ['ω0max', 'ω<sub>0max</sub>'], ['ω0min', 'ω<sub>0min</sub>'],
    ['ωmax', 'ω<sub>max</sub>'], ['ωmin', 'ω<sub>min</sub>'],
    ['Mmax', 'M<sub>max</sub>'], ['Pmax', 'P<sub>max</sub>'],
    ['Imax', 'I<sub>max</sub>'], ['Imin', 'I<sub>min</sub>'],
    ['Ud1cl', 'U<sub>d1cl</sub>'], ['Ud2nl', 'U<sub>d2nl</sub>'],
    ['R′2f', 'R′<sub>2f</sub>'], ["R'2f", 'R′<sub>2f</sub>'],
    ['R′2', 'R′<sub>2</sub>'], ["R'2", 'R′<sub>2</sub>'],
    ['X′2', 'X′<sub>2</sub>'], ["X'2", 'X′<sub>2</sub>'],
    ['R2f1', 'R<sub>2f1</sub>'], ['R2f2', 'R<sub>2f2</sub>'], ['R2f3', 'R<sub>2f3</sub>'],
    ['R2f', 'R<sub>2f</sub>'], ['R1f', 'R<sub>1f</sub>'], ['X1f', 'X<sub>1f</sub>'],
    ['Rf1', 'R<sub>f1</sub>'], ['Rf2', 'R<sub>f2</sub>'], ['Rf3', 'R<sub>f3</sub>'], ['Rf4', 'R<sub>f4</sub>'],
    ['Rfi', 'R<sub>fi</sub>'], ['Rfm', 'R<sub>fm</sub>'],
    ['KΦđmI', 'KΦ<sub>đm</sub>I'], ['KϕđmI', 'Kϕ<sub>đm</sub>I'],
    ['KeΦn', 'K<sub>e</sub>Φn'],
    ['KΦđm', 'KΦ<sub>đm</sub>'], ['Kϕđm', 'Kϕ<sub>đm</sub>'],
    ['Φđm', 'Φ<sub>đm</sub>'], ['ϕđm', 'ϕ<sub>đm</sub>'], ['Φdư', 'Φ<sub>dư</sub>'],
    ['Uđm', 'U<sub>đm</sub>'], ['Iđm', 'I<sub>đm</sub>'], ['Pđm', 'P<sub>đm</sub>'],
    ['nđm', 'n<sub>đm</sub>'], ['ωđm', 'ω<sub>đm</sub>'], ['Mđm', 'M<sub>đm</sub>'],
    ['ηđm', 'η<sub>đm</sub>'], ['θđm', 'θ<sub>đm</sub>'], ['Rđm', 'R<sub>đm</sub>'],
    ['Mđt', 'M<sub>đt</sub>'], ['Iđt', 'I<sub>đt</sub>'], ['Pđt', 'P<sub>đt</sub>'],
    ['Mnm', 'M<sub>nm</sub>'], ['Inm', 'I<sub>nm</sub>'], ['Xnm', 'X<sub>nm</sub>'], ['Lnm', 'L<sub>nm</sub>'],
    ['Mkđ', 'M<sub>kđ</sub>'], ['Ikđ', 'I<sub>kđ</sub>'], ['Ihđ', 'I<sub>hđ</sub>'],
    ['Mth', 'M<sub>th</sub>'], ['sth', 's<sub>th</sub>'],
    ['sTN', 's<sub>TN</sub>'], ['sNT', 's<sub>NT</sub>'],
    ['ωTN', 'ω<sub>TN</sub>'], ['ωNT', 'ω<sub>NT</sub>'],
    ['βTN', 'β<sub>TN</sub>'], ['βmin', 'β<sub>min</sub>'], ['βc', 'β<sub>c</sub>'],
    ['Rcb', 'R<sub>cb</sub>'], ['RCL', 'R<sub>CL</sub>'], ['Rba', 'R<sub>ba</sub>'],
    ['Rcm', 'R<sub>cm</sub>'], ['Rkt', 'R<sub>kt</sub>'], ['Rtđ', 'R<sub>tđ</sub>'],
    ['RΣ', 'R<sub>Σ</sub>'], ['LΣ', 'L<sub>Σ</sub>'],
    ['Rf', 'R<sub>f</sub>'], ['Rh', 'R<sub>h</sub>'], ['Rd', 'R<sub>d</sub>'],
    ['Rư', 'R<sub>ư</sub>'], ['Uư', 'U<sub>ư</sub>'], ['Iư', 'I<sub>ư</sub>'],
    ['Eư', 'E<sub>ư</sub>'], ['Lư', 'L<sub>ư</sub>'], ['ηư', 'η<sub>ư</sub>'],
    ['Ud0', 'U<sub>d0</sub>'], ['Udo', 'U<sub>d0</sub>'], ['U2m', 'U<sub>2m</sub>'],
    ['Uf1', 'U<sub>f1</sub>'], ['Uf', 'U<sub>f</sub>'], ['Ud', 'U<sub>d</sub>'], ['Utb', 'U<sub>tb</sub>'],
    ['Mc0', 'M<sub>c0</sub>'], ['Mc', 'M<sub>c</sub>'], ['Mđ', 'M<sub>đ</sub>'],
    ['Pc0', 'P<sub>c0</sub>'], ['Pcơ', 'P<sub>cơ</sub>'], ['Pđiện', 'P<sub>điện</sub>'],
    ['Ptb', 'P<sub>tb</sub>'], ['Pyc', 'P<sub>yc</sub>'], ['nyc', 'n<sub>yc</sub>'],
    ['ωbđ', 'ω<sub>bđ</sub>'], ['ωxl', 'ω<sub>xl</sub>'], ['ωhxl', 'ω<sub>hxl</sub>'],
    ['n_hxl', 'n<sub>hxl</sub>'], ['nxl', 'n<sub>xl</sub>'],
    ['E_bđ', 'E<sub>bđ</sub>'], ['Ebđ', 'E<sub>bđ</sub>'],
    ["ω'0", 'ω′<sub>0</sub>'], ['ω′0', 'ω′<sub>0</sub>'],
    ['ω0', 'ω<sub>0</sub>'], ['ω1', 'ω<sub>1</sub>'], ['ωc', 'ω<sub>c</sub>'], ['ωh', 'ω<sub>h</sub>'],
    ['Ixl', 'I<sub>xl</sub>'], ['Iblt', 'I<sub>blt</sub>'], ['icb', 'i<sub>cb</sub>'],
    ['Itd', 'I<sub>td</sub>'], ['Ipk', 'I<sub>pk</sub>'], ['I2s', 'I<sub>2s</sub>'],
    ["I'2", 'I′<sub>2</sub>'], ['I′2', 'I′<sub>2</sub>'],
    ['I1', 'I<sub>1</sub>'], ['I2', 'I<sub>2</sub>'],
    ['R0', 'R<sub>0</sub>'], ['R1', 'R<sub>1</sub>'], ['R2', 'R<sub>2</sub>'], ['Rm', 'R<sub>m</sub>'],
    ['X1', 'X<sub>1</sub>'], ['X2', 'X<sub>2</sub>'], ['Xs', 'X<sub>s</sub>'], ['Xa', 'X<sub>a</sub>'],
    ['f1', 'f<sub>1</sub>'], ['f2', 'f<sub>2</sub>'],
    ['Tck', 'T<sub>ck</sub>'], ['tđ', 't<sub>đ</sub>'], ['tn', 't<sub>n</sub>'],
    ['td', 't<sub>d</sub>'], ['toff', 't<sub>off</sub>'], ['tlv', 't<sub>lv</sub>'], ['tk', 't<sub>k</sub>'],
    ['α1', 'α<sub>1</sub>'], ['α2', 'α<sub>2</sub>'], ['λm', 'λ<sub>m</sub>'],
    ['Ke', 'K<sub>e</sub>'], ['KM', 'K<sub>M</sub>'], ['KF', 'K<sub>F</sub>'],
    ['Vrefo', 'V<sub>refo</sub>'], ['Vrefi', 'V<sub>refi</sub>'],
    ['Pđ', 'P<sub>đ</sub>'], ['Pc', 'P<sub>c</sub>'], ['U2', 'U<sub>2</sub>']
  ];

  // Các biểu thức phân số tường minh phổ biến trong 9 bài giảng
  const FRAC_RULES = [
    [/\(Uđm\s*\/\s*\(Rư\s*[·*]\s*I2\)\)\^\(1\s*\/\s*\(m\s*\+\s*1\)\)/g, () => `(${fracHtml('U<sub>đm</sub>', 'R<sub>ư</sub> · I<sub>2</sub>')})<sup>1/(m+1)</sup>`],
    [/\(Uđm\s*\/\s*\(Rư\s*[·*]\s*I2\)\)\^\(1\s*\/\s*m\)/g, () => `(${fracHtml('U<sub>đm</sub>', 'R<sub>ư</sub> · I<sub>2</sub>')})<sup>1/m</sup>`],
    [/\(Rm\s*\/\s*Rư\)\^\(1\/m\)/g, () => `(${fracHtml('R<sub>m</sub>', 'R<sub>ư</sub>')})<sup>1/m</sup>`],
    [/\(Rm\s*\/\s*Rư\)\^\(1\/4\)/g, () => `(${fracHtml('R<sub>m</sub>', 'R<sub>ư</sub>')})<sup>1/4</sup>`],
    [/2\s*[·*]?\s*Mth\(1\s*\+\s*α\s*[·*]\s*sth\)\s*\/\s*\(s\/sth\s*\+\s*sth\/s\s*\+\s*2α\s*[·*]\s*sth\)/g,
      () => fracHtml('2M<sub>th</sub>(1 + αs<sub>th</sub>)', `${fracHtml('s', 's<sub>th</sub>')} + ${fracHtml('s<sub>th</sub>', 's')} + 2αs<sub>th</sub>`)],
    [/2\s*[·*]?\s*Mth\s*\/\s*\(s\/sth\s*\+\s*sth\/s\)/g,
      () => fracHtml('2M<sub>th</sub>', `${fracHtml('s', 's<sub>th</sub>')} + ${fracHtml('s<sub>th</sub>', 's')}`)],
    [/\(R'2\s*\+\s*R'2f\)\s*\/\s*R'2/g, () => fracHtml('R′<sub>2</sub> + R′<sub>2f</sub>', 'R′<sub>2</sub>')],
    [/R'2\s*\/\s*\(R'2\s*\+\s*R'2f\)/g, () => fracHtml('R′<sub>2</sub>', 'R′<sub>2</sub> + R′<sub>2f</sub>')],
    [/\(Uđm\s*[−-]\s*Iđm\s*[·*]\s*Rư\)\s*\/\s*ωđm/g, () => fracHtml('U<sub>đm</sub> − I<sub>đm</sub>·R<sub>ư</sub>', 'ω<sub>đm</sub>')],
    [/\(Uđm\s*[−-]\s*IđmRư\)\s*\/\s*ωđm/g, () => fracHtml('U<sub>đm</sub> − I<sub>đm</sub>R<sub>ư</sub>', 'ω<sub>đm</sub>')],
    [/\[RΣ\s*\/\s*\(K[Φϕ]đm\)²\]/g, () => fracHtml('R<sub>Σ</sub>', '(KΦ<sub>đm</sub>)<sup>2</sup>')],
    [/RΣ\s*\/\s*\(K[Φϕ]đm\)²/g, () => fracHtml('R<sub>Σ</sub>', '(KΦ<sub>đm</sub>)<sup>2</sup>')],
    [/RΣ\s*\/\s*K[Φϕ]đm/g, () => fracHtml('R<sub>Σ</sub>', 'KΦ<sub>đm</sub>')],
    [/γU\s*\/\s*\(K[Φϕ]đm\)/g, () => fracHtml('γU', 'KΦ<sub>đm</sub>')],
    [/U2m\s*\/\s*\(K[Φϕ]đm\)/g, () => fracHtml('U<sub>2m</sub>', 'KΦ<sub>đm</sub>')],
    [/\(K[Φϕ]đm\)²\s*\/\s*RΣ/g, () => fracHtml('(KΦ<sub>đm</sub>)<sup>2</sup>', 'R<sub>Σ</sub>')],
    [/\(K[Φϕ]đm\)²\s*\/\s*Rư/g, () => fracHtml('(KΦ<sub>đm</sub>)<sup>2</sup>', 'R<sub>ư</sub>')],
    [/\(Rư\s*\+\s*Rh\)\s*\/\s*\(KΦ\)²/g, () => fracHtml('R<sub>ư</sub> + R<sub>h</sub>', '(KΦ)<sup>2</sup>')],
    [/2Mth\s*\/\s*\(ω1\s*[·*]\s*sth\)/g, () => fracHtml('2M<sub>th</sub>', 'ω<sub>1</sub>·s<sub>th</sub>')],
    [/\(ωc\s*\/\s*ωcđm\)\^x/g, () => `(${fracHtml('ω<sub>c</sub>', 'ω<sub>cđm</sub>')})<sup>x</sup>`],
    [/\(Uf\s*\/\s*f1\)²/g, () => `(${fracHtml('U<sub>f</sub>', 'f<sub>1</sub>')})<sup>2</sup>`],
    [/tđ\s*\/\s*\(tđ\s*\+\s*tn\)/g, () => fracHtml('t<sub>đ</sub>', 't<sub>đ</sub> + t<sub>n</sub>')],
    [/\(tđ\/\(tđ\+tn\)\)/g, () => fracHtml('t<sub>đ</sub>', 't<sub>đ</sub> + t<sub>n</sub>')],
    [/\(tđ\/tn\)/g, () => fracHtml('t<sub>đ</sub>', 't<sub>n</sub>')],
    [/\(tđ\/T\)/g, () => fracHtml('t<sub>đ</sub>', 'T')],
    [/K\s*\/\s*9,55/g, () => fracHtml('K', '9,55')],
    [/n\s*\/\s*9,55/g, () => fracHtml('n', '9,55')],
    [/2πn\s*\/\s*60/g, () => fracHtml('2πn', '60')],
    [/2πf1\s*\/\s*p/g, () => fracHtml('2πf<sub>1</sub>', 'p')],
    [/60\s*[·*]?\s*f1\s*\/\s*p/g, () => fracHtml('60f<sub>1</sub>', 'p')],
    [/2πf\s*\/\s*p/g, () => fracHtml('2πf', 'p')],
    [/dω\s*\/\s*dt/g, () => fracHtml('dω', 'dt')],
    [/dM\s*\/\s*dω/g, () => fracHtml('dM', 'dω')],
    [/\(Rư\s*[·*]\s*I2\)\s*\/\s*Uđm/g, () => fracHtml('R<sub>ư</sub> · I<sub>2</sub>', 'U<sub>đm</sub>')],
    [/I2\s*\/\s*Iđm/g, () => fracHtml('I<sub>2</sub>', 'I<sub>đm</sub>')],
    [/Uđm\s*\/\s*Iđm/g, () => fracHtml('U<sub>đm</sub>', 'I<sub>đm</sub>')],
    [/Uđm\s*\/\s*Rư/g, () => fracHtml('U<sub>đm</sub>', 'R<sub>ư</sub>')],
    [/Uđm\s*\/\s*I1/g, () => fracHtml('U<sub>đm</sub>', 'I<sub>1</sub>')],
    [/Rm\s*\/\s*Rư/g, () => fracHtml('R<sub>m</sub>', 'R<sub>ư</sub>')],
    [/Pđm\s*\/\s*ωđm/g, () => fracHtml('P<sub>đm</sub>', 'ω<sub>đm</sub>')],
    [/tđ\s*\/\s*Tck/g, () => fracHtml('t<sub>đ</sub>', 'T<sub>ck</sub>')],
    [/Mc\s*\/\s*KΦđm/g, () => fracHtml('M<sub>c</sub>', 'KΦ<sub>đm</sub>')],
    [/Ud\s*\/\s*Ud0/g, () => fracHtml('U<sub>d</sub>', 'U<sub>d0</sub>')],
    [/Uf\s*\/\s*f1/g, () => fracHtml('U<sub>f</sub>', 'f<sub>1</sub>')],
    [/R'2\s*\/\s*Xnm/g, () => fracHtml('R′<sub>2</sub>', 'X<sub>nm</sub>')],
    [/R1\s*\/\s*R'2/g, () => fracHtml('R<sub>1</sub>', 'R′<sub>2</sub>')],
    [/I1\s*\/\s*I2/g, () => fracHtml('I<sub>1</sub>', 'I<sub>2</sub>')],
    [/I1\s*\/\s*λ/g, () => fracHtml('I<sub>1</sub>', 'λ')],
    [/s\s*\/\s*sth/g, () => fracHtml('s', 's<sub>th</sub>')],
    [/sth\s*\/\s*s(?![a-zA-Z0-9])/g, () => fracHtml('s<sub>th</sub>', 's')],
    [/1\s*\/\s*\(KΦ\)/g, () => fracHtml('1', 'KΦ')],
    [/π\s*\/\s*p(?![a-zA-Z])/g, () => fracHtml('π', 'p')],
    [/π\s*\/\s*2(?![0-9])/g, () => fracHtml('π', '2')],
    [/\b1\s*\/\s*3(?=\s*[U·R])/g, () => fracHtml('1', '3')],
    [/\b2\s*\/\s*3(?=\s*[ΦϕU])/g, () => fracHtml('2', '3')],
    [/\b1\s*\/\s*4(?=\s|[.,)]|$)/g, () => fracHtml('1', '4')],
    [/\b1\s*\/\s*2(?=\s*R0|\s*E|\s|$)/g, () => fracHtml('1', '2')],
    [/\bM\s*\/\s*K(?![Φϕa-zA-Z])/g, () => fracHtml('M', 'K')],
    [/\bP\s*\/\s*ω(?![a-zA-Z])/g, () => fracHtml('P', 'ω')]
  ];

  // Replace raw text safely inside HTML-escaped strings while skipping existing HTML tags
  function replaceOutsideTags(html, fn) {
    return html.split(/(<[^>]+>)/g).map((part, i) => (i % 2 === 1 ? part : fn(part))).join('');
  }

  function formatMath(raw) {
    if (raw == null) return '';
    // Keep track of original before escaping for fraction matching (escape after? No, escape first!)
    let out = esc(raw);

    // Apply explicit fraction patterns (uses safe escaped entities; none contain < or >)
    for (const [re, rep] of FRAC_RULES) {
      out = replaceOutsideTags(out, (t) => t.replace(re, rep));
    }

    // Powers like ^(i−1), ^x, ^2
    out = replaceOutsideTags(out, (t) =>
      t
        .replace(/\^\(([^()]{1,12})\)/g, '<sup>$1</sup>')
        .replace(/\^([0-9a-zA-Zαβλχ]+)/g, '<sup>$1</sup>')
    );

    // Subscripts outside HTML tags (using word/boundary guard to prevent mangling normal Vietnamese words)
    const subRe = new RegExp(
      '(?<![A-Za-zÀ-ỹ0-9_])(' +
        SUB_PAIRS.map(([k]) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') +
      ')(?![A-Za-zÀ-ỹ0-9])',
      'g'
    );
    const subMap = new Map(SUB_PAIRS);
    out = replaceOutsideTags(out, (t) => t.replace(subRe, (m) => subMap.get(m) || m));

    return out;
  }

  // Detect if an answer option is primarily a math formula/equation so it gets serif Cambria Math font
  function isMathOption(raw) {
    const s = String(raw || '').trim();
    if (!s || s.length > 68) return false;
    const hasMathSym = /[=≈≠≤≥√^²³]|\b(KΦ|Eư|Uư|Rư|Iư|Uđm|Iđm|Mth|sth|sTN|sNT|Rcb|R0|Rtđ|Utb|ω0|ω1|ω'0|Ke)\b/.test(s);
    const vietWords = (s.match(/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹ]{1,}/gi) || []).length;
    return hasMathSym && vietWords <= 2;
  }

  function formatOption(raw) {
    const html = formatMath(raw);
    return isMathOption(raw) ? `<span class="math-expr opt-math-wrap">${html}</span>` : html;
  }

  function normText(s) {
    return String(s ?? '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim();
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ===== Theme (Lucian UX/UI Prompt #219 circular reveal) & Lucian #417 Sidebar =====
  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const isDark = state.theme === 'dark';
    $$('.js-theme-switch').forEach((sw) => {
      sw.setAttribute('aria-pressed', String(isDark));
      sw.setAttribute('aria-label', isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối');
    });
  }
  function toggleTheme(e) {
    const commit = () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme();
    };
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !document.startViewTransition || !e || !e.currentTarget) {
      commit();
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    try {
      const vt = document.startViewTransition(commit);
      vt.ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`] },
          { duration: 700, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' }
        );
      });
    } catch {
      commit();
    }
  }

  function applySidebarRail() {
    const slot = $('#sidebar-slot');
    const tg = $('#btn-sidebar-toggle');
    if (!slot || !tg) return;
    slot.classList.toggle('is-rail', !!state.sidebarRail);
    tg.setAttribute('aria-expanded', String(!state.sidebarRail));
    tg.setAttribute('aria-label', state.sidebarRail ? 'Mở rộng thanh bên' : 'Thu gọn thanh bên');
  }
  function toggleSidebarRail() {
    state.sidebarRail = !state.sidebarRail;
    saveState();
    applySidebarRail();
  }
  function closeMobileDrawer() {
    $('#sidebar-slot').classList.remove('open');
    $('#sidebar-backdrop').classList.remove('open');
  }
  function slideSidebarPill(instant = false) {
    const pl = $('#u417-pl');
    const act = $('.u417-it[aria-current="page"]');
    if (!pl || !act || !act.parentNode) return;
    if (instant) pl.style.transition = 'none';
    pl.style.setProperty('--py', act.parentNode.offsetTop + 'px');
    if (instant) {
      void pl.offsetWidth;
      pl.style.transition = '';
    }
  }

  // ===== Navigation =====
  let activeView = 'home';
  function switchView(viewName) {
    activeView = viewName;
    $$('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${viewName}`));
    $$('.u417-it').forEach((a) => {
      if (a.dataset.view === viewName) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    const showBack = viewName !== 'home';
    const backDesktop = $('#btn-back-home');
    const backMobile = $('#btn-back-home-mobile');
    const topbar = $('.desktop-topbar');
    if (backDesktop) backDesktop.classList.toggle('hidden', !showBack);
    if (backMobile) backMobile.classList.toggle('hidden', !showBack);
    if (topbar) topbar.classList.toggle('has-back', showBack);
    slideSidebarPill(false);
    closeMobileDrawer();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateBadges() {
    const prog = getProgress();
    const totalFormulas = getActiveFormulas().reduce((s, sec) => s + (sec.cards || []).length, 0);
    const coreTheory = getActiveTheoryBank().length;
    const extraTotal = getActiveExtraBank().length;
    const pdfLen = getActivePdfProblems().length;
    const genLen = getActiveGenerators().length;
    $('#badge-formulas').textContent = totalFormulas;
    $('#badge-theory').textContent = coreTheory;
    $('#badge-calc').textContent = genLen > 0 ? `${pdfLen}+${genLen}` : String(pdfLen);
    const extraBadge = $('#badge-extra');
    if (extraBadge) extraBadge.textContent = extraTotal;

    $('#stat-theory-done').textContent = prog.correctTheoryIds.length;
    const extraDoneEl = $('#stat-extra-done');
    if (extraDoneEl) extraDoneEl.textContent = prog.correctExtraIds.length;
    $('#stat-calc-done').textContent = prog.solvedCalcIds.length + prog.genSolvedCount;
    $('#stat-formulas-saved').textContent = prog.starredFormulas.length;
    $('#stat-wrong-pool').textContent = prog.wrongTheoryIds.length + prog.wrongExtraIds.length;
  }

  function renderActiveSubjectChrome() {
    const subj = getActiveSubject();
    const lessons = getActiveLessons();
    const builtin = isBuiltinSubject(subj.id);
    document.title = `Ôn Tập — ${subj.name}`;

    const kicker = $('#home-hero-kicker');
    const title = $('#home-hero-title');
    const desc = $('#home-hero-desc');
    const alertBox = $('#home-bai5-alert');
    const secTitle = $('#home-section-title');
    const secSub = $('#home-section-sub');

    if (builtin) {
      if (kicker) kicker.textContent = 'Han K23A TĐH • Năm 3 • Kì 2';
      if (title) title.textContent = 'Ôn tập môn Truyền Động Điện';
      if (desc) {
        desc.innerHTML = 'Tổng hợp đầy đủ <strong>9 bài giảng</strong> gồm kho công thức có giải thích lỗi in PDF, ngân hàng câu hỏi lý thuyết đa dạng (chọn 1, chọn nhiều, nối/sắp xếp, điền từ) và bộ bài tập tính toán tự chấm từng bước.';
      }
      if (alertBox) alertBox.classList.remove('hidden');
      if (secTitle) secTitle.textContent = 'Lộ trình 9 bài giảng';
      if (secSub) secSub.textContent = 'Chọn nhanh một bài để xem công thức hoặc làm đề';
    } else {
      const fCount = getActiveFormulas().reduce((s, sec) => s + (sec.cards || []).length, 0);
      const tCount = getActiveTheoryBank().length;
      const eCount = getActiveExtraBank().length;
      const cCount = getActivePdfProblems().length;
      if (kicker) kicker.textContent = subj.subtitle || `${subj.short || 'Tự tạo'} • Môn học tự tạo`;
      if (title) title.textContent = `Ôn tập môn ${subj.name}`;
      if (desc) {
        desc.innerHTML = `Gồm <strong>${lessons.length} bài/chương</strong> · ${fCount} công thức · ${tCount} câu lý thuyết · ${eCount} câu hỏi thêm · ${cCount} bài tính toán. Bạn có thể bấm nút sửa ở menu <em>Môn học</em> để bổ sung dữ liệu bất cứ lúc nào.`;
      }
      if (alertBox) alertBox.classList.add('hidden');
      if (secTitle) secTitle.textContent = `Lộ trình ${lessons.length} bài / chương`;
      if (secSub) secSub.textContent = 'Môn này đang lưu tạm trên máy bạn';
    }
  }

  // ===== Populate Lesson Dropdowns =====
  function populateLessonSelects() {
    const lessons = getActiveLessons();
    const formulaSel = $('#formula-lesson-filter');
    const theorySel = $('#theory-lesson');
    const calcSel = $('#calc-lesson-filter');
    const extraSel = $('#extra-lesson');

    formulaSel.innerHTML = `<option value="all">Tất cả ${lessons.length} bài</option>`;
    theorySel.innerHTML = `<option value="all">Tất cả các bài (Trộn đề)</option><option value="wrong">Chỉ các câu làm sai / cần ôn lại</option>`;
    calcSel.innerHTML = `<option value="all">Tất cả các bài</option>`;
    if (extraSel) {
      extraSel.innerHTML = `<option value="all">Tất cả ${lessons.length} bài (Trộn đề dự đoán)</option><option value="wrong">Chỉ các câu hỏi thêm làm sai</option>`;
    }

    lessons.forEach((l) => {
      const label = `${l.code}: ${l.title}`;
      formulaSel.add(new Option(label, String(l.id)));
      theorySel.add(new Option(label, String(l.id)));
      calcSel.add(new Option(label, String(l.id)));
      if (extraSel) extraSel.add(new Option(label, String(l.id)));
    });
  }

  // ===== HOME VIEW =====
  function renderHome() {
    const grid = $('#home-lesson-grid');
    const lessons = getActiveLessons();
    const formulas = getActiveFormulas();
    const theory = getActiveTheoryBank();
    const extra = getActiveExtraBank();
    const pdfProbs = getActivePdfProblems();
    const gens = getActiveGenerators();

    if (!lessons.length) {
      grid.innerHTML = `<div class="card muted" style="grid-column:1/-1;text-align:center;padding:30px;">Chưa có bài học nào trong môn này.</div>`;
      return;
    }

    grid.innerHTML = lessons.map((l) => {
      const fSec = formulas.find((s) => s.lesson === l.id);
      const fCount = fSec ? (fSec.cards || []).length : 0;
      const tCount = theory.filter((q) => q.lesson === l.id).length;
      const eCount = extra.filter((q) => q.lesson === l.id).length;
      const cCount =
        pdfProbs.filter((p) => p.lesson === l.id).length +
        gens.filter((g) => g.lesson === l.id).length;
      return `
        <article class="lesson-card">
          <div class="lesson-card-top">
            <span class="lesson-num">${esc(l.code)}</span>
            <span class="lesson-tag">${esc(l.tag || 'Bài học')}</span>
          </div>
          <div class="lesson-title">${esc(l.title)}</div>
          <div class="lesson-meta">
            <span>📐 ${fCount} CT</span>
            <span>📚 ${tCount} LT</span>
            <span>✦ ${eCount} thêm</span>
            <span>🧮 ${cCount} BT</span>
          </div>
          <div class="lesson-actions">
            <button class="btn btn-ghost" data-jump="formulas" data-lesson="${l.id}">Công thức</button>
            <button class="btn btn-secondary" data-jump="theory" data-lesson="${l.id}">Lý thuyết</button>
            <button class="btn btn-extra" data-jump="extra" data-lesson="${l.id}">Câu thêm</button>
            ${cCount ? `<button class="btn btn-primary" data-jump="calc" data-lesson="${l.id}">Tính toán</button>` : ''}
          </div>
        </article>`;
    }).join('');

    $$('[data-jump]', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        const dest = btn.dataset.jump;
        const lesson = btn.dataset.lesson;
        if (dest === 'formulas') {
          $('#formula-lesson-filter').value = lesson;
          renderFormulas();
        } else if (dest === 'theory') {
          $('#theory-lesson').value = lesson;
          $('#theory-count').value = 'all';
          theoryQuiz.updateAvailable();
          theoryQuiz.showSetup();
        } else if (dest === 'extra') {
          $('#extra-lesson').value = lesson;
          $('#extra-type').value = 'all';
          $('#extra-count').value = 'all';
          extraQuiz.updateAvailable();
          extraQuiz.showSetup();
        } else if (dest === 'calc') {
          $('#calc-lesson-filter').value = lesson;
          const hasPdf = getActivePdfProblems().some((p) => String(p.lesson) === lesson);
          setCalcTab(hasPdf ? 'pdf' : 'gen');
        }
        switchView(dest);
      });
    });
  }

  // ===== FORMULAS VIEW =====
  function renderFormulas() {
    const q = normText($('#formula-search').value);
    const lessonFilter = $('#formula-lesson-filter').value;
    const onlyStarred = $('#formula-only-starred').checked;
    const container = $('#formulas-container');
    const prog = getProgress();

    const blocks = getActiveFormulas()
      .filter((sec) => lessonFilter === 'all' || String(sec.lesson) === lessonFilter)
      .map((sec) => {
        const cards = (sec.cards || []).filter((c) => {
          if (onlyStarred && !prog.starredFormulas.includes(c.id)) return false;
          if (!q) return true;
          const hay = normText([c.name, c.desc, (c.vars || []).join(' '), (c.tags || []).join(' '), c.note || '', sec.title].join(' '));
          return hay.includes(q);
        });
        if (!cards.length && (q || onlyStarred)) return '';
        if (!cards.length && !sec.table) return '';
        const showTable = sec.table && !onlyStarred && (!q || normText(sec.table.title + ' ' + sec.table.rows.flat().join(' ')).includes(q));
        return `
          <section class="formula-section">
            <div class="fs-head">
              <h2>${esc(sec.title)}</h2>
              ${sec.summary ? `<div class="muted">${esc(sec.summary)}</div>` : ''}
            </div>
            <div class="formula-grid">
              ${cards.map((c) => {
                const starred = prog.starredFormulas.includes(c.id);
                return `
                  <div class="f-card">
                    <div class="f-card-head">
                      <div class="f-name">${esc(c.name)}</div>
                      <button class="star-btn ${starred ? 'starred' : ''}" data-star="${esc(c.id)}" title="Đánh dấu công thức cần nhớ">${starred ? '★' : '☆'}</button>
                    </div>
                    <div class="f-eq">${isBuiltinSubject() ? c.eq : formatMath(c.eq)}</div>
                    ${c.desc ? `<div class="f-desc">${esc(c.desc)}</div>` : ''}
                    ${c.vars?.length ? `<ul class="f-vars">${c.vars.map((v) => `<li>${esc(v)}</li>`).join('')}</ul>` : ''}
                    ${c.note ? `<div class="f-note">⚠ ${esc(c.note)}</div>` : ''}
                  </div>`;
              }).join('')}
            </div>
            ${showTable ? `
              <div class="cs-table-wrap">
                <div class="cs-table-title">📋 ${esc(sec.table.title)}</div>
                <table class="cs-table">
                  <thead><tr>${sec.table.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                  <tbody>${sec.table.rows.map((r) => `<tr>${r.map((cell) => `<td>${esc(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
                </table>
              </div>` : ''}
            ${sec.extraNote && !onlyStarred && !q ? `<div class="f-note" style="margin-top:14px;">💡 ${esc(sec.extraNote)}</div>` : ''}
          </section>`;
      })
      .filter(Boolean);

    container.innerHTML = blocks.length
      ? blocks.join('')
      : `<div class="card muted" style="text-align:center;padding:36px;">${getActiveFormulas().length ? 'Không tìm thấy công thức phù hợp với bộ lọc hiện tại.' : 'Môn học này chưa có thẻ công thức nào. Bạn có thể bấm sửa môn học để thêm.'}</div>`;

    $$('[data-star]', container).forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.star;
        const p = getProgress();
        const idx = p.starredFormulas.indexOf(id);
        if (idx >= 0) p.starredFormulas.splice(idx, 1);
        else p.starredFormulas.push(id);
        saveState();
        renderFormulas();
      });
    });
  }

  // ===== REUSABLE QUIZ CONTROLLER (dùng tách biệt cho Lý thuyết & Câu hỏi thêm) =====
  function getTypeLabel(t) {
    return { single: 'Chọn 1 / Đúng–Sai', multi: 'Chọn nhiều đáp án', drag: 'Ghép / Sắp xếp', fill: 'Điền từ / Công thức' }[t] || t;
  }

  function createQuizController(cfg) {
    let quiz = null;
    let timerHandle = null;
    const el = (id) => document.getElementById(id);

    const getBank = () => cfg.getBank();
    const getCorrectIds = () => getProgress()[cfg.correctKey];
    const getWrongIds = () => getProgress()[cfg.wrongKey];

    function getFilteredPool() {
      const lessonVal = el(cfg.lessonSel).value;
      const typeVal = cfg.typeSel ? el(cfg.typeSel).value : 'all';
      let pool = getBank().slice();
      if (lessonVal === 'wrong') {
        pool = pool.filter((q) => getWrongIds().includes(q.id));
      } else if (lessonVal !== 'all') {
        pool = pool.filter((q) => String(q.lesson) === lessonVal);
      }
      if (typeVal !== 'all') {
        pool = pool.filter((q) => q.type === typeVal);
      }
      return pool;
    }

    function updateAvailable() {
      const pool = getFilteredPool();
      el(cfg.availInfo).textContent = `Hiện có ${pool.length} câu hỏi khớp lựa chọn.`;
      el(cfg.startBtn).disabled = pool.length === 0;
    }

    function stopTimer() {
      if (timerHandle) {
        clearInterval(timerHandle);
        timerHandle = null;
      }
    }

    function startTimer() {
      stopTimer();
      const startMs = Date.now();
      const timerEl = el(cfg.timer);
      timerEl.classList.remove('hidden');
      const tick = () => {
        const sec = Math.floor((Date.now() - startMs) / 1000);
        const m = String(Math.floor(sec / 60)).padStart(2, '0');
        const s = String(sec % 60).padStart(2, '0');
        timerEl.textContent = `⏱ ${m}:${s}`;
      };
      tick();
      timerHandle = setInterval(tick, 1000);
    }

    function showSetup() {
      stopTimer();
      el(cfg.runner).classList.add('hidden');
      el(cfg.result).classList.add('hidden');
      el(cfg.setup).classList.remove('hidden');
    }

    function start() {
      let pool = getFilteredPool();
      if (!pool.length) return;
      if (el(cfg.shuffleChk).checked) pool = shuffle(pool);
      const countVal = el(cfg.countSel).value;
      const limit = countVal === 'all' ? pool.length : Math.min(Number(countVal), pool.length);
      const questions = pool.slice(0, limit).map((q) => {
        const clone = JSON.parse(JSON.stringify(q));
        if (clone.type === 'drag' && clone.groups) {
          const allItems = [];
          clone.groups.forEach((g) => g.items.forEach((it) => allItems.push(it)));
          (clone.decoys || []).forEach((d) => allItems.push(d));
          clone._pool = shuffle(allItems);
        }
        return clone;
      });

      quiz = {
        questions,
        mode: el(cfg.modeSel).value,
        idx: 0,
        responses: {},
        checked: {},
        results: {},
        wrongPicked: {},
        everWrong: {},
        retryMsg: {},
        lastIdx: null,
        startedAt: Date.now()
      };

      el(cfg.setup).classList.add('hidden');
      el(cfg.result).classList.add('hidden');
      el(cfg.runner).classList.remove('hidden');

      if (quiz.mode === 'exam') {
        startTimer();
        el(cfg.checkBtn).classList.add('hidden');
        el(cfg.finishBtn).classList.remove('hidden');
      } else {
        stopTimer();
        el(cfg.timer).classList.add('hidden');
        el(cfg.checkBtn).classList.remove('hidden');
        el(cfg.finishBtn).classList.remove('hidden');
      }
      renderQuestion();
    }

    function isAnswered(q) {
      const resp = quiz.responses[q.id];
      if (q.type === 'single' || q.type === 'multi') return Array.isArray(resp) && resp.length > 0;
      if (q.type === 'fill') return typeof resp === 'string' && resp.trim().length > 0;
      if (q.type === 'drag') {
        if (!resp || typeof resp !== 'object') return false;
        return q.groups.every((_, gi) => resp[gi] && resp[gi].length > 0);
      }
      return false;
    }

    function evaluate(q) {
      const resp = quiz.responses[q.id];
      if (q.type === 'single' || q.type === 'multi') {
        const correctIdx = q.answers.map((a, i) => (a.correct ? i : -1)).filter((i) => i >= 0).sort();
        const userIdx = (Array.isArray(resp) ? resp : []).slice().sort();
        return correctIdx.length === userIdx.length && correctIdx.every((v, i) => v === userIdx[i]);
      }
      if (q.type === 'fill') {
        const u = normText(resp || '');
        if (!u) return false;
        return (q.fillAnswers || []).some((ans) => normText(ans) === u);
      }
      if (q.type === 'drag') {
        if (!resp) return false;
        return q.groups.every((g, gi) => normText(resp[gi] || '') === normText(g.items[0] || ''));
      }
      return false;
    }

    function recordOutcome(qId, isCorrect) {
      const cArr = getCorrectIds();
      const wArr = getWrongIds();
      if (isCorrect) {
        if (!cArr.includes(qId)) cArr.push(qId);
        const wi = wArr.indexOf(qId);
        if (wi >= 0) wArr.splice(wi, 1);
      } else {
        if (!wArr.includes(qId)) wArr.push(qId);
      }
      saveState();
    }

    function renderQNav() {
      const navEl = el(cfg.qNav);
      navEl.innerHTML = quiz.questions
        .map((q, i) => {
          let cls = 'q-dot';
          if (i === quiz.idx) cls += ' current';
          if (quiz.checked[q.id]) cls += quiz.results[q.id] ? ' correct' : ' wrong';
          else if (quiz.everWrong[q.id]) cls += ' wrong';
          else if (isAnswered(q)) cls += ' answered';
          return `<button class="${cls}" data-goto-q="${i}">${i + 1}</button>`;
        })
        .join('');
      $$('[data-goto-q]', navEl).forEach((btn) => {
        btn.addEventListener('click', () => {
          quiz.idx = Number(btn.dataset.gotoQ);
          renderQuestion();
        });
      });
    }

    function renderQuestion() {
      const q = quiz.questions[quiz.idx];
      const total = quiz.questions.length;
      const isChecked = !!quiz.checked[q.id];
      const resp = quiz.responses[q.id];

      el(cfg.progress).textContent = `Câu ${quiz.idx + 1}/${total}`;
      el(cfg.lessonBadge).textContent = `Bài ${q.lesson}${cfg.badgeSuffix || ''}`;
      el(cfg.typeBadge).textContent = getTypeLabel(q.type);
      el(cfg.progressBar).style.width = `${((quiz.idx + 1) / total) * 100}%`;

      let html = '';
      if (q.type === 'multi') {
        const need = q.answers.filter((a) => a.correct).length;
        html += `<div class="q-hint">Chọn ${need} đáp án đúng</div>`;
      }
      html += `<div class="q-text">${formatMath(q.text)}</div>`;
      if (q.img) {
        const isRemote = /^https?:\/\//i.test(q.img);
        html += `
          <div class="q-img-wrap">
            <img src="${esc(q.img)}" alt="Hình minh họa câu hỏi" ${isRemote ? `onerror="this.style.display='none';this.nextElementSibling.classList.remove('hidden');"` : `onerror="this.style.display='none';"`} />
            ${isRemote ? `<div class="q-img-fallback hidden">⚠ Ảnh câu hỏi lưu trực tuyến nên không tải được khi mất mạng.</div>` : ''}
          </div>`;
      }

      const letters = 'ABCDEFGH';
      const wrongList = quiz.wrongPicked[q.id] || [];
      if (q.type === 'single' || q.type === 'multi') {
        const sel = Array.isArray(resp) ? resp : [];
        html += `<div class="options">`;
        q.answers.forEach((a, i) => {
          let cls = 'opt';
          if (sel.includes(i) && !wrongList.includes(i)) cls += ' selected';
          if (wrongList.includes(i)) cls += ' wrong';
          if (isChecked) {
            cls += ' locked';
            if (a.correct) cls += ' correct';
            else if (sel.includes(i)) cls += ' wrong';
          }
          html += `
            <div class="${cls}" data-opt="${i}">
              <span class="opt-key">${letters[i] || i + 1}</span>
              <span>${formatOption(a.text)}</span>
            </div>`;
        });
        html += `</div>`;
      } else if (q.type === 'fill') {
        const val = typeof resp === 'string' ? resp : '';
        html += `
          <div class="fill-input-wrap">
            <input type="text" class="js-fill-input" placeholder="Nhập câu trả lời của bạn..." value="${esc(val)}" ${isChecked ? 'disabled' : ''} />
          </div>`;
      } else if (q.type === 'drag') {
        const map = resp && typeof resp === 'object' ? resp : {};
        html += `<div class="match-list">`;
        q.groups.forEach((g, gi) => {
          const chosen = map[gi] || '';
          const rowOk = normText(chosen) === normText(g.items[0] || '');
          const showRowState = isChecked || (quiz.everWrong[q.id] && chosen);
          const rowCls = showRowState ? (rowOk ? 'correct' : 'wrong') : '';
          html += `
            <div class="match-row ${rowCls}">
              <div class="match-zone">${formatMath(g.zone)}</div>
              <div>
                <select data-zone="${gi}" ${isChecked ? 'disabled' : ''}>
                  <option value="">-- Chọn đáp án phù hợp --</option>
                  ${q._pool.map((item) => `<option value="${esc(item)}" ${chosen === item ? 'selected' : ''}>${esc(item)}</option>`).join('')}
                </select>
                ${isChecked && !rowOk ? `<div class="match-ans">Đáp án đúng: ${formatOption(g.items[0])}</div>` : ''}
              </div>
            </div>`;
        });
        html += `</div>`;
      }

      if (isChecked) {
        const ok = !!quiz.results[q.id];
        let extra = '';
        if (q.type === 'fill' && !ok) {
          extra = `<div>Đáp án chấp nhận: <strong>${esc((q.fillAnswers || []).join(' / '))}</strong></div>`;
        }
        html += `
          <div class="q-feedback ${ok ? 'ok' : 'err'}">
            <strong>${ok ? '✓ Chính xác!' : '✗ Chưa chính xác'}</strong>
            ${extra}
            ${q.explanation ? `<div>${formatMath(q.explanation)}</div>` : ''}
          </div>`;
      } else if (quiz.retryMsg[q.id]) {
        html += `
          <div class="q-feedback err">
            <strong>${esc(quiz.retryMsg[q.id])}</strong>
          </div>`;
      }

      const cardEl = el(cfg.card);
      cardEl.innerHTML = html;

      if (quiz.lastIdx !== quiz.idx) {
        const animCls = quiz.lastIdx === null || quiz.idx > quiz.lastIdx ? 'q-enter-next' : 'q-enter-prev';
        cardEl.classList.remove('q-enter-next', 'q-enter-prev');
        void cardEl.offsetWidth;
        cardEl.classList.add(animCls);
        quiz.lastIdx = quiz.idx;
      }

      if (!isChecked) {
        const isPractice = quiz.mode === 'practice';
        $$('[data-opt]', cardEl).forEach((optEl) => {
          optEl.addEventListener('click', () => {
            const idx = Number(optEl.dataset.opt);
            if (q.type === 'single') {
              quiz.responses[q.id] = [idx];
              if (isPractice) {
                checkCurrent();
                return;
              }
            } else {
              const cur = Array.isArray(quiz.responses[q.id]) ? quiz.responses[q.id].slice() : [];
              const pos = cur.indexOf(idx);
              if (pos >= 0) {
                cur.splice(pos, 1);
                if (quiz.wrongPicked[q.id]) {
                  quiz.wrongPicked[q.id] = quiz.wrongPicked[q.id].filter((x) => x !== idx);
                }
              } else {
                cur.push(idx);
              }
              quiz.responses[q.id] = cur;
              const need = q.answers.filter((a) => a.correct).length;
              if (isPractice && need > 0 && cur.length === need) {
                checkCurrent();
                return;
              }
            }
            renderQuestion();
          });
        });

        const fillInput = $('.js-fill-input', cardEl);
        if (fillInput) {
          fillInput.addEventListener('input', () => {
            quiz.responses[q.id] = fillInput.value;
            renderQNav();
          });
          fillInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && isPractice && isAnswered(q)) {
              e.preventDefault();
              checkCurrent();
            }
          });
        }

        $$('[data-zone]', cardEl).forEach((sel) => {
          sel.addEventListener('change', () => {
            const cur = quiz.responses[q.id] && typeof quiz.responses[q.id] === 'object' ? { ...quiz.responses[q.id] } : {};
            cur[Number(sel.dataset.zone)] = sel.value;
            quiz.responses[q.id] = cur;
            if (isPractice && isAnswered(q)) {
              checkCurrent();
              return;
            }
            renderQNav();
          });
        });
      }

      el(cfg.prevBtn).disabled = quiz.idx === 0;
      el(cfg.nextBtn).disabled = quiz.idx === total - 1;
      const showCheckBtn = quiz.mode === 'practice' && q.type !== 'single';
      el(cfg.checkBtn).classList.toggle('hidden', !showCheckBtn);
      el(cfg.checkBtn).disabled = isChecked;
      renderQNav();
    }

    function checkCurrent() {
      const q = quiz.questions[quiz.idx];
      if (!isAnswered(q)) {
        alert('Bạn hãy chọn hoặc nhập câu trả lời trước khi kiểm tra nhé!');
        return;
      }
      const ok = evaluate(q);
      if (ok) {
        quiz.checked[q.id] = true;
        quiz.results[q.id] = true;
        delete quiz.retryMsg[q.id];
        if (!quiz.everWrong[q.id]) {
          recordOutcome(q.id, true);
        }
      } else if (quiz.mode === 'practice') {
        quiz.everWrong[q.id] = true;
        quiz.results[q.id] = false;
        recordOutcome(q.id, false);
        if (q.type === 'single' || q.type === 'multi') {
          const picked = Array.isArray(quiz.responses[q.id]) ? quiz.responses[q.id] : [];
          const prev = quiz.wrongPicked[q.id] || [];
          picked.forEach((idx) => {
            if (q.answers[idx] && !q.answers[idx].correct && !prev.includes(idx)) {
              prev.push(idx);
            }
          });
          quiz.wrongPicked[q.id] = prev;
        }
        quiz.retryMsg[q.id] = q.type === 'single'
          ? '✗ Chưa chính xác — hãy chọn lại đáp án khác!'
          : q.type === 'multi'
            ? '✗ Chưa chính xác — hãy bỏ chọn đáp án sai và chọn lại nhé!'
            : '✗ Chưa chính xác — hãy sửa lại rồi thử tiếp!';
      } else {
        quiz.checked[q.id] = true;
        quiz.results[q.id] = false;
        recordOutcome(q.id, false);
      }
      renderQuestion();
    }

    function finish() {
      stopTimer();
      let correct = 0;
      quiz.questions.forEach((q) => {
        if (!quiz.checked[q.id]) {
          const ok = isAnswered(q) ? evaluate(q) : false;
          quiz.checked[q.id] = true;
          quiz.results[q.id] = ok;
          recordOutcome(q.id, ok);
        }
        if (quiz.results[q.id]) correct++;
      });

      const total = quiz.questions.length;
      const pct = Math.round((correct / total) * 100);
      const elapsedSec = Math.round((Date.now() - quiz.startedAt) / 1000);
      const mins = Math.floor(elapsedSec / 60);
      const secs = elapsedSec % 60;

      el(cfg.runner).classList.add('hidden');
      const resEl = el(cfg.result);
      resEl.classList.remove('hidden');

      const getCorrectSummary = (q) => {
        if (q.type === 'single' || q.type === 'multi') {
          return q.answers.filter((a) => a.correct).map((a) => a.text).join('; ');
        }
        if (q.type === 'fill') return (q.fillAnswers || []).join(' / ');
        if (q.type === 'drag') return q.groups.map((g) => `${g.zone} → ${g.items[0]}`).join(' | ');
        return '';
      };

      const btnClass = cfg.isExtra ? 'btn-extra' : 'btn-primary';
      resEl.innerHTML = `
        <div class="card result-hero">
          <div class="muted">Kết quả bài làm (${esc(cfg.label)})</div>
          <div class="score-big">${correct}/${total} (${pct}%)</div>
          <div class="muted" style="margin:6px 0 18px;">Thời gian: ${mins} phút ${secs} giây</div>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">
            <button class="btn ${btnClass} js-retry-wrong" ${correct === total ? 'disabled' : ''}>Ôn lại các câu sai (${total - correct})</button>
            <button class="btn btn-secondary js-new-quiz">Chọn đề mới</button>
          </div>
        </div>
        <div class="card">
          <h3>Chi tiết đáp án</h3>
          ${quiz.questions.map((q, i) => {
            const ok = !!quiz.results[q.id];
            return `
              <div class="review-item ${ok ? 'ok' : 'err'}">
                <div style="font-weight:600;margin-bottom:4px;">${ok ? '✓' : '✗'} Câu ${i + 1} (Bài ${q.lesson}): ${formatMath(q.text)}</div>
                <div class="muted">Đáp án đúng: <strong style="color:var(--ok);">${formatMath(getCorrectSummary(q))}</strong></div>
                ${q.explanation ? `<div class="muted" style="margin-top:3px;">Giải thích: ${formatMath(q.explanation)}</div>` : ''}
              </div>`;
          }).join('')}
        </div>`;

      $('.js-retry-wrong', resEl).addEventListener('click', () => {
        el(cfg.lessonSel).value = 'wrong';
        if (cfg.typeSel) el(cfg.typeSel).value = 'all';
        el(cfg.countSel).value = 'all';
        el(cfg.modeSel).value = 'practice';
        updateAvailable();
        start();
      });
      $('.js-new-quiz', resEl).addEventListener('click', () => {
        showSetup();
        updateAvailable();
      });
    }

    function bind() {
      el(cfg.lessonSel).addEventListener('change', updateAvailable);
      if (cfg.typeSel) el(cfg.typeSel).addEventListener('change', updateAvailable);
      el(cfg.startBtn).addEventListener('click', start);
      el(cfg.exitBtn).addEventListener('click', () => {
        showSetup();
        updateAvailable();
      });
      el(cfg.prevBtn).addEventListener('click', () => {
        if (quiz && quiz.idx > 0) { quiz.idx--; renderQuestion(); }
      });
      el(cfg.nextBtn).addEventListener('click', () => {
        if (quiz && quiz.idx < quiz.questions.length - 1) { quiz.idx++; renderQuestion(); }
      });
      el(cfg.checkBtn).addEventListener('click', checkCurrent);
      el(cfg.finishBtn).addEventListener('click', () => {
        if (quiz.mode === 'exam') {
          const unanswered = quiz.questions.filter((q) => !isAnswered(q)).length;
          if (unanswered > 0 && !confirm(`Còn ${unanswered} câu chưa trả lời. Bạn vẫn muốn nộp bài?`)) return;
        }
        finish();
      });
      updateAvailable();
    }

    return { bind, updateAvailable, showSetup };
  }

  const theoryQuiz = createQuizController({
    label: 'Lý thuyết chuẩn',
    isExtra: false,
    badgeSuffix: '',
    getBank: () => getActiveTheoryBank(),
    correctKey: 'correctTheoryIds',
    wrongKey: 'wrongTheoryIds',
    setup: 'theory-setup',
    runner: 'theory-runner',
    result: 'theory-result',
    lessonSel: 'theory-lesson',
    typeSel: null,
    countSel: 'theory-count',
    modeSel: 'theory-mode',
    shuffleChk: 'theory-shuffle',
    availInfo: 'theory-available-info',
    startBtn: 'btn-start-theory',
    exitBtn: 'btn-theory-exit',
    progress: 't-progress',
    lessonBadge: 't-lesson-badge',
    typeBadge: 't-type-badge',
    timer: 't-timer',
    progressBar: 't-progress-bar',
    card: 't-card',
    prevBtn: 'btn-t-prev',
    nextBtn: 'btn-t-next',
    checkBtn: 'btn-t-check',
    finishBtn: 'btn-t-finish',
    qNav: 't-q-nav'
  });

  const extraQuiz = createQuizController({
    label: 'Câu hỏi thêm (Dự đoán)',
    isExtra: true,
    badgeSuffix: ' • Mở rộng',
    getBank: () => getActiveExtraBank(),
    correctKey: 'correctExtraIds',
    wrongKey: 'wrongExtraIds',
    setup: 'extra-setup',
    runner: 'extra-runner',
    result: 'extra-result',
    lessonSel: 'extra-lesson',
    typeSel: 'extra-type',
    countSel: 'extra-count',
    modeSel: 'extra-mode',
    shuffleChk: 'extra-shuffle',
    availInfo: 'extra-available-info',
    startBtn: 'btn-start-extra',
    exitBtn: 'btn-extra-exit',
    progress: 'e-progress',
    lessonBadge: 'e-lesson-badge',
    typeBadge: 'e-type-badge',
    timer: 'e-timer',
    progressBar: 'e-progress-bar',
    card: 'e-card',
    prevBtn: 'btn-e-prev',
    nextBtn: 'btn-e-next',
    checkBtn: 'btn-e-check',
    finishBtn: 'btn-e-finish',
    qNav: 'e-q-nav'
  });

  // ===== CALCULATIONS VIEW =====
  let activeCalcTab = 'pdf';
  let currentGenInstances = {}; // genId -> generated problem object

  function setCalcTab(tab) {
    activeCalcTab = tab;
    $$('[data-calc-tab]').forEach((b) => b.classList.toggle('active', b.dataset.calcTab === tab));
    renderCalcList();
  }

  function parseUserNumber(str) {
    if (typeof str !== 'string') return NaN;
    const cleaned = str.trim().replace(/\s+/g, '').replace(',', '.');
    if (!cleaned) return NaN;
    return Number(cleaned);
  }

  function renderCalcCard(prob, isGenerator, genId = null) {
    const solved = !isGenerator && getProgress().solvedCalcIds.includes(prob.id);
    return `
      <article class="calc-card" data-calc-id="${esc(prob.id || genId)}">
        <div class="calc-card-head">
          <div>
            <h3>${esc(prob.title)}</h3>
            <div class="muted">${esc(prob.source || 'Bài tập sinh ngẫu nhiên tự động')}</div>
          </div>
          <div class="calc-badges">
            <span class="pill pill-soft">Bài ${prob.lesson}</span>
            <span class="pill pill-soft">${esc(prob.difficulty || 'Trung bình')}</span>
            ${solved ? '<span class="pill" style="background:var(--ok);">✓ Đã đạt</span>' : ''}
          </div>
        </div>
        <div class="calc-prompt">${formatMath(prob.prompt)}</div>
        <div class="calc-parts">
          ${prob.parts.map((pt, pi) => `
            <div class="part-box" data-part="${pi}">
              <div class="part-label">${formatMath(pt.label)}</div>
              <div class="part-input-row">
                <input type="text" inputmode="decimal" placeholder="Nhập số (vd: 12,5)" data-ans-input="${pi}" />
                <span class="part-unit">${esc(pt.unit)}</span>
              </div>
              <div class="part-status hidden"></div>
            </div>`).join('')}
        </div>
        <div class="calc-actions">
          <button class="btn btn-primary btn-sm" data-act="check">Kiểm tra đáp số</button>
          <button class="btn btn-secondary btn-sm" data-act="hint">Gợi ý công thức</button>
          <button class="btn btn-ghost btn-sm" data-act="solve">Xem lời giải từng bước</button>
          ${isGenerator ? `<button class="btn btn-secondary btn-sm" data-act="regen" style="margin-left:auto;">↻ Sinh đề mới</button>` : ''}
        </div>
        <div class="calc-hint hidden"><strong>Gợi ý:</strong> ${formatMath(prob.hint)}</div>
        <div class="calc-solution hidden">
          <strong>Lời giải chi tiết:</strong>
          <ol>${prob.steps.map((s) => `<li>${formatMath(s)}</li>`).join('')}</ol>
        </div>
      </article>`;
  }

  function renderCalcList() {
    const lessonFilter = $('#calc-lesson-filter').value;
    const container = $('#calc-list');

    if (activeCalcTab === 'pdf') {
      const list = getActivePdfProblems().filter((p) => lessonFilter === 'all' || String(p.lesson) === lessonFilter);
      container.innerHTML = list.length
        ? list.map((p) => renderCalcCard(p, false)).join('')
        : `<div class="card muted" style="text-align:center;padding:30px;">${getActiveGenerators().length ? 'Bài học này không có bài tập tính toán gốc trong PDF. Bạn chuyển sang tab <strong>Sinh đề ngẫu nhiên</strong> để luyện nhé!' : 'Chưa có bài tập tính toán nào cho lựa chọn này.'}</div>`;
    } else {
      const gens = getActiveGenerators().filter((g) => lessonFilter === 'all' || String(g.lesson) === lessonFilter);
      container.innerHTML = gens.length
        ? gens.map((g) => {
            if (!currentGenInstances[g.id]) currentGenInstances[g.id] = g.generate();
            return renderCalcCard(currentGenInstances[g.id], true, g.id);
          }).join('')
        : `<div class="card muted" style="text-align:center;padding:30px;">Chưa có bộ sinh đề tính toán cho bài này.</div>`;
    }

    $$('.calc-card', container).forEach((card) => {
      const cid = card.dataset.calcId;
      const isGen = activeCalcTab === 'gen';
      const prob = isGen ? currentGenInstances[cid] : getActivePdfProblems().find((p) => p.id === cid);

      $('[data-act="hint"]', card).addEventListener('click', () => {
        $('.calc-hint', card).classList.toggle('hidden');
      });
      $('[data-act="solve"]', card).addEventListener('click', () => {
        $('.calc-solution', card).classList.toggle('hidden');
      });
      const regenBtn = $('[data-act="regen"]', card);
      if (regenBtn) {
        regenBtn.addEventListener('click', () => {
          const gen = getActiveGenerators().find((g) => g.id === cid);
          currentGenInstances[cid] = gen.generate();
          renderCalcList();
        });
      }
      $('[data-act="check"]', card).addEventListener('click', () => {
        let allOk = true;
        prob.parts.forEach((pt, pi) => {
          const box = $(`[data-part="${pi}"]`, card);
          const input = $(`[data-ans-input="${pi}"]`, card);
          const status = $('.part-status', box);
          const val = parseUserNumber(input.value);
          box.classList.remove('ok', 'err');
          status.classList.remove('hidden');
          if (Number.isNaN(val)) {
            allOk = false;
            box.classList.add('err');
            status.textContent = 'Chưa nhập số hợp lệ.';
            return;
          }
          const ok = Math.abs(val - pt.answer) <= pt.tol;
          if (ok) {
            box.classList.add('ok');
            status.textContent = `✓ Đúng (đáp số chuẩn ≈ ${pt.answer.toLocaleString('vi-VN')} ${pt.unit})`;
          } else {
            allOk = false;
            box.classList.add('err');
            status.textContent = `✗ Chưa đúng (bạn nhập ${val.toLocaleString('vi-VN')}, sai số cho phép ±${pt.tol})`;
          }
        });
        if (allOk) {
          const p = getProgress();
          if (isGen) {
            if (!card.dataset.counted) {
              card.dataset.counted = '1';
              p.genSolvedCount++;
              saveState();
            }
          } else if (!p.solvedCalcIds.includes(prob.id)) {
            p.solvedCalcIds.push(prob.id);
            saveState();
          }
        }
      });
    });
  }

  // ===== Subject switcher (Lucian #031 animated listbox) & custom subject manager =====
  const SUBJECT_ICONS = {
    book: '<svg viewBox="0 0 17 17"><rect x="3" y="2.5" width="11" height="12" rx="1.8"/><path d="M6 2.5v12"/></svg>',
    bolt: '<svg viewBox="0 0 17 17"><path d="M9.6 2.2 4.3 9.2h4.1L7.4 14.8l5.3-7H8.6z"/></svg>',
    chip: '<svg viewBox="0 0 17 17"><rect x="4.5" y="4.5" width="8" height="8" rx="1.5"/><path d="M7 2v2.5M10 2v2.5M7 12.5V15M10 12.5V15M2 7h2.5M2 10h2.5M12.5 7H15M12.5 10H15"/></svg>',
    wave: '<svg viewBox="0 0 17 17"><path d="M1.8 8.5c1.8-4.5 3.6-4.5 5.4 0s3.6 4.5 5.4 0 2.1-3.2 2.6-2"/></svg>',
    gear: '<svg viewBox="0 0 17 17"><circle cx="8.5" cy="8.5" r="2.3"/><path d="M8.5 2v1.7M8.5 13.3V15M2 8.5h1.7M13.3 8.5H15M3.9 3.9l1.2 1.2M11.9 11.9l1.2 1.2M3.9 13.1l1.2-1.2M11.9 5.1l1.2-1.2"/></svg>'
  };
  const SUBJECT_GRADS = {
    bolt: 'linear-gradient(140deg,#7B61FF,#3D8BFF)',
    book: 'linear-gradient(140deg,#22C3A6,#0EA5E9)',
    chip: 'linear-gradient(140deg,#5B8CFF,#8B6CFF)',
    wave: 'linear-gradient(140deg,#FF7A93,#F0264D)',
    gear: 'linear-gradient(140deg,#FFB547,#E5484D)'
  };

  let subjMenuActIdx = 0;
  let subjMenuTyped = '';
  let subjMenuTypeTimer = 0;

  function openSubjectMenu() {
    const wrap = $('#subject-switcher');
    const menu = $('#subject-menu');
    const btn = $('#btn-subject-toggle');
    if (!wrap || !menu || !btn) return;
    const slot = $('#sidebar-slot');
    if (slot && slot.classList.contains('is-rail')) toggleSidebarRail();
    wrap.classList.add('is-open');
    btn.setAttribute('aria-expanded', 'true');
    menu.classList.add('is-open');
    const list = getAllSubjects();
    const curIdx = Math.max(0, list.findIndex((s) => s.id === state.activeSubjectId));
    subjMenuActIdx = curIdx;
    markSubjectOption();
    menu.focus({ preventScroll: true });
  }

  function closeSubjectMenu(refocus = false) {
    const wrap = $('#subject-switcher');
    const menu = $('#subject-menu');
    const btn = $('#btn-subject-toggle');
    if (!wrap || !menu || !btn) return;
    wrap.classList.remove('is-open');
    btn.setAttribute('aria-expanded', 'false');
    menu.classList.remove('is-open');
    if (refocus) btn.focus({ preventScroll: true });
  }

  function isSubjectMenuOpen() {
    const menu = $('#subject-menu');
    return !!menu && menu.classList.contains('is-open');
  }

  function markSubjectOption() {
    const menu = $('#subject-menu');
    if (!menu) return;
    const hl = $('.u031-hl', menu);
    const items = $$('.u031-o', menu);
    if (!hl || !items.length) return;
    subjMenuActIdx = Math.max(0, Math.min(items.length - 1, subjMenuActIdx));
    hl.style.setProperty('--i', subjMenuActIdx);
    const activeEl = items[subjMenuActIdx];
    if (activeEl && activeEl.id) menu.setAttribute('aria-activedescendant', activeEl.id);
  }

  function slugify(str) {
    return normText(str).replace(/\s+/g, '-').slice(0, 32) || 'mon-hoc';
  }

  function applySubjectToUI() {
    renderSubjectSwitcher();
    renderActiveSubjectChrome();
    populateLessonSelects();
    $('#formula-search').value = '';
    $('#formula-only-starred').checked = false;
    currentGenInstances = {};
    activeCalcTab = 'pdf';
    $$('[data-calc-tab]').forEach((b) => b.classList.toggle('active', b.dataset.calcTab === 'pdf'));
    updateBadges();
    renderHome();
    renderFormulas();
    theoryQuiz.showSetup();
    theoryQuiz.updateAvailable();
    extraQuiz.showSetup();
    extraQuiz.updateAvailable();
    renderCalcList();
  }

  function switchToSubject(id, animate = true) {
    const all = getAllSubjects();
    const target = all.find((s) => s.id === id);
    if (!target) return;
    if (!target.ready && !target.isCustom) {
      alert('Môn học này đang được cập nhật dữ liệu.');
      return;
    }
    const changed = state.activeSubjectId !== target.id;
    state.activeSubjectId = target.id;
    saveState();
    closeSubjectMenu(true);
    applySubjectToUI();
    if (animate && changed) {
      const v = $('#btn-subject-toggle .u031-v');
      if (v && v.animate) {
        v.animate(
          [{ transform: 'translateY(8px)', opacity: 0 }, { transform: 'none', opacity: 1 }],
          { duration: 380, easing: 'cubic-bezier(.34,1.45,.64,1)' }
        );
      }
    }
  }

  // ===== Admin auth (client-side gate — SHA-256 pure JS để chạy cả file:// lẫn https://) =====
  const DEFAULT_ADMIN_HASH = '58bdcfb2c72536d27542b382b06ae04c7817f59f1075fff6555f55b3ec46589e';
  const ADMIN_SESSION_KEY = 'tdd_admin_session_v1';
  const ADMIN_HASH_KEY = 'tdd_admin_pw_hash_v1';
  const GH_CFG_KEY = 'tdd_github_cfg_v1';
  const DEFAULT_GH_CFG = {
    repo: 'Hanyu206/On_tap_tinh_toan_LMS',
    branch: 'main',
    path: 'data/custom_subjects.js',
    token: ''
  };

  function loadGhConfig() {
    try {
      const raw = localStorage.getItem(GH_CFG_KEY);
      if (!raw) return { ...DEFAULT_GH_CFG };
      const parsed = JSON.parse(raw);
      return {
        repo: String(parsed.repo || DEFAULT_GH_CFG.repo).trim(),
        branch: String(parsed.branch || DEFAULT_GH_CFG.branch).trim(),
        path: String(parsed.path || DEFAULT_GH_CFG.path).trim().replace(/^\/+/, ''),
        token: String(parsed.token || '').trim()
      };
    } catch {
      return { ...DEFAULT_GH_CFG };
    }
  }
  function saveGhConfig(cfg) {
    try { localStorage.setItem(GH_CFG_KEY, JSON.stringify(cfg)); } catch {}
  }
  function buildCustomSubjectsFileContent() {
    const clean = getCustomSubjects().map((s) => {
      const copy = { ...s };
      delete copy.fromRepo;
      return copy;
    });
    return (
      '// Danh sách môn học tự tạo được đồng bộ lên GitHub (nạp trực tiếp cho cả offline lẫn Cloudflare Pages).\n' +
      '// Khi Admin thêm/sửa/xóa môn và bấm "Đẩy lên GitHub", file này sẽ tự động được cập nhật.\n' +
      'window.CUSTOM_SUBJECTS = ' + JSON.stringify(clean, null, 2) + ';\n'
    );
  }
  function utf8ToBase64(str) {
    return btoa(unescape(encodeURIComponent(str)));
  }
  async function pushCustomSubjectsToGitHub() {
    const cfg = loadGhConfig();
    if (!/^[^/\s]+\/[^/\s]+$/.test(cfg.repo)) {
      throw new Error('Tên repo không hợp lệ (cần dạng owner/tên-repo, ví dụ Hanyu206/On_tap_tinh_toan_LMS).');
    }
    if (!cfg.token) {
      throw new Error('Chưa có GitHub Token. Hãy mở mục "Cấu hình GitHub Token" bên dưới và dán token của bạn.');
    }
    const cleanPath = (cfg.path || 'data/custom_subjects.js').replace(/^\/+/, '');
    const branch = cfg.branch || 'main';
    const apiBase = `https://api.github.com/repos/${cfg.repo}/contents/${cleanPath}`;
    const headers = {
      'Authorization': `Bearer ${cfg.token}`,
      'Accept': 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'Content-Type': 'application/json'
    };

    let sha = null;
    const getRes = await fetch(`${apiBase}?ref=${encodeURIComponent(branch)}`, { headers });
    if (getRes.ok) {
      const meta = await getRes.json();
      sha = meta.sha || null;
    } else if (getRes.status === 401) {
      throw new Error('GitHub Token sai hoặc đã hết hạn (401).');
    } else if (getRes.status === 403) {
      throw new Error('Token thiếu quyền Contents: Read and write trên repo này (403).');
    } else if (getRes.status !== 404) {
      throw new Error(`Không kiểm tra được file trên GitHub (HTTP ${getRes.status}).`);
    }

    const listSnapshot = getCustomSubjects().map((s) => {
      const copy = { ...s };
      delete copy.fromRepo;
      return copy;
    });
    const contentStr = buildCustomSubjectsFileContent();
    const body = {
      message: `Cập nhật danh sách môn học (${listSnapshot.length} môn tự tạo)`,
      content: utf8ToBase64(contentStr),
      branch
    };
    if (sha) body.sha = sha;

    const putRes = await fetch(apiBase, { method: 'PUT', headers, body: JSON.stringify(body) });
    if (!putRes.ok) {
      if (putRes.status === 401) throw new Error('GitHub Token sai hoặc đã hết hạn (401).');
      if (putRes.status === 403) throw new Error('Token thiếu quyền ghi vào repo này (403).');
      if (putRes.status === 409) throw new Error('File trên GitHub vừa có thay đổi mới (409). Vui lòng tải lại trang rồi đẩy lại.');
      throw new Error(`Đẩy lên GitHub thất bại (HTTP ${putRes.status}).`);
    }

    window.CUSTOM_SUBJECTS = listSnapshot;
    state.customSubjects = [];
    state.deletedRepoIds = [];
    saveState();
    applySubjectToUI();
    return listSnapshot.length;
  }
  function downloadCustomSubjectsFile() {
    const content = buildCustomSubjectsFileContent();
    const blob = new Blob([content], { type: 'application/javascript;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'custom_subjects.js';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function sha256Hex(str) {
    const utf8 = unescape(encodeURIComponent(String(str)));
    const words = [];
    for (let i = 0; i < utf8.length; i++) {
      words[i >> 2] |= utf8.charCodeAt(i) << (24 - (i % 4) * 8);
    }
    const bitLen = utf8.length * 8;
    words[bitLen >> 5] |= 0x80 << (24 - (bitLen % 32));
    words[(((bitLen + 64) >> 9) << 4) + 15] = bitLen;

    const K = [
      0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
      0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
      0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
      0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
      0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
      0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
      0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
      0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
    ];
    let H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    const w = new Array(64);

    for (let i = 0; i < words.length; i += 16) {
      for (let t = 0; t < 16; t++) w[t] = words[i + t] | 0;
      for (let t = 16; t < 64; t++) {
        const s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
        const s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let t = 0; t < 64; t++) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ ((~e) & g);
        const temp1 = (h + S1 + ch + K[t] + w[t]) | 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + temp1) | 0;
        d = c; c = b; b = a; a = (temp1 + temp2) | 0;
      }
      H = [
        (H[0] + a) | 0, (H[1] + b) | 0, (H[2] + c) | 0, (H[3] + d) | 0,
        (H[4] + e) | 0, (H[5] + f) | 0, (H[6] + g) | 0, (H[7] + h) | 0
      ];
    }
    return H.map((x) => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }

  function getAdminHash() {
    try {
      return localStorage.getItem(ADMIN_HASH_KEY) || DEFAULT_ADMIN_HASH;
    } catch {
      return DEFAULT_ADMIN_HASH;
    }
  }
  function isAdmin() {
    try {
      return sessionStorage.getItem(ADMIN_SESSION_KEY) === '1';
    } catch {
      return false;
    }
  }
  function setAdminSession(on) {
    try {
      if (on) sessionStorage.setItem(ADMIN_SESSION_KEY, '1');
      else sessionStorage.removeItem(ADMIN_SESSION_KEY);
    } catch {}
    updateAdminNavState();
    renderSubjectSwitcher();
  }
  function updateAdminNavState() {
    const btn = $('#btn-admin-open');
    const lbl = $('#admin-nav-lbl');
    const ico = $('#admin-nav-ico');
    if (!btn || !lbl || !ico) return;
    const on = isAdmin();
    btn.classList.toggle('is-admin-on', on);
    btn.title = on ? 'Quản trị (Admin đang mở)' : 'Quản trị (Admin)';
    lbl.textContent = on ? 'Admin · Đang mở' : 'Quản trị';
    ico.innerHTML = on
      ? '<svg viewBox="0 0 18 18"><rect x="3.5" y="8" width="11" height="7" rx="2"/><path d="M6 8V5.8a3 3 0 0 1 5.6-1.4"/></svg>'
      : '<svg viewBox="0 0 18 18"><rect x="3.5" y="8" width="11" height="7" rx="2"/><path d="M6 8V5.8a3 3 0 0 1 6 0V8"/></svg>';
  }

  // ===== Animated Confirm Dialog (Lucian #436 trash icon) =====
  const confirmDialog = (function () {
    let busy = false;
    let resolver = null;
    let lastFocus = null;
    const rm = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const backdrop = () => $('#u436-backdrop');

    function mountIcon() {
      const ic = $('#u436-icon');
      if (!ic || ic.dataset.ready) return;
      ic.dataset.ready = '1';
      ic.innerHTML =
        '<svg viewBox="0 0 32 32">' +
          '<defs><clipPath id="u436clip"><rect x="-10" y="-30" width="52" height="40.5"/></clipPath></defs>' +
          '<g clip-path="url(#u436clip)"><g class="doc"><path d="M12.5 -1.5h5l3 3v8h-8z"/><path d="M14.5 3.5h3.5M14.5 6h3.5" stroke-width="1.2"/></g></g>' +
          '<g class="lid"><path d="M5.5 9.5h21"/><path d="M12.5 9V7a1.5 1.5 0 0 1 1.5-1.5h4A1.5 1.5 0 0 1 19.5 7v2"/></g>' +
          '<g class="bd"><path d="M8 10.5l1.3 14.6a2.4 2.4 0 0 0 2.4 2.2h8.6a2.4 2.4 0 0 0 2.4-2.2L24 10.5"/><path d="M13.5 15v7.5M18.5 15v7.5"/></g>' +
        '</svg>';
    }

    function lock(v) {
      [$('#u436-confirm'), $('#u436-cancel')].forEach((b) => {
        if (!b) return;
        if (v) b.setAttribute('aria-disabled', 'true');
        else b.removeAttribute('aria-disabled');
      });
    }

    function finishClose(result) {
      const bd = backdrop();
      bd.classList.remove('is-open', 'is-del', 'is-gone');
      bd.setAttribute('aria-hidden', 'true');
      busy = false;
      lock(false);
      if (lastFocus && typeof lastFocus.focus === 'function') {
        try { lastFocus.focus({ preventScroll: true }); } catch {}
        lastFocus = null;
      }
      if (resolver) {
        const fn = resolver;
        resolver = null;
        fn(result);
      }
    }

    function cancel() {
      if (busy || !isOpen()) return;
      busy = true;
      lock(true);
      const bd = backdrop();
      bd.classList.add('is-gone');
      setTimeout(() => finishClose(false), rm() ? 50 : 250);
    }

    function confirmOk() {
      if (busy || !isOpen()) return;
      busy = true;
      lock(true);
      const bd = backdrop();
      bd.classList.add('is-del');
      const animMs = rm() ? 180 : 1180;
      setTimeout(() => {
        bd.classList.add('is-gone');
        setTimeout(() => finishClose(true), rm() ? 40 : 240);
      }, animMs);
    }

    function open(opts = {}) {
      mountIcon();
      lastFocus = document.activeElement;
      const bd = backdrop();
      $('#u436-title').textContent = opts.title || 'Xác nhận xóa?';
      $('#u436-desc').textContent = opts.desc || 'Hành động này không thể hoàn tác.';
      $('#u436-confirm').textContent = opts.confirmText || 'Xóa';
      $('#u436-cancel').textContent = opts.cancelText || 'Hủy';
      bd.classList.remove('is-del', 'is-gone');
      lock(false);
      busy = false;
      bd.setAttribute('aria-hidden', 'false');
      bd.classList.add('is-open');
      setTimeout(() => {
        if (isOpen()) $('#u436-cancel').focus({ preventScroll: true });
      }, 120);
      return new Promise((resolve) => { resolver = resolve; });
    }

    function isOpen() {
      const bd = backdrop();
      return !!bd && bd.classList.contains('is-open');
    }

    function bind() {
      const bd = backdrop();
      if (!bd) return;
      mountIcon();
      $('#u436-cancel').addEventListener('click', cancel);
      $('#u436-confirm').addEventListener('click', confirmOk);
      bd.addEventListener('click', (e) => { if (e.target === bd) cancel(); });
      bd.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
          const no = $('#u436-cancel');
          const ok = $('#u436-confirm');
          if (e.shiftKey && document.activeElement === no) { e.preventDefault(); ok.focus({ preventScroll: true }); }
          else if (!e.shiftKey && document.activeElement === ok) { e.preventDefault(); no.focus({ preventScroll: true }); }
        }
      });
    }

    return { bind, open, cancel, isOpen };
  })();

  async function deleteCustomSubject(id) {
    if (!isAdmin()) {
      adminModal.open();
      return false;
    }
    const merged = getCustomSubjects();
    const subj = merged.find((s) => s.id === id);
    if (!subj) return false;
    const ok = await confirmDialog.open({
      title: 'Xóa môn học này?',
      desc: `Toàn bộ câu hỏi, công thức và tiến độ trong “${subj.name}” sẽ bị xóa. Hành động này không thể hoàn tác.`,
      confirmText: 'Xóa',
      cancelText: 'Hủy'
    });
    if (!ok) return false;
    state.customSubjects = (state.customSubjects || []).filter((s) => s.id !== id);
    const inRepo = (window.CUSTOM_SUBJECTS || []).some((s) => s.id === id);
    if (inRepo) {
      if (!Array.isArray(state.deletedRepoIds)) state.deletedRepoIds = [];
      if (!state.deletedRepoIds.includes(id)) state.deletedRepoIds.push(id);
    }
    if (state.subjectProgress && state.subjectProgress[id]) {
      delete state.subjectProgress[id];
    }
    if (state.activeSubjectId === id) {
      state.activeSubjectId = BUILTIN_SUBJECT_ID;
    }
    saveState();
    applySubjectToUI();
    return true;
  }

  function renderSubjectSwitcher() {
    const list = getAllSubjects();
    const wrap = $('#subject-switcher');
    const menu = $('#subject-menu');
    const nameEl = $('#active-subject-name');
    const metaEl = $('#active-subject-meta');
    const icoEl = $('#active-subject-icon');
    const toggleBtn = $('#btn-subject-toggle');
    if (!wrap || !menu || !list.length) return;

    const current = getActiveSubject();
    state.activeSubjectId = current.id;
    const curMeta = current.meta || `${(current.lessons || []).length} bài giảng`;
    nameEl.textContent = current.name;
    if (metaEl) metaEl.textContent = curMeta;
    icoEl.innerHTML = SUBJECT_ICONS[current.icon] || SUBJECT_ICONS.book;
    icoEl.style.setProperty('--c', SUBJECT_GRADS[current.icon] || SUBJECT_GRADS.bolt);
    toggleBtn.title = `Môn học: ${current.name}`;

    const ckSvg = '<svg class="u031-ck" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 9.5l3.5 3.5L14 6"/></svg>';
    const editSvg = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M11.2 2.4a1.6 1.6 0 0 1 2.3 2.3L5.6 12.6 2.4 13.5l.9-3.2z"/></svg>';
    const delSvg = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 4.5h10M6 4.5V3h4v1.5M5 4.5l.6 8.5h4.8L11 4.5"/></svg>';

    const adminMode = isAdmin();
    menu.innerHTML =
      `<ul class="u031-opts" role="presentation">` +
        `<li class="u031-hl" role="presentation" aria-hidden="true"></li>` +
        list.map((s, i) => {
          const active = s.id === current.id;
          const metaTxt = s.meta || `${(s.lessons || []).length} bài giảng`;
          const grad = SUBJECT_GRADS[s.icon] || SUBJECT_GRADS.book;
          const ico = SUBJECT_ICONS[s.icon] || SUBJECT_ICONS.book;
          const actionsHtml = s.isCustom && adminMode
            ? `<div class="u031-acts">
                 <button type="button" class="u417-subj-act js-edit-subj" data-id="${esc(s.id)}" title="Chỉnh sửa môn">${editSvg}</button>
                 <button type="button" class="u417-subj-act is-del js-del-subj" data-id="${esc(s.id)}" title="Xóa môn">${delSvg}</button>
               </div>`
            : '';
          return `
            <li class="u031-o" id="subj-opt-${i}" role="option" aria-selected="${active}" data-idx="${i}" data-subject-id="${esc(s.id)}">
              <span class="u031-flag" style="--c:${grad}" aria-hidden="true">${ico}</span>
              <span class="u031-o-main">
                <span class="u031-o-name">${esc(s.name)}</span>
                ${metaTxt ? `<small>${esc(metaTxt)}</small>` : ''}
              </span>
              ${actionsHtml}
              ${ckSvg}
            </li>`;
        }).join('') +
      `</ul>` +
      (adminMode
        ? `<button type="button" class="u031-add" id="btn-add-subject"><span>+ Thêm môn mới</span></button>`
        : `<button type="button" class="u031-add" id="btn-admin-from-menu"><span>🔒 Mở khóa Admin để thêm môn</span></button>`);

    $$('.u031-o', menu).forEach((li, i) => {
      li.addEventListener('pointermove', () => {
        if (subjMenuActIdx !== i) {
          subjMenuActIdx = i;
          markSubjectOption();
        }
      });
      li.addEventListener('click', (e) => {
        if (e.target.closest('.u031-acts')) return;
        switchToSubject(li.dataset.subjectId, true);
      });
    });
    $$('.js-edit-subj', menu).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeSubjectMenu(false);
        subjectModal.openEdit(btn.dataset.id);
      });
    });
    $$('.js-del-subj', menu).forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        closeSubjectMenu(false);
        deleteCustomSubject(btn.dataset.id);
      });
    });

    const addBtn = $('#btn-add-subject');
    if (addBtn) {
      addBtn.addEventListener('click', () => {
        closeSubjectMenu(false);
        subjectModal.openCreate();
      });
    }
    const adminMenuBtn = $('#btn-admin-from-menu');
    if (adminMenuBtn) {
      adminMenuBtn.addEventListener('click', () => {
        closeSubjectMenu(false);
        adminModal.open();
      });
    }
    subjMenuActIdx = Math.max(0, list.findIndex((s) => s.id === current.id));
    markSubjectOption();
  }

  // ===== Subject Modal Controller (+ Thêm / Chỉnh sửa môn học) =====
  const subjectModal = (function () {
    let editingId = null;
    let draft = null;
    let selectedIcon = 'book';
    let lastFocus = null;

    const backdrop = () => $('#subject-modal-backdrop');
    const feedbackEl = () => $('#sm-feedback');

    function setFeedback(msg, kind = 'ok') {
      const el = feedbackEl();
      if (!el) return;
      if (!msg) {
        el.className = 'sm-feedback hidden';
        el.textContent = '';
        return;
      }
      el.className = `sm-feedback is-${kind}`;
      el.textContent = msg;
    }

    function parseLessonLines(raw) {
      const lines = String(raw || '')
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      return lines.map((line, i) => {
        const m = line.match(/^(bài|chương|phần|module)\s*\d+\s*[:.\-–]\s*(.+)$/i);
        if (m) {
          const codePart = line.slice(0, line.indexOf(m[2])).replace(/[:.\-–\s]+$/, '').trim();
          return { id: i + 1, code: codePart || `Bài ${i + 1}`, title: m[2].trim(), tag: 'Tự tạo' };
        }
        return { id: i + 1, code: `Bài ${i + 1}`, title: line, tag: 'Tự tạo' };
      });
    }

    function syncLessonDropdowns() {
      const parsed = parseLessonLines($('#sm-lessons').value);
      const lessons = parsed.length ? parsed : [{ id: 1, code: 'Bài 1', title: 'gõ danh sách bài ở mục 1 trước' }];
      $$('.js-sm-lesson-sel').forEach((sel) => {
        const prev = sel.value;
        sel.innerHTML = lessons.map((l) => `<option value="${l.id}">${esc(l.code)}${parsed.length ? ': ' : ' ('}${esc(l.title)}${parsed.length ? '' : ')'}</option>`).join('');
        if (lessons.some((l) => String(l.id) === prev)) sel.value = prev;
      });
    }

    function renderIconPicker() {
      const wrap = $('#sm-icon-picker');
      if (!wrap) return;
      wrap.innerHTML = Object.keys(SUBJECT_ICONS).map((k) => {
        const active = k === selectedIcon;
        return `<button type="button" class="sm-icon-btn ${active ? 'is-active' : ''}" data-icon="${k}" role="radio" aria-checked="${active}" title="${k}">${SUBJECT_ICONS[k]}</button>`;
      }).join('');
      $$('[data-icon]', wrap).forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedIcon = btn.dataset.icon;
          renderIconPicker();
        });
      });
    }

    function switchTab(tab) {
      $$('[data-sm-tab]').forEach((b) => b.classList.toggle('active', b.dataset.smTab === tab));
      $$('[data-sm-pane]').forEach((p) => p.classList.toggle('active', p.dataset.smPane === tab));
    }

    function normalizeQuestion(raw, lessonId, idx, prefix) {
      if (!raw || typeof raw !== 'object') throw new Error(`Mục #${idx + 1} không phải đối tượng JSON hợp lệ.`);
      const text = String(raw.text || '').trim();
      if (!text) throw new Error(`Câu #${idx + 1} thiếu trường "text".`);

      let type = raw.type;
      if (!type) {
        if (Array.isArray(raw.fillAnswers)) type = 'fill';
        else if (Array.isArray(raw.groups)) type = 'drag';
        else if (Array.isArray(raw.answers)) {
          type = raw.answers.filter((a) => a && a.correct).length > 1 ? 'multi' : 'single';
        }
      }
      if (!['single', 'multi', 'fill', 'drag'].includes(type)) {
        throw new Error(`Câu #${idx + 1} có "type" không hợp lệ (${type}). Hỗ trợ: single, multi, fill, drag.`);
      }

      const id = raw.id || `${prefix}_${lessonId}_${Date.now().toString(36)}_${idx}`;
      const base = {
        id,
        lesson: Number(raw.lesson) || lessonId,
        type,
        text,
        img: raw.img || null,
        explanation: raw.explanation ? String(raw.explanation) : ''
      };

      if (type === 'single' || type === 'multi') {
        if (!Array.isArray(raw.answers) || raw.answers.length < 2) {
          throw new Error(`Câu #${idx + 1} (${type}) cần ít nhất 2 lựa chọn trong "answers".`);
        }
        const answers = raw.answers.map((a) => ({
          text: String(a && a.text != null ? a.text : '').trim(),
          img: (a && a.img) || null,
          correct: !!(a && a.correct)
        }));
        if (!answers.some((a) => a.correct)) {
          throw new Error(`Câu #${idx + 1} chưa có đáp án nào đánh dấu "correct": true.`);
        }
        base.answers = answers;
      } else if (type === 'fill') {
        const fa = Array.isArray(raw.fillAnswers)
          ? raw.fillAnswers.map((x) => String(x || '').trim()).filter(Boolean)
          : (typeof raw.fillAnswers === 'string' && raw.fillAnswers.trim() ? [raw.fillAnswers.trim()] : []);
        if (!fa.length) throw new Error(`Câu #${idx + 1} (fill) thiếu "fillAnswers".`);
        base.fillAnswers = fa;
      } else if (type === 'drag') {
        if (!Array.isArray(raw.groups) || !raw.groups.length) {
          throw new Error(`Câu #${idx + 1} (drag) thiếu mảng "groups".`);
        }
        base.groups = raw.groups.map((g, gi) => {
          const zone = String(g && g.zone ? g.zone : '').trim();
          const items = Array.isArray(g && g.items)
            ? g.items.map((x) => String(x || '').trim()).filter(Boolean)
            : (g && g.items ? [String(g.items).trim()] : []);
          if (!zone || !items.length) throw new Error(`Câu #${idx + 1} nhóm #${gi + 1} thiếu "zone" hoặc "items".`);
          return { zone, items };
        });
        base.decoys = Array.isArray(raw.decoys) ? raw.decoys.map((d) => String(d || '').trim()).filter(Boolean) : [];
      }
      return base;
    }

    function normalizeCalcProblem(raw, lessonId, idx) {
      if (!raw || typeof raw !== 'object') throw new Error(`Bài #${idx + 1} không phải đối tượng JSON hợp lệ.`);
      const title = String(raw.title || '').trim();
      const prompt = String(raw.prompt || '').trim();
      if (!title || !prompt) throw new Error(`Bài #${idx + 1} thiếu "title" hoặc "prompt".`);
      if (!Array.isArray(raw.parts) || !raw.parts.length) throw new Error(`Bài #${idx + 1} thiếu mảng "parts".`);
      const parts = raw.parts.map((pt, pi) => {
        const answer = Number(pt && pt.answer);
        if (Number.isNaN(answer)) throw new Error(`Bài #${idx + 1} ý #${pi + 1} có "answer" không phải số.`);
        const tol = pt && pt.tol != null && !Number.isNaN(Number(pt.tol)) ? Number(pt.tol) : Math.max(0.05, Math.abs(answer) * 0.02);
        return {
          label: String(pt.label || `Ý ${pi + 1}`),
          unit: String(pt.unit || ''),
          answer,
          tol
        };
      });
      return {
        id: raw.id || `calc_${lessonId}_${Date.now().toString(36)}_${idx}`,
        lesson: Number(raw.lesson) || lessonId,
        source: String(raw.source || 'Tự soạn'),
        difficulty: String(raw.difficulty || 'Trung bình'),
        title,
        prompt,
        hint: String(raw.hint || ''),
        parts,
        steps: Array.isArray(raw.steps) ? raw.steps.map((s) => String(s)) : []
      };
    }

    function extractJsonArray(rawText) {
      const parsed = JSON.parse(rawText);
      if (Array.isArray(parsed)) return parsed;
      if (parsed && Array.isArray(parsed.questions)) return parsed.questions;
      if (parsed && Array.isArray(parsed.problems)) return parsed.problems;
      throw new Error('JSON phải là một mảng [...] (hoặc đối tượng có mảng "questions" / "problems").');
    }

    function renderDraftLists() {
      const fTotal = draft.formulas.reduce((s, sec) => s + (sec.cards || []).length, 0);
      $('#sm-cnt-theory').textContent = draft.theory.length;
      $('#sm-cnt-extra').textContent = draft.extra.length;
      $('#sm-cnt-formulas').textContent = fTotal;
      $('#sm-cnt-calc').textContent = draft.pdfProblems.length;

      const renderGrouped = (arr, listEl, kindLabel, onRemoveLesson) => {
        const map = new Map();
        arr.forEach((item) => {
          const lid = Number(item.lesson) || 1;
          map.set(lid, (map.get(lid) || 0) + 1);
        });
        if (!map.size) {
          listEl.innerHTML = `<div class="muted" style="font-size:12px;">Chưa nạp dữ liệu nào.</div>`;
          return;
        }
        listEl.innerHTML = Array.from(map.entries())
          .sort((a, b) => a[0] - b[0])
          .map(([lid, cnt]) => `
            <div class="sm-pack-item">
              <span class="sm-pack-item-txt"><strong>Bài ${lid}</strong>: ${cnt} ${kindLabel}</span>
              <button type="button" class="sm-pack-del" data-del-lesson="${lid}">Xóa</button>
            </div>`).join('');
        $$('[data-del-lesson]', listEl).forEach((btn) => {
          btn.addEventListener('click', () => {
            onRemoveLesson(Number(btn.dataset.delLesson));
            renderDraftLists();
          });
        });
      };

      renderGrouped(draft.theory, $('#sm-list-theory'), 'câu lý thuyết', (lid) => {
        draft.theory = draft.theory.filter((q) => Number(q.lesson) !== lid);
      });
      renderGrouped(draft.extra, $('#sm-list-extra'), 'câu hỏi thêm', (lid) => {
        draft.extra = draft.extra.filter((q) => Number(q.lesson) !== lid);
      });
      renderGrouped(draft.pdfProblems, $('#sm-list-calc'), 'bài tính toán', (lid) => {
        draft.pdfProblems = draft.pdfProblems.filter((p) => Number(p.lesson) !== lid);
      });

      const fList = $('#sm-list-formulas');
      const flatCards = [];
      draft.formulas.forEach((sec) => {
        (sec.cards || []).forEach((c) => flatCards.push({ lesson: sec.lesson, card: c }));
      });
      if (!flatCards.length) {
        fList.innerHTML = `<div class="muted" style="font-size:12px;">Chưa thêm thẻ công thức nào.</div>`;
      } else {
        fList.innerHTML = flatCards.map(({ lesson, card }) => `
          <div class="sm-pack-item">
            <span class="sm-pack-item-txt"><strong>Bài ${lesson}</strong> · ${esc(card.name)} — <code>${esc(card.eq)}</code></span>
            <button type="button" class="sm-pack-del" data-del-fid="${esc(card.id)}" data-del-fl="${lesson}">Xóa</button>
          </div>`).join('');
        $$('[data-del-fid]', fList).forEach((btn) => {
          btn.addEventListener('click', () => {
            const fid = btn.dataset.delFid;
            const lid = Number(btn.dataset.delFl);
            const sec = draft.formulas.find((s) => s.lesson === lid);
            if (sec) sec.cards = (sec.cards || []).filter((c) => c.id !== fid);
            draft.formulas = draft.formulas.filter((s) => (s.cards || []).length > 0);
            renderDraftLists();
          });
        });
      }
    }

    function readFileToTextarea(fileInputId, textareaId) {
      const inp = $(fileInputId);
      if (!inp) return;
      inp.addEventListener('change', () => {
        const file = inp.files && inp.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          $(textareaId).value = String(reader.result || '');
          setFeedback(`Đã đọc file "${file.name}". Bấm nút Nạp để thêm vào môn.`, 'ok');
        };
        reader.onerror = () => setFeedback(`Không đọc được file "${file.name}".`, 'err');
        reader.readAsText(file, 'utf-8');
      });
    }

    function importQuestions(bucketKey, lessonSelId, textareaId, prefix, label) {
      const raw = $(textareaId).value.trim();
      if (!raw) {
        setFeedback(`Hãy chọn file .json hoặc dán nội dung JSON cho ${label}.`, 'err');
        return;
      }
      try {
        const arr = extractJsonArray(raw);
        if (!arr.length) throw new Error('Mảng JSON đang trống.');
        const lessonId = Number($(lessonSelId).value) || 1;
        const normalized = arr.map((item, i) => normalizeQuestion(item, lessonId, i, prefix));
        draft[bucketKey] = draft[bucketKey].concat(normalized);
        $(textareaId).value = '';
        renderDraftLists();
        setFeedback(`Đã nạp ${normalized.length} câu ${label} vào Bài ${lessonId}.`, 'ok');
      } catch (err) {
        setFeedback(`Lỗi JSON ${label}: ${err.message}`, 'err');
      }
    }

    function importCalc() {
      const raw = $('#sm-calc-json').value.trim();
      if (!raw) {
        setFeedback('Hãy chọn file .json hoặc dán nội dung JSON bài tập tính toán.', 'err');
        return;
      }
      try {
        const arr = extractJsonArray(raw);
        if (!arr.length) throw new Error('Mảng JSON đang trống.');
        const lessonId = Number($('#sm-calc-lesson').value) || 1;
        const normalized = arr.map((item, i) => normalizeCalcProblem(item, lessonId, i));
        draft.pdfProblems = draft.pdfProblems.concat(normalized);
        $('#sm-calc-json').value = '';
        renderDraftLists();
        setFeedback(`Đã nạp ${normalized.length} bài tính toán vào Bài ${lessonId}.`, 'ok');
      } catch (err) {
        setFeedback(`Lỗi JSON bài tính toán: ${err.message}`, 'err');
      }
    }

    function addFormulaCard() {
      const lesson = Number($('#sm-f-lesson').value) || 1;
      const name = $('#sm-f-name').value.trim();
      const eq = $('#sm-f-eq').value.trim();
      const desc = $('#sm-f-desc').value.trim();
      const note = $('#sm-f-note').value.trim();
      if (!name || !eq) {
        setFeedback('Vui lòng nhập Tên công thức và Biểu thức.', 'err');
        return;
      }
      const parsedLessons = parseLessonLines($('#sm-lessons').value);
      const lObj = parsedLessons.find((l) => l.id === lesson);
      let sec = draft.formulas.find((s) => s.lesson === lesson);
      if (!sec) {
        sec = {
          lesson,
          title: lObj ? `${lObj.code}: ${lObj.title}` : `Bài ${lesson}`,
          summary: '',
          cards: []
        };
        draft.formulas.push(sec);
        draft.formulas.sort((a, b) => a.lesson - b.lesson);
      }
      sec.cards.push({
        id: `f_${lesson}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
        name,
        eq,
        desc,
        vars: [],
        note,
        tags: []
      });
      $('#sm-f-name').value = '';
      $('#sm-f-eq').value = '';
      $('#sm-f-desc').value = '';
      $('#sm-f-note').value = '';
      renderDraftLists();
      setFeedback(`Đã thêm thẻ công thức "${name}" vào Bài ${lesson}.`, 'ok');
    }

    function save() {
      const name = $('#sm-name').value.trim();
      const short = $('#sm-short').value.trim() || name.split(/\s+/).map((w) => w[0] || '').join('').toUpperCase().slice(0, 6);
      const subtitle = $('#sm-subtitle').value.trim();
      const lessons = parseLessonLines($('#sm-lessons').value);

      if (!name) {
        setFeedback('Vui lòng nhập Tên môn học.', 'err');
        $('#sm-name').focus();
        return;
      }
      if (!lessons.length) {
        setFeedback('Vui lòng nhập ít nhất 1 dòng trong Danh sách bài / chương.', 'err');
        $('#sm-lessons').focus();
        return;
      }

      // Cập nhật tiêu đề section công thức khớp tên bài mới nhất
      draft.formulas.forEach((sec) => {
        const lObj = lessons.find((l) => l.id === sec.lesson);
        if (lObj) sec.title = `${lObj.code}: ${lObj.title}`;
      });

      const subjId = editingId || `custom_${slugify(name)}_${Date.now().toString(36)}`;
      const record = {
        id: subjId,
        name,
        short,
        icon: selectedIcon,
        subtitle,
        meta: `${lessons.length} bài giảng`,
        ready: true,
        isCustom: true,
        lessons,
        formulas: draft.formulas,
        theory: draft.theory,
        extra: draft.extra,
        pdfProblems: draft.pdfProblems,
        generators: []
      };

      if (editingId) {
        const idx = state.customSubjects.findIndex((s) => s.id === editingId);
        if (idx >= 0) state.customSubjects[idx] = record;
        else state.customSubjects.push(record);
      } else {
        state.customSubjects.push(record);
      }

      state.activeSubjectId = subjId;
      saveState();
      close();
      applySubjectToUI();
    }

    function openModal(subj) {
      lastFocus = document.activeElement;
      editingId = subj ? subj.id : null;
      selectedIcon = (subj && subj.icon && SUBJECT_ICONS[subj.icon]) ? subj.icon : 'book';
      draft = {
        theory: subj ? JSON.parse(JSON.stringify(subj.theory || [])) : [],
        extra: subj ? JSON.parse(JSON.stringify(subj.extra || [])) : [],
        formulas: subj ? JSON.parse(JSON.stringify(subj.formulas || [])) : [],
        pdfProblems: subj ? JSON.parse(JSON.stringify(subj.pdfProblems || [])) : []
      };

      $('#subject-modal-title').textContent = editingId ? 'Chỉnh sửa môn học' : 'Thêm môn học mới';
      $('#sm-name').value = subj ? subj.name : '';
      $('#sm-short').value = subj ? (subj.short || '') : '';
      $('#sm-subtitle').value = subj ? (subj.subtitle || '') : '';
      $('#sm-lessons').value = subj ? (subj.lessons || []).map((l) => l.title).join('\n') : '';
      $('#sm-theory-json').value = '';
      $('#sm-extra-json').value = '';
      $('#sm-calc-json').value = '';
      $('#sm-f-name').value = '';
      $('#sm-f-eq').value = '';
      $('#sm-f-desc').value = '';
      $('#sm-f-note').value = '';
      $('#btn-sm-delete').classList.toggle('hidden', !editingId);

      setFeedback('');
      renderIconPicker();
      syncLessonDropdowns();
      renderDraftLists();
      switchTab('theory');
      const bd = backdrop();
      const body = $('.subj-modal-body', bd);
      if (body) body.scrollTop = 0;
      bd.setAttribute('aria-hidden', 'false');
      bd.classList.add('is-open');
      setTimeout(() => {
        if (isOpen()) $('#sm-name').focus({ preventScroll: true });
      }, 140);
    }

    function close() {
      const bd = backdrop();
      if (!bd) return;
      bd.classList.remove('is-open');
      bd.setAttribute('aria-hidden', 'true');
      editingId = null;
      if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus({ preventScroll: true });
        lastFocus = null;
      }
    }

    function isOpen() {
      const bd = backdrop();
      return !!bd && bd.classList.contains('is-open');
    }

    function bind() {
      const bd = backdrop();
      if (!bd) return;
      $('#btn-subj-modal-close').addEventListener('click', close);
      $('#btn-sm-cancel').addEventListener('click', close);
      bd.addEventListener('click', (e) => {
        if (e.target === bd) close();
      });
      $('#sm-lessons').addEventListener('input', syncLessonDropdowns);
      $$('[data-sm-tab]').forEach((btn) => {
        btn.addEventListener('click', () => switchTab(btn.dataset.smTab));
      });
      readFileToTextarea('#sm-theory-file', '#sm-theory-json');
      readFileToTextarea('#sm-extra-file', '#sm-extra-json');
      readFileToTextarea('#sm-calc-file', '#sm-calc-json');
      $('#btn-sm-import-theory').addEventListener('click', () => importQuestions('theory', '#sm-theory-lesson', '#sm-theory-json', 'th', 'lý thuyết'));
      $('#btn-sm-import-extra').addEventListener('click', () => importQuestions('extra', '#sm-extra-lesson', '#sm-extra-json', 'ex', 'câu hỏi thêm'));
      $('#btn-sm-import-calc').addEventListener('click', importCalc);
      $('#btn-sm-add-formula').addEventListener('click', addFormulaCard);
      $('#btn-sm-save').addEventListener('click', save);
      $('#btn-sm-delete').addEventListener('click', async () => {
        if (editingId && await deleteCustomSubject(editingId)) close();
      });
    }

    return {
      bind,
      openCreate: () => {
        if (!isAdmin()) { adminModal.open(); return; }
        openModal(null);
      },
      openEdit: (id) => {
        if (!isAdmin()) { adminModal.open(); return; }
        const subj = getCustomSubjects().find((s) => s.id === id);
        if (subj) openModal(subj);
      },
      close,
      isOpen
    };
  })();

  // ===== Admin Modal Controller =====
  const adminModal = (function () {
    let lastFocus = null;
    const backdrop = () => $('#admin-modal-backdrop');

    function showGhFeedback(msg, kind = 'ok') {
      const el = $('#gh-feedback');
      if (!el) return;
      if (!msg) { el.className = 'sm-feedback hidden'; el.textContent = ''; return; }
      el.className = `sm-feedback is-${kind}`;
      el.textContent = msg;
    }

    function syncGhUI() {
      const cfg = loadGhConfig();
      const repoEl = $('#gh-repo');
      const brEl = $('#gh-branch');
      const pathEl = $('#gh-path');
      const tokEl = $('#gh-token');
      const badge = $('#gh-sync-badge');
      if (repoEl) repoEl.value = cfg.repo;
      if (brEl) brEl.value = cfg.branch;
      if (pathEl) pathEl.value = cfg.path;
      if (tokEl) tokEl.value = cfg.token;
      if (badge) {
        const dirty = hasUnsyncedSubjectChanges();
        badge.textContent = dirty ? 'Có thay đổi chưa đẩy' : 'Đã đồng bộ';
        badge.classList.toggle('is-dirty', dirty);
        badge.classList.toggle('is-synced', !dirty);
      }
    }

    function renderCustomList() {
      const box = $('#admin-custom-list');
      if (!box) return;
      const list = getCustomSubjects();
      if (!list.length) {
        box.innerHTML = `<div class="muted" style="font-size:12.5px;">Chưa có môn học tự tạo nào.</div>`;
        syncGhUI();
        return;
      }
      box.innerHTML = list.map((s) => `
        <div class="sm-pack-item">
          <span class="sm-pack-item-txt"><strong>${esc(s.name)}</strong> · ${esc(s.meta || `${(s.lessons || []).length} bài`)}</span>
          <span style="display:flex;gap:4px;flex:none;">
            <button type="button" class="btn btn-ghost btn-sm js-adm-edit" data-id="${esc(s.id)}" style="padding:3px 8px;font-size:12px;">Sửa</button>
            <button type="button" class="sm-pack-del js-adm-del" data-id="${esc(s.id)}">Xóa</button>
          </span>
        </div>`).join('');
      $$('.js-adm-edit', box).forEach((btn) => {
        btn.addEventListener('click', () => {
          close();
          subjectModal.openEdit(btn.dataset.id);
        });
      });
      $$('.js-adm-del', box).forEach((btn) => {
        btn.addEventListener('click', async () => {
          if (await deleteCustomSubject(btn.dataset.id)) renderCustomList();
        });
      });
      syncGhUI();
    }

    let loginBusy = false;
    function resetLoginPill() {
      loginBusy = false;
      const wrap = $('#admin-u427');
      const fm = $('#admin-login-form');
      const go = $('#btn-admin-login');
      const inp = $('#admin-pw-input');
      const ms = $('#admin-login-err');
      if (wrap) wrap.classList.remove('is-done', 'is-fly');
      if (fm) fm.classList.remove('is-bad');
      if (go) { go.removeAttribute('aria-busy'); go.disabled = false; }
      if (inp) { inp.readOnly = false; inp.value = ''; inp.removeAttribute('aria-invalid'); inp.type = 'password'; }
      if (ms) { ms.textContent = ''; ms.classList.remove('is-on', 'is-ok'); }
    }

    function setLoginMsg(text, bad) {
      const fm = $('#admin-login-form');
      const inp = $('#admin-pw-input');
      const ms = $('#admin-login-err');
      if (!ms || !fm || !inp) return;
      ms.textContent = text || '';
      ms.classList.toggle('is-on', !!text);
      ms.classList.toggle('is-ok', !!text && !bad);
      if (bad) {
        inp.setAttribute('aria-invalid', 'true');
        fm.classList.remove('is-bad');
        void fm.offsetWidth;
        fm.classList.add('is-bad');
      } else {
        inp.removeAttribute('aria-invalid');
        fm.classList.remove('is-bad');
      }
    }

    function syncPane() {
      const unlocked = isAdmin();
      $('#admin-login-pane').classList.toggle('hidden', unlocked);
      $('#admin-panel-pane').classList.toggle('hidden', !unlocked);
      $('#admin-modal-sub').textContent = unlocked
        ? 'Bạn đang có quyền thêm, sửa và xóa môn học.'
        : 'Nhập mật khẩu để thêm, sửa hoặc xóa môn học.';
      if (unlocked) {
        renderCustomList();
      } else {
        resetLoginPill();
      }
    }

    function showPwFeedback(msg, kind = 'ok') {
      const el = $('#admin-pw-feedback');
      if (!el) return;
      el.className = `sm-feedback is-${kind}`;
      el.textContent = msg;
    }

    function tryLogin() {
      if (loginBusy) return;
      const inp = $('#admin-pw-input');
      const go = $('#btn-admin-login');
      const wrap = $('#admin-u427');
      const val = inp.value;
      if (!val) {
        setLoginMsg('Vui lòng nhập mật khẩu Admin.', true);
        inp.focus();
        return;
      }
      setLoginMsg('', false);
      loginBusy = true;
      go.setAttribute('aria-busy', 'true');
      go.disabled = true;
      const rm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setTimeout(() => {
        go.removeAttribute('aria-busy');
        if (sha256Hex(val) === getAdminHash()) {
          inp.readOnly = true;
          wrap.classList.add('is-done', 'is-fly');
          setLoginMsg('Xác thực thành công!', false);
          setTimeout(() => {
            loginBusy = false;
            go.disabled = false;
            setAdminSession(true);
            syncPane();
          }, rm ? 120 : 900);
        } else {
          loginBusy = false;
          go.disabled = false;
          setLoginMsg('Mật khẩu không đúng. Vui lòng thử lại.', true);
          inp.focus();
          inp.select();
        }
      }, rm ? 80 : 380);
    }

    function open() {
      lastFocus = document.activeElement;
      const pwFb = $('#admin-pw-feedback');
      if (pwFb) pwFb.className = 'sm-feedback hidden';
      syncPane();
      const bd = backdrop();
      bd.setAttribute('aria-hidden', 'false');
      bd.classList.add('is-open');
      if (!isAdmin()) {
        setTimeout(() => {
          if (isOpen()) $('#admin-pw-input').focus({ preventScroll: true });
        }, 140);
      }
    }

    function close() {
      const bd = backdrop();
      if (!bd) return;
      bd.classList.remove('is-open');
      bd.setAttribute('aria-hidden', 'true');
      if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus({ preventScroll: true });
        lastFocus = null;
      }
    }

    function isOpen() {
      const bd = backdrop();
      return !!bd && bd.classList.contains('is-open');
    }

    function bind() {
      const bd = backdrop();
      if (!bd) return;
      $('#btn-admin-modal-close').addEventListener('click', close);
      $('#btn-admin-done').addEventListener('click', close);
      bd.addEventListener('click', (e) => { if (e.target === bd) close(); });
      $('#admin-login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        tryLogin();
      });
      $('#admin-pw-input').addEventListener('input', () => {
        if ($('#admin-pw-input').getAttribute('aria-invalid')) setLoginMsg('', false);
      });
      $('#btn-admin-pw-eye').addEventListener('click', () => {
        const inp = $('#admin-pw-input');
        inp.type = inp.type === 'password' ? 'text' : 'password';
        inp.focus();
      });
      $('#btn-admin-add-subj').addEventListener('click', () => {
        close();
        subjectModal.openCreate();
      });
      $('#btn-admin-logout').addEventListener('click', () => {
        setAdminSession(false);
        syncPane();
      });
      $('#btn-admin-pw-save').addEventListener('click', () => {
        const oldPw = $('#admin-pw-old').value;
        const newPw = $('#admin-pw-new').value;
        const confirmPw = $('#admin-pw-confirm').value;
        if (sha256Hex(oldPw) !== getAdminHash()) {
          showPwFeedback('Mật khẩu hiện tại không đúng.', 'err');
          return;
        }
        if (newPw.length < 4) {
          showPwFeedback('Mật khẩu mới cần ít nhất 4 ký tự.', 'err');
          return;
        }
        if (newPw !== confirmPw) {
          showPwFeedback('Mật khẩu nhập lại chưa khớp.', 'err');
          return;
        }
        try {
          localStorage.setItem(ADMIN_HASH_KEY, sha256Hex(newPw));
          $('#admin-pw-old').value = '';
          $('#admin-pw-new').value = '';
          $('#admin-pw-confirm').value = '';
          showPwFeedback('Đã đổi mật khẩu Admin (lưu trên trình duyệt máy này).', 'ok');
        } catch {
          showPwFeedback('Không lưu được mật khẩu mới.', 'err');
        }
      });
      $('#btn-admin-pw-reset').addEventListener('click', async () => {
        const ok = await confirmDialog.open({
          title: 'Khôi phục mật khẩu?',
          desc: 'Mật khẩu Admin trên máy này sẽ quay về mật khẩu mặc định đã cài sẵn.',
          confirmText: 'Khôi phục',
          cancelText: 'Hủy'
        });
        if (!ok) return;
        try { localStorage.removeItem(ADMIN_HASH_KEY); } catch {}
        showPwFeedback('Đã khôi phục về mật khẩu Admin mặc định.', 'ok');
      });

      // GitHub Sync handlers
      $('#btn-gh-token-eye').addEventListener('click', () => {
        const inp = $('#gh-token');
        inp.type = inp.type === 'password' ? 'text' : 'password';
        inp.focus();
      });
      $('#btn-gh-save-cfg').addEventListener('click', () => {
        const cfg = {
          repo: $('#gh-repo').value.trim() || DEFAULT_GH_CFG.repo,
          branch: $('#gh-branch').value.trim() || DEFAULT_GH_CFG.branch,
          path: $('#gh-path').value.trim().replace(/^\/+/, '') || DEFAULT_GH_CFG.path,
          token: $('#gh-token').value.trim()
        };
        if (!/^[^/\s]+\/[^/\s]+$/.test(cfg.repo)) {
          showGhFeedback('Tên repo chưa đúng dạng owner/tên-repo.', 'err');
          return;
        }
        saveGhConfig(cfg);
        showGhFeedback('Đã lưu cấu hình GitHub trên trình duyệt máy này.', 'ok');
      });
      $('#btn-gh-clear-token').addEventListener('click', () => {
        const cfg = loadGhConfig();
        cfg.token = '';
        saveGhConfig(cfg);
        $('#gh-token').value = '';
        showGhFeedback('Đã xóa GitHub Token khỏi máy này.', 'ok');
      });
      $('#btn-gh-download').addEventListener('click', () => {
        downloadCustomSubjectsFile();
        showGhFeedback('Đã tải file custom_subjects.js dự phòng.', 'ok');
      });
      $('#btn-gh-push').addEventListener('click', async () => {
        const btn = $('#btn-gh-push');
        btn.disabled = true;
        btn.textContent = 'Đang đẩy...';
        showGhFeedback('Đang gửi dữ liệu lên GitHub...', 'ok');
        try {
          const count = await pushCustomSubjectsToGitHub();
          renderCustomList();
          showGhFeedback(`Đã đẩy ${count} môn học lên GitHub! Cloudflare Pages sẽ tự cập nhật sau ~15–20 giây.`, 'ok');
        } catch (err) {
          showGhFeedback(err.message || 'Đẩy lên GitHub thất bại.', 'err');
          if (!loadGhConfig().token) {
            const det = $('#gh-config-details');
            if (det) det.open = true;
          }
        } finally {
          btn.disabled = false;
          btn.textContent = 'Đẩy lên GitHub';
        }
      });
    }

    return { bind, open, close, isOpen };
  })();

  // ===== Init =====
  function init() {
    applyTheme();
    applySidebarRail();
    subjectModal.bind();
    adminModal.bind();
    confirmDialog.bind();
    updateAdminNavState();
    renderSubjectSwitcher();
    renderActiveSubjectChrome();
    populateLessonSelects();
    updateBadges();
    renderHome();
    renderFormulas();
    theoryQuiz.bind();
    extraQuiz.bind();
    renderCalcList();
    slideSidebarPill(true);

    const subjToggle = $('#btn-subject-toggle');
    const subjMenu = $('#subject-menu');
    const subjWrap = $('#subject-switcher');
    if (subjToggle && subjMenu && subjWrap) {
      subjToggle.addEventListener('click', () => {
        if (isSubjectMenuOpen()) closeSubjectMenu(true);
        else openSubjectMenu();
      });
      subjToggle.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          openSubjectMenu();
        }
      });
      subjMenu.addEventListener('keydown', (e) => {
        const list = getAllSubjects();
        if (!list.length) return;
        if (e.key === 'ArrowDown') { e.preventDefault(); subjMenuActIdx = Math.min(list.length - 1, subjMenuActIdx + 1); markSubjectOption(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); subjMenuActIdx = Math.max(0, subjMenuActIdx - 1); markSubjectOption(); }
        else if (e.key === 'Home') { e.preventDefault(); subjMenuActIdx = 0; markSubjectOption(); }
        else if (e.key === 'End') { e.preventDefault(); subjMenuActIdx = list.length - 1; markSubjectOption(); }
        else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); const pick = list[subjMenuActIdx]; if (pick) switchToSubject(pick.id, true); }
        else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeSubjectMenu(true); }
        else if (e.key === 'Tab') { closeSubjectMenu(false); }
        else if (e.key.length === 1) {
          subjMenuTyped += e.key.toLowerCase();
          clearTimeout(subjMenuTypeTimer);
          subjMenuTypeTimer = setTimeout(() => { subjMenuTyped = ''; }, 600);
          const hit = list.findIndex((s) => normText(s.name).indexOf(normText(subjMenuTyped)) === 0);
          if (hit >= 0) { subjMenuActIdx = hit; markSubjectOption(); }
        }
      });
      subjMenu.addEventListener('blur', () => {
        setTimeout(() => {
          if (!subjWrap.contains(document.activeElement)) closeSubjectMenu(false);
        }, 0);
      });
      document.addEventListener('pointerdown', (e) => {
        if (isSubjectMenuOpen() && !subjWrap.contains(e.target)) closeSubjectMenu(false);
      });
    }

    const navItems = $$('.u417-it');
    navItems.forEach((a, i) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        switchView(a.dataset.view);
      });
      a.addEventListener('keydown', (e) => {
        const to = e.key === 'ArrowDown' ? i + 1 : e.key === 'ArrowUp' ? i - 1 : null;
        if (to === null || !navItems[to]) return;
        e.preventDefault();
        navItems[to].focus();
      });
    });
    $('#btn-sidebar-toggle').addEventListener('click', toggleSidebarRail);
    const adminOpenBtn = $('#btn-admin-open');
    if (adminOpenBtn) adminOpenBtn.addEventListener('click', () => {
      closeMobileDrawer();
      adminModal.open();
    });
    $$('[data-goto]').forEach((btn) => btn.addEventListener('click', () => switchView(btn.dataset.goto)));
    $$('.js-theme-switch').forEach((sw) => sw.addEventListener('click', toggleTheme));
    $('#btn-menu-mobile').addEventListener('click', () => {
      const open = $('#sidebar-slot').classList.toggle('open');
      $('#sidebar-backdrop').classList.toggle('open', open);
    });
    $('#sidebar-backdrop').addEventListener('click', closeMobileDrawer);
    window.addEventListener('resize', () => slideSidebarPill(true));

    // Phím Esc: đóng hộp xác nhận / modal thêm môn / Admin / dropdown chọn môn trước, rồi thoát màn làm bài / trang con về Tổng quan
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      if (confirmDialog.isOpen()) {
        confirmDialog.cancel();
        return;
      }
      if (subjectModal.isOpen()) {
        subjectModal.close();
        return;
      }
      if (adminModal.isOpen()) {
        adminModal.close();
        return;
      }
      if (isSubjectMenuOpen()) {
        closeSubjectMenu(true);
        return;
      }
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if ($('#sidebar-slot').classList.contains('open')) {
        closeMobileDrawer();
        return;
      }
      if (activeView === 'theory' && !$('#theory-runner').classList.contains('hidden')) {
        theoryQuiz.showSetup();
        theoryQuiz.updateAvailable();
        return;
      }
      if (activeView === 'extra' && !$('#extra-runner').classList.contains('hidden')) {
        extraQuiz.showSetup();
        extraQuiz.updateAvailable();
        return;
      }
      if (activeView !== 'home') {
        switchView('home');
      }
    });

    $('#btn-reset-progress').addEventListener('click', async () => {
      const subj = getActiveSubject();
      const ok = await confirmDialog.open({
        title: 'Đặt lại tiến độ?',
        desc: `Toàn bộ công thức đánh dấu, câu đúng/sai và bài tính toán của môn “${subj.name}” sẽ bị xóa.`,
        confirmText: 'Đặt lại',
        cancelText: 'Hủy'
      });
      if (!ok) return;
      if (isBuiltinSubject(subj.id)) {
        Object.assign(state, emptyProgress());
      } else {
        state.subjectProgress[subj.id] = emptyProgress();
      }
      saveState();
      renderFormulas();
      theoryQuiz.updateAvailable();
      extraQuiz.updateAvailable();
      renderCalcList();
    });

    // Formulas events
    $('#formula-search').addEventListener('input', renderFormulas);
    $('#formula-lesson-filter').addEventListener('change', renderFormulas);
    $('#formula-only-starred').addEventListener('change', renderFormulas);

    // Calc events
    $$('[data-calc-tab]').forEach((btn) => btn.addEventListener('click', () => setCalcTab(btn.dataset.calcTab)));
    $('#calc-lesson-filter').addEventListener('change', renderCalcList);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
