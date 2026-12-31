/* Tactpin Orbit. Agent is an original generic robot. Brand path data from
 * LobeHub Icons (c71762f85b4e) and stablyai/orca (b4444505eb0c).
 * See the MIT notices at the end of this file. No remote image requests. */
'use strict';
window.createOrbit = function createOrbit(canvas) {
  const ctx = canvas.getContext('2d');
  const tau = 2 * Math.PI,
    clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n)),
    ease = (x, l = 0, h = 1) => {
      const u = clamp((x - l) / (h - l));
      return u * u * (3 - 2 * u);
    },
    lerp = (a, b, t) => a + (b - a) * t;
  const brands = {
    claude: [
      'M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z',
    ],
    codex: [
      'M8.086.457a6.105 6.105 0 013.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 00.107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 01-.18 1.631.167.167 0 00.04.155 5.982 5.982 0 011.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 01-2.934 1.851.162.162 0 00-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 00-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 01-2.595-.622 6.058 6.058 0 01-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 01-.495-1.283 6.11 6.11 0 01-.017-3.064.166.166 0 00.008-.074.115.115 0 00-.037-.064 5.958 5.958 0 01-1.38-2.202 5.196 5.196 0 01-.333-1.589 6.915 6.915 0 01.188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 00.087-.087A6.016 6.016 0 015.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 00-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 001.46.864l1.94-3.272a.849.849 0 00.007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 000 1.695h4.848a.849.849 0 000-1.696h-4.848z',
    ],
    gemini: [
      'M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z',
    ],
    grok: [
      'M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815',
    ],
    mcp: [
      'M15.688 2.343a2.588 2.588 0 00-3.61 0l-9.626 9.44a.863.863 0 01-1.203 0 .823.823 0 010-1.18l9.626-9.44a4.313 4.313 0 016.016 0 4.116 4.116 0 011.204 3.54 4.3 4.3 0 013.609 1.18l.05.05a4.115 4.115 0 010 5.9l-8.706 8.537a.274.274 0 000 .393l1.788 1.754a.823.823 0 010 1.18.863.863 0 01-1.203 0l-1.788-1.753a1.92 1.92 0 010-2.754l8.706-8.538a2.47 2.47 0 000-3.54l-.05-.049a2.588 2.588 0 00-3.607-.003l-7.172 7.034-.002.002-.098.097a.863.863 0 01-1.204 0 .823.823 0 010-1.18l7.273-7.133a2.47 2.47 0 00-.003-3.537z',
      'M14.485 4.703a.823.823 0 000-1.18.863.863 0 00-1.204 0l-7.119 6.982a4.115 4.115 0 000 5.9 4.314 4.314 0 006.016 0l7.12-6.982a.823.823 0 000-1.18.863.863 0 00-1.204 0l-7.119 6.982a2.588 2.588 0 01-3.61 0 2.47 2.47 0 010-3.54l7.12-6.982z',
    ],
    orca: [
      'm 177.81311,248.33334 c 23.82304,-41.29793 40.54045,-66.84626 49.51207,-75.66667 6.81685,-6.70196 10.07373,-8.7374 20.07265,-12.54475 34.57822,-13.16655 61.04674,-26.78733 72.37222,-37.24295 9.62924,-8.88966 9.34286,-9.01142 -23.43671,-9.964 -35.71756,-1.03796 -43.72989,0.42119 -62.17546,11.323 -16.72118,9.88265 -34.20103,30.11225 -42.74704,49.47157 -2.57353,5.82985 -14.81294,44.3056 -27.96399,87.90747 -2.86036,9.48343 -3.02466,11.71633 -0.86213,11.71633 0.44382,0 7.29659,-11.25 15.22839,-25 z m -65.14644,-8.32267 C 120,239.3326 130.5,237.50979 136,235.95998 c 5.5,-1.5498 12.25,-3.13783 15,-3.52895 2.75,-0.39111 5,-0.95485 5,-1.25275 0,-0.29789 2.15135,-7.58487 4.78078,-16.19328 8.49209,-27.80201 12.21334,-40.41629 21.13747,-71.65166 4.81891,-16.86667 11.23502,-39.185 14.25802,-49.596301 5.12803,-17.66103 5.74763,-23.07037 2.64253,-23.07037 -1.84887,0 -4.07048,6.908293 -16.72243,52.000001 -21.78975,77.65896 -20.80806,74.74393 -26.84794,79.72251 -7.5925,6.25838 -25.03916,14.82524 -36.10856,17.73044 -17.0947,4.48656 -33.410599,3.86724 -53.116765,-2.01622 -18.569242,-5.54403 -23.142662,-5.80284 -33.639754,-1.9037 -5.875424,2.18242 -9.864152,5.04363 -16.716684,11.99127 -4.95,5.0187 -9.0000001,10.02884 -9.0000001,11.13364 0,1.75174 5.9276921,2.00299 46.3333351,1.96383 25.483334,-0.0247 52.333338,-0.59969 59.666668,-1.27777 z M 252.69513,104.63708 c 12.18267,-3.48651 15.77304,-7.895503 9.63821,-11.835773 -10.19296,-6.546726 -36.19849,-1.77301 -41.19436,7.561863 -1.2556,2.3461 -0.98698,3.2037 1.68353,5.375 2.69471,2.19098 4.59991,2.47691 12.53928,1.88189 5.14899,-0.3859 12.94899,-1.72824 17.33334,-2.98298 z',
    ],
  };
  const badgeData = [
    ['Claude', '#ff8459', '#ffbf92', '#b33310', 55],
    ['Codex', '#beacff', '#eee6ff', '#6642bf', 67],
    ['Gemini', '#9dd8ff', '#e0faff', '#347cdc', 50],
    ['Grok', '#e2e4f2', '#ffffff', '#7c81a3', 66],
    ['Agent', '#ffda40', '#fff3a2', '#c27709', 51],
    ['MCP', '#ff98ca', '#ffe4ef', '#ac3871', 62],
    ['Orca', '#bafa75', '#ecffc4', '#418524', 77],
  ].map(([name, ink, light, deep, radius]) => ({
    name,
    ink,
    light,
    deep,
    radius,
    paths: (brands[name.toLowerCase()] ?? []).map((d) => new Path2D(d)),
  }));
  const count = badgeData.length;
  const caption = badgeData.map((b) => {
    const tag = document.createElement('span');
    tag.textContent = b.name;
    document.getElementById('badges').append(tag);
    return tag;
  });
  function glyph(g, id, x, y, r, ink) {
    g.save();
    g.translate(x, y);
    g.fillStyle = g.strokeStyle = ink;
    g.lineCap = 'round';
    g.lineJoin = 'round';
    const badge = badgeData[id];
    if (badge.name === 'Agent') {
      g.scale(r / 16, r / 16);
      g.lineWidth = 3.1;
      g.beginPath();
      g.roundRect(-14, -9, 28, 21, 5);
      g.moveTo(0, -9);
      g.lineTo(0, -15);
      g.moveTo(-5, 0);
      g.lineTo(-5, 4);
      g.moveTo(5, 0);
      g.lineTo(5, 4);
      g.stroke();
    } else {
      if (badge.name === 'Orca') {
        g.scale((2 * r) / 318.60232, (2 * r) / 318.60232);
        g.translate(-165.96783, -172);
      } else {
        g.scale(r / 12, r / 12);
        g.translate(-12, -12);
      }
      for (const path of badge.paths) g.fill(path, 'evenodd');
    }
    g.restore();
  }
  const birdShape = new Path2D(
    'M86 35 75.4 40.6c-2.8 3.2-2.7 7.5-3 12.6C71 71.3 60.5 81 43.2 81 26 81 15.1 70.5 13.5 54.2l5.5.9L3.5 34.8C.7 31 11.4 18.4 19.3 16c2.1-.7 3.6.2 4.2 2.2 2.5 8.6 6.8 19.1 10 25.1 7.8-1.5 12.2-2.3 17-8.4C59 23 71 21.7 78.6 33.8Z',
  );
  const wing = new Path2D('M23 67C36.5 64 50.5 57 60.5 48.5 54 62 41 69.4 23 67Z'),
    bill = new Path2D('m77 37.5 15 3-2.5 11.7-15-3Z');
  const sin = Math.sin,
    cos = Math.cos;
  function circle(g, x, y, r, ink) {
    g.fillStyle = ink;
    g.beginPath();
    g.arc(x, y, r, 0, tau);
    g.fill();
  }
  function gradient(g, x1, y1, x2, y2, s) {
    const grad = g.createLinearGradient(x1, y1, x2, y2);
    for (const row of s) grad.addColorStop(row[0], row[1]);
    return grad;
  }
  function bird(g, x, y, w, angle, lift, dark = false) {
    g.save();
    g.translate(x, y);
    g.rotate(angle);
    g.scale(w / 96, w / 96);
    g.translate(-48, -48);
    g.lineJoin = 'round';
    const rim = dark ? '#b0baff' : '#fffef4';
    g.save();
    g.translate(0, lift);
    g.shadowColor = dark ? '#131a84aa' : '#20175155';
    g.shadowBlur = w * 0.124;
    g.shadowOffsetY = w * 0.082;
    g.strokeStyle = g.fillStyle = rim;
    g.lineWidth = 5.5;
    g.stroke(birdShape);
    g.fill(birdShape);
    g.restore();
    for (let i = 9; i >= 0; i--) {
      g.save();
      g.translate(i * 0.06, i * (lift / 9));
      g.fillStyle = g.strokeStyle = i ? (dark ? '#292c75' : '#d4d0c8') : rim;
      g.lineWidth = 5.3;
      g.stroke(birdShape);
      g.stroke(bill);
      g.fill(birdShape);
      g.fill(bill);
      g.restore();
    }
    g.fillStyle = gradient(g, 15, 10, 65, 85, [
      [0, '#4f6aff'],
      [0.37, '#1a36d4'],
      [0.75, '#1428b9'],
      [1, '#071e97'],
    ]);
    g.fill(birdShape);
    g.strokeStyle = 'rgba(255,255,255,.24)';
    g.lineWidth = 0.6;
    g.stroke(birdShape);
    g.fillStyle = '#fffef6';
    g.fill(wing);
    circle(g, 67.8, 36.9, 3.2, '#fffef6');
    g.fillStyle = gradient(g, 78, 36, 85, 51, [
      [0, '#ffec47'],
      [1, '#ffc117'],
    ]);
    g.fill(bill);
    g.restore();
  }
  function tail(g, x, y, w, z, bottom, time, ink) {
    if (z <= 0) return;
    g.save();
    g.globalAlpha = clamp(z);
    const a = w * 0.3,
      b = Math.max(15, bottom - y),
      end = lerp(0, b, ease(z, 0, 1));
    const p = new Path2D();
    p.moveTo(x, y - 3);
    p.bezierCurveTo(x + sin(time) * a * 0.8, y + end * 0.25, x - a * 0.4, y + end * 0.7, x, y + end);
    g.lineWidth = Math.max(3, w * 0.023);
    g.strokeStyle = ink;
    g.stroke(p);
    g.lineCap = 'round';
    g.setLineDash([1, w * 0.084]);
    g.lineDashOffset = -time * w * 0.08;
    g.strokeStyle = '#ffdb35';
    g.stroke(p);
    g.restore();
  }
  // Draw each dimensional badge once at a high resolution. Their shadows,
  // specular highlights and side walls scale with projected depth.
  const atlas = new Map();
  function objectArt(id) {
    if (atlas.has(id)) return atlas.get(id);
    const c = document.createElement('canvas');
    c.width = 336;
    c.height = 336;
    const g = c.getContext('2d');
    g.translate(162, 149);
    const { name, ink, light, deep, radius } = badgeData[id],
      face = new Path2D();
    switch (name) {
      case 'Claude':
        for (let j = 0; j < 10; j++) {
          const a = (tau * j) / 10;
          face.moveTo(80 * cos(a), 80 * sin(a));
          face.arc(80 * cos(a), 80 * sin(a), 34, 0, tau);
        }
        face.moveTo(0, 0);
        face.arc(0, 0, 74, 0, tau);
        break;
      case 'Codex':
        face.roundRect(-97, -97, 194, 194, 45);
        break;
      case 'Gemini':
        face.moveTo(0, -129);
        for (let j = 0; j < 4; j++) {
          const a = (tau * j) / 4;
          let x = (b, u) => b * cos(a) - u * sin(a),
            y = (b, u) => b * sin(a) + u * cos(a);
          face.bezierCurveTo(x(38, -63), y(38, -63), x(54, -35), y(54, -35), x(129, 0), y(129, 0));
        }
        break;
      case 'Grok':
        face.arc(0, 0, 103, 0, tau);
        break;
      case 'Agent':
        face.roundRect(-103, -94, 206, 188, 78);
        break;
      case 'MCP':
        face.roundRect(-94, -104, 188, 208, 94);
        break;
      case 'Orca':
        for (let j = 0; j < 6; j++) {
          let a = (j * tau) / 6;
          face.lineTo(117 * cos(a), 117 * sin(a));
        }
        face.closePath();
        break;
    }
    g.save();
    g.translate(4, 18);
    g.shadowBlur = 23;
    g.shadowColor = '#03041075';
    g.shadowOffsetY = 12;
    g.fill(face);
    g.restore();
    const side = gradient(g, -116, 0, 116, 0, [
      [0, deep],
      [0.21, ink],
      [0.57, deep],
      [0.89, ink],
      [1, deep],
    ]);
    for (let n = 22; n >= 0; n--) {
      g.save();
      g.translate(n * 0.34, n);
      g.fillStyle =
        n === 0
          ? gradient(g, -70, -118, 65, 110, [
              [0, light],
              [0.42, ink],
              [0.78, ink],
              [1, light],
            ])
          : side;
      g.fill(face);
      g.restore();
    }
    g.save();
    g.clip(face);
    let shine = g.createRadialGradient(-39, -78, 0, -23, -40, 137);
    shine.addColorStop(0, '#ffffff99');
    shine.addColorStop(0.37, '#ffffff13');
    shine.addColorStop(0.78, '#ffffff00');
    shine.addColorStop(1, '#1d192126');
    g.fillStyle = shine;
    g.fillRect(-136, -136, 272, 272);
    g.restore();
    glyph(g, id, 0, 0, radius, '#141522');
    atlas.set(id, c);
    return c;
  }
  function token(g, id, x, y, w, a, tilt) {
    g.save();
    g.translate(x, y);
    g.rotate(a);
    g.scale(1, tilt);
    g.drawImage(objectArt(id), -w * 0.735, -w * 0.677, w * 1.527, w * 1.527);
    g.restore();
  }
  const seeds = Array.from({ length: 52 }, (_, i) => {
    const hash = (n) => {
      const v = sin(n * 78.44 + 42) * 9832.39;
      return v - Math.floor(v);
    };
    return {
      id: (i * 3 + Math.floor(i / 5)) % count,
      lane: i % 2 === 0 ? 1 : -1,
      phase: hash(i + 4),
      v: hash(33 + i),
      r: hash(i + 122),
      depth: hash(56 + i),
    };
  });
  function paint(w, h, p, t, safeY, mx, my, headingEnd, noteTop) {
    const compact = h < 500;
    const g = ctx,
      m = w <= 750 && !compact,
      open = ease(p, 0.015, 0.29),
      coil = ease(p, 0.12, 0.72),
      end = ease(p, 0.5, 0.9);
    const top = lerp(safeY + (compact ? 2 : 12), h * 0.115, open),
      volume = Math.max(114, h - top - (compact ? 57 : m ? 103 : 101));
    // Maintain negative space between the fixed copy and the particles throughout
    // the movement. The two languages and short landscape layouts wrap differently.
    const readZone = ease(p, 0.13, 0.28);
    const ceiling = lerp(safeY, headingEnd + 46 * (1 - ease(p, 0.26, 0.49)), readZone);
    const cx = w * 0.5 + mx * 10;
    const centerY = (headingEnd + noteTop) * 0.5;
    const cy = lerp(top + volume * 0.5, centerY, ease(p, 0.015, 0.51)) + my * 6;
    const diam = Math.min(w * (m ? 0.35 : 0.206), h * 0.31, volume * 0.69) * (1 + 0.17 * coil - 0.36 * end);
    const space = w * (m ? 0.5 : 0.54),
      size = Math.min(w * (m ? 0.165 : 0.105), h * (m ? 0.091 : 0.17), volume * (m ? 0.205 : 0.31));
    g.save();
    const cloud = g.createRadialGradient(cx, cy, 0, cx, cy, diam * 1.82);
    cloud.addColorStop(0, '#7783ff62');
    cloud.addColorStop(0.58, '#394bc317');
    cloud.addColorStop(1, '#202bbb00');
    g.fillStyle = cloud;
    g.fillRect(0, 0, w, h);
    g.restore();
    let objects = [];
    for (let i = 0; i < (m ? 27 : 52); i++) {
      let s = seeds[i];
      const u = (s.phase + t * (0.092 + 0.027 * s.r) + p * 1.06) % 1,
        speed = u * u * 0.55 + u * 0.45;
      const ang =
        (s.lane > 0 ? 0 : Math.PI) + s.lane * (0.07 + speed * 1.9 + s.r * 0.5 + sin(t * 0.65 + i) * 0.12);
      const vx = w * (0.12 + s.r * 0.54) * (1 - speed * 0.91);
      const x = lerp(
        cx + s.lane * vx + sin(i + t) * size * 0.25,
        cx + cos(ang + coil * 2.7) * space * (1 - 0.63 * speed),
        coil,
      );
      const y = lerp(
        top + volume * (s.v * 0.75 + speed * 0.48 - 0.05),
        cy + sin(ang + coil * 2.7) * volume * (0.32 + 0.16 * s.depth),
        coil,
      );
      const spread = 1 - end;
      const sm = (0.22 + s.depth * 0.67) * size;
      let visibility =
        (0.38 + 0.6 * ease(s.depth, 0, 0.59)) * ease(u, 0, 0.14) * (1 - ease(u, 0.81, 1)) * (1 - end);
      const yy = lerp(cy, y, spread);
      visibility *= ease(yy, top - size * 0.12, top + size * 0.56);
      const xx = lerp(cx, x, spread);
      const d = Math.hypot(xx - cx, yy - cy);
      let scale = sm * (0.54 + 0.5 * spread) * clamp(d / (diam * 0.58), 0.14, 1);
      const dx = xx - (mx * 0.5 + 0.5) * w,
        dy = yy - (my * 0.5 + 0.5) * h,
        dist = Math.max(1, Math.hypot(dx, dy));
      const deflect = clamp(Math.hypot(mx, my) * 6) * Math.max(0, 1 - dist / (size * 1.4)) * size * 0.52;
      const projectedY = yy + (dy / dist) * deflect;
      visibility *= ease(projectedY - scale * 0.57, ceiling, ceiling + size * 0.6);
      visibility *= 1 - ease(projectedY + scale * 0.49, h - (compact ? 64 : 90), h - 20);
      objects.push({
        k: s.depth,
        id: s.id,
        x: xx + (dx / dist) * deflect,
        y: projectedY,
        scale,
        rot: i * 0.62 + t * 0.4 * s.lane + p * 3,
        tilt: 0.45 + 0.55 * Math.abs(sin(t * 0.51 + i)),
        visibility,
      });
    }
    objects.sort((a, b) => a.k - b.k);
    for (let s of objects) {
      if (s.visibility < 0.02 || s.y > h - 27) continue;
      g.save();
      g.globalAlpha = s.visibility;
      token(g, s.id, s.x, s.y, s.scale, s.rot, s.tilt);
      g.restore();
    }

    // Named tiles stay in the foreground. Their labels are ordinary
    // high-contrast text rather than pixels in the animation.
    const positions = m
      ? [
          [0.165, 0.14, 1.06],
          [0.795, 0.18, 1.05],
          [0.16, 0.64, 1.09],
          [0.81, 0.66, 1.07],
          [0.5, 0.91, 0.89],
          [0.485, 0.065, 0.84],
          [0.846, 0.423, 0.88],
        ]
      : [
          [0.118, 0.31, 1],
          [0.302, 0.57, 1],
          [0.108, 0.815, 0.8],
          [0.877, 0.29, 0.92],
          [0.704, 0.57, 1],
          [0.328, 0.126, 0.67],
          [0.682, 0.12, 0.79],
        ];
    const orbit = ease(p, 0.19, 0.91);
    const orbitY = Math.min(diam * 0.61, Math.max(20, (noteTop - headingEnd) * 0.36));
    const order = [4, 5, 3, 0, 1, 2, 6];
    const fade = 1 - ease(p, 0.065, 0.21);
    positions.forEach(([u, v, r], id) => {
      const a = (order[id] * tau) / count - 0.78 + orbit * 0.19;
      const baseX = w * u + cos(t * 0.79 + id) * size * 0.047;
      const baseY = top + volume * v + sin(t * 0.84 + id * 1.82) * size * 0.045;
      const x = lerp(baseX, cx + cos(a) * diam * (m ? 0.85 : 0.78), orbit);
      const y0 = lerp(baseY, cy + sin(a) * orbitY, orbit);
      const z = lerp(size * r, diam * (m ? 0.163 : 0.151), orbit);
      const y = Math.max(ceiling + z * 0.57 + 3, y0);
      const tilt = 0.96 + 0.039 * sin(id + t);
      token(g, id, x, y, z, 0.112 * sin(t * 0.7 + id * 1.32) + (u - 0.5) * 0.27, tilt);
      const label = caption[id];
      label.style.opacity = fade;
      if (fade > 0) {
        const lx = clamp(x + z * (u < 0.5 ? 0.145 : -0.145), 47, w - 47),
          ly = y + z * 0.444;
        label.style.transform =
          'translate3d(' + lx + 'px,' + ly + 'px,0) translate(-50%,-50%) rotate(' + (u - 0.5) * -0.16 + 'rad)';
      }
    });
    tail(g, cx, cy, diam, end, noteTop + 13, t, '#94a6ff');
    bird(g, cx, cy + 4 * sin(t * 0.8), diam, -0.08 + 0.074 * sin(t * 0.93) + mx * 0.12, 4.2, true);
  }
  return paint;
};
/*
Brand shapes are used for identification. Names and marks belong to their respective owners.
Claude, Codex, Gemini, Grok and MCP SVG paths
https://github.com/lobehub/lobe-icons/tree/c71762f85b4eb965f369de91a1063cd5cebbd623/packages/static-svg/icons
MIT License

Copyright (c) 2023 LobeHub

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

Orca symbol
https://github.com/stablyai/orca/blob/b4444505eb0cca262f904f0e379ff927c51f0edc/resources/logo.svg
MIT License

Copyright (c) 2026 Lovecast Inc.

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
