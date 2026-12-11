/* UK road signs, drawn as SVG. Symbols use a 100x100 grid and are placed inside each sign shape. */
(function () {
  const RED = '#c8102e', BLUE = '#1257b6', GREEN = '#00703c', BROWN = '#7a4a24', YEL = '#ffd200';
  const st = (w) => `fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
  const head = (x, y) => `<path d="M${x} ${y}" />`;
  const arrowUp = (x = 50, top = 10, bot = 90, w = 12) =>
    `<path d="M${x} ${bot}V${top + 22}" ${st(w)}/><path d="M${x - 20} ${top + 26}L${x} ${top}l20 26z" fill="currentColor"/>`;
  const person = (dx = 0, dy = 0, s = 1) => `<g transform="translate(${dx} ${dy}) scale(${s})"><circle cx="52" cy="16" r="9" fill="currentColor"/><path d="M50 30L42 58M42 58L30 90M43 57L58 90M48 34L32 52M50 34L66 50" ${st(10)}/></g>`;
  const car = (dx = 0, dy = 0, s = 1, col = 'currentColor') => `<g transform="translate(${dx} ${dy}) scale(${s})"><path d="M6 72V56l13-4 13-18h36l14 18 12 4v16z" fill="${col}"/><circle cx="26" cy="74" r="10" fill="${col}" stroke="#fff" stroke-width="4"/><circle cx="76" cy="74" r="10" fill="${col}" stroke="#fff" stroke-width="4"/><path d="M38 38h12v12H31zM56 38h10l9 12H56z" fill="#fff"/></g>`;
  const lorry = `<path d="M4 30h56v42H4zM62 42h20l14 14v16H62z" fill="currentColor"/><circle cx="22" cy="76" r="9" fill="currentColor" stroke="#fff" stroke-width="4"/><circle cx="78" cy="76" r="9" fill="currentColor" stroke="#fff" stroke-width="4"/><path d="M70 47h10l8 9H70z" fill="#fff"/>`;
  const cycle = `<g ${st(6)}><circle cx="24" cy="66" r="17"/><circle cx="76" cy="66" r="17"/><path d="M24 66l17-28h29l6 28M41 38l13 28H24M54 66l16-28M36 30h12M70 38l-4-12h10"/></g>`;

  const SYM = {
    cross: `<path d="M50 4V96M6 50H94" ${st(14)}/>`,
    tjunc: `<path d="M6 34H94M50 34V96" ${st(14)}/>`,
    sideR: `<path d="M44 96V4M44 50H86" ${st(14)}/>`,
    sideL: `<path d="M56 96V4M56 50H14" ${st(14)}/>`,
    stagL: `<path d="M50 96V4M50 32H12M50 68H88" ${st(12)}/>`,
    bendR: `<path d="M38 96V62Q38 26 80 22" ${st(14)}/>`,
    bendL: `<path d="M62 96V62Q62 26 20 22" ${st(14)}/>`,
    dbend: `<path d="M30 96V78Q30 58 50 50T70 22V4" ${st(13)}/>`,
    round: [0, 120, 240].map((r) => `<g transform="rotate(${r} 50 52)"><path d="M28 36A27 27 0 0 1 66 30" ${st(9)}/><path d="M60 18l18 12-20 8z" fill="currentColor"/></g>`).join(''),
    narrowBoth: `<path d="M28 96V72L40 46V4M72 96V72L60 46V4" ${st(10)}/>`,
    narrowR: `<path d="M32 96V4M72 96V72L58 46V4" ${st(10)}/>`,
    twoway: `<g transform="translate(-16 0) scale(.9)">${arrowUp(50, 6, 92, 11)}</g><g transform="translate(116 100) rotate(180) scale(.9)">${arrowUp(50, 6, 92, 11)}</g>`,
    hump: `<path d="M4 84H28Q50 34 72 84H96V92H4z" fill="currentColor"/>`,
    ped: person(0, 0, 1),
    zebra: person(0, -4, .9) + `<path d="M4 92h18M30 92h18M56 92h18M82 92h14" ${st(8)}/>`,
    kids: person(-14, 2, .95) + person(30, 26, .7),
    cycle,
    deer: `<g ${st(14)}><path d="M28 54L68 50"/></g><g ${st(7)}><path d="M70 50L80 30M32 58L28 90M40 60L42 90M62 58L58 90M68 56L74 90"/></g><circle cx="84" cy="28" r="7" fill="currentColor"/><path d="M80 22L72 6M77 15L68 12M87 22L92 6M90 13L99 11" ${st(4)}/><path d="M22 52l-6-6" ${st(5)}/>`,
    cow: `<path d="M18 44h52v26H18z" fill="currentColor"/><path d="M22 68v22M32 68v22M58 68v22M66 68v22M18 48l-8 18" ${st(6)}/><path d="M70 44l12 2 10 12-6 6-14-4z" fill="currentColor"/><path d="M80 44l4-10M86 46l8-8" ${st(4)}/>`,
    horse: `<path d="M18 46q20-8 48-2l10-16 10 4 4 12-8 2-6-4-6 16q-2 10-10 10H24q-8 0-8-12z" fill="currentColor"/><path d="M26 66L22 92M36 66V92M58 64l2 28M66 60l6 32M18 50L6 72" ${st(6)}/>`,
    works: `<path d="M56 92Q74 60 96 92z" fill="currentColor"/><circle cx="34" cy="20" r="9" fill="currentColor"/><path d="M36 32L28 62M28 62L16 92M28 62L42 92M34 38L56 58M30 40L46 60" ${st(10)}/><path d="M44 42L70 76" ${st(5)}/><path d="M64 72l14 10-6 8-14-10z" fill="currentColor"/>`,
    lights: `<rect x="32" y="6" width="36" height="88" rx="8" fill="#111"/><circle cx="50" cy="24" r="10" fill="${RED}"/><circle cx="50" cy="50" r="10" fill="#f6a800"/><circle cx="50" cy="76" r="10" fill="#14a04a"/>`,
    slip: car(10, -18, .8) + `<path d="M24 82c8-6-6-10 4-18M38 86c8-6-6-10 4-18M62 86c8-6-6-10 4-18M76 82c8-6-6-10 4-18" ${st(5)}/>`,
    rocks: `<path d="M8 96V10h34l-8 28 14 22-6 36z" fill="currentColor"/><circle cx="62" cy="40" r="7" fill="currentColor"/><circle cx="76" cy="62" r="9" fill="currentColor"/><circle cx="64" cy="86" r="8" fill="currentColor"/>`,
    gate: `<path d="M8 46H92M8 66H92M14 38v50M50 38v50M86 38v50M14 46L50 66M50 46l36 20" ${st(6)}/>`,
    train: `<path d="M8 40h48v-12h10v12h12V22h14v54H8z" fill="currentColor"/><circle cx="24" cy="80" r="10" fill="currentColor" stroke="#fff" stroke-width="4"/><circle cx="72" cy="80" r="10" fill="currentColor" stroke="#fff" stroke-width="4"/>`,
    plane: `<path d="M50 4c5 0 7 6 7 12v20l38 22v10l-38-12v22l12 10v8l-19-6-19 6v-8l12-10V56L5 68V58l38-22V16c0-6 2-12 7-12z" fill="currentColor"/>`,
    wind: `<path d="M18 94V8" ${st(7)}/><path d="M18 12l64 10v22l-64 10z" fill="currentColor"/><path d="M46 16v34M68 19v28" stroke="#fff" stroke-width="5"/>`,
    ice: `<path d="M50 8V92M14 29l72 42M14 71l72-42M40 14l10 10 10-10M40 86l10-10 10 10" ${st(7)}/>`,
    danger: `<path d="M50 10V62" ${st(16)}/><circle cx="50" cy="84" r="9" fill="currentColor"/>`,
    hill: `<path d="M6 92L94 40V92z" fill="currentColor"/><text x="34" y="44" font-size="30" font-weight="800" fill="currentColor" font-family="Arial">10%</text>`,
    tunnel: `<path d="M8 92V52a42 42 0 0 1 84 0v40H70V54a20 20 0 0 0-40 0v38z" fill="currentColor"/>`,
    dualEnd: `<path d="M30 96V40l14-24M70 96V40L56 16M50 96V56" ${st(9)}/>`,
    queue: car(12, -36, .72) + car(12, 8, .72),
    up: arrowUp(),
    left: `<path d="M68 92V48H32" ${st(12)}/><path d="M36 26L10 48l26 22z" fill="currentColor"/>`,
    right: `<path d="M32 92V48h36" ${st(12)}/><path d="M64 26l26 22-26 22z" fill="currentColor"/>`,
    keepL: `<path d="M74 80L34 40" ${st(13)}/><path d="M22 66V22h44z" fill="currentColor"/>`,
    uturn: `<path d="M30 92V44a20 20 0 0 1 40 0v14" ${st(11)}/><path d="M50 56l20 26 20-26z" fill="currentColor"/>`,
    either: `<g transform="rotate(-35 50 50) translate(-14 4) scale(.8)">${arrowUp()}</g><g transform="rotate(35 50 50) translate(38 4) scale(.8)">${arrowUp()}</g>`,
    mini: [0, 120, 240].map((r) => `<g transform="rotate(${r} 50 50)"><path d="M26 40A27 27 0 0 1 70 30" ${st(9)}/><path d="M66 16l16 16-22 6z" fill="currentColor"/></g>`).join(''),
    car: car(0, 0, 1),
    lorry,
    overtake: car(0, 14, .5, RED) + car(48, 14, .5, '#111'),
    motorway: `<path d="M18 96L42 40M82 96L58 40M50 92V82M50 70V60M50 50V44" ${st(6)}/><path d="M4 30h92v10H4z" fill="currentColor"/><path d="M14 40v10M86 40v10" ${st(6)}/>`,
    cyclePed: `<g transform="translate(0 2) scale(.5)">${cycle}</g><g transform="translate(50 26) scale(.5)">${cycle}</g>`,
    sharedPed: `<g transform="translate(4 -2) scale(.48)">${person()}</g><path d="M4 50H96" ${st(4)}/><g transform="translate(25 50) scale(.5)">${cycle}</g>`,
    busLane: `<path d="M10 22h80v54H10z" fill="currentColor"/><circle cx="28" cy="80" r="8" fill="currentColor" stroke="#1257b6" stroke-width="4"/><circle cx="72" cy="80" r="8" fill="currentColor" stroke="#1257b6" stroke-width="4"/><path d="M16 30h16v14H16zM38 30h16v14H38zM60 30h16v14H60z" fill="#1257b6"/>`,
  };

  const txt = (t, size, y = 50, col = 'currentColor', w = 800) =>
    `<text x="50" y="${y}" font-size="${size}" font-weight="${w}" text-anchor="middle" dominant-baseline="central" fill="${col}" font-family="Arial,Helvetica,sans-serif">${t}</text>`;

  const place = (inner, x, y, s, col) => `<g transform="translate(${x} ${y}) scale(${s})" color="${col}">${inner}</g>`;

  const SHAPES = {
    tri: (s) => `<path d="M50 7L95 87H5z" fill="#fff" stroke="${RED}" stroke-width="9" stroke-linejoin="round"/>` + place(s, 27, 38, .46, '#111'),
    circ: (s) => `<circle cx="50" cy="50" r="43" fill="#fff" stroke="${RED}" stroke-width="12"/>` + place(s, 25, 25, .5, '#111'),
    ban: (s) => `<circle cx="50" cy="50" r="43" fill="#fff" stroke="${RED}" stroke-width="12"/>` + place(s, 25, 25, .5, '#111') + `<path d="M21 21L79 79" stroke="${RED}" stroke-width="10"/>`,
    blue: (s) => `<circle cx="50" cy="50" r="48" fill="${BLUE}"/>` + place(s, 22, 22, .56, '#fff'),
    noentry: () => `<circle cx="50" cy="50" r="48" fill="${RED}"/><rect x="16" y="41" width="68" height="18" fill="#fff"/>`,
    stop: () => `<path d="M30 2h40l28 28v40L70 98H30L2 70V30z" fill="${RED}" stroke="#fff" stroke-width="3"/>` + txt('STOP', 27, 51, '#fff'),
    give: () => `<path d="M5 12H95L50 92z" fill="#fff" stroke="${RED}" stroke-width="9" stroke-linejoin="round"/>` + txt('GIVE', 12, 33) + txt('WAY', 12, 47),
    nsl: () => `<circle cx="50" cy="50" r="46" fill="#fff" stroke="#111" stroke-width="3"/><path d="M24 84L84 24" stroke="#111" stroke-width="18"/>`,
    noStop: () => `<circle cx="50" cy="50" r="43" fill="${BLUE}" stroke="${RED}" stroke-width="12"/><path d="M20 20L80 80M80 20L20 80" stroke="${RED}" stroke-width="11"/>`,
    noWait: () => `<circle cx="50" cy="50" r="43" fill="${BLUE}" stroke="${RED}" stroke-width="12"/><path d="M20 20L80 80" stroke="${RED}" stroke-width="11"/>`,
    rect: (s, bg, fg = '#fff') => `<rect x="2" y="12" width="96" height="76" rx="8" fill="${bg}" stroke="#fff" stroke-width="3"/>` + place(s, 22, 18, .56, fg),
  };

  // [id, category, shape, symbol or text, name, meaning]
  const C = 'circ', B = 'blue', W = 'tri';
  const raw = [
    // Warning
    ['w-cross', 'warn', W, 'cross', 'Crossroads ahead', 'A crossroads is ahead. The thicker line, if shown, is the road with priority.'],
    ['w-tj', 'warn', W, 'tjunc', 'T-junction ahead', 'The road ahead ends at a T-junction. Be ready to stop and give way.'],
    ['w-side', 'warn', W, 'sideR', 'Side road on the right', 'A side road joins from the right. Watch for vehicles pulling out.'],
    ['w-stag', 'warn', W, 'stagL', 'Staggered junction', 'Side roads join from both sides, slightly offset.'],
    ['w-bendr', 'warn', W, 'bendR', 'Bend to the right', 'A bend to the right ahead. Slow down before the bend, not in it.'],
    ['w-bendl', 'warn', W, 'bendL', 'Bend to the left', 'A bend to the left ahead.'],
    ['w-dbend', 'warn', W, 'dbend', 'Double bend', 'Double bend, first to the left (it may be reversed). Reduce speed.'],
    ['w-round', 'warn', W, 'round', 'Roundabout ahead', 'Roundabout ahead. Get in the correct lane and give way to traffic from your right.'],
    ['w-narrow', 'warn', W, 'narrowBoth', 'Road narrows on both sides', 'The road gets narrower on both sides ahead.'],
    ['w-narrowr', 'warn', W, 'narrowR', 'Road narrows on the right', 'The road narrows on the right-hand side ahead.'],
    ['w-2way', 'warn', W, 'twoway', 'Two-way traffic ahead', 'Two-way traffic straight ahead, often after a one-way section or at the end of a dual carriageway.'],
    ['w-dual', 'warn', W, 'dualEnd', 'Dual carriageway ends', 'The dual carriageway ends; expect oncoming traffic in the same carriageway.'],
    ['w-hump', 'warn', W, 'hump', 'Humps / uneven road', 'Hump bridge or road humps ahead. Slow down.'],
    ['w-ped', 'warn', W, 'ped', 'Pedestrians in road ahead', 'Pedestrians may be walking in the road, for example where there is no pavement.'],
    ['w-zebra', 'warn', W, 'zebra', 'Pedestrian crossing ahead', 'A pedestrian crossing is ahead. Be ready to stop.'],
    ['w-kids', 'warn', W, 'kids', 'Children (school) ahead', 'Children going to or from school, or a playground. Often shown with flashing amber lights at school times.'],
    ['w-cycle', 'warn', W, 'cycle', 'Cycle route ahead', 'Cyclists may cross or join the road ahead.'],
    ['w-deer', 'warn', W, 'deer', 'Wild animals', 'Wild animals, such as deer, may be in the road. Most deer collisions happen at dawn and dusk.'],
    ['w-cow', 'warn', W, 'cow', 'Cattle', 'Cattle may be on the road. Slow down and be ready to stop.'],
    ['w-horse', 'warn', W, 'horse', 'Accompanied horses or ponies', 'Horse riders are likely. Pass wide (at least 2 metres) and slowly (10 mph or less).'],
    ['w-works', 'warn', W, 'works', 'Road works', 'Road works ahead. Follow any temporary speed limits and watch for workers.'],
    ['w-lights', 'warn', W, 'lights', 'Traffic signals ahead', 'Traffic lights ahead. Be prepared to stop.'],
    ['w-slip', 'warn', W, 'slip', 'Slippery road', 'The road may be slippery. Slow down and avoid harsh braking or steering.'],
    ['w-rocks', 'warn', W, 'rocks', 'Falling or fallen rocks', 'Rocks may have fallen onto the road.'],
    ['w-gate', 'warn', W, 'gate', 'Level crossing with barrier', 'A level crossing with a barrier or gate ahead.'],
    ['w-train', 'warn', W, 'train', 'Level crossing without barrier', 'Level crossing ahead without a barrier or gate. Look and listen for trains.'],
    ['w-plane', 'warn', W, 'plane', 'Low-flying aircraft', 'Low-flying aircraft or sudden aircraft noise. Don\'t be startled.'],
    ['w-wind', 'warn', W, 'wind', 'Side winds', 'Strong side winds are likely, e.g. on exposed bridges. Grip the wheel and watch for cyclists and high-sided vehicles.'],
    ['w-ice', 'warn', W, 'ice', 'Risk of ice', 'Ice is likely on the road. Stopping distances can be up to ten times longer.'],
    ['w-hill', 'warn', W, 'hill', 'Steep hill downwards', 'Steep hill downwards (10% gradient). Use a lower gear to control your speed.'],
    ['w-tunnel', 'warn', W, 'tunnel', 'Tunnel ahead', 'Tunnel ahead. Switch on dipped headlights and remove sunglasses.'],
    ['w-queue', 'warn', W, 'queue', 'Traffic queues likely', 'Queues are likely ahead. Be ready to slow down.'],
    ['w-danger', 'warn', W, 'danger', 'Other danger', 'Other danger ahead. A plate below the sign usually says what it is.'],
    // Orders (prohibitive)
    ['o-stop', 'order', 'stop', '', 'Stop and give way', 'You MUST stop at the solid white line, even if the road looks clear, and then give way. The only octagonal sign.'],
    ['o-give', 'order', 'give', '', 'Give way to traffic on major road', 'Give way to traffic on the major road. The only upside-down triangle.'],
    ['o-noentry', 'order', 'noentry', '', 'No entry for vehicular traffic', 'No vehicles may enter, often the exit end of a one-way street.'],
    ['o-20', 'order', C, 't:20', '20 mph speed limit', 'Maximum speed 20 mph.'],
    ['o-30', 'order', C, 't:30', '30 mph speed limit', 'Maximum speed 30 mph.'],
    ['o-40', 'order', C, 't:40', '40 mph speed limit', 'Maximum speed 40 mph.'],
    ['o-50', 'order', C, 't:50', '50 mph speed limit', 'Maximum speed 50 mph.'],
    ['o-nsl', 'order', 'nsl', '', 'National speed limit applies', 'National speed limit: for a car, 60 mph on a single carriageway and 70 mph on a dual carriageway or motorway.'],
    ['o-novehicles', 'order', C, '', 'No vehicles', 'No vehicles allowed, except bicycles being pushed.'],
    ['o-nomotor', 'order', C, 'car', 'No motor vehicles', 'Motor vehicles are not allowed.'],
    ['o-nolorry', 'order', C, 'lorry', 'No goods vehicles over 7.5 tonnes', 'No goods vehicles over the weight shown (usually 7.5 t) on a plate.'],
    ['o-noover', 'order', C, 'overtake', 'No overtaking', 'You must not overtake. The red car is the one that is not allowed to pass.'],
    ['o-noright', 'order', 'ban', 'right', 'No right turn', 'You must not turn right.'],
    ['o-noleft', 'order', 'ban', 'left', 'No left turn', 'You must not turn left.'],
    ['o-nou', 'order', 'ban', 'uturn', 'No U-turns', 'You must not make a U-turn.'],
    ['o-nocycle', 'order', C, 'cycle', 'No cycling', 'Cycling is not allowed.'],
    ['o-noped', 'order', C, 'ped', 'No pedestrians', 'Pedestrians are not allowed.'],
    ['o-height', 'order', C, 't:14\'6"', 'Maximum height', 'No vehicles over the height shown (14 feet 6 inches).'],
    ['o-nostop', 'order', 'noStop', '', 'No stopping (clearway)', 'No stopping at any time during the times shown, not even to pick up or set down passengers.'],
    ['o-nowait', 'order', 'noWait', '', 'No waiting', 'No waiting (parking) during the times shown on a plate; loading may still be allowed.'],
    // Orders (positive, blue circles)
    ['p-ahead', 'pos', B, 'up', 'Ahead only', 'You must go straight ahead only.'],
    ['p-left', 'pos', B, 'left', 'Turn left ahead', 'You must turn left ahead.'],
    ['p-keepl', 'pos', B, 'keepL', 'Keep left', 'Keep to the left of the sign, e.g. at a traffic island.'],
    ['p-either', 'pos', B, 'either', 'Pass either side', 'Vehicles may pass either side to reach the same destination.'],
    ['p-mini', 'pos', B, 'mini', 'Mini-roundabout', 'Mini-roundabout: give way to traffic from the right and go round the white central circle, not over it if you can avoid it.'],
    ['p-min30', 'pos', B, 't:30', 'Minimum speed', 'Minimum speed 30 mph. You must drive at least this fast unless it is unsafe.'],
    ['p-cycle', 'pos', B, 'cycle', 'Route for pedal cycles only', 'Route for bicycles only.'],
    ['p-shared', 'pos', B, 'sharedPed', 'Segregated pedestrian and cycle route', 'Pedestrians and cyclists share the route, each on their own side.'],
    // Information
    ['i-oneway', 'info', 'rect-b', 'up', 'One-way traffic', 'One-way traffic in the direction of the arrow. Rectangular = information.'],
    ['i-motorway', 'info', 'rect-b', 'motorway', 'Start of motorway', 'Motorway regulations apply from here. Learners may only drive here with an approved instructor in a dual-control car.'],
    ['i-park', 'info', 'rect-b', 't:P', 'Parking place', 'Parking is allowed here.'],
    ['i-hosp', 'info', 'rect-b', 't:H', 'Hospital ahead', 'Hospital ahead with an accident and emergency department (sign often shows a red cross or "A&E").'],
    ['i-bus', 'info', 'rect-b', 'busLane', 'Bus lane ahead', 'A bus lane ahead. Check the times on the sign before driving in it.'],
    ['i-primary', 'info', 'rect-g', 't:A40', 'Primary route', 'Green signs show primary routes (main A roads). Blue signs show motorways.'],
    ['i-tourist', 'info', 'rect-br', 't:Castle', 'Tourist attraction', 'Brown signs direct you to tourist attractions.'],
  ];

  function render(sg) {
    const [id, cat, shape, sym] = sg;
    let inner = '';
    if (sym.startsWith('t:')) {
      const t = sym.slice(2);
      const size = t.length <= 2 ? 48 : t.length <= 3 ? 38 : t.length <= 5 ? 26 : 22;
      inner = txt(t, size, 50, 'currentColor');
    } else inner = SYM[sym] || '';
    if (sg[6] === 'mirror') inner = `<g transform="translate(100 0) scale(-1 1)">${inner}</g>`;
    let body;
    if (shape === 'rect-b') body = SHAPES.rect(inner, BLUE);
    else if (shape === 'rect-g') body = SHAPES.rect(inner.replace('fill="currentColor"', `fill="${YEL}"`), GREEN);
    else if (shape === 'rect-br') body = SHAPES.rect(inner, BROWN);
    else if (sym.startsWith('t:') && shape === C) body = `<circle cx="50" cy="50" r="43" fill="#fff" stroke="${RED}" stroke-width="12"/>` + txt(sym.slice(2), sym.length > 5 ? 22 : 40, 52, '#111');
    else if (sym.startsWith('t:') && shape === B) body = `<circle cx="50" cy="50" r="48" fill="${BLUE}"/>` + txt(sym.slice(2), 42, 52, '#fff');
    else body = SHAPES[shape](inner);
    return `<svg viewBox="0 0 100 100" role="img" aria-label="${sg[4]}">${body}</svg>`;
  }

  window.SIGN_CATS = {
    warn: { name: 'Warning signs', note: 'Mostly triangular with a red border. They warn of a hazard ahead.' },
    order: { name: 'Signs giving orders', note: 'Circles give orders. A red circle tells you what you must NOT do.' },
    pos: { name: 'Positive instructions', note: 'Blue circles tell you what you MUST do.' },
    info: { name: 'Information signs', note: 'Rectangles inform: blue on motorways and local roads, green on primary routes, brown for tourist attractions.' },
  };
  // UK-only signs, and Ghana versions (km/h limits; mirrored where direction matters because Ghana drives on the right)
  const UK_ONLY = ['o-20', 'o-30', 'o-40', 'o-50', 'o-nsl', 'i-primary', 'i-tourist', 'p-min30', 'p-keepl', 'w-round', 'p-mini', 'w-2way'];
  const GH = [
    ['gh-30', 'order', C, 't:30', '30 km/h speed limit', 'Maximum speed 30 km/h, often near schools and busy streets.'],
    ['gh-50', 'order', C, 't:50', '50 km/h speed limit', 'Maximum speed 50 km/h: the usual limit in built-up areas.'],
    ['gh-80', 'order', C, 't:80', '80 km/h speed limit', 'Maximum speed 80 km/h.'],
    ['gh-100', 'order', C, 't:100', '100 km/h speed limit', 'Maximum speed 100 km/h, on some highways and motorways.'],
    ['gh-keepr', 'pos', B, 'keepL', 'Keep right', 'Keep to the right of the sign, e.g. at a traffic island or road works.', 'mirror'],
    ['gh-round', 'warn', W, 'round', 'Roundabout ahead', 'Roundabout ahead. Go round anticlockwise and give way to traffic already on the roundabout, coming from your left.', 'mirror'],
    ['gh-mini', 'pos', B, 'mini', 'Mini-roundabout', 'Mini-roundabout: go round anticlockwise and give way to traffic from the left.', 'mirror'],
    ['gh-2way', 'warn', W, 'twoway', 'Two-way traffic ahead', 'Two-way traffic straight ahead, often where a dual carriageway or one-way section ends. Keep right.', 'mirror'],
  ];
  const make = (r) => ({ id: r[0], cat: r[1], name: r[4], means: r[5], svg: render(r) });
  const shared = raw.filter((r) => !UK_ONLY.includes(r[0]));
  window.SIGN_SETS = {
    uk: raw.map(make),
    gh: [...shared.filter((r) => r[1] === 'warn'), GH[5], GH[7], ...GH.slice(0, 4), ...shared.filter((r) => r[1] !== 'warn'), GH[4], GH[6]].map(make),
  };
  window.SIGNS = window.SIGN_SETS.uk;
})();
