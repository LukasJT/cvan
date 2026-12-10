const nasa = 'https://science.nasa.gov/';
const messier = (number) => ['NASA Hubble guide to M' + number, nasa + 'mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-' + number + '/'];
const sky = ['NASA Skywatching FAQ', nasa + 'skywatching/faq/'];
const moon = ['NASA Moon viewing tips', nasa + 'moon/viewing-tips/'];
const moonMap = ['NASA Moon maps', nasa + 'moon/observe-the-moon-night/moon-map/'];
const jpl = ['JPL Horizons observer ephemeris', 'https://ssd.jpl.nasa.gov/horizons/app.html'];
const photography = ['NASA guide to smartphone astrophotography', nasa + 'wp-content/uploads/2023/09/Astrophotography_Guide.pdf'];
const buying = ['Astronomical League equipment guide', 'https://www.astroleague.org/buying-astronomical-equipment/'];
const skyWatcher = 'https://www.skywatcherusa.com/products/';
const heritage130 = ['Sky-Watcher Heritage 130 specifications', skyWatcher + 'heritage-130-tabletop-dobsonian'];
const heritage150 = ['Sky-Watcher Heritage 150 specifications', skyWatcher + 'heritage-150-tabletop-dobsonian'];
const classic150 = ['Sky-Watcher Classic 150P specifications', skyWatcher + 'sky-watcher-classic-150p'];
const classic200 = ['Sky-Watcher Classic 200P specifications', skyWatcher + 'sky-watcher-classic-200p'];
const astroMaster = ['Celestron AstroMaster 70AZ specifications', 'https://www.celestron.com/products/astromaster-70az-telescope'];
const nexStar = ['Celestron NexStar 127SLT specifications', 'https://www.celestron.com/products/nexstar-127slt-computerized-telescope'];
const shadow = ['NASA on Jupiter’s moons and shadow transits', nasa + 'solar-system/skywatching/night-sky-network/dec2024-night-sky-notes/'];

export const targetPhotos = {
  m27: { width: 1200, height: 713, alt: 'Blue and gold gas clouds and scattered stars in a Hubble close-up of M27',
    caption: 'Hubble resolved gas structure inside the Dumbbell Nebula. In a backyard telescope, look for its much simpler two-lobed outline.',
    credit: 'NASA/ESA and the Hubble Heritage Team (STScI/AURA)', source: messier(27)[1] },
  m82: { width: 1154, height: 900, alt: 'M82 seen edge-on with red plumes extending from a glowing blue-white central disk',
    caption: 'Hubble’s composite shows M82, one of the two galaxies in the observing pair. Its thin, elongated outline is the feature to look for through a small telescope.',
    credit: 'NASA, ESA and the Hubble Heritage Team (STScI/AURA). Acknowledgment: J. Gallagher, M. Mountain and P. Puxley',
    source: messier(82)[1] },
  m11: { width: 938, height: 900, alt: 'A crowded field of blue, white, and amber stars in the Wild Duck Cluster',
    caption: 'Hubble shows part of the Wild Duck Cluster. The wider eyepiece view helps you see how the bright members form a wedge.',
    credit: 'ESA/Hubble & NASA, P. Dobbie et al.', source: messier(11)[1] },
  m35: { width: 1024, height: 672, alt: 'A scattering of white, blue, and orange stars from the M35 cluster on a dark background',
    caption: 'Hubble shows several stars from M35. A wide binocular view includes much more of the cluster.',
    credit: 'NASA, ESA, E. Nelan (STScI), A. Riess (JHU) and J. Rhodes (JPL). Processing: Gladys Kober (NASA/CUA)',
    source: messier(35)[1] },
  m3: { width: 1024, height: 895, alt: 'A dense sphere of stars with a bright central concentration in the globular cluster M3',
    caption: 'Hubble resolves the dense core of M3. In binoculars, start by looking for a round glow that brightens toward its center.',
    credit: 'ESA/Hubble & NASA, G. Piotto et al.', source: messier(3)[1] },
  m17: { width: 1200, height: 676, alt: 'Dark knots cut into blue clouds and star fields in a Hubble image of the Swan Nebula',
    caption: 'Hubble’s colorized close-up shows part of M17. Start with the wider bright bar to identify it visually.',
    credit: 'NASA, ESA and A. Kraus (UT Austin). Processing: Gladys Kober (NASA/CUA)', source: messier(17)[1] },
  m104: { width: 1200, height: 666, alt: 'The Sombrero Galaxy’s glowing center above a thin, tilted band of dark dust',
    caption: 'Hubble shows the dark lane across M104. The bright core and elongated outline are easier first targets for a backyard observer.',
    credit: 'NASA and the Hubble Heritage Team (STScI/AURA)', source: messier(104)[1] },
  shadow: { width: 720, height: 600, alt: 'A small black shadow stands out sharply against Jupiter’s pale cloud bands in a Hubble image',
    caption: 'Hubble caught Io and its dark shadow crossing Jupiter. Look for the shadow as a tiny round mark at the eyepiece.',
    credit: 'J. Spencer (Lowell Observatory) and NASA', source: nasa + 'asset/hubble/rare-image-of-jupiter-and-its-moon-io/' },
  titan: { width: 900, height: 900, alt: 'The yellow-orange haze of Titan’s atmosphere seen from Cassini',
    caption: 'Cassini resolved Titan as a hazy golden world. Through a backyard telescope it appears as a faint point beside Saturn.',
    credit: 'NASA/JPL-Caltech/Space Science Institute', source: nasa + 'photojournal/a-last-look-at-titan/' },
  uranus: { width: 900, height: 900, alt: 'A pale turquoise disk of Uranus against black space in a Voyager 2 image',
    caption: 'Voyager 2 photographed Uranus as a blue-green disk. From Earth, the disk is very small even at telescope magnification.',
    credit: 'NASA/JPL', source: nasa + 'resource/uranus-as-seen-by-nasas-voyager-2/' },
  moon: { width: 900, height: 900, alt: 'The full near side of the Moon with broad dark plains and bright rays radiating from Tycho in the south',
    caption: 'This Lunar Reconnaissance Orbiter mosaic shows the near side. The broad dark maria and Tycho’s bright rays are good binocular targets.',
    credit: 'NASA/GSFC/Arizona State University', source: nasa + 'resource/the-near-side-of-the-moon/' },
  'lunar-x': { width: 783, height: 900, alt: 'A waxing half Moon with a magnified inset pointing out an X shape on the shadow boundary',
    caption: 'The inset locates the Lunar X along the shadow boundary. Image resized for web display.',
    credit: 'Dariome / Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:Half_waxing_moon_with_inset_closeup_of_point_X.jpg',
    license: ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/'] },
};

export const targetGuides = [
  {
    topic: 'deep-sky', slug: 'how-to-see-the-dumbbell-nebula', image: 'm27',
    title: 'How to see the Dumbbell Nebula (M27)',
    answer: 'Find M27 in Vulpecula, just north of the Arrow constellation. At low power it can look like a pale patch that grows wider toward both ends.',
    sections: [
      ['Star-hop from Sagitta', 'Locate Sagitta, a small arrow-shaped pattern south of Cygnus. Find Gamma Sagittae at the point of the arrow. Start there and move about three degrees north, checking the stars against a finder chart as you go. At northern mid-latitudes, late summer and early autumn offer good evening windows. Check the local chart for when the area is highest.'],
      ['Look for the two bright lobes', 'A wide-field eyepiece helps you find the patch among surrounding stars. Center it, rest your eye, then look just to one side of it. Try to trace two brighter ends connected by a narrower middle. At a darker site you may see more of the surrounding glow than you can in town. Test a moderate power once the shape is visible.'],
      ['Compare with the Ring Nebula', 'M27 is broad and often easier to recognize by its shape at low power. The Ring Nebula, M57, is smaller and benefits from a closer look after you find it. In CVAN Deep Sky, compare both with the Moon below the horizon and use the target that sits higher in the clearest part of your evening.'],
    ],
    related: ['can-i-see-the-ring-nebula-with-a-small-telescope', 'best-telescope-for-galaxies-and-nebulae', 'what-is-averted-vision-and-how-do-i-use-it'],
    sources: [messier(27), sky],
  },
  {
    topic: 'deep-sky', slug: 'how-to-see-m81-and-m82-together', image: 'm82',
    title: 'How to see M81 and M82 in the same eyepiece',
    answer: 'Use a wide, low-power field to find both galaxies in Ursa Major. M81 looks rounded and M82 looks like a narrow streak.',
    sections: [
      ['Use the Big Dipper as a pointer', 'Draw a diagonal from Phecda across the bowl to Dubhe and extend it roughly the same distance. That gets you near the pair. Use a detailed chart for the last step. Aiming at the estimated position and sweeping randomly can take longer than following the nearest pattern of recognizable stars.'],
      ['Frame the pair before looking for detail', 'The galaxies are about 0.6 degrees apart. A true field of at least one degree is easier to work with because it leaves room around both objects. Under dark skies, look for the compact central glow of M81 and the narrow, uneven light of M82. After you see both at once, center them individually and try a moderate power.'],
      ['Choose a clear spring evening', 'At northern mid-latitudes, spring evenings often put the pair high enough to escape low haze and town glow. Use CVAN Deep Sky to check the altitude at your site. Try to schedule your first look around a Moon-free period and shield your observing eye from nearby lamps.'],
    ],
    related: ['where-can-i-see-the-big-dipper-tonight', 'best-telescope-for-galaxies-and-nebulae', 'how-to-see-the-sombrero-galaxy'],
    sources: [messier(81), messier(82)],
  },
  {
    topic: 'deep-sky', slug: 'how-to-find-the-wild-duck-cluster', image: 'm11',
    title: 'How to find the Wild Duck Cluster (M11)',
    answer: 'Look for a compact group of stars in Scutum southwest of Lambda Aquilae. A small telescope can resolve part of the group into individual points.',
    sections: [
      ['Start in Aquila', 'Find Altair, one of the three stars of the Summer Triangle, and follow a finder chart down Aquila’s tail to Lambda Aquilae. Move toward Scutum from there. The field is rich in Milky Way stars, so match a small pattern around your destination before judging which glow is the cluster.'],
      ['Compare low and medium power', 'At low power M11 is a compact bright patch with a starry texture. Increase power only after centering it. Look for a wedge or fan of stars. The exact shape can look different as fainter stars come into view, so use the chart and texture of the group to confirm it.'],
      ['Find its best hour in CVAN', 'August evenings are a useful starting point across many mid-latitude sites. Look up M11 in Deep Sky and wait until Scutum is clear of your lowest, haziest sky. Use the binocular view or a wide eyepiece for the star-hop, then come back to the telescope for the denser group.'],
    ],
    related: ['how-to-find-m35-in-gemini', 'how-to-star-hop-with-binoculars', 'which-telescope-eyepiece-should-i-start-with'],
    sources: [messier(11), sky],
  },
  {
    topic: 'deep-sky', slug: 'how-to-find-m35-in-gemini', image: 'm35',
    title: 'How to find the M35 star cluster in Gemini',
    answer: 'Look near Propus at the foot of Gemini. M35 is a broad cluster that fits well in binoculars or a low-power telescope field.',
    sections: [
      ['Trace Gemini from head to foot', 'Identify Castor and Pollux, then use a finder chart to follow Gemini back toward Orion to the star Propus, also called Eta Geminorum. Center Propus and scan just under a degree northwest. Binoculars may show a broad grainy patch with a few brighter points. In a telescope, start with your widest eyepiece so you can recognize the whole group.'],
      ['Try for a second cluster', 'NGC 2158 lies close to M35, toward the southwest. It is more compact and fainter. Look for a small hazy knot near the edge of M35 when the sky is dark. Give the larger cluster a full look first, then increase power slightly and see whether you can hold the smaller patch in view.'],
      ['Choose a winter evening', 'At mid-northern latitudes, winter evenings often put Gemini high after dark. Check M35 in CVAN Deep Sky and confirm when it clears your local obstructions. A moonlit evening can still work for M35. Save the smaller cluster for a clearer, darker sky if the background looks bright.'],
    ],
    related: ['where-is-taurus-in-the-night-sky', 'how-to-find-the-wild-duck-cluster', 'how-to-hold-binoculars-steady-for-stargazing'],
    sources: [messier(35), sky],
  },
  {
    topic: 'deep-sky', slug: 'how-to-find-the-m3-globular-cluster', image: 'm3',
    title: 'How to find the M3 globular cluster',
    answer: 'Use the line between Arcturus and Cor Caroli as a starting point. M3 looks like a round, centrally bright patch at low power.',
    sections: [
      ['Get to the right part of the sky', 'Follow the arc of the Big Dipper’s handle to orange Arcturus. Identify Cor Caroli in Canes Venatici with a chart, then mark the region roughly halfway between them. Use a chart showing stars inside your binocular or finder field to confirm the final position. June is a good starting month for northern observers if the sky gets dark at your latitude.'],
      ['Look for the gradual edge', 'At low power, the cluster has a brighter center and fades into the surrounding sky. At moderate power and under steady conditions, stars at the edge may begin to separate from the glow. Focus with a nearby field star before looking for that detail. In binoculars, the round patch itself is a successful observation.'],
      ['Compare with M13', 'If both are up, try M3 and M13 in the same instrument at the same power. Compare how quickly the light falls off toward the edges and how many stars you can resolve. Use CVAN Deep Sky to choose an hour when both are high enough and reasonably free of moonlight.'],
    ],
    related: ['how-do-i-see-the-hercules-globular-cluster', 'how-to-find-the-wild-duck-cluster', 'how-to-keep-a-stargazing-log'],
    sources: [messier(3), messier(13)],
  },
  {
    topic: 'deep-sky', slug: 'how-to-see-the-swan-nebula', image: 'm17',
    title: 'How to see the Swan Nebula (M17)',
    answer: 'Look for M17 in northern Sagittarius. At the eyepiece the easiest feature is a pale, elongated bar with a brighter bend at one end.',
    sections: [
      ['Choose the best part of the night', 'From northern sites, Sagittarius can sit low even when the rest of the sky looks clear. Find a site with an open view toward the target and aim for the hour around its highest point. Midyear evenings are a good starting point. Moonlight and horizon haze can make the nebula difficult to separate from the surrounding star field.'],
      ['Follow the Milky Way north from the Teapot', 'Use the Sagittarius Teapot to orient yourself, then follow a finder chart toward the cluster M18. M17 is just north of it. At low power, look for a smooth glow among the point-like stars. Give your eyes time to settle and trace the brightest part in small sections. Telescope orientation changes where the curve appears.'],
      ['Test your observing setup', 'Once you have a positive identification, compare low and medium power. A nebula filter can help under some conditions if you already have one. Test with the same eyepiece to see exactly which parts become easier to trace. Use CVAN Deep Sky to compare M17 and the nearby Lagoon Nebula for the same night.'],
    ],
    related: ['how-do-i-find-sagittarius-and-the-teapot', 'how-do-i-find-the-lagoon-nebula-in-sagittarius', 'how-to-see-the-dumbbell-nebula'],
    sources: [messier(17), sky],
  },
  {
    topic: 'deep-sky', slug: 'how-to-see-the-sombrero-galaxy', image: 'm104',
    title: 'How to see the Sombrero Galaxy (M104)',
    answer: 'Look for M104 west of Spica, near the Virgo–Corvus border. The first features to look for are its bright center and narrow, elongated profile.',
    sections: [
      ['Find it near Virgo and Corvus', 'Locate bright Spica, then identify Corvus to the west with a chart. Use a detailed finder chart to work through the small star patterns toward M104. From many mid-northern locations, April and May are a good starting point for evening sessions. Choose an open southern sightline if the galaxy is low from your latitude.'],
      ['Look for the profile before the dust lane', 'Find the bright core at low power. Look a little to either side to trace the long, faint glow. Only after you can hold the galaxy in view, try a moderate power to look for an asymmetry along the edge. The dust lane shown in Hubble images is much more demanding visually. Repeat the observation from a darker site if haze or skyglow overwhelms the outline.'],
      ['Compare observing windows in CVAN', 'Check M104 in Deep Sky and favor the period near maximum height while the Moon is down. Use the chart to avoid nearby lights in the same direction. If M104 is already setting into haze, use M81 and M82 as a backup when they are higher at your site.'],
    ],
    related: ['how-to-see-m81-and-m82-together', 'best-telescope-for-galaxies-and-nebulae', 'why-do-stars-disappear-near-the-horizon'],
    sources: [messier(104), sky],
  },
  {
    topic: 'planets', slug: 'how-to-see-a-jupiter-moon-shadow-transit', image: 'shadow',
    title: 'How to see a moon’s shadow cross Jupiter',
    answer: 'Use a moon-event timetable to pick a shadow transit. With Jupiter high and the air steady, look for a tiny dark dot moving across the disk.',
    sections: [
      ['Pick a shadow transit specifically', 'A moon transit is the moon crossing Jupiter’s face from our perspective. A shadow transit is the moon’s shadow moving over the cloud tops. The events have separate contact times. Look up an Io or Ganymede shadow transit and confirm the date and time zone. Choose a period during the event when Jupiter is above local obstacles.'],
      ['Watch through several steady moments', 'Center Jupiter at low power, then raise it to moderate power once the focus is stable. Start near the predicted entry side and compare it with the background belts. The shadow is usually darker and smaller than a major oval storm. The moon itself can blend into the disk. Sketch what you see and check again about 15 minutes later to see the motion.'],
      ['Match the timetable to CVAN', 'Open Planets → Jupiter for local altitude, the Galilean moon diagram, and cloud planning. Use a dedicated satellite-event timetable for shadow entry and exit. A transit prediction is most useful when the local chart shows Jupiter high during that interval.'],
    ],
    related: ['how-to-see-jupiter-through-a-telescope', 'can-i-see-jupiters-moons-with-binoculars', 'how-to-plan-stargazing-after-midnight'],
    sources: [shadow, sky, ['Sky & Telescope Jupiter’s moons observing tool', 'https://skyandtelescope.org/wp-content/plugins/observing-tools/jupiter_moons/jupiter.html']],
  },
  {
    topic: 'planets', slug: 'how-to-see-titan-next-to-saturn', image: 'titan',
    title: 'How to see Titan, Saturn’s brightest moon',
    answer: 'Find Saturn and look for a faint point near it. Match Titan’s predicted position on a moon chart, then check it on a second night.',
    sections: [
      ['Start at low or moderate power', 'Center Saturn and give your eyes a moment to adjust. Titan usually appears much farther out than the rings, so leave space in the eyepiece around the disk. Try a moderate power that dims the background while keeping enough field. If the planet is low, wait for it to climb before searching for the moon.'],
      ['Separate Titan from background stars', 'A star can look just like the moon in a small telescope. Use a chart for the correct date and time and match the angle and distance from Saturn. The eyepiece can rotate or reflect the chart orientation. Sketch two ordinary field stars as well, then check the same area on a later night. The apparent position of Titan relative to Saturn will change.'],
      ['Plan a confirmation night', 'Use CVAN Planets → Saturn to find two clear windows with the planet high. For the moon’s exact position use a dedicated chart or JPL Horizons. A night when Titan is clearly separated from Saturn’s glare makes a good first attempt.'],
    ],
    related: ['best-time-to-see-saturns-rings', 'best-telescope-for-jupiter-and-saturn', 'why-does-a-telescope-show-things-upside-down'],
    sources: [['NASA Titan overview', nasa + 'saturn/moons/titan/'], jpl],
  },
  {
    topic: 'planets', slug: 'when-to-observe-uranus-at-opposition', image: 'uranus',
    title: 'When to observe Uranus around opposition',
    answer: 'Around opposition Uranus is up through much of the night. Use a current finder chart and confirm it against nearby stars.',
    sections: [
      ['Use opposition to get a longer window', 'Opposition places Uranus roughly opposite the Sun from Earth. It tends to rise around sunset and reach its highest point around the middle of the night. Try dates on either side of opposition too. A Moon-free evening with Uranus high and the air clear may be easier than the exact opposition night.'],
      ['Identify it twice', 'Use a chart for your date to start from a star you can recognize. At low power, Uranus can resemble a faint star. Once centered, try more power under steady conditions for a very small, pale blue-green disk. If the distinction is subtle, sketch or photograph the field. Compare the candidate’s position against the same stars a week or more later.'],
      ['Plan from your actual site', 'Use CVAN Planets → Uranus to check altitude and direction at the intended hour. Use a detailed planetarium chart or JPL coordinates for the final star-hop. Give priority to clear skies and a high target over the exact calendar date.'],
    ],
    related: ['can-you-see-uranus-without-a-telescope', 'what-does-planetary-opposition-mean-for-stargazing', 'how-to-star-hop-with-binoculars'],
    sources: [sky, jpl],
  },
  {
    topic: 'moon', slug: 'when-and-how-to-see-the-lunar-x', image: 'lunar-x',
    title: 'When and how to see the Lunar X',
    answer: 'Look near first quarter, when sunlight catches several crater rims before it lights the surrounding ground. The bright X is visible for only a short window.',
    sections: [
      ['Start with a prediction for the X', 'The bright strokes form near the crater rims of Blanchinus, La Caille, and Purbach, on the southern part of the Moon’s terminator. The exact lighting depends on the Moon’s position and orientation. Get a prediction for the feature itself and convert it to local time. First quarter gives you a rough date, and the predicted interval tells you when to set up.'],
      ['Sweep the shadow boundary at medium power', 'Use the accompanying photo to identify the rough position and match it to a Moon chart. Start low enough to see much of the terminator, then increase magnification when you recognize the area. The bright strokes usually stand out best while the surrounding ground is still dark. The effect fades as the nearby area lights up.'],
      ['Check your Moon window in CVAN', 'Use Moon & Sun to see whether the Moon is high while the effect is expected. If the event occurs below your horizon, look up a later lunation. When the timing works, observe from after sunset and sketch the region at two points in the event to compare the changing shadows.'],
    ],
    related: ['what-is-the-best-time-to-see-craters-on-the-moon', 'how-to-identify-the-moons-maria', 'how-to-stack-moon-video'],
    sources: [['Royal Astronomical Society of Canada journal on the Lunar X', 'https://rasc.ca/sites/default/files/publications/JRASC-2007-04-lr.pdf#page=11'], moon],
  },
  {
    topic: 'moon', slug: 'how-to-see-tycho-and-its-rays', image: 'moon',
    title: 'How to see Tycho crater and its bright rays',
    answer: 'Look toward the Moon’s southern highlands near full Moon. Tycho is the bright center of a fan of rays that extend across the disk.',
    sections: [
      ['Start with the ray pattern', 'At low power, look for the bright streaks converging on a small crater in the southern half of the Moon. The rays are ejecta from the impact that formed Tycho. Several extend far enough that you can trace them with binoculars. Use a Moon chart if you are unsure which direction is south through your optics.'],
      ['Return under lower sunlight for relief', 'Near full Moon the rays are easy to follow under direct illumination. On a separate night when the terminator is near Tycho, look for shadows that show the crater walls and interior relief. The two visits reveal different features, so use the same eyepiece for a direct comparison and note the phase each time.'],
      ['Choose two clear sessions in CVAN', 'Use Moon & Sun to find a clear evening with the nearly full Moon well above the horizon. Then choose another lunation or phase for the terminator comparison. At both sessions, begin with a broad view before switching to a shorter focal-length eyepiece.'],
    ],
    related: ['what-can-you-see-on-the-moon-with-binoculars', 'how-to-identify-the-moons-maria', 'what-is-the-best-time-to-see-craters-on-the-moon'],
    sources: [['NASA on Tycho and its visible rays', nasa + 'svs/hyperwall-tycho-central-peak/'], moonMap],
  },
  {
    topic: 'moon', slug: 'how-to-identify-the-moons-maria', image: 'moon',
    title: 'How to find the Moon’s dark seas, or maria',
    answer: 'Use binoculars or a wide eyepiece to compare the broad dark plains on the Moon with a labeled lunar map.',
    sections: [
      ['Start with three familiar shapes', 'Pick out Mare Crisium, a dark oval by itself near the eastern limb on standard north-up maps. Then compare the rounder Mare Serenitatis with the irregular Mare Tranquillitatis beside it. The maria are plains of solidified lava. Their darker surfaces stand out from the brighter, more heavily cratered highlands.'],
      ['Keep the whole disk in view', 'Orient the map by matching the shapes of the largest plains. If your telescope mirrors the image, use a mirrored map or confirm landmarks by their neighbors. For a first comparison, look near full Moon when most of the near side is illuminated. Return at a crescent or quarter phase to see how features near the shadow boundary gain depth.'],
      ['Set a short Moon session', 'Check moonrise and cloud in CVAN, then pick an evening when the Moon is easy to see from your usual spot. Sketch three maria from memory after comparing them with the map. The next session, try identifying the same shapes before opening the chart.'],
    ],
    related: ['how-to-see-tycho-and-its-rays', 'what-can-you-see-on-the-moon-with-binoculars', 'when-and-how-to-see-the-lunar-x'],
    sources: [moonMap, moon],
  },
  {
    topic: 'telescopes', slug: 'heritage-130-vs-150-telescope', image: 'dobsonian',
    title: 'Sky-Watcher Heritage 130 vs. 150: which should you buy?',
    answer: 'Choose the 130 for a smaller setup, or the 150 for more aperture if you have space and a steady surface that can support it.',
    sections: [
      ['Compare the actual optics', 'The Heritage 130 has a 130 mm mirror and a 650 mm focal length. The 150 has a 150 mm mirror and a 750 mm focal length. Both are f/5 tabletop reflectors. Using mirror diameters alone, the 150 has about 33% more collecting area before accounting for central obstructions and losses. The same 25 mm eyepiece gives 26× in the 130 and 30× in the 150.'],
      ['Check the support and carrying setup', 'Both need a stable surface at a workable height. Measure your table, shelf, or stand and check whether you can move the scope easily from storage to the site. The smaller scope can be more convenient when you carry everything outdoors in one trip. The larger model makes sense if that extra bulk is easy to manage.'],
      ['Match the scope to your favorite targets', 'Use CVAN to pick a bright planet and a deep-sky object you can observe regularly. Either scope can keep you busy with the Moon and bright clusters. The 150 gives a little more room for resolving stars in dense clusters under good skies. For very broad objects, the 130 frames a wider patch with the same eyepiece.'],
    ],
    related: ['six-inch-vs-eight-inch-dobsonian', 'best-telescope-for-beginners', 'what-is-telescope-aperture-for-stargazing'],
    sources: [heritage130, heritage150, buying],
  },
  {
    topic: 'telescopes', slug: 'six-inch-vs-eight-inch-dobsonian', image: 'dobsonian',
    title: '6-inch vs. 8-inch Dobsonian: which should you buy?',
    answer: 'Choose a 6-inch if an easier carry means you will observe more. Choose an 8-inch if you can move it comfortably and want more light for faint targets.',
    sections: [
      ['Compare two floor-standing examples', 'The Sky-Watcher Classic 150P and 200P are examples of manual floor-standing mounts. Nominal 8-inch and 6-inch mirrors differ by about 78% in area before obstructions and optical losses. That extra area can help on globular clusters and compact galaxies when your sky is dark. It also comes with a larger tube and base.'],
      ['Walk your route before you buy', 'Check tube and base dimensions, door widths, stairs, and your vehicle’s usable space. These scopes generally travel as separate pieces. Plan how you will carry each and where you will put it while setting up. A low handle or awkward corner can matter as much as the listed weight.'],
      ['Set a realistic first-night comparison', 'Use CVAN to choose one bright planet and one faint target near the middle of the sky. If a local club offers a chance to try both sizes, compare at similar powers and let each scope cool. For the planet, check how smoothly the base tracks. For the faint target, look for modest differences in the edges of the glow or the stars you can separate.'],
    ],
    related: ['heritage-130-vs-150-telescope', 'best-telescope-for-galaxies-and-nebulae', 'what-to-check-before-buying-a-used-telescope'],
    sources: [classic150, classic200, buying],
  },
  {
    topic: 'telescopes', slug: 'what-to-check-before-buying-a-used-telescope', image: 'dobsonian',
    title: 'What to check before buying a used telescope',
    answer: 'Verify the exact model and included parts. Inspect the optics, try the focuser and mount, and ask for a demonstration before paying.',
    sections: [
      ['Confirm the complete setup', 'Ask for a picture of the model label and a list of everything included. Compare it with the manual. Check the tube, mount, tripod or base, finder, eyepiece adapter, and at least one usable eyepiece. For a powered scope, include the hand controller, cables and power supply in the check. Work out replacement costs before comparing with a complete new kit.'],
      ['Look for faults you can see and feel', 'With the seller’s permission, look over the optics in normal light. A few dust specks are common. Look more carefully for cloudiness, fungus-like patterns, coating damage, and signs the telescope was dropped or stored damp. Move the focuser through its full travel and check both mount axes for binding or excessive play.'],
      ['Ask for a simple demonstration', 'Ideally look at a star or the Moon from a safe site after sunset. Confirm that the scope focuses at low power and holds position as you let go of its controls. For a computerized mount, ask the seller to demonstrate motion on both axes and explain how alignment works. Check a likely evening target in CVAN ahead of the visit.'],
    ],
    related: ['best-telescope-for-beginners', 'how-to-align-a-telescope-finder', 'six-inch-vs-eight-inch-dobsonian'],
    sources: [buying, ['Ohio River Astronomical Society telescope buying guide', 'https://oras.org/wp-content/uploads/2026/03/astropointers_buying_a_telescope.pdf']],
  },
  {
    topic: 'telescopes', slug: 'best-telescope-for-an-apartment-balcony', image: 'dobsonian',
    title: 'Best telescope for an apartment balcony',
    answer: 'Favor a compact tube and a stable mount that fit completely inside the railing. Make sure your favorite targets actually pass through the sky you can see.',
    sections: [
      ['Measure the usable balcony first', 'Sketch the open directions and the angle blocked by the railing and balcony above. Leave room to sit, move around the tripod, and swing the tube. A full-size Dobsonian may put the eyepiece or the open end in an awkward spot. With any setup, keep the instrument and accessories secure and entirely on your side of the railing.'],
      ['Choose a setup for your available sky', 'A compact Maksutov on a tripod, such as the 127 mm NexStar 127SLT, can work if you primarily want the Moon and planets and can see enough stars to align the mount. A tabletop Heritage 130 suits a wider field if you have a solid support in a safe location. Check the eyepiece height and tripod footprint with the rail and wall before choosing.'],
      ['Test for heat and obstructions', 'On a clear night, observe a high bright star and a lower one above the building. If the lower image is always restless, prioritize sessions when the target clears the warm roofline. Use CVAN’s altitude and azimuth to match your sketch, then choose a backup site for targets outside that window.'],
    ],
    related: ['how-to-measure-your-stargazing-horizon', 'why-do-planets-look-blurry-in-my-telescope', 'best-telescope-for-beginners'],
    sources: [heritage130, nexStar, sky],
  },
  {
    topic: 'telescopes', slug: 'best-first-telescope-for-kids', image: 'moon',
    title: 'Best first telescope for kids and families',
    answer: 'Choose a sturdy setup that places the eyepiece at a comfortable height. Start with the Moon and one low-power eyepiece.',
    sections: [
      ['Choose a mount a child can use', 'The Heritage 130 tabletop reflector can be set at a child’s height on a stable support. A manual tripod refractor such as the AstroMaster 70AZ is another example when you need adjustable legs and a simple two-axis mount. Test how high the eyepiece sits when the telescope points well above the horizon, and whether the child can reach the focuser without leaning on the instrument.'],
      ['Make the first view easy to find again', 'Choose a night when the Moon is visible after sunset. Begin with its whole disk in view and invite the child to point out a crater or a dark plain. At low power, the Moon stays in the field longer. Show them how one small mount adjustment brings the target back. Keep the session short enough for them to finish on a view they enjoyed.'],
      ['Try a club session before buying', 'If you are deciding between two sizes, an astronomy club can help you compare what a child can comfortably operate. Set a date in CVAN Moon & Sun, bring a simple chart, and check the target’s altitude. Keep the telescope packed until after sunset for this first session.'],
    ],
    related: ['best-telescope-for-beginners', 'how-to-use-a-telescope-for-the-first-time', 'how-to-identify-the-moons-maria'],
    sources: [heritage130, astroMaster, ['NASA Night Sky Network on choosing a telescope for a child', nasa + 'solar-system/skywatching/night-sky-network/what-kind-of-telescope-should-i-buy/'], moon],
  },
  {
    topic: 'photography', tab: 'moonsun', slug: 'how-to-stack-moon-video', image: 'moon',
    title: 'How to stack Moon video for sharper lunar photos',
    answer: 'Record a short, well-focused clip. Align and combine only the sharpest frames, then sharpen the combined image gently.',
    sections: [
      ['Capture a steady sequence', 'Pick a bright crater or a short stretch of terminator and focus on its edges. Hold exposure steady so details in the brightest ground survive. Record several short clips, keeping the same area in view. On a manual mount, leave room in the frame for the feature to drift and stop the clip before it reaches an edge.'],
      ['Compare two stacks', 'Load the clip into a planetary image stacker and place alignment points on visible terrain. Make a stack with only the sharpest subset, then compare it with a stack that includes more frames. The larger stack can tame noise. The smaller stack may preserve more detail when seeing has spoiled most of the frames. Keep the settings and crop consistent to judge the difference.'],
      ['Finish with restrained sharpening', 'Inspect a crater rim at full size and back off if you see a bright halo or repeated edges. Compare with the best single frame to confirm whether stacking helped. Plan another session in CVAN Moon & Sun while the Moon is high enough to avoid the worst low-altitude haze.'],
    ],
    related: ['how-do-i-photograph-the-moon-without-a-white-blob', 'how-to-see-tycho-and-its-rays', 'how-to-photograph-jupiter-with-a-phone'],
    sources: [photography, moon],
  },
  {
    topic: 'photography', tab: 'deepsky', slug: 'how-to-photograph-orion-nebula-without-a-tracker', image: 'orion',
    title: 'How to photograph the Orion Nebula without a tracker',
    answer: 'Aim a camera on a fixed tripod at Orion’s Sword, take many short exposures with round stars, then align and stack the usable frames.',
    sections: [
      ['Frame the Sword with a moderate lens', 'Pick an evening with Orion high and find the Sword beside the Belt. Use a focal length that still leaves room around Orion’s Sword as it drifts. Start with a bright star in the frame and focus precisely in magnified live view. Take a test exposure and examine roundness at full size. The useful shutter time depends on focal length, pixel size, and the part of the sky you frame.'],
      ['Shoot in batches and recenter', 'Use manual exposure and RAW if available. Shorten the exposure if stars trail. Take a series of frames, then recenter before the target reaches the edge so the stack retains enough overlapping sky. Keep the same exposure and focus. The bright core can clip before the outer glow appears, so check the brightest part of the histogram and take a shorter set if needed.'],
      ['Stack and check the result', 'Cull trailed or cloudy exposures, align the rest on the stars, and combine them. Stretch the contrast gradually and keep the background clear of harsh clipping. The bright central glow is a reasonable first result. Use CVAN Deep Sky and Moon & Sun to find a Moon-free window with M42 high for your next attempt.'],
    ],
    related: ['best-time-to-see-the-orion-nebula', 'how-do-i-focus-on-stars-in-the-dark', 'how-do-i-avoid-star-trails-in-milky-way-photos'],
    sources: [photography, messier(42)],
  },
];
