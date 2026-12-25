// Product and company copy for the deck, datasheets, and social kit.
// Every sentence here is taken from ixean.tech. Do not write new claims in this file: change the website
// first, then copy the new wording here.

export const HEADLINES = {
  hero: 'Drone swarms that keep flying when the signal is jammed.',
  autonomy: ['The AI runs on the drone.', 'Jam the signal and the mission carries on.'],
  platforms: 'Three drones, designed and built in-house.',
  software: ['The autonomy stack,', 'on our drones and yours.'],
  applications: 'Lawin, adapted for civilian work.',
  sias: 'Every IXEAN system runs on SIAS: AI on board, a mesh between drones, no cloud.',
  industries: 'Who we build for',
  locator: 'Physical AI and robotics · Cavite, Philippines',
  cta: 'Request briefing',
};

export const CONTACT = { email: 'info@ixean.tech', web: 'www.ixean.tech', place: 'Carmona, Cavite, Philippines' };

export const SIAS = { name: 'SIAS', long: 'Swarm Integrated Autonomous Systems' };

export const PROBLEM = {
  title: 'Most search and tracking drones are still flown by remote control.',
  points: [
    'Range is limited by the strength of the control signal.',
    'Each operator can usually fly only one drone, which slows down searches of large areas.',
    'Electronic warfare can jam the control signal and give away the operator’s position.',
  ],
  answer: 'IXEAN systems move detection, navigation and coordination onto the drone.',
};

export const PLATFORMS = [
  {
    id: 'lawin',
    name: 'Lawin',
    kind: 'Autonomous ISR drone swarm',
    tags: 'Wide-area ISR swarm · up to 8 km radius',
    stat: ['8 km', 'search radius, long-range frame'],
    summary:
      'A fully autonomous drone swarm for search and tracking. The drones coordinate with each other instead of a remote pilot, so there is no control link to jam and one operator can search a much wider area.',
    short: 'A fully autonomous swarm for search and tracking. The drones coordinate with each other instead of a remote pilot, so there is no control link to jam.',
    specs: [
      ['Built for', 'Defense search and tracking'],
      ['After launch', 'No comms link or operator input needed'],
      ['Search radius', '2 to 3 km (short-range frame), 5 to 8 km (long-range frame)'],
      ['Software', 'SIAS, with Mata, Landas and Diwa'],
    ],
    stepsTitle: 'How a search works',
    steps: [
      ['Divide the area', 'The operator sets a search area by GPS coordinates. The area is split into one rectangle per drone, and each Lawin flies to its own.'],
      ['Search', 'Each drone climbs to a set altitude and flies a zigzag pattern from the nearest corner. The operator can tune the pattern for slower, thorough coverage or a faster scan.'],
      ['Share detections', 'Each drone scores what its onboard vision detects and shares the score with the swarm. When it finds targets, it bends its path to keep them in view while it carries on searching.'],
      ['Call for help, then return', 'When a drone’s score passes a threshold, it calls the nearest drone that has found nothing to come and help. After a set time, the swarm flies back to the operator.'],
    ],
    closing: 'Lawin takes the remote pilot out of the loop. The swarm searches, tracks and returns on its own.',
    studio: 'lawin-studio',
    field: 'lawin-aerial-town',
  },
  {
    id: 'uwak',
    name: 'Uwak',
    kind: 'Semi-autonomous indoor drone swarm',
    tags: 'Indoor CQB · night vision · 200 mm',
    stat: ['200 mm', 'micro quadcopter, small enough to hide'],
    summary:
      'Micro drones that watch the flanks a squad can’t hold. When one detects a target, it tells the operator which drone saw it, so nobody has to cycle through camera feeds.',
    short: 'Micro drones that watch the flanks a squad can’t hold, and tell the operator which drone saw the target.',
    specs: [
      ['Built for', 'Urban close-quarters (CQB) teams'],
      ['Detection', 'Automatic, with night vision'],
      ['Size', 'About 200 × 200 mm'],
      ['Software', 'SIAS, with Mata and Diwa'],
    ],
    stepsTitle: 'Two people, three angles',
    steps: [
      ['Clear and perch', 'The operator sends the first Uwak in to scan the room. Once the room is clear, the drone perches where it can watch the side room.'],
      ['Cover the hallway', 'A second Uwak watches the hallway while the other squad member secures the staircase.'],
      ['Hold one angle', 'With both drones in place, the two of them hold the one remaining angle instead of splitting across three.'],
      ['Get alerted', 'If either Uwak detects a target, the operator gets an alert with its location in real time, without having to watch the camera feeds.'],
    ],
    closing: 'Every Uwak is linked to every other. If one detects something while the operator is watching another feed, the operator is told which drone to switch to.',
    studio: 'uwak-studio',
    field: 'uwak-with-remote',
  },
  {
    id: 'keris',
    name: 'Keris',
    kind: 'Autonomous anti-UAS interceptor drone',
    tags: 'Anti-drone interceptor · automatic lock-on',
    stat: ['No pilot', 'launch and lock-on are automatic'],
    summary: 'An interceptor drone that launches on its own, locks onto hostile drones and knocks them out of the sky.',
    short: 'An interceptor that launches on its own, locks onto hostile drones and knocks them out of the sky.',
    specs: [
      ['Built for', 'Countering hostile drones'],
      ['Pilot needed', 'No. Launch and lock-on are automatic'],
      ['Guidance', 'Target-homing, runs entirely onboard'],
      ['Software', 'SIAS, with Diwa'],
    ],
    stepsTitle: 'How an intercept works',
    steps: [
      ['Launch', 'Keris launches automatically, so no pilot has to scramble to get it airborne.'],
      ['Lock on', 'Target-homing guidance locks onto the hostile drone and tracks it through the intercept.'],
      ['Intercept', 'Keris uses kinetic energy to bring the target down safely.'],
      ['Return', 'If it survives the impact, Keris flies back to its automated charging dock for the next launch.'],
    ],
    closing: 'Once launched, Keris doesn’t need a pilot link to finish the intercept. SIAS was designed with jamming and spoofing in mind, so cutting the signal doesn’t stop it.',
    studio: 'keris-studio',
    field: 'keris-render',
  },
];

export const SOFTWARE = [
  {
    id: 'mata',
    name: 'Mata',
    meaning: 'eye',
    kind: 'Computer vision',
    tags: 'Computer vision · 40+ FPS, no GPU',
    stat: ['40+ FPS', 'on a standard CPU, no GPU'],
    summary: 'Object detection and tracking that runs on an ordinary CPU at more than 40 frames per second, with no GPU.',
    short: 'Object detection and tracking that runs on an ordinary CPU, so it fits on small drones.',
    specs: [
      ['Hardware', 'Standard CPU, no GPU'],
      ['Speed', '40+ frames per second'],
      ['Cameras', 'RGB and thermal'],
      ['Used in', 'Lawin, Uwak, Lawin Solar'],
    ],
    image: 'lawin-aerial-detection',
  },
  {
    id: 'landas',
    name: 'Landas',
    meaning: 'pathway',
    kind: 'Neural inertial odometry',
    tags: 'Navigation without GPS',
    stat: ['IMU only', 'no GPS, LIDAR or cameras'],
    summary: 'Navigation without GPS, using only the drone’s inertial sensors.',
    short: 'Works out where the drone is using only its inertial sensors, so it keeps flying when GPS is jammed or unavailable.',
    specs: [
      ['Sensors', 'IMU only. No GPS, LIDAR or cameras'],
      ['Method', 'Neural network with a custom extended Kalman filter'],
      ['Used in', 'Lawin'],
    ],
    image: 'landas-plots',
  },
  {
    id: 'diwa',
    name: 'Diwa',
    meaning: 'mind',
    kind: 'Swarm software',
    tags: 'Swarm coordination',
    stat: ['C++', 'the same core on every IXEAN drone'],
    summary: 'Navigation, tracking and swarm coordination software for IXEAN drones.',
    short: 'Navigation, tracking and swarm logic for every IXEAN drone. Any drone can call others over to help search an area.',
    specs: [
      ['Type', 'Autonomy and swarm software'],
      ['Includes', 'Navigation, tracking, swarm logic and operator interface'],
      ['Written in', 'C++'],
      ['Used in', 'Keris, Lawin, Uwak'],
    ],
    image: 'lawin-swarm-field',
  },
];

export const APPLICATIONS = [
  {
    id: 'lawin-urban',
    name: 'Lawin Urban',
    tags: 'Public safety · search and rescue',
    short: 'Lawin for dense cities, where fixed cameras have blind spots and foot patrols can’t cover the ground.',
    image: 'lawin-urban',
  },
  {
    id: 'lawin-solar',
    name: 'Lawin Solar',
    tags: 'Solar farm inspection',
    short: 'Swarm inspection for utility-scale solar farms. It finds micro-cracks and failing diodes before they show up as lost output.',
    image: 'lawin-solar',
  },
];

export const INDUSTRIES = [
  ['Defense and military', 'ISR and counter-drone systems for units that cannot count on communications.'],
  ['Security and critical infrastructure', 'Search and rescue after disasters, and surveys of key sites.'],
  ['Logistics and supply chain', 'Autonomous sweeps of supply routes, yards and storage areas.'],
  ['Agriculture and survey', 'Low-cost autonomous monitoring over land too large to cover by hand.'],
];

export const COMPANY_COPY = {
  what: 'We design and build autonomous systems, with the hardware, AI and integration all done in-house, and we sell them directly to defense and security organizations in the region.',
  why: 'The company was started because Southeast Asian institutions mostly rely on technology designed for other operating conditions.',
  work: 'Your team works with the engineers who build the system.',
  facts: [
    ['Systems', 'Lawin, Uwak and Keris'],
    ['Cameras', 'RGB, thermal and infrared'],
    ['Processing', 'On the drone, with no cloud connection'],
    ['Built in', 'The Philippines'],
  ],
};

// Fuller copy for the two civilian versions of Lawin, from their pages on ixean.tech.
export const APPLICATION_SHEETS = {
  'lawin-urban': {
    kind: 'Autonomous urban surveillance drones',
    summary: 'A version of Lawin for public safety and search and rescue in dense cities, where fixed cameras have blind spots and foot patrols can’t cover the ground.',
    specs: [
      ['Built for', 'Public safety and search and rescue'],
      ['Flight', 'Street-following paths'],
      ['Cameras', 'Thermal and RGB'],
      ['Software', 'SIAS'],
    ],
    problem: 'A single drone can’t assess a sector quickly, covering more ground takes more operators, and operator fatigue creeps into the surveillance. This matters most in typhoon season, when finding people stranded in flooded areas depends on covering wide areas fast.',
    modesTitle: 'Four flight modes',
    modesNote: 'Each Lawin Urban drone will have four modes.',
    modes: [
      ['Fully autonomous', 'Flies grid searches or street-following paths.'],
      ['Tracking', 'Follows a designated target on its own.'],
      ['Semi-autonomous command', 'Flies to a waypoint the operator picks and hovers there.'],
      ['Manual FPV', 'Gives the pilot full first-person control of the drone.'],
    ],
    closing: 'The fleet will be managed through an interface that lets one operator command many drones at once.',
  },
  'lawin-solar': {
    kind: 'Autonomous inspection drone swarm',
    summary: 'Swarm inspection for utility-scale solar farms. It finds micro-cracks and failing diodes before they show up as lost output.',
    specs: [
      ['Built for', 'Utility-scale solar facilities'],
      ['Finds', 'Micro-cracks, failing bypass diodes, damaged junction boxes'],
      ['Flight', 'Pre-programmed grid path'],
      ['Software', 'SIAS, with Mata and Diwa'],
    ],
    problem: 'Micro-cracks, failing bypass diodes and damaged junction boxes can leave a panel looking healthy. Manual and single-drone inspection doesn’t scale, so the data arrives too slowly to act on.',
    modesTitle: 'Three flight modes',
    modesNote: 'One operator can run a whole swarm instead of one drone each.',
    modes: [
      ['Fully autonomous', 'Grid search over the whole site.'],
      ['Semi-autonomous', 'Flies to a point and hovers to inspect a specific fault.'],
      ['Manual FPV', 'Low-latency manual control for close inspection when a person needs to take over.'],
    ],
    closing: 'Small faults are caught while they are still cheap to fix.',
  },
};

export const MILESTONES = [
  'R&D and business headquarters at the JGIC Laguna campus.',
  'Fast-tracked into the Animo Labs Founders Circle, and selected as a wildcard for the Square One incubation cohort.',
  'Technical resource partner for the “Build Your Drones” workshop series.',
];

export const LEADERS = [
  ['Izak Cabanilla', 'Founder and Chief of Technology'],
  ['Edgardo Jopson', 'Chief Executive and Co-Founder'],
];
