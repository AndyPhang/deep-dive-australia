export interface DiveProfilePoint {
  minute: number;
  depth: number;
}

export interface ExpeditionItineraryStep {
  time: string;
  title: string;
  detail: string;
}

export interface Expedition {
  id: string;
  title: string;
  region: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  maxDepth: string;
  certification: string;
  maxGuests: string;
  duration: string;
  priceAud: number;
  waterTemp: string;
  visibility: string;
  vessel: string;
  highlights: string[];
  diveProfile: DiveProfilePoint[];
  itinerary: ExpeditionItineraryStep[];
}

export interface MarineSiteCondition {
  id: string;
  name: string;
  coordinates: string;
  status: 'Optimal' | 'Advisory';
  statusNote: string;
  visibility: string;
  waterTemp: string;
  swell: string;
  current: string;
  nextHighTide: string;
  barometer: string;
  wind: string;
}

export type DepartureCategory = 'Reef' | 'Wreck' | 'Night' | 'Tech';

export interface DiveDeparture {
  id: string;
  date: string;
  isoDate: string;
  vessel: 'MV Abyssal' | 'MV Pelagic';
  site: string;
  expeditionName: string;
  category: DepartureCategory;
  remainingBerths: number;
  totalBerths: number;
  priceAud: number;
}

export interface CrewMember {
  id: string;
  name: string;
  role: string;
  initials: string;
  loggedDives: string;
  certifications: string;
  specialty: string;
  bio: string;
  accentHue: string;
  depthBadge: string;
}

export interface FleetVessel {
  id: string;
  name: string;
  classification: string;
  summary: string;
  image: string;
  imageAlt: string;
  specs: {
    label: string;
    value: string;
  }[];
  amenities: string[];
}

export interface EquipmentItem {
  id: string;
  name: string;
  brand: string;
  category: 'recreational' | 'technical';
  description: string;
  specs: string[];
  rateLabel: string;
  includedInCharter: boolean;
}

export type GalleryCategory = 'All' | 'Coral Walls' | 'Pelagics' | 'Wrecks' | 'Night Dives';

export interface LogbookEntry {
  id: string;
  title: string;
  site: string;
  category: Exclude<GalleryCategory, 'All'>;
  depth: string;
  temp: string;
  sighting: string;
  date: string;
  visibility: string;
  cameraRig: string;
  notes: string;
  image: string;
  imageAlt: string;
  gridSpan: string;
}

export const HERO_REEF_IMAGE = '/assets/aistudio/Hero_Section_Background_261d59c2.jfif';

export const EXPEDITIONS: Expedition[] = [
  {
    id: 'outer-barrier-wall',
    title: 'Outer Barrier Reef Wall',
    region: 'Agincourt & Opal Drop-Off',
    tagline: 'Vertical gorgonian amphitheatres plunging into Coral Sea blue.',
    description:
      'Descend along sheer continental-shelf walls where sunlit coral terraces fall away into 600-meter abyssal water. Guided in intimate four-diver clusters to maximize pelagic encounters with grey reef sharks, eagle rays, and schooling barracuda.',
    image: '/src/assets/images/expedition_outer_wall_1796189373757.jpg',
    imageAlt: 'Outer Great Barrier Reef vertical coral wall with vibrant sea fans and grey reef shark',
    maxDepth: '38M',
    certification: 'AOW / DEEP',
    maxGuests: '6 DIVERS',
    duration: 'Full Day · 3 Dives',
    priceAud: 1850,
    waterTemp: '25.4°C',
    visibility: '28–35m',
    vessel: 'MV Pelagic',
    highlights: [
      'Private mooring access along the outer continental drop-off',
      'Enriched Air Nitrox 32% included for extended bottom profiles',
      'Dedicated marine biologist pre-dive oceanographic briefing',
      'Post-dive heated deck showers & chef-curated coastal lunch',
    ],
    diveProfile: [
      { minute: 0, depth: 0 },
      { minute: 5, depth: 24 },
      { minute: 14, depth: 36 },
      { minute: 24, depth: 32 },
      { minute: 36, depth: 18 },
      { minute: 46, depth: 10 },
      { minute: 52, depth: 5 },
      { minute: 57, depth: 5 },
      { minute: 60, depth: 0 },
    ],
    itinerary: [
      {
        time: '06:45 AEST',
        title: 'Port Douglas Superyacht Marina Boarding',
        detail: 'Espresso welcome, Shearwater Perdix 2 gas calibration, and high-speed transit aboard MV Pelagic.',
      },
      {
        time: '08:30 AEST',
        title: 'Dive 1 — The Abyssal Amphitheatre (36m)',
        detail: 'Negative entry onto the outer shelf wall for pelagic drift along giant sea fans and cleaning stations.',
      },
      {
        time: '11:45 AEST',
        title: 'Dive 2 & 3 — Cathedral Bommies & Shallow Coral Drift',
        detail: 'Two extended Nitrox immersions separated by warm deck dining and acoustic reef debrief.',
      },
    ],
  },
  {
    id: 'ss-yongala-wreck',
    title: 'SS Yongala Wreck Immersion',
    region: 'Cape Bowling Green Marine Park',
    tagline: 'Australia’s premier historic shipwreck sanctuary alive with megafauna.',
    description:
      'Resting intact on the sandy seabed since 1911, the 110-meter SS Yongala acts as a magnet for Queensland’s densest marine biomass. Glide past coral-encrusted steel decks surrounded by giant Queensland groper, bull rays, olive sea snakes, and whirling schools of trevally.',
    image: '/src/assets/images/expedition_yongala_wreck_1796189375100.jpg',
    imageAlt: 'Historic SS Yongala shipwreck bow encrusted in coral with schooling trevally and sea turtle',
    maxDepth: '30M',
    certification: 'AOW / NITROX',
    maxGuests: '6 DIVERS',
    duration: 'Full Day · 2 Deep Dives',
    priceAud: 2100,
    waterTemp: '26.1°C',
    visibility: '18–25m',
    vessel: 'MV Pelagic',
    highlights: [
      'Private early-window mooring before general charter vessels arrive',
      'Historic naval architecture briefing by our technical wreck lead',
      'Mandatory EAN32 gas mix for optimal bottom time across the hull',
      'High-resolution underwater cinema camera rinse & charging bay',
    ],
    diveProfile: [
      { minute: 0, depth: 0 },
      { minute: 4, depth: 16 },
      { minute: 12, depth: 28 },
      { minute: 28, depth: 26 },
      { minute: 38, depth: 18 },
      { minute: 45, depth: 5 },
      { minute: 50, depth: 5 },
      { minute: 53, depth: 0 },
    ],
    itinerary: [
      {
        time: '06:30 AEST',
        title: 'Fast-Response Launch & Current Assessment',
        detail: 'Direct 40-minute crossing to the historic marine sanctuary with live ADCP current profiling.',
      },
      {
        time: '08:00 AEST',
        title: 'Dive 1 — Bow, Mast & Stern Perimeter (28m)',
        detail: 'Guided descent down the shot line to explore the coral-draped superstructure and resident giant groper.',
      },
      {
        time: '11:15 AEST',
        title: 'Dive 2 — Sand Channel Megafauna & Deck Drift',
        detail: 'Second Nitrox immersion observing hawksbill turtles, marble rays, and pelagic baitballs.',
      },
    ],
  },
  {
    id: 'coral-sea-night',
    title: 'Coral Sea Night & Bioluminescence',
    region: 'Osprey Reef Outer Rim',
    tagline: 'Dusk-to-midnight immersion into nocturnal hunting and living light.',
    description:
      'Witness the reef transform as sunset dissolves into obsidian stillness. Armed with narrow-beam expedition torches, observe hunting reef octopuses, Spanish dancers, and crimson sea whips—followed by a lights-out drift through shimmering bioluminescent dinoflagellates.',
    image: '/src/assets/images/expedition_night_dive_1796189374979.jpg',
    imageAlt: 'Night diver illuminating a nocturnal reef octopus and crimson corals with faint blue bioluminescence',
    maxDepth: '22M',
    certification: 'OPEN WATER+',
    maxGuests: '4 DIVERS',
    duration: 'Twilight–22:30 · 2 Dives',
    priceAud: 1450,
    waterTemp: '24.8°C',
    visibility: '24–30m',
    vessel: 'MV Abyssal',
    highlights: [
      'Ultra-small 1:2 guide-to-diver nocturnal lighting protocol',
      'Includes primary canister torch, backup light & tank strobe',
      'Dedicated 10-minute blackout bioluminescence sensory drift',
      'Warm spiced ginger broth and hot towel service on deck',
    ],
    diveProfile: [
      { minute: 0, depth: 0 },
      { minute: 5, depth: 15 },
      { minute: 18, depth: 20 },
      { minute: 32, depth: 14 },
      { minute: 42, depth: 8 },
      { minute: 48, depth: 5 },
      { minute: 52, depth: 5 },
      { minute: 55, depth: 0 },
    ],
    itinerary: [
      {
        time: '16:45 AEST',
        title: 'Dusk Boarding & Torch Calibration',
        detail: 'Sunset aperitifs on the upper bridge deck while calibrating narrow-beam lights and acoustic recall.',
      },
      {
        time: '18:15 AEST',
        title: 'Dive 1 — Crepuscular Shift (20m)',
        detail: 'Watch daytime reef fish retreat as lionfish, epaulette sharks, and hunting trevally emerge.',
      },
      {
        time: '20:15 AEST',
        title: 'Dive 2 — Abyssal Bioluminescence Drift (14m)',
        detail: 'Guided shallow drift with curated lights-off intervals in open pelagic water.',
      },
    ],
  },
  {
    id: 'ribbon-reefs-charter',
    title: 'Private Ribbon Reefs Charter',
    region: 'Cod Hole to Ribbon Reef No. 10',
    tagline: 'Multi-day liveaboard expedition aboard our 65ft flagship MV Abyssal.',
    description:
      'Charter the entire MV Abyssal for three days along the remote northern Ribbon Reefs. Dive untouched coral canyons, encounter resident giant potato cod, track seasonal oceanic manta rays, and anchor beneath the Southern Cross far beyond cell reception.',
    image: '/src/assets/images/expedition_ribbon_reefs_1796189376551.jpg',
    imageAlt: 'Oceanic manta ray gliding gracefully over vibrant Ribbon Reefs coral bommies in deep sapphire water',
    maxDepth: '35M',
    certification: 'OW / AOW',
    maxGuests: '8 DIVERS',
    duration: '3 Days / 2 Nights · Up to 10 Dives',
    priceAud: 6400,
    waterTemp: '26.3°C',
    visibility: '30–40m',
    vessel: 'MV Abyssal',
    highlights: [
      'Private twin-hull luxury suites with ensuite rain showers',
      'Bespoke daily dive routing tailored to tide windows and swell',
      'Full technical gas blending & CCR Sofnolime onboard support',
      'Private chef tasting menu with Australian coastal wine pairing',
    ],
    diveProfile: [
      { minute: 0, depth: 0 },
      { minute: 6, depth: 22 },
      { minute: 18, depth: 34 },
      { minute: 30, depth: 24 },
      { minute: 44, depth: 14 },
      { minute: 54, depth: 5 },
      { minute: 58, depth: 5 },
      { minute: 61, depth: 0 },
    ],
    itinerary: [
      {
        time: 'Day 01',
        title: 'Lizard Island Fly-In & Cod Hole Immersion',
        detail: 'Private scenic flight over the outer reef followed by afternoon dives at Cod Hole and Lighthouse Bommie.',
      },
      {
        time: 'Day 02',
        title: 'Steve’s Bommie & Challenger Bay Drop-Off',
        detail: 'Four curated immersions including an optional twilight pelagic drift and stargazing dinner.',
      },
      {
        time: 'Day 03',
        title: 'Pixie Pinnacle Dawn Dive & Marina Return',
        detail: 'Early-morning photography immersion before an unhurried coastal cruise back to Port Douglas.',
      },
    ],
  },
];

export const MARINE_CONDITIONS: MarineSiteCondition[] = [
  {
    id: 'cod-hole',
    name: 'Cod Hole (Ribbon Reef No. 10)',
    coordinates: '14°39\'54"S · 145°39\'48"E',
    status: 'Optimal',
    statusNote: 'Glassy coral sea conditions · Ideal pelagic visibility',
    visibility: '32m',
    waterTemp: '26.2°C',
    swell: '0.4m ESE',
    current: 'Mild — 0.3 kt',
    nextHighTide: '14:22 AEST (2.4m)',
    barometer: '1016 hPa',
    wind: '8 kt SE',
  },
  {
    id: 'osprey-reef',
    name: 'Osprey Reef (North Horn)',
    coordinates: '13°53\'12"S · 146°33\'20"E',
    status: 'Optimal',
    statusNote: 'Deep oceanic clarity · Active shark feeding ledge',
    visibility: '38m',
    waterTemp: '25.8°C',
    swell: '0.6m E',
    current: 'Moderate — 0.7 kt',
    nextHighTide: '14:05 AEST (2.1m)',
    barometer: '1015 hPa',
    wind: '11 kt ESE',
  },
  {
    id: 'ss-yongala',
    name: 'SS Yongala Wreck Sanctuary',
    coordinates: '19°18\'16"S · 147°37\'19"E',
    status: 'Advisory',
    statusNote: 'Elevated surface chop & mid-depth current · AOW required',
    visibility: '21m',
    waterTemp: '25.1°C',
    swell: '1.2m SE',
    current: 'Brisk — 1.3 kt',
    nextHighTide: '15:10 AEST (2.8m)',
    barometer: '1012 hPa',
    wind: '16 kt SE',
  },
  {
    id: 'agincourt',
    name: 'Agincourt Outer Wall',
    coordinates: '15°59\'08"S · 145°49\'31"E',
    status: 'Optimal',
    statusNote: 'Calm outer shelf · Peak sunlit coral visibility',
    visibility: '28m',
    waterTemp: '25.4°C',
    swell: '0.5m ESE',
    current: 'Mild — 0.4 kt',
    nextHighTide: '14:38 AEST (2.5m)',
    barometer: '1017 hPa',
    wind: '9 kt ESE',
  },
];

export const DIVE_DEPARTURES: DiveDeparture[] = [
  {
    id: 'dep-1',
    date: '05 Dec 2026',
    isoDate: '2026-12-05',
    vessel: 'MV Pelagic',
    site: 'Agincourt Outer Wall',
    expeditionName: 'Outer Barrier Reef Wall',
    category: 'Reef',
    remainingBerths: 2,
    totalBerths: 6,
    priceAud: 1850,
  },
  {
    id: 'dep-2',
    date: '07 Dec 2026',
    isoDate: '2026-12-07',
    vessel: 'MV Pelagic',
    site: 'SS Yongala Sanctuary',
    expeditionName: 'SS Yongala Wreck Immersion',
    category: 'Wreck',
    remainingBerths: 1,
    totalBerths: 6,
    priceAud: 2100,
  },
  {
    id: 'dep-3',
    date: '09 Dec 2026',
    isoDate: '2026-12-09',
    vessel: 'MV Abyssal',
    site: 'Osprey Reef Rim',
    expeditionName: 'Coral Sea Night & Bioluminescence',
    category: 'Night',
    remainingBerths: 3,
    totalBerths: 4,
    priceAud: 1450,
  },
  {
    id: 'dep-4',
    date: '12 Dec 2026',
    isoDate: '2026-12-12',
    vessel: 'MV Abyssal',
    site: 'Cod Hole & Ribbon No. 10',
    expeditionName: 'Private Ribbon Reefs Charter',
    category: 'Reef',
    remainingBerths: 4,
    totalBerths: 8,
    priceAud: 6400,
  },
  {
    id: 'dep-5',
    date: '16 Dec 2026',
    isoDate: '2026-12-16',
    vessel: 'MV Pelagic',
    site: 'Osprey Abyssal Shelf (60m)',
    expeditionName: 'Outer Barrier Reef Wall',
    category: 'Tech',
    remainingBerths: 2,
    totalBerths: 4,
    priceAud: 2450,
  },
  {
    id: 'dep-6',
    date: '19 Dec 2026',
    isoDate: '2026-12-19',
    vessel: 'MV Pelagic',
    site: 'SS Yongala Deep Perimeter',
    expeditionName: 'SS Yongala Wreck Immersion',
    category: 'Wreck',
    remainingBerths: 5,
    totalBerths: 6,
    priceAud: 2100,
  },
];

export const SAFETY_STANDARDS = [
  {
    metric: '1:4',
    label: 'Max Guide Ratio',
    detail: 'Private-cluster supervision on every descent',
  },
  {
    metric: 'PADI 5-Star',
    label: 'DAN Safety Partner',
    detail: 'Audited annual rescue & medical readiness',
  },
  {
    metric: '100% O₂',
    label: 'Hyperbaric Protocol',
    detail: 'Dual-bank medical oxygen & Townsville chamber link',
  },
  {
    metric: 'EAN / Trimix',
    label: 'Custom Gas Blending',
    detail: 'In-house Bauer filtration & helium-analyzed fills',
  },
];

export const CREW_MEMBERS: CrewMember[] = [
  {
    id: 'callum-vance',
    name: 'Capt. Callum Vance',
    role: 'Lead Expedition Director',
    initials: 'CV',
    loggedDives: '6,400+ Dives',
    certifications: 'AMSA Master <24m · PADI Course Director',
    specialty: 'Coral Sea Navigation & Pelagic Routing',
    bio: 'Eighteen seasons charting remote outer-shelf walls from Lizard Island to Osprey Reef.',
    accentHue: '#3A86C8',
    depthBadge: 'MAX 90M',
  },
  {
    id: 'lachlan-reid',
    name: 'Lachlan Reid',
    role: 'Technical Dive Master',
    initials: 'LR',
    loggedDives: '4,850+ Dives',
    certifications: 'TDI Hypoxic Trimix · JJ-CCR Instructor',
    specialty: 'Deep Wreck Penetration & Rebreather Logistics',
    bio: 'Former commercial saturation diver overseeing our custom gas blending and wreck immersion safety.',
    accentHue: '#56A3DF',
    depthBadge: 'MAX 110M',
  },
  {
    id: 'maya-thornton',
    name: 'Dr. Maya Thornton',
    role: 'Resident Marine Biologist',
    initials: 'MT',
    loggedDives: '3,200+ Dives',
    certifications: 'PhD Marine Ecology · Scientific Diver',
    specialty: 'Mesophotic Coral Reefs & Bioluminescence',
    bio: 'Leads pre-dive ecological briefings and documents manta ray migration across the Ribbon Reefs.',
    accentHue: '#38BDF8',
    depthBadge: 'MAX 60M',
  },
];

export const FLEET_VESSELS: FleetVessel[] = [
  {
    id: 'mv-abyssal',
    name: 'MV Abyssal',
    classification: '65ft Custom Expedition Catamaran',
    summary:
      'Engineered in Brisbane for quiet, long-range Coral Sea crossings. MV Abyssal merges technical diving infrastructure—twin Bauer compressors, full rebreather workbench, and hydraulic stern dive lift—with four serene ocean-view staterooms.',
    image: '/src/assets/images/fleet_mv_abyssal_1796189377929.jpg',
    imageAlt: 'MV Abyssal 65ft dark-hull luxury expedition catamaran cruising at twilight',
    specs: [
      { label: 'Length Overall', value: '19.8m (65ft)' },
      { label: 'Cruising Speed', value: '18 knots' },
      { label: 'Compressors', value: '2× Bauer Mariner + Nitrox Membrane' },
      { label: 'Staterooms', value: '4 Private Suites (Max 8 Guests)' },
      { label: 'Camera Deck', value: 'Dual Fresh-Water Rinse & Charging Table' },
      { label: 'Range', value: '850 nm Offshore Autonomy' },
    ],
    amenities: [
      'Heated fresh-water transom deck showers',
      'La Marzocco single-origin espresso bar',
      'Shaded teak aft lounge & stargazing flybridge',
      'Dedicated underwater cinema editing & dry station',
      'Private chef galley with curated Australian cellar',
      'Starlink maritime weather & emergency telemetry',
    ],
  },
  {
    id: 'mv-pelagic',
    name: 'MV Pelagic',
    classification: 'Fast-Response Reef Interceptor',
    summary:
      'Built for divers who value raw speed to the outer continental shelf. MV Pelagic reaches Agincourt walls and the SS Yongala in under 45 minutes, securing first-in-water access before the reef wakes.',
    image: '/src/assets/images/fleet_mv_pelagic_1796189378390.jpg',
    imageAlt: 'MV Pelagic high-speed dark charcoal marine dive interceptor off Queensland coast',
    specs: [
      { label: 'Length Overall', value: '12.6m (41ft)' },
      { label: 'Cruising Speed', value: '32 knots (Max 41 kt)' },
      { label: 'Compressors', value: 'Onboard High-Pressure Cascade Bank' },
      { label: 'Capacity', value: 'Max 6 Divers + 2 Expedition Guides' },
      { label: 'Camera Deck', value: 'Padded Carbon-Fiber Optics Locker' },
      { label: 'Dive Platform', value: 'Wide Fin-On Boarding Ladder & O₂ Bay' },
    ],
    amenities: [
      'Shock-mitigating Ullman suspension seating',
      'Warm deck rain shower & dry thermal coats',
      'Chilled electrolyte & artisanal coastal provisions',
      'Twin side-scan sonar for live reef wall profiling',
      'Dedicated stage cylinder & sidemount racks',
      'Acoustic diver recall & VHF/satellite emergency suite',
    ],
  },
];

export const EQUIPMENT_ITEMS: EquipmentItem[] = [
  {
    id: 'shearwater-perdix-2',
    name: 'Shearwater Perdix 2 Ti',
    brand: 'Shearwater Research',
    category: 'recreational',
    description:
      'Armoured titanium bezel, crisp aluminosilicate display, and wireless Swift AI tank pressure integration calibrated for clear night and deep-wall readability.',
    specs: ['Titanium Bezel', 'Air Integrated', 'Bühlmann ZHL-16C', 'Vibration Alerts'],
    rateLabel: 'Included in Charter',
    includedInCharter: true,
  },
  {
    id: 'apeks-mtx-rc',
    name: 'Apeks MTX-RC & Scubapro MK25',
    brand: 'Apeks / Scubapro',
    category: 'recreational',
    description:
      'Over-balanced diaphragm and balanced piston breathing systems serviced strictly every 50 dives for effortless airflow at 40 meters.',
    specs: ['Balanced First Stage', 'Braided Flex Hoses', 'DIN / Yoke Ready', 'O₂ Cleaned'],
    rateLabel: 'Included in Charter',
    includedInCharter: true,
  },
  {
    id: 'halcyon-eclipse',
    name: 'Halcyon Eclipse & Evolve Wing',
    brand: 'Halcyon Dive Systems',
    category: 'recreational',
    description:
      'Precision-trimmed stainless or carbon backplate and wing rigs tailored to each guest’s buoyancy profile for effortless horizontal trim.',
    specs: ['30lb / 40lb Lift', 'Cinch Quick-Adjust', 'Integrated Ballast', 'Custom Harness Fit'],
    rateLabel: '$55 AUD / Day',
    includedInCharter: false,
  },
  {
    id: 'nauticam-cinema',
    name: 'Nauticam Cinema Housing & Retra Strobes',
    brand: 'Nauticam / Retra',
    category: 'recreational',
    description:
      'Machined aluminium underwater camera housings paired with wide-angle glass domes and dual high-CRI strobes for editorial reef cinematography.',
    specs: ['Vacuum Leak Check', '230mm Glass Dome', 'Dual Retra Pro X', '100m Depth Rated'],
    rateLabel: '$145 AUD / Day',
    includedInCharter: false,
  },
  {
    id: 'shearwater-petrel-3',
    name: 'Shearwater Petrel 3 & Fischer CCR',
    brand: 'Shearwater Research',
    category: 'technical',
    description:
      'Full closed-circuit rebreather controller and backup decompression computer supporting five custom Trimix gases and live pO₂ cell monitoring.',
    specs: ['5-Gas Trimix', 'External pO₂ Monitor', 'AMOLED Display', '290m Rated'],
    rateLabel: '$65 AUD / Day',
    includedInCharter: false,
  },
  {
    id: 'halcyon-double-sidemount',
    name: 'Twinset Manifold & Sidemount Rigging',
    brand: 'Halcyon / XDeep',
    category: 'technical',
    description:
      'Isolator manifold twin AL80 / steel 12L sets and streamlined stealth sidemount rigs with stage deco cylinder rigging and long-hose routing.',
    specs: ['DIN 232 Bar', 'Long Hose 2.1m', 'AL40 / AL80 Deco Stages', 'Analyzed Pre-Dive'],
    rateLabel: '$95 AUD / Day',
    includedInCharter: false,
  },
  {
    id: 'gas-logistics-trimix',
    name: 'Custom Nitrox, Trimix & O₂ Blending',
    brand: 'In-House Gas Lab',
    category: 'technical',
    description:
      'Onboard and dockside custom gas blending for EAN32, EAN50, 100% O₂ decompression, and Normoxic/Hypoxic Trimix mixes with digital helium analysis.',
    specs: ['EAN32–EAN80', 'Normoxic Trimix', '100% O₂ Deco', 'Dual Analox Sensors'],
    rateLabel: 'From $35 AUD / Fill',
    includedInCharter: false,
  },
  {
    id: 'ccr-sofnolime',
    name: 'CCR Scrubber & 3L Diluent Support',
    brand: 'Molecular Products',
    category: 'technical',
    description:
      'Fresh batch-tracked Sofnolime 797 (8–12 mesh) absorbent, O₂-cleaned 3L steel/carbon cylinders, and dedicated dry rebreather assembly bench aboard MV Abyssal.',
    specs: ['Sofnolime 797', '3L O₂ & Diluent', 'M26 / DIN Valves', 'Dry Tech Bench'],
    rateLabel: '$48 AUD / kg',
    includedInCharter: false,
  },
];

export const LOGBOOK_ENTRIES: LogbookEntry[] = [
  {
    id: 'log-1',
    title: 'Abyssal Gorgonian Wall',
    site: 'Agincourt Outer Shelf',
    category: 'Coral Walls',
    depth: '34m',
    temp: '25°C',
    sighting: 'Grey Reef Shark & Giant Sea Fans',
    date: '14 Nov 2026',
    visibility: '34m',
    cameraRig: 'Sony FX3 · Nauticam 230mm Dome',
    notes:
      'Dropped into a gentle 0.4 knot incoming tide along the eastern wall. Afternoon shafts broke through 34-meter visibility while a solitary grey reef shark patrolled the deep thermocline below.',
    image: '/src/assets/images/expedition_outer_wall_1796189373757.jpg',
    imageAlt: 'Outer Barrier Reef vertical coral wall with gorgonian fans and shark silhouette',
    gridSpan: 'md:col-span-2 md:row-span-2',
  },
  {
    id: 'log-2',
    title: 'Silver Tornado Over the Bow',
    site: 'SS Yongala Wreck',
    category: 'Wrecks',
    depth: '28m',
    temp: '26°C',
    sighting: 'Giant Trevally School & Hawksbill Turtle',
    date: '19 Nov 2026',
    visibility: '23m',
    cameraRig: 'RED Komodo · Nauticam WACP-1',
    notes:
      'First boat on the mooring at 07:45 AEST. A dense wall of silver trevally hovered off the starboard bow as a resident hawksbill sea turtle grazed undisturbed along the encrusted railings.',
    image: '/src/assets/images/expedition_yongala_wreck_1796189375100.jpg',
    imageAlt: 'SS Yongala shipwreck bow surrounded by giant trevally and hawksbill turtle',
    gridSpan: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'log-3',
    title: 'Nocturnal Hunter in Crimson',
    site: 'Osprey Reef Rim',
    category: 'Night Dives',
    depth: '18m',
    temp: '24°C',
    sighting: 'Hunting Reef Octopus & Bioluminescence',
    date: '22 Nov 2026',
    visibility: '26m',
    cameraRig: 'Nikon Z8 · Dual Snoot Strobes',
    notes:
      'Narrow-beam canister light revealed a large day octopus pulsing between crimson sea whips. Switching torches off at 12 meters revealed bright blue trails of nocturnal dinoflagellates.',
    image: '/src/assets/images/expedition_night_dive_1796189374979.jpg',
    imageAlt: 'Diver torch revealing nocturnal reef octopus and crimson corals at night',
    gridSpan: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'log-4',
    title: 'Manta Cleaning Station',
    site: 'Cod Hole · Ribbon Reef No. 10',
    category: 'Pelagics',
    depth: '24m',
    temp: '26°C',
    sighting: 'Oceanic Manta Ray (4.2m Wingspan)',
    date: '26 Nov 2026',
    visibility: '36m',
    cameraRig: 'Canon R5 · 15mm Fisheye',
    notes:
      'Hovering effortlessly motionless for twelve minutes above the northern bommie while cleaner wrasse worked its gill slits. Crystal Coral Sea water allowed unobstructed wide-angle framing.',
    image: '/src/assets/images/expedition_ribbon_reefs_1796189376551.jpg',
    imageAlt: 'Oceanic manta ray hovering above vibrant Ribbon Reefs coral garden',
    gridSpan: 'md:col-span-2 md:row-span-1',
  },
  {
    id: 'log-5',
    title: 'Sunlit Coral Amphitheatre',
    site: 'Opal Reef Gardens',
    category: 'Coral Walls',
    depth: '14m',
    temp: '27°C',
    sighting: 'Green Sea Turtle & Anthias Cloud',
    date: '28 Nov 2026',
    visibility: '30m',
    cameraRig: 'Sony A1 · 14mm GM Wide',
    notes:
      'High-noon solar rays pierced straight into the staghorn gardens during our third Nitrox dive. Zero swell and flat surface glass made for an effortless 62-minute shallow exploration.',
    image: HERO_REEF_IMAGE,
    imageAlt: 'Sunlit Great Barrier Reef coral garden with tropical fish, sea turtle, and distant diver',
    gridSpan: 'md:col-span-1 md:row-span-1',
  },
  {
    id: 'log-6',
    title: 'Dusk Crossing to North Horn',
    site: 'Coral Sea Open Passage',
    category: 'Pelagics',
    depth: 'Surface / 40m',
    temp: '25°C',
    sighting: 'Spinner Dolphins & Twilight Mooring',
    date: '30 Nov 2026',
    visibility: '35m',
    cameraRig: 'Leica SL3 · 28mm Summilux',
    notes:
      'Gliding into the sheltered Osprey Reef lagoon aboard MV Abyssal just as the last amber light left the horizon, accompanied by a pod of offshore spinner dolphins riding the twin bows.',
    image: '/src/assets/images/fleet_mv_abyssal_1796189377929.jpg',
    imageAlt: 'MV Abyssal expedition catamaran arriving at Coral Sea anchorage at dusk',
    gridSpan: 'md:col-span-1 md:row-span-1',
  },
];
