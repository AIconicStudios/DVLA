/* Ghana lessons (region 'gh'). Inserted into window.LESSONS alongside the shared lessons. */
(function () {
  const key = (items) => `<div class="keyfacts"><h4>Remember</h4><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`;
  const warn = (t) => `<p class="warnbox">${t}</p>`;
  const check = '<p class="small">Fees, forms and procedures change. Confirm the current requirements with DVLA or your driving school before you book.</p>';

  const RIGHT = `<figure class="dia"><svg viewBox="0 0 380 240" class="svgd">
    <rect x="10" y="10" width="360" height="220" rx="14" class="d-road"/>
    <rect x="150" y="10" width="80" height="220" fill="#4a5059"/><rect x="10" y="80" width="360" height="80" fill="#4a5059"/>
    <circle cx="190" cy="120" r="34" fill="#5f8f4e" stroke="#fff" stroke-width="3"/>
    <path d="M190 72A48 48 0 0 0 142 120" stroke="#ffd200" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M134 108l8 14 9-13z" fill="#ffd200"/>
    <path d="M238 120A48 48 0 0 0 190 72" stroke="#ffd200" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M178 66l14-6-2 15z" fill="#ffd200"/>
    <path d="M142 120A48 48 0 0 0 190 168" stroke="#ffd200" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M202 176l-14 4 4-14z" fill="#ffd200"/>
    <path d="M190 168A48 48 0 0 0 238 120" stroke="#ffd200" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M246 132l-8-14-8 13z" fill="#ffd200"/>
    <rect x="206" y="196" width="18" height="30" rx="4" fill="#4b8dff"/><text x="215" y="190" text-anchor="middle" class="d-small d-wt">you</text>
    <path d="M215 194v-14" stroke="#fff" stroke-width="2"/>
    <text x="70" y="40" class="d-small d-wt">keep right</text><text x="300" y="215" text-anchor="middle" class="d-small d-wt">give way to</text><text x="300" y="231" text-anchor="middle" class="d-small d-wt">traffic from left</text>
  </svg><figcaption>In Ghana you drive on the right and go round roundabouts anticlockwise, giving way to traffic already on the roundabout (from your left).</figcaption></figure>`;

  const STEPS = (arr) => `<ol class="steps">${arr.map((x) => `<li>${x}</li>`).join('')}</ol>`;

  window.LESSONS.push(
    { id: 'gh-route', region: 'gh', group: 'Getting started', title: 'Getting your licence in Ghana', topic: 'docs', sum: 'Ghana Card, driving school, learner\'s licence, DVLA tests.',
      html: `<p>Licences are issued by the <b>Driver and Vehicle Licensing Authority (DVLA)</b>. Road safety and the Highway Code are led by the <b>National Road Safety Authority (NRSA)</b>, and traffic law is enforced by the Police <b>Motor Traffic and Transport Department (MTTD)</b>.</p>
      ${STEPS(['<b>Get your Ghana Card.</b> DVLA uses it to identify you for all licence services.', '<b>Enrol with a DVLA-licensed driving school.</b> New drivers must be trained by an approved school, which records your training.', '<b>Medical and eye check.</b> You must be able to see well enough to drive (with glasses or lenses if needed).', '<b>Learner\'s licence.</b> Lets you drive only with a supervisor who holds a valid licence for that vehicle, with L plates. It is valid for a limited time.', '<b>Theory test.</b> Questions on the Highway Code, road signs and vehicle knowledge, usually taken on a computer at DVLA.', '<b>Practical test.</b> A yard test of manoeuvres, then a road test in traffic.', '<b>Collect your licence</b> and keep it valid: renew before it expires.'])}
      <h3>Licence classes (summary)</h3><table class="mini"><thead><tr><th>Class</th><th>Covers</th></tr></thead><tbody><tr><td>A</td><td>Motorcycles and tricycles</td></tr><tr><td>B</td><td>Private cars and light vehicles</td></tr><tr><td>C and above</td><td>Larger commercial, passenger and heavy goods vehicles, with higher minimum ages and experience</td></tr></tbody></table>
      <p>You must be <b>18</b> for a Class B (car) licence.</p>
      ${check}
      ${key(['Ghana Card + licensed driving school', 'Learner\'s licence: supervised, L plates', 'Theory test, then yard and road test', 'Class B for a private car, minimum age 18'])}` },

    { id: 'gh-rules', region: 'gh', group: 'The road', title: 'Driving on the right: junctions, roundabouts, overtaking', topic: 'rules', sum: 'Keep right, overtake on the left, roundabouts anticlockwise.',
      html: `${RIGHT}
      <h3>The basics</h3><ul class="tick"><li><b>Keep right</b> unless overtaking. The driver sits on the left of the car.</li><li><b>Overtake on the left</b> of the vehicle ahead, and only where you can see the road is clear well ahead. Never overtake on the shoulder.</li><li><b>Blind spot:</b> before moving off from the right side of the road, check over your <b>left shoulder</b>.</li><li>On dual carriageways, use the right-hand lane; the left lane is for overtaking.</li></ul>
      <h3>Turning right</h3><p>Keep close to the right, slow down early, and check your right mirror for cyclists and okadas. Give way to pedestrians crossing the road you are turning into.</p>
      <h3>Turning left (crossing traffic)</h3><p>Position just right of the centre line. If oncoming traffic, wait with wheels <b>straight</b> so a shunt from behind can't push you into it. Check your left mirror and blind spot for motorcycles overtaking before you turn.</p>
      <h3>Roundabouts</h3><ul class="tick"><li>Go round <b>anticlockwise</b>, keeping the island on your left.</li><li><b>Give way to traffic already on the roundabout</b>, which comes from your left, unless signs, markings or a police officer say otherwise.</li><li>First exit (right): signal right, approach in the right lane.</li><li>Later exits: signal left on approach, use the left (inner) lane as markings show, then signal right after passing the exit before yours.</li><li>Watch for okadas and pedestrians, and for vehicles that cut across lanes.</li></ul>
      <h3>Road markings</h3><dl class="defs"><dt>Broken centre line</dt><dd>You may cross to overtake if it is safe.</dd><dt>Solid centre line on your side</dt><dd>Do not cross it to overtake (used on bends and hills).</dd><dt>Stop line</dt><dd>Stop behind it at a stop sign or red light.</dd><dt>Zebra crossing</dt><dd>Black and white stripes: give way to pedestrians.</dd><dt>Yellow box</dt><dd>Don't enter unless your exit is clear.</dd></dl>
      ${key(['Keep right, overtake on the left', 'Left turns cross oncoming traffic', 'Roundabouts anticlockwise; give way to traffic from the left', 'Final check over your left shoulder before moving off'])}` },

    { id: 'gh-speed', region: 'gh', group: 'The road', title: 'Speed limits and stopping distances (km/h)', topic: 'margins', sum: 'Limits in towns and on highways, and how far you need to stop.', widget: 'stopping',
      html: `<table class="mini stack"><thead><tr><th>Where</th><th>Typical limit for cars</th></tr></thead><tbody>
      <tr><td>Built-up areas (towns, villages)</td><td>50 km/h</td></tr>
      <tr><td>School zones and some urban streets</td><td>Lower, as signed (often 30 km/h)</td></tr>
      <tr><td>Outside built-up areas and highways</td><td>As signed, commonly 80–100 km/h</td></tr>
      <tr><td>Motorway (e.g. Accra–Tema)</td><td>As signed</td></tr></tbody></table>
      <p class="small">Heavy goods vehicles and buses have lower limits. The number on the sign is always the law: a limit is a maximum, not a target. Speeding through towns on highways is one of the biggest causes of pedestrian deaths in Ghana.</p>
      <h3>Typical stopping distances</h3><p>Estimates for a car on a dry road, using the same assumptions as the UK Highway Code chart. On wet roads expect at least double. Tap a speed:</p>` },

    { id: 'gh-hazards', region: 'gh', group: 'The road', title: 'Hazards on Ghana\'s roads', topic: 'hazard', sum: 'Trotros, okadas, pedestrians, potholes, harmattan, rain and night.',
      html: `<dl class="defs big"><dt>Trotros and taxis</dt><dd>Stop suddenly to pick up or drop passengers, often without signalling. Keep back, expect passengers to cross in front of or behind them.</dd>
      <dt>Okadas and motorcycles</dt><dd>Filter between lanes and pass on both sides. Check mirrors and blind spots before turning, changing lanes or opening a door.</dd>
      <dt>Pedestrians and hawkers</dt><dd>People cross highways away from crossings and walk on the road where there is no pavement. Hawkers move between vehicles at lights. Slow right down in towns.</dd>
      <dt>Broken-down and unlit vehicles</dt><dd>Trucks may be stopped on the carriageway at night with no lights, sometimes marked only with branches. Drive so you can stop within your headlights.</dd>
      <dt>Potholes and road works</dt><dd>Slow down early. Never swerve suddenly into oncoming traffic.</dd>
      <dt>Animals</dt><dd>Goats, sheep, cattle and dogs near villages. Slow down; they move unpredictably.</dd>
      <dt>Overtaking on bends and hills</dt><dd>A leading cause of head-on crashes. Be patient behind slow trucks.</dd>
      <dt>Harmattan and bush-fire smoke</dt><dd>Dust haze and smoke cut visibility. Dipped headlights, slower speed, bigger gaps.</dd>
      <dt>Rainy season</dt><dd>The first rains make roads slippery; heavy storms flood roads. Double your gap; don't drive into water of unknown depth.</dd>
      <dt>Speed humps and rumble strips</dt><dd>Often mark the entry to a town or a danger point. Slow down.</dd></dl>
      <h3>Commentary driving</h3><p>As a passenger or during lessons, say aloud what you see: "Trotro slowing, may stop. Okada on my left. Child near the road." It trains you to spot hazards early.</p>` },

    { id: 'gh-users', region: 'gh', group: 'The road', title: 'Pedestrians, cyclists and other road users', topic: 'vulnerable', sum: 'Zebra crossings, children, cyclists, handcarts and large vehicles.',
      html: `<ul class="tick"><li><b>Zebra crossings:</b> slow down on approach and stop for pedestrians waiting or crossing.</li><li><b>Schools:</b> slow down and expect children to run out, especially at opening and closing times.</li><li><b>Cyclists:</b> give plenty of room; they swerve round potholes.</li><li><b>Handcarts (truck pushers) and wheelbarrows:</b> slow, wide and hard to steer; pass with care.</li><li><b>Disabled and elderly pedestrians</b> need more time to cross. A white stick means the person is blind or partially sighted.</li><li><b>Large trucks and tankers:</b> stay out of their blind spots and give them room to turn.</li><li><b>Emergency vehicles:</b> move to the right and slow or stop where it is safe.</li></ul>
      <p>Open your door with the hand furthest from it so you turn and see okadas and cyclists coming.</p>` },

    { id: 'gh-law', region: 'gh', group: 'Law and money', title: 'Documents, law and police checks', topic: 'docs', sum: 'Licence, insurance, roadworthy, safety kit, alcohol and phones.',
      html: `<h3>To drive legally you need</h3><ul class="tick"><li>A valid <b>driving licence</b> for the class of vehicle (or a learner\'s licence with supervision and L plates).</li><li>The vehicle\'s <b>registration</b> with DVLA.</li><li>At least <b>third-party insurance</b>, with the sticker displayed.</li><li>A valid <b>roadworthy certificate</b>: private cars every year, commercial vehicles every six months, with the sticker displayed.</li></ul>
      <h3>Safety kit police often check</h3><p>A <b>fire extinguisher</b>, a reflective <b>warning triangle</b> and a <b>first aid kit</b>. A spare wheel, jack and wheel spanner are also essential.</p>
      <h3>Key rules</h3><table class="mini stack"><thead><tr><th>Rule</th><th>What the law expects</th></tr></thead><tbody>
      <tr><td>Alcohol</td><td>Limit 0.08% blood alcohol (80 mg per 100 ml). Safest: don't drink and drive at all.</td></tr>
      <tr><td>Mobile phones</td><td>Don't hold or use a phone while driving. Stop safely first.</td></tr>
      <tr><td>Seatbelts</td><td>Driver and all passengers.</td></tr>
      <tr><td>Children</td><td>In the back, in a child seat suitable for their size.</td></tr>
      <tr><td>Speed</td><td>Obey posted limits; 50 km/h in built-up areas unless signed.</td></tr>
      <tr><td>Police signals</td><td>Must be obeyed; stop safely where directed.</td></tr></tbody></table>
      <p>Offences can bring fines (counted in penalty units), licence suspension, vehicle impoundment or prosecution.</p>
      ${warn('Never leave your vehicle stopped on a highway without lights and a warning triangle. Unlit broken-down vehicles cause many deaths at night.')}
      ${check}` },

    { id: 'gh-emergency', region: 'gh', group: 'When things go wrong', title: 'Breakdowns, crashes and first aid in Ghana', topic: 'incidents', sum: 'Emergency numbers, warning triangles and what to do at a crash.',
      html: `<table class="mini"><thead><tr><th>Service</th><th>Number</th></tr></thead><tbody><tr><td>Any emergency</td><td><b>112</b></td></tr><tr><td>Police</td><td><b>191</b></td></tr><tr><td>Fire service</td><td><b>192</b></td></tr><tr><td>Ambulance</td><td><b>193</b></td></tr></tbody></table>
      <h3>If you break down</h3>${STEPS(['Move off the carriageway if you can. Hazard lights on (sidelights too at night).', 'Place your reflective <b>warning triangle</b> well behind the car (further back on fast roads and before bends) so drivers have time to slow down.', 'Get passengers out and away from traffic if it is safe.', 'Call a mechanic or towing service.', 'When you leave, <b>collect the triangle</b>. Never use or leave branches and stones on the road.'])}
      <h3>If you are involved in a crash</h3><ul class="tick"><li>Stop. Leaving the scene is a serious offence.</li><li>Switch off engines; no smoking (fuel may be leaking).</li><li>Call <b>112</b> or <b>193</b> if anyone is injured, and report the crash to the police.</li><li>Don't move injured people unless they are in more danger (fire, traffic).</li><li>Exchange names, addresses, vehicle numbers and insurance details. Take photos.</li></ul>
      <h3>First aid: DR ABC</h3><dl class="defs"><dt>Danger</dt><dd>Make sure you are safe first.</dd><dt>Response</dt><dd>Talk to them, gently shake shoulders.</dd><dt>Airway</dt><dd>Tilt head back, lift the chin.</dd><dt>Breathing</dt><dd>Look, listen and feel for up to 10 seconds.</dd><dt>Compressions</dt><dd>If not breathing normally: call for help, give 30 chest compressions (5–6 cm deep, 100–120 a minute) and 2 rescue breaths, repeated.</dd></dl>
      <p>Press firmly on heavy bleeding. Cool burns with clean water for at least 10 minutes. Don't remove a motorcyclist\'s helmet unless essential.</p>` },

    { id: 'gh-test', region: 'gh', group: 'The DVLA test', title: 'The DVLA driving tests', topic: 'test', sum: 'Theory, yard test, road test and how to prepare.',
      html: `<h3>Theory test</h3><p>Taken at DVLA, usually on a computer. It covers the <b>Highway Code</b>, <b>road signs and markings</b>, and basic <b>vehicle knowledge</b>. Your driving school will tell you the current number of questions and pass mark.</p>
      <h3>Practical test</h3>${STEPS(['<b>Vehicle checks.</b> You may be asked about controls, lights, tyres, fluids and warning lights. The Lights and Car parts sections of this app cover these.', '<b>Yard test.</b> Manoeuvres at low speed, such as moving off and stopping, reversing, parking in a space, and starting on a slope, without hitting markers or stalling repeatedly.', '<b>Road test.</b> Driving in real traffic: observation, mirrors, signals, lane position, speed, junctions, roundabouts and dealing with pedestrians and other vehicles.'])}
      <h3>Common mistakes</h3><ul class="tick"><li>Not checking mirrors and the left blind spot before moving off or changing lanes.</li><li>Poor observation at junctions and roundabouts.</li><li>Wrong position for left and right turns.</li><li>Rolling back on hills or stalling under pressure.</li><li>Speeding, or driving too slowly for the road.</li><li>Ignoring signs, road markings or pedestrians at crossings.</li></ul>
      <h3>On the day</h3><ul class="tick"><li>Bring your Ghana Card, learner\'s licence and any documents your school asks for.</li><li>Wear glasses or lenses if you need them.</li><li>Use the mock exam in this app until you score above 85% every time.</li></ul>
      ${check}` },
  );

  window.REGIONS = {
    uk: { name: 'United Kingdom', short: 'UK', side: 'left', unit: 'mph', authority: 'DVSA / DVLA', emergency: '999 or 112',
      mock: { n: 50, min: 57, pass: 43, title: 'Mock theory test', blurb: '50 questions across all 14 official topics in 57 minutes. Flag questions, move back and forth, then review. Pass mark 43, as in the real test.' },
      theory: ['alert', 'attitude', 'safety', 'margins', 'hazard', 'vulnerable', 'other', 'handling', 'motorway', 'rules', 'signs', 'docs', 'incidents', 'loading'],
      stop: { unit: 'mph', rows: [[20, 6, 6], [30, 9, 14], [40, 12, 24], [50, 15, 38], [60, 18, 55], [70, 21, 75]], def: 30 },
      foot: 'Road Ready is an independent study aid, not an official DVSA or DVLA product. Practice questions are original and written to match the official theory test topics. Rules, fees and penalties change: check the Highway Code and GOV.UK before your test.' },
    gh: { name: 'Ghana', short: 'GH', side: 'right', unit: 'km/h', authority: 'DVLA Ghana', emergency: '112 (police 191, fire 192, ambulance 193)',
      mock: { n: 40, min: 45, pass: 34, title: 'Practice exam', blurb: '40 questions on Ghana road rules, signs, safety and vehicle knowledge in 45 minutes. Aim for 34 (85%). This is the app\'s own format: DVLA sets the official one.' },
      theory: ['alert', 'attitude', 'safety', 'margins', 'hazard', 'vulnerable', 'other', 'handling', 'rules', 'signs', 'docs', 'incidents', 'loading'],
      stop: { unit: 'km/h', rows: [[30, 6, 5], [50, 9, 15], [60, 11, 22], [80, 15, 39], [100, 19, 60], [120, 23, 87]], def: 50 },
      foot: 'Road Ready is an independent study aid, not an official DVLA Ghana or National Road Safety Authority product. Questions are original, based on the Road Traffic Act 2004 (Act 683), the Road Traffic Regulations 2012 (L.I. 2180) and the Ghana Highway Code. Rules and fees change: confirm with DVLA or your driving school.' },
  };
})();
