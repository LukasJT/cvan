import { targetGuides, targetPhotos } from './target-guides.mjs';
import { fieldGuides, fieldPhotos } from './field-guides.mjs';

const nasa = 'https://science.nasa.gov/';
const skywatching = ['NASA Skywatching FAQ', nasa + 'skywatching/faq/'];
const planetParades = ['NASA on planet visibility and alignments', nasa + 'solar-system/skywatching/planetary-alignments-and-planet-parades/'];
const sunSafety = ['NASA guidance on solar viewing safety', nasa + 'eclipses/safety/'];
const observeJupiter = ['NASA Night Sky Network guide to observing Jupiter', nasa + 'solar-system/skywatching/night-sky-network/spot-the-king-of-planets-observe-jupiter/'];
const smartphone = ['NASA guide to smartphone astrophotography', nasa + 'wp-content/uploads/2023/09/Astrophotography_Guide.pdf'];
const heritage = ['Sky-Watcher Heritage 130 specifications', 'https://www.skywatcherusa.com/products/heritage-130-tabletop-dobsonian'];
const classic = ['Sky-Watcher Classic 200P specifications', 'https://www.skywatcherusa.com/products/sky-watcher-classic-200p'];
const nexstar = ['Celestron NexStar 127SLT specifications', 'https://www.celestron.com/products/nexstar-127slt-computerized-telescope'];

const photos = {
  ...targetPhotos,
  ...fieldPhotos,
  jupiter: { width: 1013, height: 900, alt: 'Jupiter’s orange Great Red Spot ringed by turbulent white and cream clouds',
    caption: 'Juno’s close-up of the Great Red Spot shows the storm’s structure. At the eyepiece it is a small oval within Jupiter’s bands.',
    credit: 'NASA/JPL-Caltech/SwRI/MSSS/Björn Jónsson', source: nasa + 'resource/jupiters-great-red-spot-in-true-color/' },
  saturn: { width: 1200, height: 758, alt: 'A crescent of Saturn nested inside broad dark rings photographed by Cassini',
    caption: 'Cassini photographed Saturn and its rings from a spacecraft vantage point. From Earth, the planet appears almost fully lit.',
    credit: 'NASA/JPL/Space Science Institute', source: nasa + 'resource/saturn-on-the-final-frontier/' },
  mars: { width: 950, height: 900, alt: 'The orange globe of Mars with the dark Valles Marineris canyon system near the middle',
    caption: 'This Viking Orbiter mosaic shows the Valles Marineris hemisphere. A backyard telescope shows broader markings on a much smaller disk.',
    credit: 'NASA/JPL-Caltech', source: nasa + 'resource/valles-marineris-the-grand-canyon-of-mars/' },
  venus: { width: 1200, height: 585, alt: 'Two Mariner 10 views of Venus, one with the clouds enhanced to reveal pale bands',
    caption: 'Mariner 10 photographed the clouds of Venus. From Earth, the changing outline of the illuminated disk is the easiest detail to see.',
    credit: 'NASA/JPL-Caltech', source: nasa + 'photojournal/venus-from-mariner-10/' },
  mercury: { width: 1200, height: 600, alt: 'A rectangular enhanced-color map of Mercury showing blue, gold, and brown cratered terrain',
    caption: 'A MESSENGER enhanced-color map highlights differences in Mercury’s surface. In twilight the planet usually appears as a tiny point to the naked eye.',
    credit: 'NASA/Johns Hopkins University Applied Physics Laboratory/Carnegie Institution of Washington',
    source: nasa + 'resource/enhanced-color-mercury-map/' },
  orion: { width: 900, height: 900, alt: 'A bright group of stars surrounded by red and violet clouds in the Orion Nebula',
    caption: 'Hubble’s image shows the structure of the Orion Nebula. In a backyard eyepiece, look for a pale glow around the bright central stars.',
    credit: 'NASA, ESA, M. Robberto (STScI/ESA), and the Hubble Space Telescope Orion Treasury Project Team',
    source: nasa + 'image-detail/hubble-nebula-orion-nebula-display/' },
  dobsonian: { width: 627, height: 756, alt: 'A white open-truss Dobsonian telescope tilted upward on a low rocker base',
    caption: 'A truss-tube Dobsonian on its rocker base. The pictured telescope illustrates the mount design.',
    credit: 'James Stewart 669 / Wikimedia Commons (public domain)', source: 'https://commons.wikimedia.org/wiki/File:Dobsonian_telescope.jpg' },
};

export const illustratedArticles = [
  {
    topic: 'planets', slug: 'how-to-see-jupiter-through-a-telescope', image: 'jupiter',
    title: 'How to see Jupiter through a telescope',
    answer: 'Find Jupiter as a bright point, then center it at low power. With steady air, a small telescope can show its main cloud belts and four large moons.',
    sections: [
      ['When to look', 'Pick a night when Jupiter is well above the horizon. Around opposition it is up for most of the night. In other months, the best window might be before dawn or soon after dark. At a fixed site, view it when it is high and avoid sightlines over rooftops and pavement. The steadiness of the air matters more for Jupiter than the darkness of your site.'],
      ['Find the cloud belts and moons', 'Start around 40–60× to center the planet. Use roughly 80–120× if the image stays sharp. Look for two dark bands crossing a small cream-colored disk. The four Galilean moons resemble pinpoints along a line beside it, and one or more can be hidden or in transit. Sketch their arrangement and look again on the next clear night. Their positions will change.'],
      ['Catch the Great Red Spot', 'Look for a pale oval in the southern cloud belt when the storm is near the middle of the visible disk. It can be subtle and its color changes over time. Use the transit estimate as a starting point and give the view a few minutes for steady moments. A smaller, sharper image usually reveals more than a large, shimmering one.'],
      ['Plan it in CVAN', 'Open Planets → Jupiter. Use the altitude chart to choose an hour, then compare the moon positions and Great Red Spot transit estimate. Check the local clouds before going outside.'],
    ],
    related: ['where-is-jupiter-tonight-and-how-can-i-find-it', 'best-telescope-for-jupiter-and-saturn', 'how-to-photograph-jupiter-with-a-phone'],
    sources: [observeJupiter, skywatching],
  },
  {
    topic: 'planets', slug: 'best-time-to-see-saturns-rings', image: 'saturn',
    title: 'When is the best time to see Saturn’s rings?',
    answer: 'Saturn is easiest to observe when it is high during darkness. The rings are easier to recognize when they are tilted open toward Earth.',
    sections: [
      ['Pick the right night and hour', 'Near opposition, Saturn rises around sunset and is available for much of the night. The best hour is usually nearer the high point of its path than its rise time. Recheck the chart for your latitude. An opposition can still leave Saturn low from some places. For a planet this bright, a clear, steady backyard view can work well even in a city.'],
      ['Ring tilt changes the view', 'Think of looking at the edge of a thin plate and then tipping it toward you. Saturn’s rings look wider when more of their face is visible. Near an edge-on season, the rings can look like a thin line or be difficult to see at all. If you observe over several years, a simple sketch makes the changing tilt easy to compare.'],
      ['What you can see at the eyepiece', 'Start at low power, then try 60–100×. Look for the rings extending on either side of the disk. If the image is steady and the tilt is favorable, try more power and look for the narrow dark Cassini Division near the ends. Titan often looks like a distant star. Use a moon chart to check the identification.'],
      ['Plan it in CVAN', 'Open Planets → Saturn. Read the local altitude chart and check the ring-tilt graphic. Pick a clear window with a good sightline, then compare what you can see at two magnifications.'],
    ],
    related: ['best-telescope-for-jupiter-and-saturn', 'when-to-see-planets-after-sunset', 'why-do-planets-look-blurry-in-my-telescope'],
    sources: [skywatching, ['NASA on Saturn’s rings', nasa + 'saturn/rings/']],
  },
  {
    topic: 'planets', slug: 'when-can-you-see-surface-detail-on-mars', image: 'mars',
    title: 'When can you see surface detail on Mars?',
    answer: 'The best chance is usually around opposition, when Mars looks larger. Observe it high in the sky and wait for moments when the air steadies.',
    sections: [
      ['Start with apparent size', 'Mars can be easy to find by eye long before it is easy to study in a telescope. Its apparent diameter changes as Earth and Mars move around the Sun. The closest approach is usually near opposition, and some oppositions bring Earth much closer than others. Begin looking before the opposition date and keep trying afterward. One clear, steady night in that window can be the best of the season.'],
      ['Look for large features first', 'Center Mars at low power and bring its limb to a clean focus. Try 100–150× if the air allows. Look for a broad gray patch against the orange disk or a bright polar feature, depending on the hemisphere facing Earth and the Martian season. Dust can mute surface contrast. Watch for a few minutes before deciding what you can see, and compare a quick sketch with a map afterward.'],
      ['Check a second time', 'Mars rotates, so a marking you see on one side of the disk can move between sessions. Record time, magnification, and whether the image was steady. Distinguish a repeatable marking from a fleeting blur at the limb.'],
      ['Plan it in CVAN', 'Open Planets → Mars. Look for the next opposition in the planetary events list and check the altitude chart for that season. Favor the hour with the best combination of height and local conditions.'],
    ],
    related: ['how-do-i-identify-mars-in-the-night-sky', 'why-do-planets-look-blurry-in-my-telescope', 'best-telescope-for-jupiter-and-saturn'],
    sources: [skywatching, ['NASA on the outer planets and opposition', nasa + 'learn/basics-of-space-flight/chapter1-2/']],
  },
  {
    topic: 'planets', slug: 'how-to-see-the-phases-of-venus', image: 'venus',
    title: 'How to see the phases of Venus through a telescope',
    answer: 'Observe Venus in twilight with the Sun below the horizon. With a small telescope, look for the bright disk’s curved edge and its changing phase.',
    sections: [
      ['Choose a morning or evening opportunity', 'Venus is visible in the west after sunset during an evening appearance and in the east before sunrise during a morning appearance. A favorable greatest elongation gives you time between the Sun being below the horizon and Venus dropping too low. The angle of its path matters too, so check the local altitude at the time you plan to look.'],
      ['Follow the phase over several weeks', 'Near greatest elongation the disk is roughly half illuminated. During an evening appearance, watch it grow larger and more crescent-shaped as it approaches the part of its orbit between Earth and the Sun. Choose repeat sessions a week or two apart while it remains well separated from the Sun. Sketch the outline at the same magnification so you can compare its size and shape.'],
      ['Make the most of twilight', 'Start around 40–60× and increase power if the edge holds sharp. The twilight background can make the bright disk more comfortable to look at. Use your eyes and forecast first to identify the planet. Keep binoculars and telescopes down while the Sun is above the horizon, and give the planet a miss when it is close to the Sun in the sky.'],
      ['Plan it in CVAN', 'Open Planets → Venus and check the phase and local altitude. Compare its setting or rising time with the Sun in Moon & Sun. Select a site with a clear horizon in the direction you need.'],
    ],
    related: ['how-can-i-find-venus-tonight', 'when-to-see-planets-after-sunset'],
    sources: [skywatching, planetParades, sunSafety],
  },
  {
    topic: 'planets', slug: 'how-to-see-mercury-before-sunrise', image: 'mercury',
    title: 'How to see Mercury before sunrise',
    answer: 'Look low in the east during a favorable morning elongation. Use your eyes while Mercury is above a clear horizon and the Sun is still below it.',
    sections: [
      ['Choose a morning apparition', 'Mercury moves quickly from one side of the Sun to the other. A western elongation puts Mercury west of the Sun in the sky, so it rises first and can be seen toward the eastern horizon before sunrise. The date of greatest elongation is a useful reference, but compare several mornings around it. A better angle to the horizon or better transparency can matter more than a slightly larger separation from the Sun.'],
      ['Find an unobstructed horizon', 'Go to a spot with a clear view east and identify one or two landmarks near the forecast bearing. Start with your eyes as the sky brightens. Mercury may be the only bright point in that patch, but compare the position with a chart to rule out a star or another planet. If it stays buried in haze, try again on a clearer morning. End the search before sunrise and keep optics away from the Sun.'],
      ['Plan it in CVAN', 'In Planets → Mercury, compare altitude and direction for several times before sunrise. Check Moon & Sun for the actual sunrise at your site. Favor a time when Mercury is well clear of nearby obstacles and the sky is still dark enough to pick it out.'],
    ],
    related: ['how-can-i-see-mercury-just-after-sunset', 'when-to-see-planets-after-sunset', 'how-to-measure-your-stargazing-horizon'],
    sources: [planetParades, skywatching, sunSafety],
  },
  {
    topic: 'planets', slug: 'when-to-see-planets-after-sunset', image: 'venus',
    title: 'When can you see planets after sunset?',
    answer: 'Use your local planet chart to find which planets stay above the horizon after sunset. Venus and Mercury have shorter twilight windows.',
    sections: [
      ['Find the planet with the shortest window', 'Set your observing location first. Check the Sun’s set time, then look at the planets about 30 minutes later as an initial check. A low Mercury or Venus may require an earlier look after sunset. Watch that target first and pick a site with a clean view toward it. Jupiter, Saturn, and Mars can stay up well into the night when they are visible in the evening.'],
      ['Pick planets that are genuinely visible', 'A planet above zero degrees on a chart can still be behind a roof, dimmed by haze, or lost in twilight. Around 10° above the horizon is a useful first filter for an unaided-eye lineup. If a target is lower, compare its height against landmarks and scout a different sightline where it makes a real difference. Look up from the screen and use the chart’s compass direction to scan with your eyes.'],
      ['Check the following evening', 'Most lineups change slowly over a few nights. Compare nearby dates if the forecast is cloudy or one planet is only just clear of an obstacle. For Mercury, look at dates individually because its opportunity can change quickly. Use binoculars for a close pairing only after the Sun is below the horizon.'],
      ['Plan it in CVAN', 'Open Planets to see the visibility overview, then open each planet’s detail view for its altitude and direction. Check Moon & Sun for local sunset, and Tonight for clouds.'],
    ],
    related: ['what-planets-are-visible-tonight', 'how-to-see-mercury-before-sunrise', 'best-time-to-see-saturns-rings'],
    sources: [planetParades, skywatching, sunSafety],
  },
  {
    topic: 'telescopes', slug: 'best-telescope-for-beginners', image: 'dobsonian',
    title: 'Best beginner telescopes for visual stargazing',
    answer: 'A 130 mm tabletop Dobsonian is a good first telescope if you have a sturdy support. Choose an 8-inch Dobsonian for more aperture or a 127 mm Maksutov for compact planet viewing.',
    sections: [
      ['Portable first choice: Sky-Watcher Heritage 130', 'This 130 mm reflector has a 650 mm focal length and a collapsible tube. It works well as a general starting point for lunar craters, Saturn’s rings, Jupiter’s moons and bright clusters. Set it on a rigid table or a stable stand at a comfortable height. If the only support available is a folding table that shakes when you touch it, test a tripod-mounted option before you commit.'],
      ['More aperture: Sky-Watcher Classic 200P', 'The floor-standing 8-inch Dobsonian is a strong option if you have space to store the tube and carry the base. It adds light-gathering for clusters and nebulae and offers more potential planetary detail on steady nights. The base stays on the ground, so you do not need a table. Check how far you have to carry both parts between storage and your usual observing spot.'],
      ['Compact tracking option: Celestron NexStar 127SLT', 'This 127 mm Maksutov uses a 1,500 mm focal length and a computerized altitude-azimuth mount. It fits a Moon-and-planets routine well if you want the mount to track after alignment. Budget for a reliable power source, allow the optics to settle outdoors, and expect a narrower maximum field than a short tabletop reflector can provide.'],
      ['Choose using your first observing session', 'Pick two objects you actually want to see in CVAN. Try the Moon and Saturn for a planet-oriented setup, or a bright cluster and nebula for a wider field. Compare the entire kit: mount, finder, eyepieces, carrying size, and power requirements. These examples are based on published specifications and observing trade-offs.'],
    ],
    related: ['best-telescope-for-jupiter-and-saturn', 'best-telescope-for-galaxies-and-nebulae', 'how-to-use-a-telescope-for-the-first-time'],
    sources: [heritage, classic, nexstar, ['NASA Night Sky Network on choosing a first telescope', nasa + 'solar-system/skywatching/night-sky-network/what-kind-of-telescope-should-i-buy/']],
  },
  {
    topic: 'telescopes', tab: 'solarsystem', slug: 'best-telescope-for-jupiter-and-saturn', image: 'dobsonian',
    title: 'Best telescopes for Jupiter and Saturn',
    answer: 'A stable 130 mm reflector can show Jupiter’s main belts and Saturn’s rings. An 8-inch Dobsonian offers more potential detail, and a 127 mm Maksutov is a compact option.',
    sections: [
      ['Compare mount and aperture together', 'For manual viewing at home, an 8-inch Dobsonian such as the Classic 200P pairs useful aperture with a floor mount. A tabletop Heritage 130 is easier to move, provided its support is rigid. A NexStar 127SLT packages a longer focal length in a small tube and can track after alignment. For watching with several people or sketching, tracking can be worth more to you than a wider field.'],
      ['Choose two practical magnifications', 'Use a low-power eyepiece to find the planet, then move up when you can hold a sharp image. In a 1,200 mm telescope, a 25 mm eyepiece gives 48× and a 10 mm gives 120×. In a 650 mm telescope, those eyepieces give 26× and 65×. A 6 mm gives about 108× in the latter. Those differences help you compare real eyepiece choices with the magnification quoted on a box.'],
      ['Decide what detail matters to you', 'On Jupiter, start with two dark belts and look for the moons changing position night to night. On Saturn, start with the ring outline and return when the rings are more open to try for the Cassini Division. A steady night with the planet high can matter more than another jump in aperture or power.'],
      ['Plan it in CVAN', 'Compare Jupiter and Saturn altitude charts. Pick the planet that is highest during the clear part of your evening, then use the moon or ring displays to choose one feature to look for.'],
    ],
    related: ['best-telescope-for-beginners', 'how-to-see-jupiter-through-a-telescope', 'best-time-to-see-saturns-rings'],
    sources: [heritage, classic, nexstar, observeJupiter, skywatching],
  },
  {
    topic: 'telescopes', slug: 'best-telescope-for-galaxies-and-nebulae', image: 'orion',
    title: 'Best telescopes for seeing galaxies and nebulae',
    answer: 'An 8-inch Dobsonian is a practical visual choice for faint targets if you can bring it to dark skies. Wide objects can also look good in a smaller, short-focal-length scope.',
    sections: [
      ['Dark sky and aperture do different jobs', 'A larger aperture gathers more light and can make smaller details easier to resolve. A dark sky lowers the background glow that washes out diffuse objects. If you regularly observe from town, a 130 mm tabletop reflector you can carry to a dark site can give you a better session on a faint galaxy than a larger scope you leave at home. In either case, start with bright targets and use a site without direct glare.'],
      ['Choose a useful starting setup', 'The 8-inch Sky-Watcher Classic 200P is a reasonable example for visual observing if you have room for the tube and floor base. The Heritage 130 is a lighter example for occasional travel, with the added need for a rigid support. A low-power eyepiece helps frame large objects like Andromeda’s central glow and the surroundings of the Orion Nebula. A compact object such as the Ring Nebula can benefit from a higher power once you have centered it.'],
      ['Set expectations for your first targets', 'Try M42 before chasing a faint galaxy. Expect a pale patch and texture around the central stars. The Andromeda Galaxy typically begins as a bright core with a faint halo. Return to the same object from two sites and note when the outer glow becomes easier to see. Surface brightness is a better clue than total magnitude alone for diffuse targets.'],
      ['Plan it in CVAN', 'Open Deep Sky and compare target altitude, apparent size, and surface brightness. Find a Moon-free period using Moon & Sun. Pick a bright backup around the same part of the sky.'],
    ],
    related: ['best-telescope-for-beginners', 'best-time-to-see-the-orion-nebula', 'where-can-i-find-the-andromeda-galaxy-tonight'],
    sources: [classic, heritage, skywatching, smartphone],
  },
  {
    topic: 'deep-sky', slug: 'best-time-to-see-the-orion-nebula', image: 'orion',
    title: 'When is the best time to see the Orion Nebula?',
    answer: 'Look for the Orion Nebula when Orion’s Sword is high after dark. In mid-northern latitudes, winter evenings are an easy starting point.',
    sections: [
      ['Find a dark hour when Orion is high', 'Around January, Orion is well placed in the evening sky at many inhabited latitudes. Its direction and height depend on where you live. Earlier in the season, it may be better late at night. Later, look earlier in the evening before it drops toward the west. Check a local altitude chart if you have trees or rooftops in the direction of Orion.'],
      ['Move from the Belt to the Sword', 'Find the three bright stars in Orion’s Belt and then the shorter row of stars in the Sword. In binoculars, the middle of the Sword looks fuzzy. In a small telescope, use low power to frame the region. Once it is centered, increase power to look for the four main Trapezium stars. Return to low power for the broader glow.'],
      ['Try two sets of conditions', 'The bright center is an approachable target even if the Moon is up. For the fainter extensions, return after moonset or on a darker night. Spend time shielding your eyes from nearby lights. Make a sketch of the bright core first and add any extensions you can see on repeated glances. The orientation at your eyepiece depends on your telescope.'],
      ['Plan it in CVAN', 'Look up M42 in Deep Sky and check Orion’s placement in Constellations. Compare the time when it is highest with local cloud cover and moonset.'],
    ],
    related: ['how-do-i-see-the-orion-nebula-with-binoculars', 'best-telescope-for-galaxies-and-nebulae', 'how-to-pick-a-stargazing-target-under-moonlight'],
    sources: [['NASA Hubble Messier 42 guide', nasa + 'mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-42/'], skywatching],
  },
  {
    topic: 'photography', tab: 'solarsystem', slug: 'how-to-photograph-jupiter-with-a-phone', image: 'jupiter',
    title: 'How to photograph Jupiter with a phone and telescope',
    answer: 'Use a phone adapter to line up the main camera with a telescope eyepiece. Record a short clip with the exposure low enough to preserve Jupiter’s cloud belts.',
    sections: [
      ['Get a sharp view first', 'Set up when Jupiter is high. Center it at low power and focus until the limb looks sharp. Mount the phone squarely behind the eyepiece and move the bracket until the bright circle in the phone preview is centered. Use the phone’s main camera and lock focus and exposure if your camera app allows it. Check alignment again if the phone switches lenses.'],
      ['Expose for the disk or the moons', 'Turn exposure down until detail appears on Jupiter’s bright disk. The moons may disappear at that exposure. Take a separate, brighter clip or still if you want their positions. On a manual telescope, leave room for Jupiter to drift across the frame and record short clips before recentering. Compare a few clips because focus and air steadiness can vary from one capture to the next.'],
      ['Pick the sharp frames', 'Review the clip and save the sharpest individual frame for a quick result. If you want to go further, planetary stacking software can align and combine selected frames. Subtle sharpening can reveal bands already present in the recording. If the disk is completely white or turns soft as you raise the power, improve exposure or return to lower magnification before trying again.'],
      ['Plan it in CVAN', 'Use Planets → Jupiter to find a high point in its local altitude chart. Compare cloud cover and check the predicted Great Red Spot transit if you want to try recording it.'],
    ],
    related: ['how-to-see-jupiter-through-a-telescope', 'why-do-planets-look-blurry-in-my-telescope', 'which-telescope-eyepiece-should-i-start-with'],
    sources: [smartphone, observeJupiter],
  },
  ...targetGuides,
  ...fieldGuides,
].map(({ image, ...article }) => {
  const photo = photos[image];
  if (!photo) throw new Error(article.slug + ': unknown photo ' + image);
  return { ...article, photo: { ...photo, path: '/article-images/' + image + '.jpg' } };
});
