export const BRAND_INFO = {
  name: 'Ektara Art Studios',
  tagline: 'Media Production House & Academy',
  phoneDisplay: '+91 6282 076113',
  phoneHref: 'tel:+916282076113',
  email: 'work@ektaraartstudios.com',
  emailHref: 'mailto:work@ektaraartstudios.com',
  website: 'www.ektaraartstudios.com',
  websiteHref: 'https://www.ektaraartstudios.com',
  addressLines: [
    'Door no 1088/33, Santhosh Textiles Buildings,',
    'MC Road, Ettumanoor P.O.,',
    'Kottayam, Kerala - 686631',
  ],
  addressShort: 'Ettumanoor, Kottayam, Kerala',
  logoFullWhite: '/assets/ektara-full-logo.png',
  logoFullTransparent: '/assets/ektara-full-logo-transparent.png',
  logoEyeWhite: '/assets/ektara-eye-v2.png',
  logoEyeTransparent: '/assets/ektara-eye-v2-transparent.png',
  logoUploadedOriginal: '/assets/aistudio/logo_4999cd38.png',
};

export const IMAGES = {
  heroCinemaSet: '/src/assets/images/kerala_hero_active_shoot_1798480824233.jpg',
  cinemaFeatureSet: '/src/assets/images/kerala_hero_set_1798478614900.jpg',
  lineProductionUnit: '/src/assets/images/kerala_outdoor_set_wide_1798480950675.jpg',
  audioStudio: '/src/assets/images/kerala_audio_studio_1798478614956.jpg',
  postProduction: '/src/assets/images/kerala_post_suite_1798478614687.jpg',
  printingPublishing: '/src/assets/images/service_printing_publishing_1798459168300.jpg',
  filmWorkshop: '/src/assets/images/kerala_cinematography_workshop_1798478615180.jpg',
  documentaryShoot: '/src/assets/images/kerala_doc_location_1798478615766.jpg',
};

export interface ProductionTrack {
  id: 'line-production' | 'post-production';
  tabLabel: string;
  heading: string;
  summary: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  deliverables: {
    title: string;
    detail: string;
  }[];
}

export const PRODUCTION_TRACKS: ProductionTrack[] = [
  {
    id: 'line-production',
    tabLabel: 'Line Production',
    heading: 'On-ground execution built for calm, disciplined shooting schedules.',
    summary:
      'From initial script breakdown to wrap report, our team partners directly with production houses, OTT units, and ad directors to manage crews, budgets, permits, and logistics across Kerala and South India.',
    image: IMAGES.lineProductionUnit,
    imageAlt: 'Wide aerial view of a large outdoor Kerala feature film location set with vans, production tents, HMI lights, dolly track, and crew',
    imageCaption: 'Unit operations & location production across Kerala.',
    deliverables: [
      {
        title: 'Budgeting & Script Breakdown',
        detail: 'Accurate above- and below-the-line estimates, shooting stripboards, and daily cost monitoring.',
      },
      {
        title: 'Location Scouting & Permits',
        detail: 'Heritage homes, backwaters, hills, urban stretches, and civic or forest clearance coordination.',
      },
      {
        title: 'Crew & Equipment Logistics',
        detail: 'Trusted technical HODs, camera and grip rentals, generators, vanity vans, and unit transport.',
      },
      {
        title: 'Call Sheets & Unit Welfare',
        detail: 'Tight scheduling, accommodation blocks, catering, crowd handling, and transparent wrap accounting.',
      },
    ],
  },
  {
    id: 'post-production',
    tabLabel: 'Post-Production Coordination',
    heading: 'Keeping picture, sound, color, and final delivery strictly on track.',
    summary:
      'When principal photography wraps, schedules slip without a steady team across suites and vendors. We coordinate editors, DI colorists, sound engineers, and mastering labs to bring films safely to screen.',
    image: IMAGES.postProduction,
    imageAlt: 'Malayalee colorist working at a tactile grading console inside a dark Kerala post-production suite',
    imageCaption: 'DI color grading, sound mixing, and finishing coordination.',
    deliverables: [
      {
        title: 'Dailies & Edit Pipeline',
        detail: 'DIT backup oversight, proxy creation, offline edit scheduling, and director review workflows.',
      },
      {
        title: 'DI & Color Grading Suites',
        detail: 'Conforming, look development, suite booking, and calibrated projection checks across timelines.',
      },
      {
        title: 'Sound Post & Dubbing',
        detail: 'Sync sound cleanup, ADR/dubbing schedules, foley, background score stems, and surround mixing.',
      },
      {
        title: 'QC, Subtitles & Final Delivery',
        detail: 'VFX vendor tracking, censor certification prep, festival subtitling, theatrical DCP, and OTT masters.',
      },
    ],
  },
];

export interface StudioService {
  id: string;
  index: string;
  title: string;
  categoryLabel: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  capabilities: string[];
  idealFor: string;
}

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: 'cinema-works',
    index: '01',
    title: 'Cinema & Film Production',
    categoryLabel: 'Feature · Short · Commercial',
    summary:
      'Comprehensive cinema services spanning development, casting coordination, on-set unit production, ad films, and line production support.',
    description:
      'Whether you are mounting a full-length feature, an independent short destined for festivals, or a commercial film, our team handles the creative and logistical framework end to end—connecting you with experienced regional technicians, equipment houses, and authentic Kerala locations.',
    image: IMAGES.cinemaFeatureSet,
    imageAlt: 'Malayalee feature film unit shooting a dusk scene inside a traditional Kerala nalukettu courtyard',
    featured: true,
    capabilities: [
      'Feature & short film production',
      'Line production & executive oversight',
      'Commercial ad films & brand cinema',
      'Music videos & conceptual visual films',
      'Casting & location management in Kerala',
      'Script breakdown, scheduling & unit logistics',
    ],
    idealFor: 'Production houses, independent filmmakers, ad agencies, and OTT commissioning teams.',
  },
  {
    id: 'audio-production',
    index: '02',
    title: 'Audio Production & Sound',
    categoryLabel: 'Dubbing · Foley · Mixing',
    summary:
      'Studio vocal recording, dubbing and ADR, voice-overs, original scores, foley craft, podcast production, and theatrical audio mixing.',
    description:
      'Sound carries half the emotional weight of cinema. Our audio team manages clean voice capture, multilingual dubbing, atmospheric foley design, music recording, and calibrated mixing tailored for theatrical release, broadcast, and streaming platforms.',
    image: IMAGES.audioStudio,
    imageAlt: 'Malayalee sound engineer at a mixing console with a Malayalee voice actor inside a teak-wood vocal booth',
    capabilities: [
      'Multilingual dubbing & ADR recording',
      'Commercial voice-over & narration',
      'Original background score & song production',
      'Foley, ambience & sound design',
      'Dialogue editing & audio restoration',
      'Podcasts & radio/digital audio spots',
    ],
    idealFor: 'Film directors, voice artists, independent musicians, and digital media publishers.',
  },
  {
    id: 'post-production-service',
    index: '03',
    title: 'Post-Production & Editing',
    categoryLabel: 'Edit · DI Color · Mastering',
    summary:
      'Narrative editing, DI color grading, trailer and teaser cutting, subtitling, visual finishing, and multi-format theatrical or web delivery.',
    description:
      'We bring structure and continuity to the finishing room—pairing attentive editorial craft with disciplined post-production coordination so deadlines, creative notes, and technical deliverables stay tightly aligned from rough cut to master print.',
    image: IMAGES.postProduction,
    imageAlt: 'Malayalee colorist finishing a Kerala backwater film frame on a calibrated grading console',
    capabilities: [
      'Feature, short & documentary editing',
      'DI color grading & finishing',
      'Trailers, teasers & promotional cuts',
      'Motion graphics & title design',
      'Multilingual subtitling & closed captions',
      'DCP, broadcast & OTT QC deliverables',
    ],
    idealFor: 'Post-production supervisors, editors, directors, and festival-bound producers.',
  },
  {
    id: 'printing-publishing',
    index: '04',
    title: 'Printing & Publishing',
    categoryLabel: 'Books · Scripts · Posters',
    summary:
      'Editorial layout, bound screenplays, film festival lookbooks, monographs, posters, brochures, and independent book publishing.',
    description:
      'Stories deserve a lasting tactile presence off the screen. We design, print, and publish literature, cinema monographs, stitched shooting scripts, pitch decks, exhibition catalogues, and key-art poster runs with close attention to paper stock and typography.',
    image: IMAGES.printingPublishing,
    imageAlt: 'Freshly printed books, stitched script booklets, and color proof sheets on a publishing table',
    capabilities: [
      'Independent book publishing & editorial design',
      'Screenplay printing, binding & script books',
      'Film posters, press kits & festival lookbooks',
      'Art monographs & photography books',
      'Corporate brochures, flyers & catalogues',
      'Offset & fine-art digital print supervision',
    ],
    idealFor: 'Authors, film festivals, production houses preparing pitch books, and cultural institutions.',
  },
  {
    id: 'documentary-photography',
    index: '05',
    title: 'Documentary & Photography',
    categoryLabel: 'Non-Fiction · Stills · BTS',
    summary:
      'Observational documentaries, behind-the-scenes cinema coverage, editorial portraiture, archival visual projects, and campaign stills.',
    description:
      'With agile location units rooted in Kerala, we produce sensitive non-fiction films and striking still photography—covering cultural heritage, social stories, film set stills, artist portraits, and institutional archives.',
    image: IMAGES.documentaryShoot,
    imageAlt: 'Malayalee cinematographer and sound recordist capturing documentary footage on a misty Kerala hillside',
    capabilities: [
      'Documentary research, scripting & direction',
      'On-set cinema stills & behind-the-scenes units',
      'Editorial & actor portfolio photography',
      'Cultural, travel & archival documentation',
      'Corporate & NGO visual storytelling',
      'Campaign lookbooks & press photography',
    ],
    idealFor: 'Broadcasters, cultural bodies, film publicity units, and independent journalists.',
  },
];

export type WorkshopCategory =
  | 'all'
  | 'story-direction'
  | 'camera-craft'
  | 'sound-performance';

export interface WorkshopDiscipline {
  id: string;
  index: string;
  title: string;
  category: Exclude<WorkshopCategory, 'all'>;
  categoryLabel: string;
  format: string;
  summary: string;
  topics: string[];
}

export const WORKSHOP_CATEGORIES: { id: WorkshopCategory; label: string }[] = [
  { id: 'all', label: 'All Disciplines' },
  { id: 'story-direction', label: 'Story & Direction' },
  { id: 'camera-craft', label: 'Camera & Craft' },
  { id: 'sound-performance', label: 'Sound & Performance' },
];

export const WORKSHOPS: WorkshopDiscipline[] = [
  {
    id: 'writing-films',
    index: '01',
    title: 'Writing for Films',
    category: 'story-direction',
    categoryLabel: 'Story & Direction',
    format: 'Intensive Lab · Screenplay Draft',
    summary: 'Character architecture, narrative pacing, visual writing, subtext in dialogue, and preparing industry-ready scripts and pitch bibles.',
    topics: ['Three-act & non-linear structure', 'Scene craft & dialogue', 'Script formatting & pitching'],
  },
  {
    id: 'directing',
    index: '02',
    title: 'Film Directing',
    category: 'story-direction',
    categoryLabel: 'Story & Direction',
    format: 'Studio + On-Set Practicum',
    summary: 'Translating written scenes into visual language through blocking, shot division, working with actors, and leading a film unit.',
    topics: ['Mise-en-scène & shot breakdown', 'Rehearsals & actor direction', 'Set discipline & collaboration'],
  },
  {
    id: 'cinematography',
    index: '03',
    title: 'Cinematography',
    category: 'camera-craft',
    categoryLabel: 'Camera & Craft',
    format: 'Camera & Lighting Floor',
    summary: 'Hands-on exposure, lens selection, natural and studio lighting setups, framing psychology, and camera movement for narrative cinema.',
    topics: ['Focal lengths & visual mood', 'Three-point & motivated lighting', 'Composition & camera rigs'],
  },
  {
    id: 'editing',
    index: '04',
    title: 'Film Editing',
    category: 'camera-craft',
    categoryLabel: 'Camera & Craft',
    format: 'Suite-Based Workshop',
    summary: 'Cutting for emotion, rhythm, and clarity—covering continuity rules, montage theory, dailies organization, and offline-to-online handover.',
    topics: ['Narrative rhythm & pacing', 'Montage & match cuts', 'Timeline workflows & rough cuts'],
  },
  {
    id: 'acting',
    index: '05',
    title: 'Acting for Camera',
    category: 'sound-performance',
    categoryLabel: 'Sound & Performance',
    format: 'Performance Studio',
    summary: 'Subtle, truthful screen performance—navigating lens proximity, hitting marks, emotional continuity, scene study, and audition self-tapes.',
    topics: ['Camera awareness & stillness', 'Improvisation & scene study', 'Continuity & audition craft'],
  },
  {
    id: 'voice-acting',
    index: '06',
    title: 'Voice Acting & Dubbing',
    category: 'sound-performance',
    categoryLabel: 'Sound & Performance',
    format: 'Vocal Booth Sessions',
    summary: 'Mic placement, breath control, character modulation, commercial narration, and precise lip-sync ADR performance inside an acoustic booth.',
    topics: ['Diction & breath discipline', 'Character & narration styles', 'Lip-sync dubbing & ADR'],
  },
  {
    id: 'sound-design',
    index: '07',
    title: 'Sound Design',
    category: 'sound-performance',
    categoryLabel: 'Sound & Performance',
    format: 'Acoustic & Mix Lab',
    summary: 'Building sonic worlds from field capture to final mix—location boom technique, foley creation, ambience layering, and dynamic mixing.',
    topics: ['Location recording fundamentals', 'Foley & atmospheric beds', 'Dialogue cleanup & mixing'],
  },
  {
    id: 'photography',
    index: '08',
    title: 'Photography',
    category: 'camera-craft',
    categoryLabel: 'Camera & Craft',
    format: 'Field & Studio Walk',
    summary: 'Mastering manual exposure, framing, street and portrait storytelling, natural light observation, and cohesive visual sequencing.',
    topics: ['Exposure & manual control', 'Light direction & shadow', 'Editorial & portrait essays'],
  },
  {
    id: 'documentary-filmmaking',
    index: '09',
    title: 'Documentary Filmmaking',
    category: 'story-direction',
    categoryLabel: 'Story & Direction',
    format: 'Field Research + Edit',
    summary: 'Finding human stories, ethical access, observational camera work, interview direction, and shaping real-world footage into compelling narratives.',
    topics: ['Research & visual treatment', 'Observational filming & ethics', 'Structuring non-fiction edits'],
  },
];
