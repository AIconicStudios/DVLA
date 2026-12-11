/* Lessons. Each has: id, group, title, sum (one line), topic (for its check quiz), html. */
(function () {
  const fig = (svg, cap) => `<figure class="dia">${svg}<figcaption>${cap}</figcaption></figure>`;
  const key = (items) => `<div class="keyfacts"><h4>Remember</h4><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`;
  const warn = (t) => `<p class="warnbox">${t}</p>`;

  const PEDALS = fig(`<svg viewBox="0 0 360 200" class="svgd">
    <rect x="10" y="10" width="340" height="180" rx="14" class="d-bg"/>
    <g class="d-ink"><rect x="52" y="60" width="60" height="80" rx="8" class="d-part"/><rect x="150" y="70" width="64" height="70" rx="8" class="d-part"/><rect x="258" y="50" width="38" height="100" rx="8" class="d-part"/></g>
    <text x="82" y="105" class="d-lab" text-anchor="middle">C</text><text x="182" y="110" class="d-lab" text-anchor="middle">B</text><text x="277" y="105" class="d-lab" text-anchor="middle">A</text>
    <text x="82" y="165" class="d-cap" text-anchor="middle">Clutch</text><text x="182" y="165" class="d-cap" text-anchor="middle">Brake</text><text x="277" y="172" class="d-cap" text-anchor="middle">Accelerator</text>
    <text x="82" y="40" class="d-cap" text-anchor="middle">left foot</text><text x="230" y="35" class="d-cap" text-anchor="middle">right foot</text>
  </svg>`, 'Manual car pedals, left to right: C B A. An automatic has no clutch: only brake and accelerator, both worked with your right foot.');

  const HGATE = fig(`<svg viewBox="0 0 360 220" class="svgd">
    <rect x="10" y="10" width="340" height="200" rx="14" class="d-bg"/>
    <path d="M70 50V170M160 50V170M250 50V170M70 110H310M310 110V170" class="d-line"/>
    ${[[70, 50, '1'], [70, 170, '2'], [160, 50, '3'], [160, 170, '4'], [250, 50, '5'], [250, 170, '6'], [310, 170, 'R']].map(([x, y, t]) => `<circle cx="${x}" cy="${y}" r="20" class="d-knob${t === 'R' ? ' d-rev' : ''}"/><text x="${x}" y="${y + 7}" text-anchor="middle" class="d-knobt">${t}</text>`).join('')}
    <text x="200" y="102" class="d-cap" text-anchor="middle">neutral</text>
  </svg>`, 'A typical 6-speed "H" gate. The middle line is neutral. Reverse position varies: some cars need you to lift a collar or push down to select it.');

  const PRND = fig(`<svg viewBox="0 0 360 230" class="svgd">
    <rect x="10" y="10" width="340" height="210" rx="14" class="d-bg"/>
    <rect x="120" y="25" width="56" height="180" rx="28" class="d-part"/>
    ${[['P', 'Park', 'gearbox locked: only when stopped'], ['R', 'Reverse', 'only when stopped'], ['N', 'Neutral', 'no drive: car can roll'], ['D', 'Drive', 'normal driving forwards'], ['L/S/M', 'Low / Sport / Manual', 'hills, engine braking, + and − shifts']].map(([g, n, d], i) => `<text x="148" y="${58 + i * 35}" text-anchor="middle" class="d-knobt" style="font-size:${g.length > 2 ? 14 : 20}px">${g}</text><text x="196" y="${52 + i * 35}" class="d-cap2">${n}</text><text x="196" y="${68 + i * 35}" class="d-cap">${d}</text>`).join('')}
    <text x="60" y="120" class="d-cap" text-anchor="middle">foot on</text><text x="60" y="138" class="d-cap" text-anchor="middle">brake to</text><text x="60" y="156" class="d-cap" text-anchor="middle">move lever</text>
  </svg>`, 'An automatic gear selector. Many newer cars use a dial, buttons or a stalk, but the letters mean the same.');

  const BONNET = fig(`<svg viewBox="0 0 380 260" class="svgd">
    <path d="M30 40Q190 0 350 40L360 240H20z" class="d-bg"/>
    <rect x="120" y="70" width="140" height="100" rx="12" class="d-part"/><text x="190" y="125" text-anchor="middle" class="d-cap2">Engine</text>
    <rect x="160" y="80" width="18" height="34" rx="4" class="d-oil"/><text x="169" y="76" text-anchor="middle" class="d-small">1</text>
    <rect x="215" y="140" width="6" height="40" rx="3" class="d-dip"/><text x="230" y="190" class="d-small">2</text>
    <rect x="40" y="60" width="60" height="50" rx="8" class="d-cool"/><text x="70" y="90" text-anchor="middle" class="d-small">3</text>
    <rect x="280" y="60" width="44" height="34" rx="6" class="d-brake"/><text x="302" y="82" text-anchor="middle" class="d-small">4</text>
    <rect x="285" y="130" width="60" height="46" rx="6" class="d-batt"/><text x="315" y="158" text-anchor="middle" class="d-small">5</text>
    <rect x="40" y="140" width="56" height="44" rx="22" class="d-wash"/><text x="68" y="167" text-anchor="middle" class="d-small">6</text>
    <rect x="80" y="205" width="220" height="24" rx="4" class="d-rad"/><text x="190" y="222" text-anchor="middle" class="d-small">7</text>
  </svg>`, '1 Oil filler cap (often yellow or black, oil-can symbol) · 2 Dipstick (often yellow or orange handle) · 3 Coolant expansion tank (pink/blue/green liquid) · 4 Brake fluid reservoir · 5 Battery · 6 Screen-wash reservoir (blue cap, windscreen symbol) · 7 Radiator at the front. Layouts vary: check your handbook.');

  const STUDS = fig(`<svg viewBox="0 0 380 200" class="svgd">
    <rect x="10" y="10" width="360" height="180" rx="14" class="d-road"/>
    <rect x="10" y="150" width="360" height="40" class="d-hs"/>
    <path d="M10 60H370M10 100H370" class="d-lane"/>
    <path d="M10 150H370" stroke="#fff" stroke-width="3"/><path d="M10 20H370" stroke="#fff" stroke-width="3"/>
    ${[40, 120, 200, 280, 350].map((x) => `<circle cx="${x}" cy="150" r="6" fill="#e3262d"/><circle cx="${x}" cy="20" r="6" fill="#f6a800"/><circle cx="${x + 20}" cy="60" r="5" fill="#fff"/><circle cx="${x + 20}" cy="100" r="5" fill="#fff"/>`).join('')}
    <text x="190" y="175" text-anchor="middle" class="d-small">hard shoulder: red studs on its edge</text>
    <text x="190" y="44" text-anchor="middle" class="d-small" fill="#fff">amber studs: central reservation</text>
    <text x="190" y="85" text-anchor="middle" class="d-small" fill="#fff">white studs: between lanes</text>
  </svg>`, 'Motorway reflective studs. Green studs (not shown) mark slip roads and lay-bys. Mnemonic: "Red on the left, amber on the right".');

  window.LESSONS = [
    { id: 'route', group: 'Getting started', title: 'Your route to a full licence', topic: 'docs', sum: 'Provisional licence, theory, lessons, practical test.',
      html: `<p>The journey has four stages. Most people take 40–50 hours of lessons plus about 20 hours of private practice.</p>
      <ol class="steps"><li><b>Provisional licence.</b> Apply on GOV.UK from 15 years 9 months (costs about £34 online). You can drive from 17.</li>
      <li><b>Learn and practise.</b> With an approved driving instructor (ADI) or a supervisor aged 21+ who has held a full licence for 3 years. L plates front and back. You must be insured.</li>
      <li><b>Theory test</b> (about £23). Two parts on the same day: 50 multiple-choice questions in 57 minutes (pass mark 43) and hazard perception: 14 video clips, 15 hazards, pass mark 44 out of 75. Your pass lasts 2 years.</li>
      <li><b>Practical test</b> (about £62 weekday, £75 evenings, weekends and bank holidays). About 40 minutes. Up to 15 minor faults, no serious or dangerous faults.</li></ol>
      <h3>Manual or automatic?</h3>
      <p>Pass in a <b>manual</b> and you can drive both. Pass in an <b>automatic</b> (including electric cars) and your licence is for automatics only. Automatics are quicker to learn; manuals give more choice.</p>
      ${key(['Theory pass mark 43/50 + hazard perception 44/75', 'Practical: max 15 minors, 0 serious, 0 dangerous', 'Theory certificate valid for 2 years', 'Fees change: always check GOV.UK before booking'])}` },

    { id: 'cockpit', group: 'Getting started', title: 'Cockpit drill and core routines', topic: 'controls', sum: 'DSSSM, POM, MSM and PSL: the routines examiners watch for.',
      html: `<h3>Cockpit drill: DSSSM</h3><p>Every time you sit in the driving seat:</p>
      <ul class="tick"><li><b>Doors</b> – all shut properly.</li><li><b>Seat</b> – push the clutch (or brake in an auto) fully down with a slight bend in your knee; wrists can rest on top of the wheel with shoulders against the seat.</li><li><b>Steering</b> – adjust height and reach if possible; head restraint level with your eyes or top of your ears.</li><li><b>Seatbelt</b> – on, flat, not twisted.</li><li><b>Mirrors</b> – interior shows the whole rear window; door mirrors show a sliver of your own car and the horizon in the middle.</li></ul>
      <h3>Moving off: POM</h3><p><b>Prepare</b> the car (gear, gas, biting point), <b>Observe</b> (all mirrors and both blind spots), <b>Move</b> if safe. Signal only if it would help someone.</p>
      <h3>Hazards and turns: MSM + PSL</h3><p><b>Mirror – Signal – Manoeuvre</b>, where the manoeuvre is <b>Position – Speed – Look</b>. Use it before every turn, lane change, stop or overtake.</p>
      <h3>Holding the wheel</h3><p>Hands at "ten to two" or "quarter to three". Use <b>pull-push</b> steering: hands don't cross. Never steer with one hand except to change gear or use a control.</p>
      ${key(['DSSSM before every drive', 'POM to move off', 'MSM-PSL for every change of speed or direction', 'Final shoulder check before moving off'])}` },

    { id: 'manual', group: 'Driving the car', title: 'Driving a manual car', topic: 'controls', sum: 'Clutch, biting point, gears, stalls, hill starts.',
      html: `${PEDALS}
      <h3>What the clutch does</h3><p>The clutch connects the engine to the wheels. Pedal <b>down</b> = disconnected (you can change gear or stop without stalling). Pedal <b>up</b> = connected. The <b>biting point</b> is the middle zone where the plates first touch: the engine note drops and the car's nose rises slightly.</p>
      <h3>Moving off</h3><ol class="steps"><li>Clutch fully down, select 1st.</li><li>Set a little gas (a light, steady hum; about 1,500 rpm).</li><li>Lift the clutch slowly to the biting point and hold it still.</li><li>Observations: mirrors, right blind spot. Signal if needed.</li><li>Release the parking brake. Lift the clutch a touch more as you add gas.</li><li>Once moving, smoothly bring the clutch all the way up and take your foot off it.</li></ol>
      <h3>Changing gear</h3>${HGATE}
      <p>Clutch down, off the gas, change gear with the palm (guide the lever; don't grab), clutch up smoothly, back on the gas. Eyes on the road, not on the lever.</p>
      <table class="mini"><thead><tr><th>Gear</th><th>Rough speed</th><th>Use</th></tr></thead><tbody>
      <tr><td>1st</td><td>0–10 mph</td><td>Moving off, very slow junctions</td></tr><tr><td>2nd</td><td>10–20 mph</td><td>Most turns, speed bumps, slow traffic</td></tr><tr><td>3rd</td><td>20–30 mph</td><td>Town driving, hills</td></tr><tr><td>4th</td><td>30–40 mph</td><td>Faster town roads</td></tr><tr><td>5th / 6th</td><td>40 mph +</td><td>Main roads, dual carriageways, motorways</td></tr></tbody></table>
      <p>You may skip gears (e.g. 5th to 3rd); this is called <b>block changing</b>. Slow down with the brake first, then pick the gear for your new speed.</p>
      <h3>Stopping</h3><p>MSM, then brake gently and progressively. Press the clutch just before you stop (below about 10 mph) so you don't stall. Once stopped: parking brake on, neutral, feet off the pedals if staying a while.</p>
      <h3>Hill starts</h3><p>Uphill: more gas and a slightly higher biting point; the car should feel like it is straining against the parking brake before you release it. Downhill: select 1st (or 2nd), hold the footbrake, release the parking brake, then release the footbrake and let the clutch up as the car rolls.</p>
      <h3>Stalling</h3><p>Everyone stalls. Footbrake/parking brake on, clutch down or neutral, restart, then check all around again before moving off. Stalling isn't automatically a fault on test; how you recover matters.</p>
      ${warn('Avoid <b>coasting</b> (rolling with the clutch down or in neutral) and <b>riding the clutch</b> (resting your foot on it). Both reduce control and wear the car.')}
      ${key(['C-B-A: clutch, brake, accelerator', 'Left foot only for the clutch', 'Clutch down just before stopping', 'Listen to the engine: labouring = change down, screaming = change up'])}` },

    { id: 'auto', group: 'Driving the car', title: 'Driving an automatic or electric car', topic: 'controls', sum: 'P R N D, creep, kickdown, hold, regenerative braking.',
      html: `${PRND}
      <h3>The golden rules</h3><ul class="tick"><li>Use <b>only your right foot</b> for both brake and accelerator. Tuck your left foot away.</li><li>Start the engine with your foot on the brake and the selector in <b>P</b>.</li><li>Only change between P, R and D when the car is <b>completely stopped</b>, with your foot on the brake.</li></ul>
      <h3>Creep</h3><p>In D or R most automatics move slowly without the accelerator. Use the brake to control creep when manoeuvring and in queues. Electric cars may or may not creep, depending on settings.</p>
      <h3>Kickdown</h3><p>Pressing the accelerator firmly makes the gearbox drop a gear or two for faster acceleration, e.g. when joining a fast road. Plan ahead to avoid needing it.</p>
      <h3>Stopping and parking</h3><p>At a short stop, keep the footbrake on in D. At a longer stop, apply the parking brake (or use <b>Auto Hold</b>). When parking: stop, parking brake on, select P, then switch off.</p>
      <h3>Hills</h3><p>Hill-hold or the brake stops you rolling back. On long descents select a lower range (L, 2, or M and the minus paddle) for engine braking.</p>
      <h3>Electric cars and hybrids</h3><ul class="tick"><li>A green <b>READY</b> light means the car will move, though it is silent.</li><li><b>Regenerative braking</b>: lifting off the accelerator slows the car and recharges the battery. Strong regen allows "one-pedal" driving. Brake lights come on automatically when regen slows you hard.</li><li>Quiet at low speed: pedestrians may not hear you. Watch carefully in car parks.</li><li>Fast acceleration: be gentle on wet roads.</li></ul>
      ${key(['Right foot only', 'Foot on brake to move the selector', 'P only when stopped; parking brake when parked', 'Automatic test = automatic-only licence'])}` },

    { id: 'parts', group: 'Know your car', title: 'Car parts explained', topic: 'parts', sum: 'What is under the bonnet, and what each part does.',
      html: `${BONNET}
      <div class="grid2">
      <div><h3>Engine and power</h3><dl class="defs"><dt>Engine</dt><dd>Burns fuel (or uses a motor in an EV) to make power.</dd><dt>Battery</dt><dd>12-volt; starts the car and powers electrics when the engine is off.</dd><dt>Alternator</dt><dd>Recharges the battery while the engine runs.</dd><dt>Starter motor</dt><dd>Turns the engine to start it. Clicking but no start = flat battery or faulty starter.</dd><dt>Timing (cam) belt</dt><dd>Keeps valves and pistons in time; replace at the interval in the service book.</dd><dt>Spark plugs / glow plugs</dt><dd>Petrol uses sparks; diesel uses glow plugs to help cold starts.</dd></dl></div>
      <div><h3>Cooling and fluids</h3><dl class="defs"><dt>Radiator</dt><dd>Cools the coolant using airflow and a fan.</dd><dt>Coolant (antifreeze)</dt><dd>Carries heat away; stops freezing in winter.</dd><dt>Engine oil</dt><dd>Lubricates moving parts. Check monthly.</dd><dt>Brake fluid</dt><dd>Hydraulic fluid that carries your foot pressure to the brakes.</dd><dt>Screen-wash</dt><dd>Must work by law; MOT check.</dd></dl></div>
      <div><h3>Drive and wheels</h3><dl class="defs"><dt>Clutch</dt><dd>Connects engine to gearbox (manuals).</dd><dt>Gearbox</dt><dd>Changes the gear ratio so the engine stays at a useful speed.</dd><dt>Brakes</dt><dd>Discs and pads (sometimes drums at the rear). ABS stops them locking.</dd><dt>Suspension</dt><dd>Springs and shock absorbers keep tyres on the road.</dd><dt>Steering</dt><dd>Usually power-assisted (electric or hydraulic).</dd><dt>Tyres</dt><dd>Your only contact with the road: about the size of a hand each.</dd></dl></div>
      <div><h3>Exhaust and emissions</h3><dl class="defs"><dt>Catalytic converter</dt><dd>Turns harmful gases into less harmful ones.</dd><dt>DPF (diesel)</dt><dd>Traps soot; needs regular faster runs to clean.</dd><dt>AdBlue (diesel)</dt><dd>Fluid that cuts NOx emissions; topped up from a separate filler.</dd></dl></div></div>
      <h3>Leaks: what colour?</h3><table class="mini stack"><thead><tr><th>Colour</th><th>Probably</th><th>Action</th></tr></thead><tbody>
      <tr><td>Clear, like water, front of car</td><td>Air-con condensation</td><td>Normal</td></tr><tr><td>Brown or black, oily</td><td>Engine oil</td><td>Check level; get leak fixed</td></tr><tr><td>Green, pink, orange or blue, sweet smell</td><td>Coolant</td><td>Check level when cold; poisonous to pets</td></tr><tr><td>Clear to yellow, slippery, near a wheel</td><td>Brake fluid</td><td>Do not drive. Get help</td></tr><tr><td>Red</td><td>Automatic gearbox or power-steering fluid</td><td>Get checked soon</td></tr><tr><td>Smells of petrol or diesel</td><td>Fuel leak</td><td>Fire risk: don't drive</td></tr></tbody></table>` },

    { id: 'checks', group: 'Know your car', title: 'Vehicle checks: POWDERY and tyres', topic: 'safety', sum: 'Quick checks before driving, and how to do them.',
      html: `<p>Before a long journey, and at least weekly, run through <b>POWDERY</b>:</p>
      <dl class="defs big"><dt>P – Petrol</dt><dd>Enough fuel (or charge) for the trip plus a margin. Right fuel for the car.</dd>
      <dt>O – Oil</dt><dd>Engine off, on level ground, wait a few minutes. Pull the dipstick, wipe, re-insert fully, pull out: level between min and max. Top up through the filler cap, a little at a time.</dd>
      <dt>W – Water</dt><dd>Coolant between MIN and MAX on the expansion tank (check cold). Screen-wash topped up.</dd>
      <dt>D – Damage</dt><dd>Walk round: dents, cracked glass, mirrors, wiper blades, number plates clean and readable.</dd>
      <dt>E – Electrics</dt><dd>All lights, indicators, brake lights (use a reflection or a helper), horn, warning lights out after starting.</dd>
      <dt>R – Rubber</dt><dd>Tyres: pressure (cold), tread at least 1.6 mm, no cuts, bulges or exposed cord. Wiper rubbers not split.</dd>
      <dt>Y – You</dt><dd>Fit to drive: not tired, no alcohol, no medicines that cause drowsiness, glasses if needed.</dd></dl>
      <h3>Tyre tread: the 20p test</h3><p>Put a 20p coin into the main grooves. If you can see the outer band of the coin, the tread may be close to or below the legal limit of <b>1.6 mm</b>. Many experts recommend replacing at 3 mm. Tread-wear indicator bars in the grooves show when it's at 1.6 mm.</p>
      ${key(['Minimum tread 1.6 mm, central ¾, whole circumference', 'Check pressures cold; figures in the handbook or door pillar', 'Up to £2,500 fine and 3 points per illegal tyre', 'Clean lights, windows and plates are a legal requirement'])}` },

    { id: 'showme', group: 'Know your car', title: 'Show me, tell me questions', topic: 'test', sum: 'All 21 questions you could be asked on test, with answers.', widget: 'showme',
      html: `<p>On the practical test you get one <b>tell me</b> question before you drive (you explain), and one <b>show me</b> question while driving (you do it, safely). Getting one wrong is a driving fault, but losing control of the car while doing it can be a serious fault. Tap a card to reveal a model answer, then mark yourself.</p>` },

    { id: 'lightsles', group: 'Know your car', title: 'Dashboard warning lights', topic: 'lights', sum: 'The colour code, and the lights you must never ignore.', widget: 'lightsintro',
      html: `<p>Dashboard lights follow a traffic-light colour code:</p>
      <ul class="colkey"><li><span class="dot red"></span><b>Red</b> – serious or safety problem. Stop safely as soon as possible and investigate. Don't drive on.</li><li><span class="dot amber"></span><b>Amber / yellow</b> – something needs attention soon, or a system is off. Drive carefully and get it checked.</li><li><span class="dot green"></span><b>Green</b> – a system is on and working (lights, indicators, cruise).</li><li><span class="dot blue"></span><b>Blue</b> – main beam is on (or engine cold).</li></ul>
      <p>When you turn the ignition on, most lights come on briefly as a bulb check, then go out once the engine starts. A light that stays on means there's a problem. The full library, with every light and what to do, is in the <a href="#lights">Lights</a> tab.</p>
      <h3>Never ignore</h3>` },

    { id: 'signsles', group: 'The road', title: 'How road signs work', topic: 'signs', sum: 'Shapes and colours tell you the type of sign at a glance.', widget: 'signsintro',
      html: `<div class="grid3 shapes"><div><b>Circles give orders.</b> Red ring = must not. Blue circle = must do.</div><div><b>Triangles warn.</b> A hazard is ahead.</div><div><b>Rectangles inform.</b> Directions and information.</div></div>
      <p>Two signs have unique shapes so you can recognise them even covered in snow or from behind: the octagonal <b>STOP</b> and the upside-down triangle <b>GIVE WAY</b>.</p>
      <p>Direction sign colours: <b>blue</b> = motorway, <b>green</b> = primary route, <b>white</b> = local route, <b>brown</b> = tourist attraction, <b>yellow</b> = diversion or temporary. Every sign is in the <a href="#signs">Signs</a> tab.</p>` },

    { id: 'markings', group: 'The road', title: 'Road markings', topic: 'rules', sum: 'Lines along and across the road, and what they allow.',
      html: `<h3>Lines across the road</h3><dl class="defs"><dt>Single solid white line + STOP sign</dt><dd>You must stop at the line.</dd><dt>Double broken white line</dt><dd>Give way to traffic on the major road.</dd><dt>Single broken line</dt><dd>Give way at a roundabout or mini-roundabout.</dd><dt>Advanced stop line (box with bike symbol)</dt><dd>Space for cyclists at lights. If the first line is red when you reach it, stop behind it.</dd></dl>
      <h3>Lines along the road</h3><dl class="defs"><dt>Short broken centre line</dt><dd>Normal lane line.</dd><dt>Long dashes, short gaps</dt><dd>Hazard warning line: don't cross unless you can see the road is clear well ahead.</dd><dt>Double white, solid nearest you</dt><dd>Must not cross or straddle (except to enter a side road or pass something stopped or moving at 10 mph or less, like a cyclist or road-maintenance vehicle). No stopping or parking.</dd><dt>Double white, broken nearest you</dt><dd>You may cross to overtake if safe, and get back before a solid line on your side.</dd><dt>Hatched area, broken border</dt><dd>Don't enter unless necessary and safe.</dd><dt>Hatched area, solid border</dt><dd>Must not enter except in an emergency.</dd></dl>
      <h3>Edge of road</h3><table class="mini stack"><thead><tr><th>Marking</th><th>Meaning</th></tr></thead><tbody><tr><td>Double yellow lines</td><td>No waiting at any time (unless plates show seasonal times)</td></tr><tr><td>Single yellow line</td><td>No waiting during the times on nearby plates</td></tr><tr><td>Double red lines</td><td>Red route: no stopping at any time</td></tr><tr><td>Yellow marks on kerb</td><td>Loading restrictions</td></tr><tr><td>Yellow zigzags</td><td>Keep clear (e.g. school entrance) during times shown</td></tr><tr><td>White zigzags</td><td>Pedestrian crossing: no parking, waiting or overtaking the lead vehicle</td></tr><tr><td>Yellow box junction</td><td>Don't enter unless your exit is clear</td></tr></tbody></table>` },

    { id: 'junctions', group: 'The road', title: 'Junctions and roundabouts', topic: 'rules', sum: 'Turning left and right, emerging, roundabout lanes.',
      html: `<h3>Approaching any junction</h3><p>Use MSM-PSL. Look early for the junction type: is it give way, stop, traffic lights, or unmarked? Look right, left, right again, and keep looking as you emerge. Take extra care for motorcyclists and cyclists hidden by the windscreen pillars: move your head.</p>
      <h3>Turning left</h3><p>Keep left, slow down early, check your left mirror for cyclists, and don't swing out. Give way to pedestrians crossing or waiting to cross the side road.</p>
      <h3>Turning right</h3><p>Position just left of the centre line. Wait opposite the side road if oncoming traffic, with your wheels <b>straight</b> (so a shunt from behind doesn't push you into oncoming traffic). Do a right-shoulder check for overtaking motorbikes before you turn.</p>
      <h3>Roundabouts</h3><ul class="tick"><li>Give way to traffic from the <b>right</b> unless signs or markings say otherwise.</li><li><b>Left (first exit):</b> signal left, approach in the left lane, keep left.</li><li><b>Straight on:</b> no signal on approach, usually left lane (or as markings show), signal left after passing the exit before yours.</li><li><b>Right (later exits):</b> signal right, approach in the right lane, keep right, then signal left after passing the exit before yours.</li><li>Watch out for cyclists and horse riders, who may stay in the left lane while going right round.</li><li>Mini-roundabouts: same rules; avoid driving over the white circle; U-turns may not be possible.</li></ul>
      <h3>Crossroads and box junctions</h3><p>Unmarked crossroads: no one has priority. At a yellow box, enter only if your exit is clear (except when turning right and blocked only by oncoming traffic or right-turners).</p>` },

    { id: 'speed', group: 'The road', title: 'Speed limits and stopping distances', topic: 'margins', sum: 'National limits and the numbers that always come up.', widget: 'stopping',
      html: `<table class="mini stack"><thead><tr><th>Vehicle</th><th>Built-up</th><th>Single c\'way</th><th>Dual c\'way</th><th>Motorway</th></tr></thead><tbody>
      <tr><td>Cars, motorcycles, car-derived vans</td><td>30</td><td>60</td><td>70</td><td>70</td></tr>
      <tr><td>Cars towing caravans or trailers</td><td>30</td><td>50</td><td>60</td><td>60</td></tr>
      <tr><td>Goods vehicles over 7.5 t (England & Wales)</td><td>30</td><td>50</td><td>60</td><td>60</td></tr></tbody></table>
      <p class="small">Figures in mph. "Built-up" means a road with street lights, unless signs say otherwise. In Wales most of these roads became 20 mph in September 2023. A limit is a maximum, not a target.</p>
      <h3>Typical stopping distances</h3><p>Thinking distance (in metres) is roughly the speed in mph × 0.3. The rest is braking distance, which grows much faster than speed. Tap a speed:</p>` },

    { id: 'crossings', group: 'The road', title: 'Pedestrian crossings and vulnerable road users', topic: 'vulnerable', sum: 'Zebra, pelican, puffin, toucan, pegasus, and the 2022 hierarchy.',
      html: `<table class="mini stack"><thead><tr><th>Crossing</th><th>How to spot it</th><th>What you do</th></tr></thead><tbody>
      <tr><td>Zebra</td><td>Black and white stripes, flashing yellow beacons, zigzags</td><td>Give way to anyone waiting or on the crossing</td></tr>
      <tr><td>Pelican</td><td>Lights, with the pedestrian signal on the far side</td><td>Flashing amber: give way to people on it, go if clear</td></tr>
      <tr><td>Puffin</td><td>Lights; sensors and a pedestrian signal on the near side</td><td>No flashing amber; normal light sequence</td></tr>
      <tr><td>Toucan</td><td>Wider, for pedestrians and cyclists ("two can" cross)</td><td>No flashing amber</td></tr>
      <tr><td>Pegasus / equestrian</td><td>High push buttons for riders</td><td>As for toucan; horses cross too</td></tr>
      <tr><td>School crossing patrol</td><td>"Stop – children" lollipop sign</td><td>You must stop</td></tr></tbody></table>
      <h3>The hierarchy of road users (2022)</h3><ul class="tick"><li><b>H1:</b> Those who can do the greatest harm have the greatest responsibility to reduce the danger they pose.</li><li><b>H2:</b> At a junction, give way to pedestrians crossing or waiting to cross a road you are turning into or out of. Give way to people waiting at a zebra.</li><li><b>H3:</b> Don't cut across people cycling, riding horses or driving horse-drawn vehicles going ahead when you turn.</li></ul>
      <h3>Passing distances</h3><table class="mini"><thead><tr><th>Passing</th><th>Leave at least</th></tr></thead><tbody><tr><td>Cyclists, up to 30 mph</td><td>1.5 m</td></tr><tr><td>Horses or horse-drawn vehicles</td><td>2 m, at under 10 mph</td></tr><tr><td>Pedestrians walking in the road</td><td>2 m, at low speed</td></tr></tbody></table>
      <p>Open your door with the <b>Dutch reach</b> (the hand furthest from the door) so you naturally look back for cyclists.</p>` },

    { id: 'motorways', group: 'The road', title: 'Motorways and smart motorways', topic: 'motorway', sum: 'Joining, lanes, studs, signals, breakdowns.',
      html: `${STUDS}
      <h3>Joining and leaving</h3><p>Use the slip road to match the speed of traffic, then merge into a safe gap. Don't expect people to move over. When leaving, watch for countdown markers (300, 200, 100 yards) and signal in good time.</p>
      <h3>Lane discipline</h3><p>Drive in the left lane. Overtake on the right, then move back. Don't hog the middle lane. Keep a 2-second gap (4 in wet).</p>
      <h3>Smart motorways</h3><ul class="tick"><li>A <b>red X</b> over a lane: closed. You must not drive in it.</li><li>Speeds shown in a red ring are legal limits.</li><li>A solid white line marks a hard shoulder; a broken line means it is a live lane.</li><li><b>Emergency areas</b>: blue signs with an orange SOS phone, about every 1–1.5 miles.</li></ul>
      <h3>If you break down</h3><ol class="steps"><li>Signal left and get to the hard shoulder, emergency area, or leave at the next exit if you can.</li><li>Hazard lights on (sidelights too at night or in fog).</li><li>Get out by the left-hand doors, keep animals in the car, and wait behind the barrier.</li><li>Call for help from an emergency phone (the marker posts point to the nearest) or your mobile.</li><li>If stuck in a live lane and you can't get out safely: stay in the car, seatbelt on, hazards on, call 999.</li></ol>
      ${key(['Learners only with an ADI in a dual-control car', 'Red X = lane closed', 'Never reverse, U-turn or walk on the carriageway', 'Studs: red left, amber right, white lanes, green slip roads'])}` },

    { id: 'conditions', group: 'The road', title: 'Lights, night and bad weather', topic: 'handling', sum: 'When to use which lights; rain, fog, ice, snow, wind.',
      html: `<table class="mini stack"><thead><tr><th>Light</th><th>When</th></tr></thead><tbody><tr><td>Sidelights</td><td>Parking at night on roads over 30 mph; dusk</td></tr><tr><td>Dipped headlights</td><td>Night, and whenever visibility is seriously reduced (generally less than 100 m)</td></tr><tr><td>Main beam</td><td>Unlit roads at night, when you won't dazzle anyone</td></tr><tr><td>Fog lights</td><td>Visibility under 100 m; off when it clears</td></tr><tr><td>Hazard lights</td><td>Stopped and causing an obstruction; briefly on motorways to warn of a hazard ahead</td></tr></tbody></table>
      <h3>Weather</h3><dl class="defs"><dt>Rain</dt><dd>Double your gap (4 seconds). Watch for aquaplaning: if steering goes light, ease off the gas and don't brake.</dd><dt>Fog</dt><dd>Dipped lights, slow down, keep a gap so you can stop within the distance you can see. Don't hang on to tail lights.</dd><dt>Ice and snow</dt><dd>Stopping distance up to 10×. Clear all windows and the roof. Move off in 2nd, gentle controls, high gear downhill. Brake before bends.</dd><dt>Wind</dt><dd>Watch cyclists, motorcyclists and high-sided vehicles; take care on bridges and gaps between buildings.</dd><dt>Bright sun</dt><dd>Use the visor; slow down when dazzled. Take sunglasses off in tunnels.</dd><dt>Floods</dt><dd>Don't enter deep or fast water. Drive slowly in 1st with slightly higher revs, then test your brakes.</dd></dl>
      <h3>Skids</h3><p>Usually caused by the driver. Ease off the controls, steer gently in the direction of the skid, and don't brake harshly. ABS lets you steer while braking hard: press firmly and keep pressing.</p>` },

    { id: 'hazards', group: 'Theory test', title: 'Hazard perception explained', topic: 'hazard', sum: 'How the test scores you, and how to spot developing hazards.',
      html: `<p>You watch <b>14 video clips</b> filmed from a driver's view. There are <b>15 developing hazards</b> (one clip has two). You score up to <b>5 points</b> for each depending on how early you click. Pass mark: <b>44 out of 75</b>.</p>
      <h3>What counts as a developing hazard?</h3><p>Something that would make you <b>change speed or direction</b>. A parked car is a potential hazard; it becomes a developing hazard when its door opens, its indicator comes on or a pedestrian steps out from behind it.</p>
      <h3>How to score well</h3><ul class="tick"><li>Click when you <b>first notice</b> the hazard starting to develop, then click again a couple of times as it develops. Two or three clicks per hazard is fine.</li><li>Don't click constantly or in a pattern: the system scores that clip zero.</li><li>Scan the whole screen: mirrors, side roads, pavements, far ahead.</li><li>Typical clues: a ball, a child near the kerb, a bus at a stop, brake lights, a cyclist looking back, a horse rider, a lorry turning, an indicator on a parked car, a car edging out of a junction.</li></ul>
      <h3>Practise in real life</h3><p>As a passenger or during lessons, say out loud what you see: "Car indicating, may pull out. Pedestrian looking to cross." This commentary driving trains your eyes for the test and for real driving.</p>` },

    { id: 'problems', group: 'When things go wrong', title: 'Car problems: symptom finder', topic: 'parts', sum: 'Noises, smells, smoke and what to do.', widget: 'problems',
      html: `<p>Pick a symptom to see the likely causes and what to do. When unsure, stop safely and get help: breakdown services exist for exactly this.</p>` },

    { id: 'emergencies', group: 'When things go wrong', title: 'Breakdowns, collisions and first aid', topic: 'incidents', sum: 'What to do at the scene, by law and to help.',
      html: `<h3>If you break down (normal road)</h3><ol class="steps"><li>Get the car off the road if possible. Hazard lights on.</li><li>If safe, put a warning triangle at least <b>45 metres</b> behind on the same side (never on a motorway).</li><li>Wear something bright; keep passengers away from traffic.</li><li>Call your breakdown provider.</li></ol>
      <h3>If you're involved in a collision</h3><p>By law you must <b>stop</b>. Give your name and address, the owner's name and address, and the registration number to anyone with reasonable grounds to ask. If you don't give them at the scene, report it to the police <b>as soon as possible and within 24 hours</b>. If anyone is injured, show your insurance certificate to the police (or produce it within 7 days).</p>
      <p>Then: switch off engines, no smoking, call 999 if anyone is hurt or the road is blocked, take photos, and note witnesses, time, place, weather and road conditions.</p>
      <h3>First aid: DR ABC</h3><dl class="defs"><dt>Danger</dt><dd>Make sure you and others are safe first.</dd><dt>Response</dt><dd>Talk to them, gently shake shoulders.</dd><dt>Airway</dt><dd>Tilt head back gently, lift the chin.</dd><dt>Breathing</dt><dd>Look, listen and feel for up to 10 seconds.</dd><dt>Compressions</dt><dd>If not breathing normally: call 999, then 30 chest compressions (5–6 cm deep, 100–120 a minute) and 2 rescue breaths, repeated.</dd></dl>
      <ul class="tick"><li><b>Bleeding:</b> firm pressure on the wound with a clean pad; raise the limb if possible.</li><li><b>Burns:</b> cool with clean cool water for at least 10 minutes; don't remove anything stuck to the skin.</li><li><b>Motorcyclist:</b> don't remove their helmet unless it is essential.</li><li>Don't move casualties unless they are in further danger. Don't give them anything to eat or drink.</li></ul>
      <h3>Special places</h3><p><b>Level crossings:</b> if you stall, get everyone out and phone the signal operator. <b>Tunnels:</b> hazard lights, engine off, use the emergency point. <b>Fire:</b> get everyone out and away, call 999, don't open the bonnet.</p>` },

    { id: 'law', group: 'Law and money', title: 'Documents, law and penalties', topic: 'docs', sum: 'Insurance, tax, MOT, points, drink and phones.',
      html: `<h3>To drive legally you need</h3><ul class="tick"><li>A valid licence (provisional with L plates and supervision, or full).</li><li>Insurance (at least third party).</li><li>Vehicle tax (VED), unless the car is SORN.</li><li>An MOT if the car is over 3 years old (4 in Northern Ireland).</li></ul>
      <h3>Key penalties</h3><table class="mini stack"><thead><tr><th>Offence</th><th>Typical penalty</th></tr></thead><tbody>
      <tr><td>Hand-held phone</td><td>6 points + £200</td></tr><tr><td>No insurance</td><td>6–8 points, unlimited fine, possible ban</td></tr><tr><td>Speeding (fixed penalty)</td><td>3 points + £100 minimum</td></tr><tr><td>Drink or drug driving</td><td>Minimum 12-month ban, unlimited fine, possible prison</td></tr><tr><td>Illegal tyre</td><td>3 points + up to £2,500 per tyre</td></tr><tr><td>Not wearing a seatbelt</td><td>Up to £500</td></tr><tr><td>Failing to tell DVLA of an address change</td><td>Up to £1,000</td></tr></tbody></table>
      ${warn('<b>New Drivers Act:</b> get 6 or more points within 2 years of passing and your licence is revoked. One phone offence is enough.')}
      <h3>Alcohol limits</h3><table class="mini"><thead><tr><th></th><th>England, Wales, NI</th><th>Scotland</th></tr></thead><tbody><tr><td>Breath (µg/100 ml)</td><td>35</td><td>22</td></tr><tr><td>Blood (mg/100 ml)</td><td>80</td><td>50</td></tr><tr><td>Urine (mg/100 ml)</td><td>107</td><td>67</td></tr></tbody></table>
      <p>The only safe amount is none. Alcohol can still be in your system the next morning.</p>
      <h3>Tell DVLA if</h3><p>You change your name or address, buy or sell a car, or develop a medical condition that could affect your driving (such as epilepsy, some heart conditions or sight problems).</p>` },

    { id: 'eco', group: 'Law and money', title: 'Eco-safe driving', topic: 'handling', sum: 'Save fuel and drive more safely at the same time.',
      html: `<ul class="tick"><li>Plan ahead and read the road so you brake less and coast less (in gear).</li><li>Accelerate gently and change up early (around 2,000 rpm diesel, 2,500 petrol).</li><li>Keep tyres at the right pressure.</li><li>Remove roof racks and extra weight.</li><li>Use air-con sparingly at low speed; above about 50 mph open windows add drag.</li><li>Switch off when stopped for a while (start-stop does this for you).</li><li>Stick to speed limits: 70 mph uses up to 9% more fuel than 60 mph.</li></ul>` },

    { id: 'practical', group: 'The practical test', title: 'The practical test, step by step', topic: 'test', sum: 'Eyesight, manoeuvres, independent drive, faults and how to pass.',
      html: `<ol class="steps"><li><b>Eyesight check:</b> read a number plate from 20 metres. Fail = test over.</li><li><b>Tell me question</b> (before you drive).</li><li><b>General driving</b> (about 20 minutes) through different roads and traffic, possibly including a dual carriageway.</li><li><b>Reversing manoeuvre</b>: one of parallel park at the side of the road, park in a bay (drive in and reverse out, or reverse in and drive out), or pull up on the right, reverse about 2 car lengths and rejoin traffic.</li><li><b>Emergency stop</b> in about 1 in 3 tests.</li><li><b>Independent driving</b> (about 20 minutes) following a sat nav or signs. A wrong turn isn't a fault if done safely.</li><li><b>Show me question</b> (while driving).</li><li><b>Result and debrief.</b></li></ol>
      <h3>Faults</h3><table class="mini stack"><thead><tr><th>Type</th><th>Meaning</th><th>Allowed</th></tr></thead><tbody><tr><td>Driving fault (minor)</td><td>Not dangerous, but could become serious if repeated</td><td>Up to 15</td></tr><tr><td>Serious fault</td><td>Potentially dangerous</td><td>0</td></tr><tr><td>Dangerous fault</td><td>Actual danger to you, the examiner, the public or property</td><td>0</td></tr></tbody></table>
      <h3>Top reasons for failing</h3><ol><li>Not making effective observations at junctions</li><li>Not using mirrors correctly when changing direction</li><li>Not moving off safely</li><li>Incorrect positioning when turning right at junctions</li><li>Not having proper control of the steering</li><li>Not responding correctly to traffic lights</li><li>Poor positioning on the road</li><li>Not responding to road signs and markings</li><li>Poor lane discipline on roundabouts</li><li>Not keeping control of the car during reverse parking</li></ol>
      <h3>On the day</h3><ul class="tick"><li>Bring your provisional licence (photocard). Your car must be taxed, insured, roadworthy, have L plates, an extra interior mirror for the examiner, and a passenger head restraint.</li><li>Take a lesson just before the test to warm up.</li><li>Drive as you've been taught. If you make a mistake, put it behind you and keep going.</li><li>If unsure of an instruction, ask the examiner to repeat it.</li></ul>` },
  ];

  window.SHOWME = [
    ['tell', 'Tell me how you\'d check that the brakes are working before starting a journey.', 'Brakes should not feel spongy or slack. Test them as you set off: the car should not pull to one side.'],
    ['tell', 'Tell me where you\'d find the information for the recommended tyre pressures for this car and how tyre pressures should be checked.', 'In the manufacturer\'s guide (handbook), often also on a sticker in the door pillar or fuel flap. Use a reliable pressure gauge, check and adjust when tyres are cold, and don\'t forget the spare. Refit the valve caps.'],
    ['tell', 'Tell me how you make sure your head restraint is correctly adjusted so it provides the best protection in the event of a crash.', 'Adjust it so the rigid part is at least as high as the eyes or top of the ears, and as close to the back of the head as is comfortable. (Some restraints aren\'t adjustable.)'],
    ['tell', 'Tell me how you\'d check the tyres to make sure they have enough tread depth and that their general condition is safe to use on the road.', 'No cuts or bulges. At least 1.6 mm of tread across the central three-quarters of the breadth of the tyre, and around the entire outer circumference.'],
    ['tell', 'Tell me how you\'d check that the headlights and tail lights are working.', 'Switch on the lights (ignition on if needed), then walk round the car and check. Or use reflections in windows or garage doors.'],
    ['tell', 'Tell me how you\'d know if there was a problem with your anti-lock braking system.', 'The ABS warning light would stay on (if it comes on, it should go out after the engine starts).'],
    ['tell', 'Tell me how you\'d check the direction indicators are working.', 'Switch on the hazard warning lights and walk round the car to check all indicators are working.'],
    ['tell', 'Tell me how you\'d check the brake lights are working on this car.', 'Press the brake pedal and use reflections in windows or garage doors, or ask someone to help.'],
    ['tell', 'Tell me how you\'d check the power-assisted steering is working before starting a journey.', 'If the steering becomes heavy, the system may not be working. Before starting: gently hold the wheel while starting the engine and you should feel a slight movement as the system activates. Turning the wheel just after moving off will also show it is working.'],
    ['tell', 'Tell me how you\'d switch on the rear fog light(s) and explain when you\'d use it/them. (No need to exit the car.)', 'Switch on dipped headlights, then use the fog light switch (show the warning light on the dash). Use them when visibility is reduced to 100 metres or less.'],
    ['tell', 'Tell me how you switch your headlight from dipped to main beam and explain how you\'d know the main beam is on.', 'Push or pull the headlight stalk (show it). The blue main beam warning light comes on in the dashboard.'],
    ['tell', 'Open the bonnet and tell me how you\'d check that the engine has enough oil.', 'Find the dipstick, pull it out, wipe it, push it back fully, pull it out again and check the level is between the minimum and maximum marks. Top up through the oil filler cap if needed.'],
    ['tell', 'Open the bonnet and tell me how you\'d check that the engine has enough engine coolant.', 'Look at the high and low level markings on the coolant reservoir and make sure the level is between them. Check when the engine is cold.'],
    ['tell', 'Open the bonnet and tell me how you\'d check that you have a safe level of hydraulic brake fluid.', 'Find the brake fluid reservoir and check the level against the high and low markings.'],
    ['show', 'When it\'s safe to do so, can you show me how you wash and clean the rear windscreen?', 'Operate the rear washer and wiper control briefly while keeping control of the car.'],
    ['show', 'When it\'s safe to do so, can you show me how you wash and clean the front windscreen?', 'Operate the front washer stalk/control so washer fluid sprays and the wipers clear the screen.'],
    ['show', 'When it\'s safe to do so, can you show me how you\'d switch on your dipped headlights?', 'Turn the light switch to the dipped headlight position (the green dipped beam light appears). Switch off again when asked.'],
    ['show', 'When it\'s safe to do so, can you show me how you\'d set the rear demister?', 'Press the rear demister button (rectangle with wavy arrows). Its light comes on.'],
    ['show', 'When it\'s safe to do so, can you show me how you\'d operate the horn?', 'Press the horn briefly, keeping control of the steering.'],
    ['show', 'When it\'s safe to do so, can you show me how you\'d demist the front windscreen?', 'Set the fan to blow on the windscreen (front demist button or dial), turn up the fan and heat, and use air-con if fitted to dry the air.'],
    ['show', 'When it\'s safe to do so, can you show me how you\'d open and close the side window?', 'Use the window switch (or winder) to open and then close the side window, briefly, keeping control.'],
  ];

  window.PROBLEMS = [
    ['Car won\'t start: clicking noise', 'Flat battery is most likely (lights dim or dashboard flickers). Could be a faulty starter motor.', 'Jump start with leads or a booster pack: red to + on both batteries, black to − on the good battery and to bare metal on the flat car. Start the good car, wait a few minutes, then start yours. Remove leads in reverse order. If it keeps happening, test the battery and alternator.'],
    ['Car won\'t start: engine turns but doesn\'t fire', 'Out of fuel, wrong fuel, immobiliser not recognising the key, or a fuel/ignition fault.', 'Check the fuel gauge and the security light. Try the spare key. Don\'t keep cranking for more than about 10 seconds at a time.'],
    ['Put the wrong fuel in', 'Petrol in a diesel (most damaging) or diesel in a petrol car.', 'Do NOT start the engine or turn on the ignition. Put it in neutral, push it to a safe place and call your breakdown service to drain the tank. If you notice while driving, stop safely and switch off.'],
    ['Steering pulls to one side', 'Low tyre pressure or puncture, wheel alignment (tracking), or a sticking brake.', 'Check tyre pressures. If the steering wobbles or the car pulls when braking, get it checked soon.'],
    ['Steering wheel vibrates at speed', 'Wheels out of balance, damaged tyre or wheel.', 'Get the wheels balanced and tyres inspected.'],
    ['Squealing or grinding when braking', 'Squeal: pads worn down to the wear indicator. Grinding: pads worn to the metal.', 'Book in immediately. Grinding means brake performance is reduced: drive gently and get it fixed now.'],
    ['Brake pedal feels spongy or goes to the floor', 'Air in the brake lines, low brake fluid or a leak.', 'Do not drive. Call for help.'],
    ['Squealing from under the bonnet when starting or turning', 'A slipping or worn auxiliary (fan) belt.', 'Get the belt checked. If it snaps you may lose charging and power steering.'],
    ['Engine overheating (gauge high, steam)', 'Low coolant, leak, failed fan, thermostat or water pump.', 'Stop safely and switch off. Don\'t open the coolant cap until cool (30+ minutes). Top up if low. Turning the heater to max hot can help briefly in an emergency.'],
    ['White smoke from exhaust', 'Normal on a cold morning (condensation). Thick white smoke that keeps going can mean coolant burning: possibly a head gasket failure.', 'If it continues once warm and the coolant level drops, stop driving and get it checked.'],
    ['Blue smoke from exhaust', 'Engine burning oil: worn piston rings or valve seals, or a turbo problem.', 'Check the oil level often and get it diagnosed.'],
    ['Black smoke from exhaust', 'Too much fuel being burnt: blocked air filter, injector problem, or DPF issue on diesels.', 'Get it diagnosed. Will often fail an MOT emissions test.'],
    ['Smell of burning rubber or clutch', 'Riding or slipping the clutch, often during hill starts. Could also be a loose hose touching hot parts.', 'Take your foot off the clutch when not changing gear. If the engine revs rise but the car doesn\'t speed up, the clutch is worn.'],
    ['Smell of petrol', 'Fuel leak, or overfilled tank.', 'Stop and investigate. No smoking. Don\'t drive with a leak.'],
    ['Sweet syrupy smell', 'Coolant leak.', 'Check the coolant level when cold and look for drips.'],
    ['Puncture or blow-out while driving', 'Damaged tyre.', 'Hold the wheel firmly, ease off the accelerator, don\'t brake hard, and steer gently to a safe stop. On a motorway, don\'t change the wheel yourself: call for help.'],
    ['Clunk over bumps', 'Worn suspension parts: drop links, bushes or a broken spring.', 'Get it checked; it affects handling and is an MOT fail.'],
    ['Gears grind or are hard to select (manual)', 'Not pressing the clutch fully, clutch hydraulics or a worn clutch.', 'Press the clutch fully to the floor and pause before changing. If it continues, see a garage.'],
    ['Automatic jerks or won\'t change gear', 'Low gearbox fluid, overheating, or a fault ("limp mode").', 'Drive gently to a garage. A gearbox warning light confirms a fault.'],
    ['Windscreen misting up', 'Moist air inside the car.', 'Fan on the windscreen setting, heat up, air-con on, recirculation off. Open a window slightly.'],
  ];
})();
