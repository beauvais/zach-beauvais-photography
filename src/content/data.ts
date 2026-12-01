// ─────────────────────────────────────────────────────────────────────────────
// SITE CONTENT — edit this file to update images, pricing, and site details.
//
// After editing, the changes take effect on the next build/deploy.
// Run `npm run dev` locally to preview changes before pushing.
// ─────────────────────────────────────────────────────────────────────────────


// ─── Portfolio Images ─────────────────────────────────────────────────────────
//
// Images live in subdirectories under /portfolio/:
//   portrait/   — portrait sessions
//   nature/     — nature and botanical photography
//   abstract/   — abstract and close studies
//   street/     — street photography
//   film/       — film photography (IMG_0990.JPG)
//
// To add an image:
//   1. Drop the file into the correct subdirectory
//   2. Add a line here: { src: 'subdir/filename.webp', alt: 'Description', width: N, height: N }
//
// 'alt' text is used by screen readers and shown if the image fails to load.
// Keep it descriptive: "Portrait of Sarah in morning light" not "photo1".
//
// The order here is the order they appear in the gallery.

// ─── Quick image reference ────────────────────────────────────────────────────
//
// Use these labels when selecting images in page files (e.g. portraitImages[0]).
// The label is the shorthand; the index is the array position.
//
//  [0]  woman-closeup        — B&W close portrait, woman with nose ring, direct gaze
//  [1]  man-cap-glasses      — B&W, man with long hair, daisy cap, glasses, looking away
//  [2]  woman-window-bw      — B&W, woman at tall industrial window, looking out
//  [3]  woman-softlight      — Colour, young woman, nose ring, soft window light, direct gaze
//  [4]  woman-leaning        — Colour, same woman, leaning by window, smiling
//  [5]  man-floor            — Colour, man in athletic gear, seated relaxed on stone floor
//  [6]  man-window-colour    — Colour, man in athletic jacket, industrial window behind
//  [7]  man-laughing-bw      — B&W, man by window, head down, laughing to himself
//  [8]  person-snow          — B&W, person bundled up lying in snow, looking up at camera
//  [9]  woman-chair-studio   — B&W studio, woman seated on chair, grey background
//  [10] two-people-studio    — B&W studio, two people, one seated, one adjusting jacket
//  [11] woman-purple-hair    — Colour, woman with purple hair, seated against rough wall, plants behind
//  [12] woman-window-bw-2    — B&W, woman at industrial window, looking out (similar to [2])
//  [13] man-blue-jacket      — Colour, man in blue athletic jacket, industrial space, movement
//  [14] woman-curly-window   — B&W, woman with curly hair, eyes closed, smiling, window light
//  [15] two-women-floor      — B&W, two women seated on floor facing each other, laughing
//  [16] woman-pillar         — Colour, woman leaning against concrete pillar, direct gaze
//  [17] man-leaning-laughing — B&W, man leaning on wooden post, laughing
//  [18] dancer-dark-main     — B&W, dancer mid-pose, arms wide, one leg raised, dark bg
//  [19] child-ukulele        — B&W/sepia, child's small hands on a ukulele, close crop
//  [20] couple-colour            — Colour, couple standing together (man with long hair, woman with purple hair)
//  [21] two-women-hug            — Colour, two women embracing, both smiling, warm light
//  [22] woman-window-bw-smile    — B&W, woman at window, subtle smile, soft side light
//  [23] woman-ballerina          — Colour, woman in balletic pose, graceful, natural light
//  [24] woman-red-sweater        — Colour, woman smiling at window, red sweater, warm approachable
//  [25] woman-directions         — Colour, woman at window gesturing as if giving directions
//  [26] man-beard-monochrome     — B&W close portrait, man with beard, strong direct gaze

export const portraitImages = [
  { src: 'portrait/Woman-monochrome-intense-kind.webp',       alt: 'Portrait — woman with nose ring, direct gaze, natural light',         width: 2048, height: 2048 },  // [0]  woman-closeup
  { src: 'portrait/Man-daisy-cap-looking-away.webp',          alt: 'Portrait — man with long hair and daisy cap, looking away',           width: 1703, height: 2560 },  // [1]  man-cap-glasses
  { src: 'portrait/Woman-industrial-window-monochrome.webp',  alt: 'Portrait — woman at tall industrial window, looking out',             width: 2000, height: 1330 },  // [2]  woman-window-bw
  { src: 'portrait/Woman-soft-window-light.webp',             alt: 'Portrait — young woman, soft window light, direct gaze',              width: 1330, height: 2000 },  // [3]  woman-softlight
  { src: 'portrait/Woman-leaning-window-smiling.webp',        alt: 'Portrait — woman leaning by window, smiling',                         width: 1330, height: 2000 },  // [4]  woman-leaning
  { src: 'portrait/Man-athletic-stone-floor.webp',            alt: 'Portrait — man in athletic gear, seated relaxed on stone floor',      width: 2000, height: 1330 },  // [5]  man-floor
  { src: 'portrait/Man-athletic-jacket-industrial.webp',      alt: 'Portrait — man in athletic jacket, industrial window behind him',     width: 2000, height: 1330 },  // [6]  man-window-colour
  { src: 'portrait/Man-window-laughing-monochrome.webp',      alt: 'Portrait — man by window, laughing, looking down',                    width: 2000, height: 1330 },  // [7]  man-laughing-bw
  { src: 'portrait/Person-winter-snow.webp',                  alt: 'Portrait — person bundled in winter layers, lying in snow',           width: 1500, height: 2000 },  // [8]  person-snow
  { src: 'portrait/Woman-studio-chair-grey.webp',             alt: 'Portrait — woman seated on chair, studio, grey background',           width: 1330, height: 2000 },  // [9]  woman-chair-studio
  { src: 'portrait/Two-people-studio-monochrome.webp',        alt: 'Portrait — two people in studio, one seated, one standing',           width: 1330, height: 2000 },  // [10] two-people-studio
  { src: 'portrait/Woman-purple-hair-rough-wall.webp',        alt: 'Portrait — woman with purple hair, seated against rough wall',        width: 2000, height: 1330 },  // [11] woman-purple-hair
  { src: 'portrait/Woman-industrial-window-monochrome-2.webp',alt: 'Portrait — woman at industrial window, looking out',                  width: 2000, height: 1330 },  // [12] woman-window-bw-2
  { src: 'portrait/Man-blue-jacket-industrial.webp',          alt: 'Portrait — man in blue jacket, industrial space',                     width: 2000, height: 1330 },  // [13] man-blue-jacket
  { src: 'portrait/Woman-curly-hair-eyes-closed.webp',        alt: 'Portrait — woman with curly hair, eyes closed, smiling at window',   width: 2000, height: 1330 },  // [14] woman-curly-window
  { src: 'portrait/Two-women-floor-laughing.webp',            alt: 'Portrait — two women seated on floor, laughing together',             width: 2000, height: 1330 },  // [15] two-women-floor
  { src: 'portrait/Woman-concrete-pillar-direct-gaze.webp',   alt: 'Portrait — woman leaning against concrete pillar, direct gaze',      width: 2000, height: 1330 },  // [16] woman-pillar
  { src: 'portrait/Man-leaning-post-laughing.webp',           alt: 'Portrait — man leaning on wooden post, laughing',                     width: 1330, height: 2000 },  // [17] man-leaning-laughing
  { src: 'portrait/Dancer-arms-wide-dark-stage.webp',         alt: 'Portrait — dancer with arms wide and one leg raised, dark stage',    width: 1330, height: 2000 },  // [18] dancer-dark-main
  { src: 'portrait/Child-hands-ukulele-close.webp',           alt: 'Portrait — child\'s hands on a ukulele, close crop',                  width: 2000, height: 1334 },  // [19] child-ukulele
  { src: 'portrait/Couple-standing-colour.webp',              alt: 'Portrait — couple standing together, colour',                         width: 1330, height: 2000 },  // [20] couple-colour
  { src: 'portrait/two-women-smiling-hug.webp',              alt: 'Portrait — two women embracing and smiling, warm light',               width: 1330, height: 2000 },  // [21] two-women-hug
  { src: 'portrait/woman-monochrome-window-subtle-smile.webp',alt: 'Portrait — woman at window, subtle smile, soft monochrome light',     width: 2000, height: 1330 },  // [22] woman-window-bw-smile
  { src: 'portrait/woman-posing-ballerina-dancing.webp',      alt: 'Portrait — woman in a balletic pose, expressive, natural light',      width: 1330, height: 2000 },  // [23] woman-ballerina
  { src: 'portrait/woman-smiling-window-red-sweater.webp',    alt: 'Portrait — woman smiling by a window, red sweater, warm natural light',width: 2000, height: 1330 },  // [24] woman-red-sweater
  { src: 'portrait/woman-window-giving-directions.webp',      alt: 'Portrait — woman at window, animated, as if explaining something',    width: 1330, height: 2000 },  // [25] woman-directions
  { src: 'portrait/man-monochrome-eyes-beard-1.webp',         alt: 'Portrait — man with beard, close monochrome, direct gaze',             width: 2000, height: 1331 },  // [26] man-beard-monochrome
];

export const landscapeImages = [
  { src: 'abstract/abstract-1.webp',       alt: 'Abstract study — form and tone',                   width: 2560, height: 2048 },
  { src: 'abstract/abstract-2.webp',       alt: 'Abstract — colour and structure',                  width: 2048, height: 1365 },
  { src: 'abstract/abstract-angles.webp',  alt: 'Architectural abstraction — angles and light',     width: 1600, height: 2000 },
  { src: 'abstract/abstract_close.webp',   alt: 'Texture study — close abstraction',                width: 1600, height: 2000 },
  { src: 'abstract/abstract_portrait.webp',alt: 'Abstract study — environment and figure',          width: 1330, height: 2000 },
  { src: 'abstract/abstract_snow.webp',    alt: 'Landscape — winter light',                         width: 2000, height: 1600 },
  { src: 'nature/flower.webp',             alt: 'Botanical — nature study',                         width: 2000, height: 1600 },
  { src: 'nature/fawn-lillies-several.webp', alt: 'Fawn lilies — nature study',                     width: 2000, height: 1600 },
  { src: 'nature/hills.webp',              alt: 'Hills — landscape',                                width: 2000, height: 1338 },
  { src: 'nature/tree-light-vignette.webp',              alt: 'Tree in light — nature study',                                          width: 2000, height: 1330 },
  { src: 'nature/beaver-swimming-golden-water.webp',     alt: 'Beaver swimming in golden water, carrying vegetation',                   width: 2000, height: 1330 },
  { src: 'nature/white-barn-snow-field-winter-sunset.webp', alt: 'White barn in snow-covered field, golden mist at winter sunset',     width: 2000, height:  875 },
  { src: 'nature/red-tailed-hawk-flight-wings-spread.webp', alt: 'Red-tailed hawk in flight, wings fully spread against grey sky',    width: 2000, height: 1331 },
  { src: 'nature/red-tailed-hawk-landing-bare-branch.webp', alt: 'Red-tailed hawk landing on bare winter branch, wings open',         width: 2000, height: 1330 },
  { src: 'nature/northern-cardinal-winter-branches-sunset.webp', alt: 'Male northern cardinal perched in bare branches at sunset',    width: 2000, height: 1334 },
  { src: 'nature/bird-silhouette-feeder-golden-mist.webp', alt: 'Small bird silhouetted at feeder against warm golden mist',          width: 2000, height: 1334 },
  { src: 'nature/red-squirrel-forest-floor-autumn-leaves.webp', alt: 'Red squirrel on forest floor among autumn leaves',              width: 2000, height: 1334 },
  { src: 'nature/waterfall-moss-wildflowers-long-exposure.webp', alt: 'Waterfall over mossy rocks with yellow wildflowers, long exposure', width: 1600, height: 2000 },
  { src: 'nature/water-iron-rock-abstract-long-exposure.webp', alt: 'Abstract — water flowing over iron-stained rock, long exposure', width: 1600, height: 2000 },
  { src: 'nature/waterfall-cascade-dark-rocks-silky.webp', alt: 'Waterfall cascade over dark rocks, silky long exposure',             width: 1600, height: 2000 },
  { src: 'street/street-light-pool.webp',  alt: 'Street photography — light and shadow',            width: 2000, height: 1600 },
  { src: 'street/cafe-shot.webp',          alt: 'Street photography — cafe scene',                  width: 1500, height: 2000 },
  { src: 'film/IMG_0990.webp',             alt: 'Film photograph — Abstract composite from Minolta 35mm',                   width: 1418, height: 2108 },
];

export const brandAndLocationImages = [
  { src: 'brand_and_location/cafe-interior-monochrome-tin-ceiling.webp',        alt: 'Brand & location — café interior, tin ceiling, atmospheric monochrome',              width: 4284, height: 5712 },
  { src: 'brand_and_location/glass-facade-golden-hour-silhouettes.webp',        alt: 'Brand & location — people silhouetted behind glass facade in golden hour light',    width: 2131, height: 1421 },
  { src: 'brand_and_location/campus-winter-fog-lamppost-figure.webp',           alt: 'Brand & location — campus in winter fog, lamp post, figure walking in mist',        width: 2560, height: 1707 },
  { src: 'brand_and_location/coffee-mug-more-self-love-cafe-bokeh.webp',        alt: 'Brand & location — coffee mug reading "More Self Love", warm café bokeh',          width: 1707, height: 2560 },
  { src: 'brand_and_location/man-branded-jacket-laughing-industrial.webp',      alt: 'Brand & location — man in branded jacket, laughing, industrial window',             width: 2560, height: 1703 },
  { src: 'brand_and_location/cafe-interior-silhouette-mood-vibe.webp',          alt: 'Brand & location — café interior, figure silhouetted at window in snowfall',        width: 3024, height: 4032 },
  { src: 'brand_and_location/combine-harvester-field-storm-clouds.webp',        alt: 'Brand & location — combine harvester in field under dramatic storm clouds',         width: 2560, height: 1120 },
  { src: 'brand_and_location/sourdough-starter-mason-jar-close.webp',           alt: 'Brand & location — sourdough starter in mason jar, close detail, linen textile',   width: 2560, height: 1707 },
  { src: 'brand_and_location/campus-puddle-reflection-fog-winter.webp',         alt: 'Brand & location — figure reflected in wet surface, foggy winter campus',          width: 1776, height: 1269 },
  { src: 'brand_and_location/bridge-person-location-vibe.webp',                 alt: 'Brand & location — person at entrance of steel truss bridge, bare winter trees',   width: 1464, height: 2200 },
  { src: 'brand_and_location/man-branded-jacket-smiling-dark-background.webp',  alt: 'Brand & location — man in branded jacket, smiling, dark background',               width: 2560, height: 1703 },
  { src: 'brand_and_location/stars-metal-grid-monochrome-abstract.webp',        alt: 'Brand & location — decorative stars on metal grid, high contrast monochrome',      width: 2560, height: 1707 },
  { src: 'brand_and_location/glass-steel-building-abstract-reflection.webp',    alt: 'Brand & location — glass and steel building, layered reflections, blue tones',     width: 1618, height: 2426 },
  { src: 'brand_and_location/stone-building-roofline-monochrome-architecture.webp', alt: 'Brand & location — stone building roofline, architectural detail, overcast sky', width: 2160, height: 1440 },
  { src: 'brand_and_location/staircase-monochrome-light-doorway.webp',          alt: 'Brand & location — dark staircase looking toward bright doorway, dramatic light',  width: 1493, height: 1867 },
  { src: 'brand_and_location/chain-link-fence-construction-equipment.webp',     alt: 'Brand & location — chain-link fence, yellow construction equipment behind',        width: 2560, height: 1707 },
];

// The combined gallery (portraits first, then landscape).
// Reorder or remove entries here to change what appears on /portfolio/
export const allImages = [...portraitImages, ...landscapeImages, ...brandAndLocationImages];


// ─── Pricing ──────────────────────────────────────────────────────────────────
//
// Update prices here — they'll reflect on the homepage and sessions page.

export const pricing = {
  essential: {
    name:        'Essential Session',
    price:       350,
    hours:       1,
    photos:      5,
    description: 'Editing included. A focused, one-hour session ideal for individuals, headshots, personal brands, senior portraits, or portrait gifts.',
    features: [
      'One hour at a single location',
      '5 professionally edited portraits',
      'High-resolution digital delivery',
      'All editing included — no additional fees',
      'Within 30 miles of Lafayette, IN or Urbana-Champaign, IL',
    ],
  },
  extended: {
    name:        'Exploration Session',
    price:       750,
    hours:       3,
    photos:      20,
    description: 'Editing Included. Three hours gives us time to explore, relax, and find the images that really work — ideal for couples, families and creatives.',
    features: [
      'Three hours at a single location',
      '20 professionally edited portraits',
      'High-resolution digital delivery',
      'All editing included — no additional fees',
      'Within 30 miles of Lafayette, IN or Urbana-Champaign, IL',
    ],
  },
  branding: {
    name:        'Branding Session',
    price:       500,
    description: 'Editing and commercial brand licensing included. Built for small businesses and non-profits that need portraits, environmental imagery, and visual assets that belong to their work.',
    features: [
      'Extended brand and mission consultation',
      'Studio, on-location, or a mix of both',
      'Portraits, environmental, and merch or brand imagery',
      'Commercial and brand usage licence included',
      'High-resolution digital delivery, editing always included',
      'Within 30 miles of Lafayette, IN or Urbana-Champaign, IL',
    ],
  },
  travel: {
    indianapolis: { label: 'Indianapolis', fee: 100 },
    chicago:      { label: 'Chicago',      fee: 250 },
  },
};


// ─── Site Info ────────────────────────────────────────────────────────────────
//
// Used in the footer, contact page, and meta tags.
// Update email or Instagram handle here — one change updates the whole site.

export const site = {
  name:           'Zach Beauvais',
  title:          'Zach Beauvais Photography',
  email:          'zach@zachbeauvais.com',
  instagram:      'zach_of_the',
  instagramUrl:   'https://instagram.com/zach_of_the',
  googleBusinessUrl: 'https://maps.google.com/?cid=163376993072810480',
  location:       'Lafayette, Indiana',
  locationDetail: 'Lafayette, IN and Urbana-Champaign, IL (within 30 miles)',
  defaultDescription: 'Portrait photography in Lafayette, IN and Urbana-Champaign, IL. Collaborative sessions for personal brands and individuals — shaped by street and abstract photography. From $350.',
};


// ─── Structured data (schema.org) ─────────────────────────────────────────────
//
// One canonical business entity and one person, each with a stable @id, so every
// page refers to the SAME business in Google's eyes (not several look-alikes).
// Use schemaGraph() in a page's frontmatter and pass it to <BaseLayout schema={...}>.
// Pass extra nodes (e.g. a page FAQ) as arguments: schemaGraph(faqNode).

const BUSINESS_ID = 'https://zachbeauvais.com/#business';
const PERSON_ID   = 'https://zachbeauvais.com/#person';

export const businessNode = {
  '@type': 'LocalBusiness',
  '@id': BUSINESS_ID,
  name: site.title,
  description: site.defaultDescription,
  url: 'https://zachbeauvais.com',
  email: site.email,
  logo: 'https://zachbeauvais.com/logo.png',
  image: 'https://zachbeauvais.com/portrait/Woman-monochrome-intense-kind.webp',
  areaServed: [
    { '@type': 'City', name: 'Lafayette',        containedInPlace: { '@type': 'State', name: 'Indiana' } },
    { '@type': 'City', name: 'West Lafayette',   containedInPlace: { '@type': 'State', name: 'Indiana' } },
    { '@type': 'City', name: 'Urbana-Champaign', containedInPlace: { '@type': 'State', name: 'Illinois' } },
    { '@type': 'City', name: 'Indianapolis',     containedInPlace: { '@type': 'State', name: 'Indiana' } },
    { '@type': 'City', name: 'Chicago',          containedInPlace: { '@type': 'State', name: 'Illinois' } },
  ],
  priceRange: '$350–$750',
  knowsAbout: [
    'Portrait Photography',
    'Headshot Photography',
    'Family Portrait Photography',
    'Senior and Graduation Portraits',
    'Academic and Faculty Portraits',
    'Personal Brand Photography',
    'Non-Profit Brand Photography',
  ],
  sameAs: [site.instagramUrl, site.googleBusinessUrl],
  founder: { '@id': PERSON_ID },
  makesOffer: [
    {
      '@type': 'Offer',
      priceCurrency: 'USD',
      price: String(pricing.essential.price),
      itemOffered: {
        '@type': 'Service',
        name: pricing.essential.name,
        description: pricing.essential.description,
      },
    },
    {
      '@type': 'Offer',
      priceCurrency: 'USD',
      price: String(pricing.extended.price),
      itemOffered: {
        '@type': 'Service',
        name: pricing.extended.name,
        description: pricing.extended.description,
      },
    },
    {
      '@type': 'Offer',
      priceCurrency: 'USD',
      price: String(pricing.branding.price),
      itemOffered: {
        '@type': 'Service',
        name: pricing.branding.name,
        description: pricing.branding.description,
      },
    },
  ],
};

export const personNode = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: site.name,
  jobTitle: 'Portrait Photographer',
  url: 'https://zachbeauvais.com/about',
  sameAs: [site.instagramUrl],
  worksFor: { '@id': BUSINESS_ID },
};

// Build a JSON-LD @graph string: the canonical business + person, plus any
// page-specific nodes (FAQPage, etc.) passed as arguments. Page nodes should
// NOT carry their own '@context' — the graph supplies it once.
export function schemaGraph(...extraNodes: object[]): string {
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [businessNode, personNode, ...extraNodes],
  });
}
