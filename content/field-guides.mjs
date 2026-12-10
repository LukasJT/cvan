const nasa = 'https://science.nasa.gov/';
const celestron = 'https://www.celestron.com/';
const messier = (n) => ['NASA Hubble guide to M' + n, nasa + 'mission/hubble/science/explore-the-night-sky/hubble-messier-catalog/messier-' + n + '/'];
const sky = ['NASA Skywatching FAQ', nasa + 'skywatching/faq/'];
const photoGuide = ['NASA smartphone astrophotography guide', nasa + 'wp-content/uploads/2023/09/Astrophotography_Guide.pdf'];
const horizons = ['JPL Horizons observer ephemeris', 'https://ssd.jpl.nasa.gov/horizons/app.html'];
const meteorCalendar = ['International Meteor Organization shower calendar', 'https://www.imo.net/calendar/'];
const meteorSeasons = ['American Meteor Society major showers', 'https://static.amsmeteors.org/meteor-showers/major-meteor-showers/'];
const station = ['NASA Spot the Station', 'https://www.nasa.gov/spot-the-station/'];
const stationFaq = ['NASA station sighting FAQ', 'https://www.nasa.gov/missions/station/spot-the-station-frequently-asked-questions/'];
const filters = ['Celestron guide to astronomy filters', celestron + 'blogs/knowledgebase/a-guide-to-astronomy-filters-how-visual-and-imaging-filters-work'];
const barlow = ['Celestron guide to Barlow lenses', celestron + 'blogs/knowledgebase/all-about-barlow-lenses'];
const eyepieces = ['Celestron guide to using eyepieces', celestron + 'blogs/knowledgebase/how-do-i-use-my-telescope-eyepieces'];
const firstTelescope = ['NASA Night Sky Network telescope buying advice', nasa + 'solar-system/skywatching/night-sky-network/what-kind-of-telescope-should-i-buy/'];
const opposition = ['NASA guide to the Solar System and opposition', nasa + 'learn/basics-of-space-flight/chapter1-2/'];
const parade = ['NASA guide to planet visibility and alignments', nasa + 'solar-system/skywatching/planetary-alignments-and-planet-parades/'];
const solarSafety = ['NASA solar viewing safety', nasa + 'eclipses/safety/'];
const ccBy = ['CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/'];

export const fieldPhotos = {
  m1: { width: 860, height: 860, alt: 'The blue-green center of the Crab Nebula surrounded by a web of orange filaments',
    caption: 'Hubble resolved the filaments in this supernova remnant. Look for a pale, elongated glow through a small telescope.',
    credit: 'NASA, ESA, J. Hester and A. Loll (Arizona State University)', source: messier(1)[1] },
  m2: { width: 855, height: 860, alt: 'A dense round cluster of stars with a bright central concentration in M2',
    caption: 'Hubble shows the crowded stellar core of M2. At low power you can first identify its round outline.',
    credit: 'ESA/Hubble & NASA, G. Piotto et al.', source: messier(2)[1] },
  m4: { width: 867, height: 860, alt: 'Blue, white, and orange stars crowded together in the Hubble view of M4',
    caption: 'Hubble resolves thousands of stars in M4. Image resized for web display.',
    credit: 'ESA/Hubble & NASA', source: 'https://esahubble.org/images/potw1236a/', license: ccBy },
  m7: { width: 835, height: 860, alt: 'A Hubble view of stars with blue diffraction spikes in Ptolemy’s Cluster',
    caption: 'Hubble photographed a small part of M7. A wide binocular field puts the whole cluster in context.',
    credit: 'NASA, ESA, D. Bennett (University of Maryland) and K. Sahu (STScI). Processing: Gladys Kober',
    source: messier(7)[1] },
  m22: { width: 842, height: 860, alt: 'Fine points of white and yellow light densely packed around the center of the M22 globular cluster',
    caption: 'A Hubble field shows the densely packed center of M22. Start with the outer stars and overall glow at the eyepiece.',
    credit: 'ESA/Hubble & NASA', source: messier(22)[1] },
  m33: { width: 1200, height: 675, alt: 'A bright core and scattered knots of star formation across the Triangulum Galaxy',
    caption: 'This Hubble mosaic shows the inner part of M33. Under a dark sky, the first visual impression is usually a broad, diffuse glow.',
    credit: 'NASA, ESA, M. Durbin, J. Dalcanton and B. F. Williams (University of Washington)', source: messier(33)[1] },
  m46: { width: 1077, height: 621, alt: 'The blue and gold edge of planetary nebula NGC 2438 with stars from M46 behind it',
    caption: 'Hubble gives a close view of NGC 2438 projected in front of M46. The eyepiece shows a much smaller patch among the cluster stars.',
    credit: 'NASA, ESA, K. Knoll (NASA Goddard), S. Öttl (Leopold Franzens Universität Innsbruck) et al. Processing: Gladys Kober (NASA/CUA)',
    source: messier(46)[1] },
  m101: { width: 1100, height: 860, alt: 'A face-on spiral with broad arms and a bright center in the Hubble portrait of the Pinwheel Galaxy',
    caption: 'The Hubble mosaic shows the face-on disk of M101. Image resized for web display.',
    credit: 'ESA & NASA. Hubble data: K. D. Kuntz, F. Bresolin, J. Trauger, J. Mould and Y.-H. Chu. Processing: Davide De Martin (ESA/Hubble). Ground data: CFHT/J.-C. Cuillandre/Coelum and G. Jacoby, B. Bohannan, M. Hanna/NOAO/AURA/NSF',
    source: 'https://esahubble.org/images/heic0602a/', license: ccBy },
  triton: { width: 800, height: 600, alt: 'A thin crescent of Neptune and the much smaller crescent of Triton below it',
    caption: 'Voyager 2 photographed both crescents after its encounter. An observer on Earth sees Triton as a faint point close to Neptune.',
    credit: 'NASA/JPL', source: nasa + 'resource/crescents-of-neptune-and-triton/' },
  meteor: { width: 1023, height: 682, alt: 'A short streak of a Perseid meteor over Earth’s curved blue atmosphere viewed from the ISS',
    caption: 'Astronaut Ron Garan photographed this Perseid from orbit. Its short, bright trail illustrates the appearance of a meteor.',
    credit: 'NASA/Ron Garan', source: nasa + 'resource/looking-down-on-a-shooting-star/' },
  pleiades: { width: 687, height: 559, alt: 'Bright stars and fainter points across a monochrome view of the Seven Sisters cluster',
    caption: 'This image shows the Pleiades star field. Leave room around the main stars when framing the cluster with a camera lens.',
    credit: 'NASA/JPL/Space Science Institute', source: nasa + 'photojournal/the-seven-sisters/' },
  station: { width: 1024, height: 702, alt: 'A streak from the International Space Station crossing the night sky near Jupiter and the Milky Way',
    caption: 'The station made this trail in a 13-second exposure. To the unaided eye it looks like a moving point.',
    credit: 'NASA/Bill Dunford', source: nasa + 'resource/the-view-from-earth-space-station-jupiter-milky-way/' },
  refractor: { width: 316, height: 335, alt: 'A small yellow refracting telescope on a tripod with the eyepiece at the back of the tube',
    caption: 'A small refractor on a tripod illustrates the layout of the tube, mount, and eyepiece. Image recompressed for web display.',
    credit: 'Dariome / Wikimedia Commons', source: 'https://commons.wikimedia.org/wiki/File:Telescopio_refractor_de_aficionado_con_60mm_de_abertura..jpg',
    license: ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/'] },
};

export const fieldGuides = [
  {
    topic: 'deep-sky', slug: 'how-to-see-the-crab-nebula-m1', image: 'm1',
    title: 'How to see the Crab Nebula (M1) in Taurus',
    answer: 'Look a little northwest of Zeta Tauri, the southern horn tip of Taurus. In a small telescope, start by looking for an elongated gray patch.',
    sections: [
      ['Star-hop from the horn tip', 'Find Aldebaran and the Hyades, then use a chart to follow Taurus out to Zeta Tauri. M1 is about a degree northwest of Zeta. Use a low-power field and match nearby stars before searching for the glow. Winter evenings often put Taurus high from mid-northern latitudes.'],
      ['Look for the smooth patch first', 'Steady your eye and look slightly to the side of the expected position. A pale, elongated patch may be all that shows initially. Let a few minutes pass and try two modest magnifications before judging how much detail is visible. Hubble photographs show the tangled filaments of the supernova remnant at a much greater scale.'],
      ['Use a dark, high window', 'In CVAN Deep Sky, find when M1 is highest while the Moon is down. If the patch fades when you raise the power, go back to the wider field. Revisit it from a darker site and compare the length and orientation with your first sketch.'],
    ],
    related: ['where-is-taurus-in-the-night-sky', 'how-to-see-the-dumbbell-nebula', 'what-is-averted-vision-and-how-do-i-use-it'],
    sources: [messier(1), sky],
  },
  {
    topic: 'deep-sky', slug: 'how-to-find-m2-in-aquarius', image: 'm2',
    title: 'How to find the M2 globular cluster in Aquarius',
    answer: 'Use Beta Aquarii, also called Sadalsuud, as a starting point. M2 is about five degrees north and looks like a small, round glow.',
    sections: [
      ['Find a starting star you can confirm', 'Aquarius has few bright landmarks. Identify Sadalsuud with a chart, then follow smaller stars north toward M2. A five-degree move is about one full binocular field on many instruments. Stop short of a full sweep and compare the stars near the edge so you can keep track of where you are.'],
      ['Examine the edge at a second power', 'M2 has a concentrated central glow. Once centered at low power, increase magnification and watch for individual stars around the outside when the air is steady. Use a field star to sharpen focus before judging the cluster. In binoculars, the soft round outline is the result to look for.'],
      ['Plan for early autumn evenings', 'September and October evenings are a good starting point across many latitudes. Check the altitude of M2 at your site in CVAN Deep Sky. If moonlight is strong at the highest point, compare another date with similar altitude and a darker background.'],
    ],
    related: ['how-to-find-the-m3-globular-cluster', 'how-to-find-m22-in-sagittarius', 'how-to-star-hop-with-binoculars'],
    sources: [messier(2), sky],
  },
  {
    topic: 'deep-sky', slug: 'how-to-find-m4-next-to-antares', image: 'm4',
    title: 'How to find the M4 globular cluster next to Antares',
    answer: 'Aim at orange Antares in Scorpius, then move a little over one degree west. M4 is a broad, round glow that can show stars in a small telescope under a clear, dark sky.',
    sections: [
      ['Use Antares as a landmark', 'Find the bright orange star in the body of Scorpius. M4 lies close enough to make a short, charted hop in binoculars or a finder. Once you reach the cluster, move Antares out of the main eyepiece field if its glare makes the patch difficult to see.'],
      ['Look for a line through the middle', 'In a clear view, some of M4’s stars can stand out against the combined glow. Look for a roughly straight band of brighter stars crossing the center. Start by seeing the circular patch, then try moderate power while keeping your eye on the same part of it. Haze can hide this detail even when Antares looks obvious.'],
      ['Favor its highest point', 'For mid-northern sites, Scorpius can stay low throughout the evening. Use CVAN Deep Sky for M4’s altitude, pick a clear southern view, and try in early or midsummer. If the horizon looks washed out while overhead is clear, return on a night with better transparency.'],
    ],
    related: ['where-is-scorpius-in-the-night-sky', 'how-to-see-m7-ptolemys-cluster', 'what-is-the-difference-between-seeing-and-transparency'],
    sources: [messier(4), sky],
  },
  {
    topic: 'deep-sky', slug: 'how-to-see-m7-ptolemys-cluster', image: 'm7',
    title: 'How to see M7, Ptolemy’s Cluster, in Scorpius',
    answer: 'Look northeast of Scorpius’s tail near Shaula and Lesath. The broad cluster is easiest to appreciate in binoculars or a wide telescope field.',
    sections: [
      ['Find the stinger first', 'Trace the curved tail of Scorpius toward the pair Shaula and Lesath. Use a chart to move northeast toward the broad gathering of stars. M7 is considerably wider than the Moon, so start with a low-power view. M6 is nearby and more compact if you want a second target.'],
      ['Check whether your latitude gives you enough height', 'M7 is the southernmost Messier object. It can climb high from southern sites while remaining close to the southern horizon from many northern places. In CVAN, check the highest it reaches. A clear gap between trees helps only if the cluster actually clears the horizon and the nearby haze.'],
      ['Use the Milky Way as context', 'On a dark night the stars around M7 are part of the experience. Try a wide scan first, draw where the brightest stars cluster, and then try lower telescope power to keep some surrounding sky in view. At a less dark site, start with the brighter stars and use their arrangement to confirm the cluster.'],
    ],
    related: ['how-to-find-m4-next-to-antares', 'where-is-scorpius-in-the-night-sky', 'which-deep-sky-objects-can-i-see-with-binoculars'],
    sources: [messier(7), sky],
  },
  {
    topic: 'deep-sky', slug: 'how-to-find-m22-in-sagittarius', image: 'm22',
    title: 'How to find the M22 globular cluster in Sagittarius',
    answer: 'Start at Kaus Borealis, the star at the top of the Teapot. M22 lies about 2.5 degrees to its northeast.',
    sections: [
      ['Make the short hop from the lid', 'Identify the Sagittarius Teapot and center the star at the top of its lid. Move northeast using a finder chart. The Milky Way here has many stars, so watch for an extended, slightly grainy patch that stays in place relative to the field.'],
      ['Try two magnifications once it is centered', 'At low power you can see the cluster in the surrounding star field. At moderate power, try for some individual stars around the edge. A hazy view close to the horizon can make the cluster look much less distinct. Take advantage of its highest usable position before raising magnification.'],
      ['Build a short Sagittarius session', 'Look up M22, the Lagoon Nebula, and M17 in CVAN. Pick the point of the evening when Sagittarius is highest and the Moon is down. Try M22 first from a brighter site and save faint extensions of the nebulae for the darkest view.'],
    ],
    related: ['how-do-i-find-sagittarius-and-the-teapot', 'how-to-see-the-swan-nebula', 'how-to-find-m4-next-to-antares'],
    sources: [messier(22), sky],
  },
  {
    topic: 'deep-sky', slug: 'how-to-see-the-triangulum-galaxy-m33', image: 'm33',
    title: 'How to see the Triangulum Galaxy (M33)',
    answer: 'Find M33 near the northern tip of Triangulum on a dark, transparent night. Use a wide field and look for a broad, low-contrast glow.',
    sections: [
      ['Get to the field from Mothallah', 'Identify Alpha Trianguli, also called Mothallah, at the narrow tip of the triangle. Use a chart to move several degrees toward the northwest. When the sky is dark enough, a wide view helps define the difference between the galaxy’s faint glow and the surrounding background.'],
      ['Give the large, diffuse disk room', 'M33 has a bright total magnitude on paper, but its light spreads across a large area. Try wide-field binoculars or a low-power telescope first. Rest one eye, shield it from local lighting, and move your gaze slightly to one side of the expected center. Look for a change in background brightness before searching for structure.'],
      ['Choose transparency and darkness together', 'In CVAN Deep Sky, check when M33 is high in a Moon-free period. Northern autumn evenings are often convenient. On a hazy or bright night, compare Andromeda’s concentrated center as a backup, then make another attempt at M33 under darker and more transparent conditions.'],
    ],
    related: ['where-can-i-find-the-andromeda-galaxy-tonight', 'how-to-see-the-pinwheel-galaxy-m101', 'best-telescope-for-galaxies-and-nebulae'],
    sources: [messier(33), sky],
  },
  {
    topic: 'deep-sky', slug: 'how-to-see-m46-and-m47-in-puppis', image: 'm46',
    title: 'How to see M46 and M47 together in Puppis',
    answer: 'Start east of Sirius with binoculars or a wide eyepiece. M47 has fewer, brighter stars, while nearby M46 looks richer and softer.',
    sections: [
      ['Use Sirius to get to the region', 'From Sirius, the pair sits roughly 13 to 14 degrees east and a little north. Use a chart and step through smaller patterns so you can stop at each recognizable group. M47 is the brighter, more widely spaced cluster and can make an easier first landmark.'],
      ['Compare two clusters in one field', 'M46 lies a little more than one degree from M47. Use binoculars or a low-power eyepiece with a field wider than that separation. Compare the bright points in M47 with the many fainter stars of M46. In a telescope under good conditions, look along the northern part of M46 for the small planetary nebula NGC 2438 projected in front of it.'],
      ['Try a second night if the sky is bright', 'Late northern winter evenings can be convenient. Check local altitude in CVAN because Puppis may stay low. A first view of the two clusters can work under moderate light. Give the smaller nebula a separate try with a steady, dark sky and moderate power.'],
    ],
    related: ['how-to-find-m35-in-gemini', 'how-to-see-the-dumbbell-nebula', 'uhc-vs-oiii-nebula-filter'],
    sources: [messier(46), sky],
  },
  {
    topic: 'deep-sky', slug: 'how-to-see-the-pinwheel-galaxy-m101', image: 'm101',
    title: 'How to see the Pinwheel Galaxy (M101)',
    answer: 'Use Mizar and Alkaid to locate the field. Under dark skies, look for a faint, broad brightening before expecting to see spiral structure.',
    sections: [
      ['Build a triangle off the Big Dipper', 'Find Mizar and Alkaid in the Dipper’s handle. M101 forms a broad triangle with them. A detailed finder chart is important for the last move because the galaxy can disappear in the background even when your pointing is correct. Check the pattern of stars next to its plotted position.'],
      ['Start at low power and scan slowly', 'M101 is a face-on galaxy with diffuse light. Shield your eye and use averted vision to see whether you can hold its core and wider glow. Increase power only after you have a solid identification. The arms and star-forming knots require substantially better conditions than a first sighting.'],
      ['Compare it with M82', 'In northern spring, use CVAN to choose a time when Ursa Major is high and the Moon is below the horizon. Try M82 at the same power. Its narrower profile often looks much clearer even when M101 is difficult. Record the lowest magnification that lets you see each galaxy reliably.'],
    ],
    related: ['how-to-see-m81-and-m82-together', 'how-to-see-the-triangulum-galaxy-m33', 'what-is-averted-vision-and-how-do-i-use-it'],
    sources: [messier(101), messier(82)],
  },
  {
    topic: 'planets', slug: 'how-to-see-triton-neptunes-moon', image: 'triton',
    title: 'How to see Triton, Neptune’s largest moon',
    answer: 'Triton is a faint point close to Neptune. Use a large telescope, a steady dark sky, and a prediction for when it is well separated from the planet.',
    sections: [
      ['Identify Neptune first', 'Use a current finder chart and identify Neptune within the surrounding faint stars. Let it climb toward its highest point. Confirm the planet at moderate power before searching for the moon. Nearby field stars can look similar to Triton, so you need an accurate position for the planned time.'],
      ['Try near maximum separation', 'At magnitude roughly 13 to 14, Triton is a demanding visual target. Look for a night when its apparent distance from Neptune is near its largest. Try enough power to separate the two from each other while keeping the planet sharp. Match the predicted direction as well as the separation. An image with a longer exposure can provide another way to confirm the point.'],
      ['Plan two attempts', 'Use CVAN Planets → Neptune to find a high, clear window, then consult JPL Horizons or a chart that includes Triton. Sketch any candidate and check a later night when the prediction has moved relative to Neptune. Treat a repeatable match as stronger evidence than a single glimpse.'],
    ],
    related: ['how-do-i-find-neptune-with-a-small-telescope', 'how-to-see-titan-next-to-saturn', 'what-is-telescope-aperture-for-stargazing'],
    sources: [['NASA Triton overview', nasa + 'neptune/moons/triton/'], horizons],
  },
  {
    topic: 'planets', slug: 'how-to-observe-mercury-phases', image: 'mercury',
    title: 'How to observe Mercury’s phases with a telescope',
    answer: 'Try when Mercury is well separated from the Sun and stands above a clear twilight horizon. Observe only while the Sun is below the horizon.',
    sections: [
      ['Choose a favorable elongation', 'Greatest elongation gives you a starting date. Compare a few evenings or mornings to find when Mercury is highest while the Sun is safely below the horizon. Choose the clear, steady sightline first, since haze near the horizon can bury the tiny disk. Skip the session if Mercury is too close to the Sun.'],
      ['Look for the outline before adding power', 'Locate Mercury using your eyes and the chart, then center it at low power. Focus carefully and increase power only while the edge stays sharp. The planet shows phases because we see different fractions of its illuminated side as it orbits. A roughly half-lit disk near elongation is a useful first target.'],
      ['Compare dates at the same power', 'Use CVAN Planets → Mercury to compare altitude, phase, and angle from the Sun around the observing window. Sketch the illuminated shape on two usable dates. Leave optics down during daylight, including if the Sun is merely hidden behind a building or tree.'],
    ],
    related: ['how-to-see-mercury-before-sunrise', 'how-can-i-see-mercury-just-after-sunset', 'how-to-see-the-phases-of-venus'],
    sources: [opposition, parade, solarSafety],
  },
  {
    topic: 'planets', slug: 'how-to-watch-mars-retrograde-motion', image: 'mars',
    title: 'How to watch Mars move backward among the stars',
    answer: 'Sketch Mars against the same background stars every few clear nights around opposition. Its direction across the star field reverses for part of that period.',
    sections: [
      ['Use the stars as fixed reference points', 'Pick three bright stars around Mars using a current chart. Record its position relative to the triangle. Take a second sketch several nights later, using the same triangle. The familiar westward drift over one evening is caused by Earth’s rotation. The retrograde effect appears across many nights when you compare Mars with the background stars.'],
      ['Look for the turn over several weeks', 'As Earth overtakes Mars, the apparent direction shifts and can trace a loop or bend. Near the turn, position changes can be modest. Add the date to each point and connect them after several observations. Binoculars can help with the fainter reference stars, while the planet can usually be found by eye when well placed.'],
      ['Build your observing series in CVAN', 'Use the upcoming opposition date as the center of a longer watch. Check the altitude and cloud forecast separately for each visit. When comparing a series of photos, match the stars in the images before adding any lines or comparing positions.'],
    ],
    related: ['when-can-you-see-surface-detail-on-mars', 'what-does-planetary-opposition-mean-for-stargazing', 'how-to-keep-a-stargazing-log'],
    sources: [['NASA example of Mars retrograde in the sky', nasa + 'resource/whats-up-october-2022/'], opposition],
  },
  {
    topic: 'planets', slug: 'how-to-see-a-venus-jupiter-conjunction', image: 'venus',
    title: 'How to see a Venus and Jupiter conjunction',
    answer: 'Use the event date to find when the two planets are close, then check when both sit above your local horizon with the Sun below it.',
    sections: [
      ['Check the local window around the date', 'Venus stays relatively close to the Sun in the sky, so the pair is usually a morning or evening target. Use the horizon where the event is visible and compare the days before and after the published closest approach. A date with slightly wider separation and much better altitude can provide a better view.'],
      ['Use your eyes to find the pair', 'Venus is usually the brighter of the two. Find both against the twilight background and look for a foreground landmark if you want a sense of their spacing. Use binoculars only with the Sun below the horizon. Compare their angular separation with your binocular field before expecting both to fit at once.'],
      ['Watch the spacing change', 'Open CVAN Planets and compare Venus and Jupiter for the same local time. Check sunset or sunrise in Moon & Sun. If the skies cooperate, return for a second evening or morning and record which planet has changed position relative to the other.'],
    ],
    related: ['what-is-a-planetary-conjunction-and-how-can-i-watch-one', 'when-to-see-planets-after-sunset', 'how-to-see-jupiter-through-a-telescope'],
    sources: [parade, sky, solarSafety],
  },
  {
    topic: 'telescopes', slug: 'uhc-vs-oiii-nebula-filter', image: 'm46',
    title: 'UHC vs. O III filters for visual nebula observing',
    answer: 'A visual narrowband UHC-style filter is a flexible first choice for emission nebulae. An O III filter can give a stronger contrast boost on targets rich in doubly ionized oxygen.',
    sections: [
      ['Choose by emission lines and target', 'A typical visual UHC-style filter passes H-beta and the O III lines. O III filters favor the oxygen lines and block more of the surrounding spectrum. The labels vary by maker, so consult the transmission chart. Try a narrowband filter on the Orion or Swan nebula, and use an O III filter to test a planetary nebula such as NGC 2438 in the M46 field.'],
      ['Compare at the same eyepiece power', 'Center the nebula with the filter off. Add the filter and give your eye time to settle. Check whether a shape becomes easier to trace as the field darkens. Galaxy and star-cluster light spans a wide spectrum, so these filters generally dim those targets along with the surrounding sky.'],
      ['Buy the size that matches your eyepiece', 'Check whether the eyepiece or diagonal accepts the filter’s thread and size. Then use Deep Sky to compare two bright nebulae during the same Moon-free session. Write down which features improved in each case.'],
    ],
    related: ['how-to-see-m46-and-m47-in-puppis', 'how-to-see-the-swan-nebula', 'how-to-see-the-dumbbell-nebula'],
    sources: [filters, ['Celestron O III filter specifications', celestron + 'products/oxygen-iii-narrowband-filter-125in'], messier(46)],
  },
  {
    topic: 'telescopes', slug: 'how-to-use-a-2x-barlow-lens', image: 'refractor',
    title: 'How to use a 2× Barlow lens for stargazing',
    answer: 'Insert the Barlow ahead of the eyepiece, then refocus. A nominal 2× Barlow roughly doubles the magnification at its designed spacing.',
    sections: [
      ['Work out the powers you already have', 'A 20 mm eyepiece in a 1,000 mm telescope gives 50×. With a 2× Barlow it gives roughly 100×, similar to a 10 mm eyepiece. A spacing change can alter the factor. Compare your current eyepieces before buying another one so you can see whether the Barlow fills a gap.'],
      ['Center first, then add the Barlow', 'Use the lower power to find the target. Center it, remove the eyepiece, and secure the Barlow and eyepiece in the holder. Then refocus. Check that the combination clears other parts, balances on the mount, and has enough focus travel. Try the combination in a short session before relying on it.'],
      ['Check whether extra power reveals more', 'Choose a high Moon or Jupiter in CVAN. Compare the same feature both ways. Keep the higher power when it resolves an extra detail. Return to the lower power when the view becomes too soft or difficult to keep centered.'],
    ],
    related: ['how-to-calculate-telescope-magnification', 'which-eyepieces-to-buy-first', 'why-do-planets-look-blurry-in-my-telescope'],
    sources: [barlow, eyepieces],
  },
  {
    topic: 'telescopes', slug: 'which-eyepieces-to-buy-first', image: 'refractor',
    title: 'Which telescope eyepieces should you buy first?',
    answer: 'Start with a low-power finder eyepiece, then fill the largest gap in your useful magnification range. Check the eyepieces that came with the telescope first.',
    sections: [
      ['Make a small magnification list', 'Divide your telescope focal length by each eyepiece focal length. A 650 mm scope gives 26× with a 25 mm eyepiece, 65× with a 10 mm, and about 108× with a 6 mm. A 1,200 mm scope gives 48×, 120×, and 200× with those same eyepieces. Choose for your own scope and the air you typically observe through.'],
      ['Prioritize comfort and useful fields', 'A broad open cluster often looks better in a wide field. A small planet can benefit from useful detail at a higher power. If you wear glasses while observing, check the eye relief so you can see the field comfortably. Also check barrel size, the effect of any Barlow, and whether a heavier eyepiece will change the balance.'],
      ['Test a gap before buying a kit', 'Choose a cluster and a planet from CVAN and compare the views through your existing eyepieces. Decide whether you most often want more sky around a target, more detail, or easier eye placement. An astronomy club session can let you test a candidate using a similar telescope.'],
    ],
    related: ['how-to-use-a-2x-barlow-lens', 'which-telescope-eyepiece-should-i-start-with', 'best-telescope-for-beginners'],
    sources: [eyepieces, barlow, firstTelescope],
  },
  {
    topic: 'telescopes', slug: 'refractor-vs-reflector-for-beginners', image: 'refractor',
    title: 'Refractor vs. reflector: which first telescope to buy?',
    answer: 'A refractor can suit quick Moon and wide-field sessions. A reflector usually gives more aperture for a given budget, especially on a simple Dobsonian mount.',
    sections: [
      ['Compare the complete packages', 'A refractor gathers light with a front lens. A Newtonian reflector uses a primary mirror and a small secondary. Refractors often need little optical adjustment, while a Newtonian may need its mirrors aligned periodically. An inexpensive achromatic refractor can show color fringing around bright objects. The mount’s steadiness matters for both designs.'],
      ['Use your observing routine to choose', 'For quick backyard sessions aimed at the Moon and bright targets, try a small refractor on a solid manual mount. For clusters, nebulae and planets from a site where you can move a larger scope, compare a tabletop or floor-standing Dobsonian. Include any table, diagonal, tripod, or collimation tool you need in the purchase.'],
      ['Try both on the same targets', 'In CVAN, pick one bright target and one wide star field. If you can borrow or test both types, check how easy each one is to carry, aim, focus, and keep centered. Favor the setup that works for the sessions you actually expect to do.'],
    ],
    related: ['best-telescope-for-beginners', 'six-inch-vs-eight-inch-dobsonian', 'best-telescope-for-an-apartment-balcony'],
    sources: [firstTelescope, ['Celestron first-telescope guide', celestron + 'pages/how-to-buy-your-first-telescope']],
  },
  {
    topic: 'telescopes', slug: 'push-to-vs-goto-telescope', image: 'dobsonian',
    title: 'Push-to vs. GoTo telescopes for visual observing',
    answer: 'Push-to helps you locate the target while you move the telescope. GoTo uses motors to aim after setup and usually tracks the target afterward.',
    sections: [
      ['Decide which task you want help with', 'A push-to system can guide you to a faint object while leaving the mount simple to move by hand. It can be a good fit when finding targets is the main obstacle. A GoTo setup can be useful at higher magnification, for sharing the eyepiece, or for keeping an object in view while sketching.'],
      ['Compare alignment, power, and tracking', 'The Celestron StarSense Explorer 8-inch Dobsonian uses phone guidance and manual motion. The NexStar 127SLT is a motorized example. Check phone compatibility or controller requirements, how you align at your site, and where power comes from. Tracking on an altitude-azimuth mount can be useful visually, and long-exposure imaging presents different requirements.'],
      ['Try a practical first session', 'Pick an easy planet and a fainter cluster in CVAN. If you can compare both setups, time how long it takes to align and find each target. Then watch the planet at higher power and decide how much you value hands-free tracking.'],
    ],
    related: ['best-telescope-for-beginners', 'best-telescope-for-jupiter-and-saturn', 'how-to-use-a-manual-telescope-to-track-stars'],
    sources: [['Celestron StarSense Explorer Dobsonian specifications', celestron + 'products/starsense-explorer-8-smartphone-app-enabled-dobsonian-telescope'], ['Celestron NexStar 127SLT specifications', celestron + 'products/nexstar-127slt-computerized-telescope']],
  },
  {
    topic: 'photography', tab: 'solarsystem', slug: 'how-to-photograph-saturn-with-a-phone', image: 'saturn',
    title: 'How to photograph Saturn’s rings with a phone and telescope',
    answer: 'Center Saturn at the eyepiece, align your phone camera, and record short clips that preserve the edge of the rings without clipping the planet.',
    sections: [
      ['Pick a high window with visible rings', 'Use CVAN Planets → Saturn to check altitude and ring tilt. The ring outline is easier when the rings are open and the planet is high. Start with a moderate power that produces a sharp live view. Connect a phone adapter and center the main camera over the eyepiece before adjusting exposure.'],
      ['Expose for the ring outline', 'Lock focus and exposure if the phone app allows it. Begin with the disk bright enough to focus, then lower exposure until the edges separate cleanly from the background. On a manual mount, let Saturn drift through the middle of the frame and keep clips short enough that you can recenter before it reaches an edge.'],
      ['Compare the best frame with a stack', 'Pick a crisp frame first as a reference. If a clip has several good segments, stack a subset of sharp frames and compare. Check that sharpening keeps the edge natural and that the darker regions have no obvious ringing. Save the date and setup alongside the image so you can compare with a later ring angle.'],
    ],
    related: ['best-time-to-see-saturns-rings', 'how-to-photograph-jupiter-with-a-phone', 'best-telescope-for-jupiter-and-saturn'],
    sources: [photoGuide, sky],
  },
  {
    topic: 'photography', tab: 'deepsky', slug: 'how-to-photograph-the-pleiades', image: 'pleiades',
    title: 'How to photograph the Pleiades with a camera lens',
    answer: 'Frame the full cluster with surrounding sky, then stack exposures taken on a clear, dark night. Preserve the blue stars before stretching faint nebulosity.',
    sections: [
      ['Frame the group as a whole', 'Find M45 in Taurus and choose a lens that leaves room around the main stars. A longer lens makes the stars larger in the frame but needs shorter untracked exposures. Focus on a bright star at high live-view zoom. Check that the central stars are still sharp once the camera is pointed at your final composition.'],
      ['Build exposure time in a series', 'Test shutter time at full resolution and shorten it when stars trail. Take many similar frames, recentering as needed when using a fixed tripod. If bright stars clip or show large halos, shorten exposures and check for dew or stray light. A tracking mount can help when you want to capture much fainter surrounding dust.'],
      ['Protect bright stars in processing', 'Align and stack the usable frames. Raise contrast gradually and compare against an unstretched version to avoid clipping the sky background or all star color. Use CVAN Deep Sky and Moon & Sun to plan a dark session with M45 high. The surrounding reflection nebulosity usually takes a deeper exposure than the bright cluster itself.'],
    ],
    related: ['where-are-the-pleiades-and-can-i-see-them-tonight', 'how-to-photograph-orion-nebula-without-a-tracker', 'dark-flats-bias-frames-astrophotography'],
    sources: [messier(45), photoGuide],
  },
  {
    topic: 'photography', tab: 'deepsky', slug: 'dark-flats-bias-frames-astrophotography', image: 'orion',
    title: 'How to take dark, flat, and bias frames for astrophotography',
    answer: 'Take calibration frames that match your camera and optical setup. Darks address thermal patterns, flats address uneven illumination, and bias frames characterize the camera’s readout offset.',
    sections: [
      ['Match dark frames to your lights', 'Cover the camera completely, then keep exposure length, gain or ISO, and temperature close to the light frames. Take several frames for a master dark. Keep out light leaks, including from a DSLR viewfinder when relevant. A camera with regulated cooling makes temperature matching easier.'],
      ['Keep your optical setup fixed for flats', 'Make flats with an evenly lit source before moving the focus, camera orientation, or filters. Expose long enough for an even field and leave headroom on the histogram. For bias frames, cover the camera and use its shortest practical exposure with the same gain or ISO. Some cameras and workflows use matched dark flats instead of bias for flat calibration. Follow the instructions for your camera and stacker.'],
      ['Check calibration on a small subset', 'Process a few light frames first and inspect corners, dust shadows, and bright edges. Compare with the same subset without calibration to catch a mismatched master or accidental double subtraction. Use CVAN to find a repeatable dark observing window for the next light-frame session.'],
    ],
    related: ['how-to-photograph-the-pleiades', 'how-to-photograph-orion-nebula-without-a-tracker', 'how-do-i-focus-on-stars-in-the-dark'],
    sources: [photoGuide, ['Astropy CCD data reduction guide', 'https://www.astropy.org/ccd-reduction-and-photometry-guide/']],
  },
  {
    topic: 'meteors', slug: 'when-to-watch-the-southern-delta-aquariids', image: 'meteor',
    title: 'When to watch the Southern Delta Aquariid meteor shower',
    answer: 'Look around late July, usually in the hours after midnight when the radiant is higher. The view generally improves toward southern latitudes.',
    sections: [
      ['Choose the hour by latitude and moonlight', 'The radiant is in Aquarius and tends to be lower from northern sites. Look up the current year’s expected activity and compare the time when Aquarius is high with the darkest part of your night. If the Moon is bright on the peak date, check nearby dates for better conditions.'],
      ['Watch a broad patch of sky', 'Use your unaided eyes and choose a broad part of the sky away from the Moon and nearby lights. You can see meteors well away from Aquarius. Trace a trail backward to see whether it points toward the radiant. The Alpha Capricornids are also active in late July and a single meteor can be hard to assign.'],
      ['Use CVAN to choose a usable window', 'Check Tonight for clouds, Moon & Sun for moonset and dawn, and Constellations for Aquarius. Give yourself a sustained watch, since a few minutes of clear sky can be too short to see the pattern of activity.'],
    ],
    related: ['where-should-i-look-for-the-eta-aquariids', 'what-is-the-best-direction-to-look-during-a-meteor-shower', 'how-to-tell-a-meteor-from-a-satellite'],
    sources: [meteorCalendar, meteorSeasons],
  },
  {
    topic: 'meteors', slug: 'when-and-where-to-watch-the-ursids', image: 'meteor',
    title: 'When and where to watch the Ursid meteor shower',
    answer: 'Watch around the December solstice from a dark northern site. The radiant is near the Little Dipper, and local moonlight matters for the best hour.',
    sections: [
      ['Look for a clear window around December 22', 'The Ursids usually peak around December 22, with timing that varies by year. Use an annual meteor calendar for the expected peak. The radiant is far north in Ursa Minor, which makes this shower best suited to northern locations. From many of those sites the radiant remains above the horizon all night.'],
      ['Choose a wide view away from glare', 'Point your view toward an open, dark part of the sky rather than watching the Little Dipper directly. Expect uneven activity and plan a longer watch if conditions allow. A few trails can appear between quiet stretches. Note which directions the trails came from before attributing them to the shower.'],
      ['Check Moon and cloud together', 'Use CVAN Moon & Sun for the Moon-free hours and Tonight for cloud cover. If peak night is cloudy, compare adjacent nights within the expected active period. Favor a clear, comfortable site with the horizon you need.'],
    ],
    related: ['when-is-the-best-time-to-watch-the-geminids', 'can-i-see-a-meteor-shower-tonight', 'how-to-plan-stargazing-after-midnight'],
    sources: [meteorCalendar, meteorSeasons],
  },
  {
    topic: 'meteors', slug: 'how-to-tell-a-meteor-from-a-satellite', image: 'meteor',
    title: 'How to tell a meteor, satellite, and plane apart',
    answer: 'A meteor flashes across the sky and fades quickly. A satellite commonly looks like a steady moving point, and aircraft often show repeating navigation flashes.',
    sections: [
      ['Watch duration and brightness together', 'Most meteors appear as brief streaks. Some bright ones leave a train after the main flash. A satellite often crosses a long arc as a steady point, can brighten as sunlight catches it, and can fade as it enters Earth’s shadow. Aircraft may show several colors or periodic strobes. No single clue settles every sighting.'],
      ['Record direction and exact time', 'Note when and where it appeared and disappeared and whether it blinked. For a possible space-station pass, compare the time and direction with NASA’s prediction for your location. If you saw a bright fireball, a sketch of its path relative to landmarks can help you give a clear report.'],
      ['Use a reference observation', 'On a clear evening, watch a predicted station pass so you can compare its steady motion with a brief meteor another night. Use CVAN Tonight to pick a clear view and keep a few minutes for your eyes to adjust after looking at the forecast.'],
    ],
    related: ['how-to-see-the-international-space-station', 'can-i-see-a-meteor-shower-tonight', 'how-to-keep-a-stargazing-log'],
    sources: [stationFaq, ['American Meteor Society meteor FAQ', 'https://www.amsmeteors.org/meteor-showers/meteor-faq/']],
  },
  {
    topic: 'observing-plans', tab: 'overview', slug: 'how-to-see-the-international-space-station', image: 'station',
    title: 'How to see the International Space Station pass overhead',
    answer: 'Get a local pass prediction from NASA Spot the Station. Be outside before the listed time and watch for a bright, steadily moving point.',
    sections: [
      ['Choose a pass you can actually see', 'Enter your observing location in NASA Spot the Station and find a pass with a high maximum elevation and an open start direction. For a first try, favor a pass well above your local obstacles and long enough to watch comfortably. Use the predicted compass directions to select your sightline outside.'],
      ['Look for a steady point moving through the stars', 'Watch with your unaided eyes. The station is visible because it reflects sunlight while your sky is dark enough to see it. It can begin or end partway across the sky because its path carries it out of or into Earth’s shadow. Set a reminder using the local time on the prediction.'],
      ['Pair the pass with local conditions', 'Check CVAN Tonight for clouds in the pass window. Scout the site before the pass and take note of the start and end bearings. Wait outside a few minutes early so you can recognize the first bright moving point in the direction NASA lists.'],
    ],
    related: ['how-to-tell-a-meteor-from-a-satellite', 'how-to-measure-your-stargazing-horizon', 'how-to-read-altitude-and-azimuth-for-stargazing'],
    sources: [station, stationFaq],
  },
];
