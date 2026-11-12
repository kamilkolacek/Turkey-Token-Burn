// Turkey Token Burn — hero turkey generator (flat editorial style, no outlines)
// turkeySVG(lab, pose, uid) -> SVG <g> markup. Poses: "glide" | "flap" | "ground"
const TURKEY_PALETTES = {
  Anthropic: { body: ['#7A3F22', '#C46A3A'], breast: '#E0A270', wing: '#5E2E18', tail: ['#9B2335', '#D9692A', '#E3A63A', '#B5542A'], tip: '#F6E2C0' },
  OpenAI:    { body: ['#24504A', '#4E8C7E'], breast: '#8FC1A9', wing: '#1C3F3A', tail: ['#2E5C55', '#6FA88F', '#3F7D6E', '#A7C4A0'], tip: '#EFE8D2' },
  Google:    { body: ['#5A3620', '#9A6238'], breast: '#D3A273', wing: '#422614', tail: ['#4F7FC9', '#C9483B', '#E0B23A', '#4E9A5E'], tip: '#F6EBD9' },
  xAI:       { body: ['#1F1F26', '#4A4A57'], breast: '#7B7B88', wing: '#16161C', tail: ['#3A3A44', '#8A8A96', '#5A5A66', '#B9B9C2'], tip: '#E6E6EA' },
};

function _fpath(L, w) { return `M0 0 C${-w} ${-L * .32} ${-w * .9} ${-L * .84} 0 ${-L} C${w * .9} ${-L * .84} ${w} ${-L * .32} 0 0Z`; }
function _feather(L, w, c, tip, rot, px, py) {
  // banded feather: cream rim, dark band, body colour, quill
  return `<g transform="translate(${px} ${py}) rotate(${rot})">
    <path d="${_fpath(L, w)}" fill="${tip}"/>
    <path d="${_fpath(L * .94, w * .97)}" fill="#3A2214" opacity=".78"/>
    <path d="${_fpath(L * .87, w * .96)}" fill="${c}"/>
    <path d="M0 -3 L0 ${-L * .8}" stroke="rgba(0,0,0,.16)" stroke-width="1.1" stroke-linecap="round"/>
  </g>`;
}

function _accessory(lab, uid) {
  if (lab === 'Anthropic') return `<g class="acc">
      <ellipse cx="29" cy="-62" rx="16" ry="3.6" fill="#231B17"/>
      <path d="M18 -62 L21 -86 L39 -86 L41 -62Z" fill="#2E2420"/>
      <path d="M21 -86 L39 -86 L38.6 -82 L21.4 -82Z" fill="#3D312B"/>
      <rect x="19.3" y="-69" width="21" height="5.5" fill="#4A3426"/>
      <rect x="26" y="-70" width="7" height="7.5" rx="1" fill="none" stroke="#E3B04A" stroke-width="1.8"/>
    </g>`;
  if (lab === 'OpenAI') return `<g class="acc">
      <path d="M18 -48 C 6 -44 -6 -50 -20 -44 C -10 -40 0 -38 10 -40 Z" fill="#C7283C"/>
      <path d="M17 -41 C 9 -32 -2 -30 -12 -22 C -3 -22 8 -27 18 -35Z" fill="#A81F31"/>
      <path d="M19 -46 Q30 -40 40 -47 L40 -42 Q30 -35 19 -41Z" fill="#C7283C"/>
      <path d="M19 -61 Q30 -66 42 -61" stroke="#5A3A22" stroke-width="4" fill="none" stroke-linecap="round"/>
      <circle cx="29" cy="-63" r="5.6" fill="#B8873A"/><circle cx="29" cy="-63" r="3.9" fill="#9ED3DA"/>
      <circle cx="40" cy="-62" r="5.6" fill="#B8873A"/><circle cx="40" cy="-62" r="3.9" fill="#9ED3DA"/>
      <path d="M27 -65 l2.2 -1" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M38 -64 l2.2 -1" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>
    </g>`;
  if (lab === 'Google') return `<g class="acc">
      <path d="M17 -60 C 18 -76 42 -76 42 -60Z" fill="#4F7FC9"/>
      <path d="M18.6 -66 C 22 -72 37 -72 40.6 -66 L41.6 -62.5 C 36 -68 23 -68 17.6 -62.5Z" fill="#E0B23A"/>
      <path d="M17.2 -62 Q29.5 -66 42 -62 L42 -59 Q29.5 -63 17 -59Z" fill="#C9483B"/>
      <circle cx="29.5" cy="-75" r="4.2" fill="#4E9A5E"/>
    </g>`;
  if (lab === 'xAI') return `<g class="acc">
      <path d="M22 -59 L45 -58.5 L43 -51.5 C 38 -50 33 -50.5 31 -53 C 29 -50.5 25 -50.5 23 -52.5Z" fill="#0E0E12"/>
      <path d="M26 -57 l5 0" stroke="rgba(255,255,255,.55)" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M36 -56.5 l5 0" stroke="rgba(255,255,255,.35)" stroke-width="1.3" stroke-linecap="round"/>
    </g>`;
  return '';
}

function turkeySVG(lab, pose, uid) {
  const p = TURKEY_PALETTES[lab] || TURKEY_PALETTES.Anthropic;
  const id = `t${uid}`;
  // Tail fan: outer + inner rows for depth
  let tail = '';
  const flyTail = pose !== 'ground';
  const outer = flyTail ? 9 : 11, inner = flyTail ? 7 : 9;
  const oA = flyTail ? -128 : -76, oS = flyTail ? 76 : 152, iA = flyTail ? -122 : -64, iS = flyTail ? 64 : 128;
  for (let i = 0; i < outer; i++) {
    const r = oA + i * (oS / (outer - 1));
    tail += _feather(flyTail ? 62 : 72, flyTail ? 10.5 : 12, p.tail[i % p.tail.length], p.tip, r, -10, -4);
  }
  for (let i = 0; i < inner; i++) {
    const r = iA + i * (iS / (inner - 1));
    tail += _feather(flyTail ? 48 : 54, flyTail ? 9 : 10, p.tail[(i + 2) % p.tail.length], p.tip, r, -10, -4);
  }
  const flying = pose !== 'ground';
  const legs = flying
    ? `<g fill="none" stroke="#D98B2B" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round">
         <path d="M-6 28 L-20 36 l-6 -2 M-20 36 l-5 3"/><path d="M6 28 L-8 38 l-6 -2 M-8 38 l-5 3"/></g>`
    : `<g fill="none" stroke="#D98B2B" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round">
         <path d="M-7 28 L-9 52 M-9 52 l-8 3 M-9 52 l1 5 M-9 52 l7 2"/>
         <path d="M7 28 L9 52 M9 52 l-6 3 M9 52 l2 5 M9 52 l8 1"/></g>`;
  const wingShape = (fill) => `<path d="M0 -12 C22 -16 32 2 22 17 C12 26 -12 24 -20 12 C-24 2 -14 -10 0 -12Z" fill="${fill}"/>
      <path d="M-20 12 C-30 16 -34 24 -30 30 C-22 26 -14 22 -8 20Z" fill="${fill}" opacity=".9"/>
      <path d="M-8 20 C-14 28 -14 34 -8 38 C-2 32 2 26 4 22Z" fill="${fill}" opacity=".85"/>
      <path d="M-10 -2 C0 -6 12 -4 20 4" stroke="rgba(255,255,255,.14)" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M-14 8 C-2 4 10 8 16 14" stroke="rgba(255,255,255,.1)" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  const spread = (fill, prim) => {
    let f = '';
    [[-6, -64, -18], [-13, -59, -34], [-19, -50, -50], [-24, -38, -66]].forEach(([x, y, r], k) => f += _feather(30 - k * 2, 5.5, prim, p.tip, r, x, y));
    return f + `<path d="M0 0 C9 -22 7 -46 -5 -64 C-15 -58 -24 -46 -28 -30 C-26 -15 -15 -4 0 0Z" fill="${fill}"/>
      <path d="M-3 -10 C-2 -28 -6 -42 -12 -52" stroke="rgba(255,255,255,.16)" stroke-width="3" fill="none" stroke-linecap="round"/>
      <path d="M-12 -6 C-14 -22 -18 -32 -22 -38" stroke="rgba(255,255,255,.1)" stroke-width="3" fill="none" stroke-linecap="round"/>`;
  };
  const farWing = flying ? `<g class="wing far ${pose}" transform="translate(-2 -12)"><g class="wr">${spread(p.wing, p.tail[0])}</g></g>` : '';
  const nearWing = flying
    ? `<g class="wing near ${pose}" transform="translate(2 -8)"><g class="wr">${spread(p.body[1], p.tail[1])}</g></g>`
    : `<g class="wing near ${pose}" transform="translate(-2 -6)"><g class="wr">${wingShape(p.wing)}</g></g>`;

  return `<g class="tk ${pose}"${flyTail ? ' transform="rotate(-6)"' : ''}>
    <defs>
      <radialGradient id="${id}b" cx=".65" cy=".3" r=".85"><stop offset="0" stop-color="${p.body[1]}"/><stop offset="1" stop-color="${p.body[0]}"/></radialGradient>
      <radialGradient id="${id}h" cx=".6" cy=".35" r=".7"><stop offset="0" stop-color="#F1D3B6"/><stop offset="1" stop-color="#C99A7C"/></radialGradient>
    </defs>
    <g class="tail">${tail}</g>
    ${farWing}
    ${legs}
    <g filter="url(#grain)">
      <path d="M-36 4 C-38 -28 -6 -38 16 -27 C32 -18 36 4 25 22 C13 39 -27 37 -36 4Z" fill="url(#${id}b)"/>
      <ellipse cx="15" cy="-4" rx="15" ry="20" fill="${p.breast}" opacity=".45"/>
      <path d="M-30 18 C-16 32 10 32 22 20" stroke="rgba(0,0,0,.15)" stroke-width="5" fill="none" stroke-linecap="round"/>
    </g>
    <g class="headg">
      <path d="M8 -18 C13 -34 17 -45 23 -52 L35 -48 C31 -39 29 -29 27 -15Z" fill="url(#${id}h)"/>
      <circle cx="30" cy="-53" r="11.5" fill="url(#${id}h)"/>
      <path d="M33 -46 C38 -38 35 -30 30 -29 C26 -33 28 -41 31 -46Z" fill="#C7283C"/>
      <path d="M39 -56 L50 -53 L39 -49Z" fill="#E3A63A"/>
      <path d="M39 -56 L50 -53 L39 -53Z" fill="#F2C35E"/>
      <path d="M38 -58 C44 -57 45 -50 42 -43 C40 -42 39 -44 40 -47 C40 -51 39 -54 37 -55Z" fill="#B21E33"/>
      <g class="eye"><circle cx="32" cy="-56" r="4.2" fill="#fff"/><circle cx="33.2" cy="-56" r="2.4" fill="#22160D"/><circle cx="34" cy="-57" r=".8" fill="#fff"/></g>
      ${_accessory(lab, uid)}
    </g>
    ${nearWing}
  </g>`;
}

const TURKEY_CSS = `
.tk .wing .wr{transform-box:view-box;transform-origin:0 0}
.tk .wing.glide.near .wr{animation:flapN .45s ease-in-out infinite alternate}
.tk .wing.glide.far .wr{animation:flapF .45s ease-in-out infinite alternate}
.tk .wing.flap.near .wr{animation:flapN .45s ease-in-out infinite alternate}
.tk .wing.flap.far .wr{animation:flapF .45s ease-in-out infinite alternate}
.tk.ground .headg{transform-box:view-box;transform-origin:10px -18px;animation:peck 4.5s ease-in-out infinite}
.tk .tail{transform-box:view-box;transform-origin:-10px -4px;animation:sway 3.6s ease-in-out infinite}
.tk .eye{transform-box:fill-box;transform-origin:center;animation:blink 5s infinite}
@keyframes soarN{0%,100%{transform:rotate(-38deg)}50%{transform:rotate(-30deg)}}
@keyframes soarF{0%,100%{transform:rotate(-8deg)}50%{transform:rotate(-2deg)}}
@keyframes flapN{from{transform:rotate(-10deg)}to{transform:rotate(-115deg)}}
@keyframes flapF{from{transform:rotate(15deg)}to{transform:rotate(-80deg)}}
@keyframes peck{0%,60%,100%{transform:rotate(0)}68%{transform:rotate(38deg)}74%{transform:rotate(30deg)}80%{transform:rotate(40deg)}88%{transform:rotate(0)}}
@keyframes sway{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2.5deg)}}
@keyframes blink{0%,93%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
@media (prefers-reduced-motion:reduce){.tk *{animation:none!important}}
`;

const GRAIN_FILTER = `<filter id="grain" x="-10%" y="-10%" width="120%" height="120%">
  <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" result="n"/>
  <feColorMatrix in="n" type="saturate" values="0" result="g"/>
  <feComponentTransfer in="g" result="g2"><feFuncA type="linear" slope=".22"/></feComponentTransfer>
  <feComposite in="g2" in2="SourceGraphic" operator="in" result="gm"/>
  <feBlend in="SourceGraphic" in2="gm" mode="multiply"/>
</filter>`;
