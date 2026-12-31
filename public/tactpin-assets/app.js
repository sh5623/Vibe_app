'use strict';
(() => {
  const words = {
    en: {
      headlineB: 'Many agents. <br><i>One way to work.</i>',
      subB: 'Keep your agents up to date with one local note.',
      miniRule: 'Next steps first',
      example: 'See an example',
      get: 'Get Tactpin',
      slideA: 'Different tools.',
      slideB: 'One shared rule.',
      keep: 'Your conversations stay separate.',
      rule: 'Put next steps first.',
      demoTitle: 'Edit once.',
      demoEnd: 'Switch agents.',
      demoCopy: 'Change the picnic time in a shared note. See how Friday’s writer uses the new time and your rule about next steps.',
      monday: 'Monday',
      friday: 'Friday',
      feedback: 'You told Claude Code',
      firstMeeting: 'The team picnic is Saturday at 10 AM.',
      firstAction: 'Mia will find a park.',
      talk: 'Discussion',
      next: 'Next steps',
      secondMeeting: 'We chose Riverside Park for the picnic.',
      secondAction: 'Sam will send the invite for Saturday at {time}.',
      which: 'Friday’s writer',
      bot: 'Team bot',
      before: 'Without the rule',
      after: 'Use my rule',
      pass: 'Next steps came first.',
      baseline: 'The discussion comes first.',
      sim: 'Interactive example · No model calls',
      shared: 'Approved for meeting notes',
      copy: 'Copy request',
      startTitle: 'Take it to<br>your agent.',
      launch: 'Try it with your agent',
      startSub: 'Start with one tool. In v0.8.0 you can share a single part of a note and keep it current across agents.',
      s1: 'Add the complete Tactpin skill in an app that runs local skills, or use the plugin with Claude Code or Codex CLI. Choose a folder and review the setup before applying it.',
      s2: 'Use one launcher across registered profiles. Tactpin checks the active profile and checkout. A hook conflict in one project leaves other projects running.',
      s3: 'Use a local stdio MCP client. A project hook limits access to the current checkout’s work. For a client outside the project, register a separate connection for just that work.',
      faq: 'What gets shared?',
      fa: 'Choose the rules, excerpts and live blocks each job can read. Edits inside a live block reach the next request. Already open chats need to read the note again.',
      where: 'Where are my notes?',
      wa: 'Open ~/Tactpin/Start.md in your editor or open the folder in Obsidian or Orca. Include the hidden .tactpin ledger in your backup.',
      check: 'What can it check?',
      ca: 'A task guide puts prerequisites first and links to evidence. Tactpin can check heading order or required phrases. Check the facts separately.',
      boxTitle: 'Give this to your agent.',
      desc: 'Give this to an agent that can use local files. Check the plan before installing or upgrading.',
      qr: 'Get Tactpin v0.8.0 from https://github.com/sh5623/tactpin and follow INSTALL.md. Check for an existing setup first. Start with meeting notes. Show me the plan before changing files or connecting this agent.',
      copied: 'Copied. Paste it into your agent.',
      manual: 'Text selected. Use your device’s Copy command.',
      download: 'Download the plugin',
      skill: 'Download the skill',
      mac: 'Local engine · Node.js 20+ · macOS or Linux',
      close: 'Close',
      play: 'Play motion',
      pause: 'Pause motion',
      ways: 'Ways to connect',
      home: 'Home',
      proof: 'Compare the notes',
      lang: 'Language',
      week: 'Only the picnic time is live. The rest of the note stays private.',
      intro: 'See it in action',
      how: 'How it works',
      one: 'Apps, skills and plugins',
      two: 'Agents and bots in Orca',
      three: 'Connect through MCP',
      help: 'Setup guide',
      place: 'Picnic time',
      early: '10 AM',
      late: '2 PM',
      upgrade: 'Already using 0.6 or 0.7?',
      upcopy: 'Back up the whole folder, including .tactpin. Preview an upgrade to a separate folder. Confirming on the original device changes its active registration. Review the copy and reconnect your tools.',
      upguide: 'Upgrade guide',
      blocks: 'Live notes',
      routes: 'Profile setup',
      guides: 'Task guides',
      concurrent: 'Can two agents save notes at once?',
      memos: 'Each observation gets its own file. If a save is interrupted, your agent can retry with the same request ID to avoid creating a second copy.',
      capture: 'Memo guide',
    },
    ko: {
      headlineB: '여러 AI가 <br><i>한 흐름으로.</i>',
      subB: '노트 한 곳을 고치면 다음 AI가 읽어요.',
      miniRule: '할 일부터 쓰기',
      example: '예시 보기',
      get: '설치하기',
      slideA: '서로 다른 도구가',
      slideB: '한 줄로 이어집니다.',
      keep: '각자 나눈 대화는 합치지 않습니다.',
      rule: '할 일을 맨 위에 써 줘.',
      demoTitle: '한 번 고치고,',
      demoEnd: 'AI를 바꿔 보세요.',
      demoCopy: '공유 노트에서 소풍 시간을 바꿔 보세요. 금요일 회의록에 새 시간과 ‘할 일부터 쓰기’가 어떻게 반영되는지 확인할 수 있어요.',
      monday: '월요일',
      friday: '금요일',
      feedback: 'Claude Code에 한 말',
      firstMeeting: '토요일 오전 10시에 팀 소풍을 가기로 했어요.',
      firstAction: '미아가 공원을 찾아보기로 했어요.',
      talk: '논의 내용',
      next: '할 일',
      secondMeeting: '소풍은 강변 공원으로 정했어요.',
      secondAction: '샘이 토요일 {time} 소풍 초대장을 보냅니다.',
      which: '금요일 작성자',
      bot: '팀 봇',
      before: '적용 전',
      after: '내 기준 적용',
      pass: '할 일이 맨 위에 있어요.',
      baseline: '논의 내용이 먼저 나와요.',
      sim: '가상 예시 · 실제 AI를 호출하지 않습니다',
      shared: '회의록에만 적용',
      copy: '요청문 복사',
      startTitle: '내 에이전트에<br>연결해 보세요.',
      launch: '에이전트에게 맡기기',
      startSub: '도구 하나로 시작하세요. v0.8.0에서는 노트의 한 구간만 골라 여러 AI가 최신 내용을 읽게 할 수 있어요.',
      s1: '로컬 스킬을 실행할 수 있는 앱에는 Tactpin 스킬 폴더 전체를 추가하세요. Claude Code와 Codex CLI에서는 플러그인도 쓸 수 있습니다. 폴더를 선택하고 변경 내용을 확인한 뒤 적용하세요.',
      s2: '등록한 프로필에 공용 실행기를 사용하세요. 현재 계정과 작업 폴더로 업무를 구분해 한 프로젝트에서 훅이 충돌해도 다른 프로젝트는 계속 쓸 수 있어요.',
      s3: '로컬 표준 입출력 방식의 MCP 서버를 실행할 수 있는 도구를 쓰세요. 프로젝트 훅은 현재 작업 폴더의 업무만 허용합니다. 폴더 밖에서 실행하는 앱에는 업무마다 별도 연결을 만드세요.',
      faq: '무엇이 공유되나요?',
      fa: '업무별로 지침, 발췌문, 실시간 참고 구간을 고르세요. 공유 구간을 고쳐 저장하면 다음 요청부터 읽습니다. 이미 열어 둔 대화에서는 최신 내용을 다시 불러와야 해요.',
      where: '내 자료는 어디에 남나요?',
      wa: '편집기에서 ~/Tactpin/Start.md를 열거나 Obsidian·Orca에서 폴더를 여세요. 백업할 때는 숨겨진 .tactpin 폴더도 포함하세요.',
      check: '어디까지 검사하나요?',
      ca: '시작 지도에 꼭 지킬 조건과 열어 볼 자료를 넣을 수 있어요. Tactpin은 제목 순서나 필수 문구를 검사합니다. 사실관계는 따로 확인하세요.',
      boxTitle: '에이전트에게 건네세요.',
      desc: '로컬 파일을 다루는 에이전트에 붙여 넣고 설치나 이전 계획을 확인하세요.',
      qr: 'https://github.com/sh5623/tactpin 에서 v0.8.0을 받아 INSTALL.md에 따라 설치해 줘. 기존 설치가 있는지 먼저 확인해 줘. 첫 업무는 회의록 작성이야. 파일을 바꾸거나 지금 에이전트를 연결하기 전에 계획을 보여 줘.',
      copied: '복사했습니다. 에이전트에 붙여 넣으세요.',
      manual: '문구를 선택했습니다. 기기의 복사 기능을 이용하세요.',
      download: '플러그인 다운로드',
      skill: '스킬 다운로드',
      mac: '로컬 엔진 · Node.js 20 이상 · macOS 또는 Linux',
      close: '닫기',
      play: '움직임 재생',
      pause: '움직임 일시정지',
      ways: '연결하는 방법',
      home: '첫 화면',
      proof: '기준 적용 비교',
      lang: '언어',
      week: '소풍 시간만 공유해요. 노트의 나머지는 비공개로 남아요.',
      intro: '직접 체험하기',
      how: '작동 방식',
      one: '앱, 스킬, 플러그인',
      two: 'Orca의 에이전트와 봇',
      three: 'MCP로 연결하기',
      help: '설치 안내',
      place: '소풍 시간',
      early: '오전 10시',
      late: '오후 2시',
      upgrade: '0.6이나 0.7을 쓰고 있나요?',
      upcopy: '.tactpin을 포함해 폴더 전체를 백업하고 별도 폴더로 이전할 계획을 먼저 확인하세요. 기존 기기에서 확정하면 활성 등록이 바뀝니다. 사본을 확인한 뒤 도구를 다시 연결하세요.',
      upguide: '이전 안내',
      blocks: '실시간 참고 구간',
      routes: '프로필 설정',
      guides: '시작 지도',
      concurrent: '여러 AI가 동시에 메모해도 되나요?',
      memos: '메모마다 파일이 하나씩 생겨요. 저장 도중 응답이 끊기면 에이전트가 같은 요청 ID로 다시 시도해 중복을 막을 수 있어요.',
      capture: '메모 사용법',
    },
  };
  const $ = (s) => document.getElementById(s),
    $$ = (q) => [...document.querySelectorAll(q)],
    C = $('art'),
    ctx = C.getContext('2d'),
    media = matchMedia('(prefers-reduced-motion: reduce)');
  const paint = window.createOrbit(C);
  let lang = new URLSearchParams(location.search).get('lang') === 'ko' ? 'ko' : 'en',
    mode = true,
    isBot = false,
    afternoon = false,
    paused = media.matches,
    reduce = media.matches,
    viewW = 0,
    viewH = 0,
    safeY = 0,
    headingEnd = 0,
    noteTop = 0,
    scale = 1,
    last = 0,
    clock = 0,
    mx = 0,
    my = 0,
    px = 0,
    py = 0,
    frame = 0;
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)),
    ease = (p, l = 0, h = 1) => {
      const u = clamp((p - l) / (h - l));
      return u * u * (3 - 2 * u);
    },
    code = (t) => words[lang][t];
  function setPressed(id, on) {
    $(id).setAttribute('aria-pressed', String(on));
  }
  function update(anim = false) {
    const time = code(afternoon ? 'late' : 'early');
    setPressed('early', !afternoon);
    setPressed('late', afternoon);
    const order = mode
      ? ['next', 'secondAction', 'talk', 'secondMeeting']
      : ['talk', 'secondMeeting', 'next', 'secondAction'];
    ['nowTitle', 'firstFact', 'secondTitle', 'secondFact'].forEach((id, i) => {
      const value = code(order[i]);
      if (order[i] === 'secondAction') {
        const [prefix, suffix] = value.split('{time}');
        const mark = document.createElement('mark');
        mark.textContent = time;
        $(id).replaceChildren(prefix, mark, suffix);
      } else $(id).textContent = value;
    });
    $('agent').textContent = isBot ? code('bot') : 'Codex CLI';
    $('check').textContent = code(mode ? 'pass' : 'baseline');
    $('tick').textContent = mode ? '✓' : '–';
    $('example').classList.toggle('approved', mode);
    $('example').classList.toggle('bot', isBot);
    setPressed('before', !mode);
    setPressed('after', mode);
    setPressed('bot', isBot);
    setPressed('codex', !isBot);
    if (anim && !reduce) {
      for (const [i, row] of $$('.aRow').entries())
        row.animate(
          [
            { opacity: 0, transform: 'translateY(' + (i ? -20 : 20) + 'px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 310, easing: 'cubic-bezier(.2,.8,.25,1)' },
        );
    }
  }
  function setLang(l) {
    lang = l;
    document.documentElement.lang = l;
    $$('[data-copy]').forEach((e) => {
      const key = e.dataset.copy;
      if (['startTitle', 'headlineB'].includes(key)) e.innerHTML = code(key);
      else e.textContent = code(key);
    });
    $$('[data-label]').forEach((e) => e.setAttribute('aria-label', code(e.dataset.label)));
    document.title = l === 'en' ? 'Tactpin — Many agents. One way to work.' : 'Tactpin — 여러 AI가 한 흐름으로';
    setPressed('en', l === 'en');
    setPressed('ko', l === 'ko');
    $('pause').setAttribute('aria-label', code(paused ? 'play' : 'pause'));
    $('badges').setAttribute(
      'aria-label',
      l === 'en'
        ? 'Claude, Codex, Gemini, Grok, Agent, MCP and Orca orbit Tactpin.'
        : 'Claude, Codex, Gemini, Grok, Agent, MCP, Orca가 Tactpin 주위로 모입니다.',
    );
    $('upgradeLink').href = 'https://github.com/sh5623/tactpin/blob/v0.8.0/' +
      (l === 'ko' ? 'docs/personal.ko.md#06-또는-07을-사용하던-경우' : 'INSTALL.md#upgrade-from-06-or-07');
    $('copied').textContent = '';
    update();
    size();
  }
  $('en').onclick = () => setLang('en');
  $('ko').onclick = () => setLang('ko');
  for (const id of ['early', 'late']) {
    $(id).onclick = () => {
      afternoon = id === 'late';
      update(true);
    };
  }
  $('before').onclick = () => {
    mode = false;
    update(true);
  };
  $('after').onclick = () => {
    mode = true;
    update(true);
  };
  $('bot').onclick = () => {
    isBot = true;
    update(true);
  };
  $('codex').onclick = () => {
    isBot = false;
    update(true);
  };
  const dlg = $('modal');
  $$('[data-open]').forEach(
    (el) =>
      (el.onclick = () => {
        $('copied').textContent = '';
        dlg.showModal();
      }),
  );
  $('dismiss').onclick = () => dlg.close();
  dlg.onclick = (e) => {
    if (e.target === dlg && e.offsetX < 0) dlg.close();
  };
  $('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText($('request').textContent);
      $('copied').textContent = code('copied');
    } catch {
      const sel = getSelection(),
        r = document.createRange();
      r.selectNodeContents($('request'));
      sel.removeAllRanges();
      sel.addRange(r);
      $('copied').textContent = code('manual');
    }
  };
  function toggle(next) {
    paused = next;
    setPressed('pause', paused);
    $('pause').setAttribute('aria-label', code(paused ? 'play' : 'pause'));
    last = 0;
    invalidate();
  }
  $('pause').onclick = () => {
    if (paused && reduce) reduce = false;
    toggle(!paused);
  };
  media.onchange = (e) => {
    reduce = e.matches;
    toggle(reduce);
  };
  function size() {
    viewW = C.clientWidth;
    viewH = C.clientHeight;
    scale = Math.min(devicePixelRatio || 1, viewW > 1250 ? 1.6 : 2);
    C.width = Math.round(viewW * scale);
    C.height = Math.round(viewH * scale);
    safeY = $('origin').offsetTop + $('origin').offsetHeight;
    headingEnd = $('handoff').offsetTop + $('handoff').offsetHeight;
    noteTop = $('msg').offsetTop;
    invalidate();
  }
  const echo = $$('.echo>div');
  function draw(time) {
    frame = 0;
    const box = $('hero').getBoundingClientRect(),
      foot = $('closing').getBoundingClientRect(),
      on = box.bottom > 0 && box.top < innerHeight;
    document.querySelector('.nav').classList.toggle('hide', foot.top < innerHeight * 0.78);
    document.body.classList.toggle('past', box.top < -5);
    const f =
      paused || reduce ? 1 : ease((innerHeight - foot.top) / (Math.min(innerHeight, foot.height) * 0.89));
    for (let i = 0; i < 3; i++)
      echo[i].style.transform = 'translateY(' + ((1 - f) * 50 - f * (2 - i) * 24) + '%)';
    if (!on || document.hidden) {
      last = 0;
      return;
    }
    const p = clamp(-box.top / (box.height - viewH || 1)),
      progress = paused || reduce ? Number(p > 0.5) : p;
    const dt = last ? Math.min((time - last) / 1000, 0.06) : 0;
    if (!paused) clock += dt;
    last = time;
    const push = 1 - Math.pow(0.005, dt);
    mx += ((reduce || paused ? 0 : px) - mx) * push;
    my += ((reduce || paused ? 0 : py) - my) * push;
    const start = ease(progress, 0.015, 0.29),
      end = ease(progress, 0.26, 0.49),
      note = ease(progress, 0.61, 0.9);
    const origin = $('origin'),
      target = $('handoff');
    origin.style.opacity = 1 - start;
    origin.style.transform = 'translate3d(0,' + -start * 90 + 'px,0)';
    origin.style.visibility = start === 1 ? 'hidden' : 'visible';
    target.style.opacity = end;
    target.style.transform = 'translate3d(0,' + (1 - end) * 46 + 'px,0)';
    $('msg').style.opacity = note;
    $('msg').style.transform = 'translate3d(0,' + (note - 1) * 86 + 'px,0) scale(' + (0.54 + note * 0.46) + ')';

    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.clearRect(0, 0, viewW, viewH);
    paint(viewW, viewH, progress, clock, safeY, mx, my, headingEnd, noteTop);

    if (!paused && !dlg.open) invalidate();
  }
  function invalidate() {
    if (!frame) frame = requestAnimationFrame(draw);
  }
  window.addEventListener('scroll', invalidate, { passive: true });
  window.addEventListener('resize', size);
  document.addEventListener('visibilitychange', invalidate);
  dlg.addEventListener('close', invalidate);
  C.addEventListener(
    'pointermove',
    (e) => {
      px = (e.clientX / viewW - 0.5) * 2;
      py = (e.clientY / viewH - 0.5) * 2;
      invalidate();
    },
    { passive: true },
  );
  C.addEventListener('pointerleave', () => {
    px = py = 0;
  });
  function begin() {
    setLang(lang);
    toggle(paused);
    document.fonts.ready.then(size);
    invalidate();
  }
  begin();
})();
