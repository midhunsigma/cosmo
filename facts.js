/**
 * Cosmo Explorer — 365 Daily Space Facts (1 per day of the year)
 * Categories: Planets, Moon, Black Holes, Stars, ISRO/NASA, Mysteries
 */
(function () {
  const CATEGORY_SEEDS = {
    Planets: [
      ["Neptune has supersonic winds reaching over 2,000 km/h—the fastest sustained winds in the Solar System.", "NASA Voyager 2"],
      ["One day on Venus lasts 243 Earth days, which is longer than its 225-day year around the Sun.", "NASA Solar System Exploration"],
      ["Venus spins backward compared to most planets, so the Sun rises in the west and sets in the east.", "NASA Planetary Fact Sheet"],
      ["Jupiter's Great Red Spot is a high-pressure anticyclone wider than Earth that has raged for over 300 years.", "NASA Juno Mission"],
      ["Saturn's average density is lower than liquid water (0.687 g/cm³), meaning it would float in a giant bathtub.", "NASA Cassini Archive"],
      ["Mars hosts Olympus Mons, a shield volcano nearly 22 km high—roughly three times the height of Mount Everest.", "NASA Mars Exploration"],
      ["Uranus rotates on its side with an axial tilt of 98 degrees, causing 42-year-long polar summers and winters.", "NASA Voyager 2"],
      ["Mercury shrinks very slowly as its massive iron core cools and contracts, forming giant cliff-like scarps.", "NASA MESSENGER"],
      ["A year on Mercury takes just 88 Earth days, racing around the Sun at an average speed of 47 km/s.", "NASA Solar System"],
      ["Jupiter's magnetic field is 14 times stronger than Earth's, creating intense auroras at its poles.", "NASA Juno"],
      ["Saturn's hexagon is a persistent 30,000-km-wide six-sided jet stream spinning around its north pole.", "NASA Cassini"],
      ["Mars's Valles Marineris canyon stretches over 4,000 km long and up to 7 km deep.", "NASA MRO"],
      ["Neptune was the first planet predicted by mathematical calculations before it was ever seen through a telescope.", "ESA / History of Astronomy"],
      ["Diamonds may rain deep inside Uranus and Neptune where extreme pressure crushes methane into carbon crystals.", "SLAC / Nature Astronomy"],
      ["Jupiter's moon Io is the most volcanically active body in the Solar System due to tidal heating.", "NASA Galileo"],
      ["Europa's subsurface saltwater ocean beneath its icy crust may hold twice as much water as all Earth's oceans.", "NASA Europa Clipper"],
      ["Saturn's moon Titan has liquid methane and ethane rivers, lakes, and rain.", "ESA Huygens / NASA Cassini"],
      ["Enceladus shoots icy geysers ratusan of kilometers into space from warm subsurface ocean vents.", "NASA Cassini"],
      ["Pluto has nitrogen-ice glaciers shaped like a giant heart called Tombaugh Regio.", "NASA New Horizons"],
      ["Venus has a surface temperature hot enough to melt lead (~465°C) due to its runaway CO2 greenhouse effect.", "NASA Magellan"],
      ["Mercury has permanently shadowed polar craters that trap water ice despite its blistering daytime heat.", "NASA MESSENGER"],
      ["Earth's atmosphere scatters blue light more than red, while Mars's fine iron-oxide dust makes its sky butterscotch.", "NASA Perseverance"],
      ["Jupiter has at least 95 confirmed moons, including Ganymede—the only moon known to generate its own magnetic field.", "NASA Solar System"],
      ["Saturn's main rings span 282,000 km across yet are often less than 10 meters thick.", "NASA Cassini"],
      ["Mars has two tiny, potato-shaped moons—Phobos and Deimos—likely captured asteroids.", "ESA Mars Express"],
      ["Phobos orbits Mars so closely that it rises in the west and sets in the east twice every Martian day.", "NASA Mars"],
      ["Neptune's largest moon Triton orbits backward and erupts nitrogen-ice geysers.", "NASA Voyager 2"],
      ["Uranus's moon Miranda features Verona Rupes, a 20-km-tall ice cliff—the tallest known cliff in the Solar System.", "NASA Voyager 2"],
      ["Earth is the only known planet with active plate tectonics recycling carbon and stabilizing its climate.", "NASA Earth Observatory"],
      ["Jupiter's rapid 10-hour rotation flattens its poles and bulges its equator noticeably.", "NASA Juno"],
      ["A single storm on Saturn called the Great White Spot erupts roughly once every Saturnian year (~29.5 Earth years).", "NASA Cassini"],
      ["Mars's thin atmosphere has only about 1% the surface pressure of Earth's, so liquid water boils away rapidly.", "NASA Mars"],
      ["Mercury's eccentric orbit brings it 46 million km from the Sun at perihelion and 70 million km at aphelion.", "NASA MESSENGER"],
      ["Venus's thick sulfuric acid clouds reflect 76% of incoming sunlight, making it the brightest planet in our sky.", "ESA Venus Express"],
      ["Jupiter acts like a cosmic shield, deflecting many long-period comets away from the inner Solar System.", "NASAJPL"],
      ["Neptune takes 164.8 Earth years to complete a single orbit around the Sun.", "NASA Solar System"],
      ["Uranus was originally mistaken for a star until William Herschel recognized its planetary disk in 1781.", "Royal Astronomical Society"],
      ["Saturn's moon Iapetus is two-toned: one hemisphere is bright as snow, the other dark as coal.", "NASA Cassini"],
      ["Ceres, the largest object in the asteroid belt, contains bright salt deposits left behind by briny cryo-volcanism.", "NASA Dawn"],
      ["Haumea, a dwarf planet beyond Neptune, spins so fast (every 3.9 hours) that it stretches into an egg shape.", "NASA"],
      ["Eris is nearly the same size as Pluto but 27% more massive, sparking the 2006 dwarf planet definition.", "IAU"],
      ["Mars's polar ice caps grow and shrink each season as carbon dioxide freezes out of the air.", "NASA MRO"],
      ["Jupiter's Great Red Spot has been slowly shrinking in width over the past century while growing taller.", "NASA Hubble"],
      ["Neptune's blue color comes from atmospheric methane absorbing red wavelengths of sunlight.", "NASA"],
      ["Earth's magnetic field shields us from solar wind; without it, our atmosphere would slowly erode like Mars's.", "NASA"],
      ["Venus has more volcanoes than any other planet in the Solar System—over 1,600 major volcanic structures.", "NASA Magellan"],
      ["Mercury's core makes up roughly 85% of the planet's radius.", "NASA MESSENGER"],
      ["Saturn's moon Mimas has a giant impact crater called Herschel that makes it resemble the Death Star.", "NASA Cassini"],
      ["Jupiter's moon Callisto is the most heavily cratered object in the Solar System, preserving a 4-billion-year record.", "NASA Galileo"],
      ["Triton is slowly spiraling inward toward Neptune and will eventually break apart into a ring system.", "NASA"],
      ["Mars's dust devils can tower over 8 kilometers high—nearly the height of Mount Everest.", "NASA Perseverance"],
      ["Uranus radiates almost no excess internal heat compared to Jupiter, Saturn, and Neptune.", "NASA Voyager 2"],
      ["Earth's axial tilt of 23.4 degrees is stabilized by the gravitational pull of our unusually large Moon.", "NASA"],
      ["Saturn's rings are relatively young—likely formed only 100 to 400 million years ago.", "NASA Cassini"],
      ["Jupiter's polar cyclones arrange themselves in stable geometric polygons of 5 and 8 storms.", "NASA Juno"],
      ["Venus's atmospheric pressure at the surface is 92 times Earth's—equivalent to 900 meters underwater.", "NASA"],
      ["Mars once had river deltas, lakebeds, and shoreline minerals confirmed by Curiosity and Perseverance.", "NASA"],
      ["Neptune's moon Nereid has one of the most eccentric orbits of any known moon.", "NASA"],
      ["Mercury experiences temperature swings from 430°C in sunlight to -180°C at night.", "NASA MESSENGER"],
      ["Earth travels around the Sun at roughly 107,000 km/h.", "NASA"],
      ["Jupiter's faint dusty rings are replenished by micrometeoroid impacts on its inner moons.", "NASA Galileo"]
    ],
    Moon: [
      ["The Moon is slowly drifting away from Earth at 3.8 centimeters per year due to tidal friction.", "NASA Lunar Laser Ranging"],
      ["We always see the same side of the Moon because it is tidally locked—rotating once per orbit.", "NASA Moon"],
      ["Moonquakes can last up to an hour because the Moon lacks water to dampen seismic vibrations.", "NASA Apollo"],
      ["The Moon's South Pole-Aitken basin is one of the largest impact craters in the Solar System (~2,500 km wide).", "NASA LRO"],
      ["Footprints left by Apollo astronauts could last millions of years because the Moon has no wind or rain.", "NASA"],
      ["The Moon's gravity is only about one-sixth of Earth's, so a 60 kg person weighs just 10 kg there.", "NASA"],
      ["Chandrayaan-1's Moon Mineralogy Mapper confirmed water molecules locked in lunar polar soil.", "ISRO / NASA"],
      ["Chandrayaan-3 became the first spacecraft to land near the lunar south pole in August 2023.", "ISRO"],
      ["Lunar regolith smells faintly like spent gunpowder according to Apollo astronauts.", "NASA Apollo"],
      ["A lunar day (sunrise to sunrise) lasts about 29.5 Earth days.", "NASA"],
      ["The Moon has no global magnetic field today, though ancient lunar rocks show it once had one.", "NASA"],
      ["Permanently shadowed craters at the lunar poles never receive sunlight and stay below -240°C.", "NASA LRO"],
      ["The Moon likely formed 4.5 billion years ago when a Mars-sized body called Theia struck proto-Earth.", "NASA"],
      ["During a total solar eclipse, the Moon appears the exact same size as the Sun because it is 400x smaller and 400x closer.", "NASA"],
      ["Millions of years from now, total solar eclipses will disappear as the Moon drifts farther away.", "NASA"],
      ["The dark patches on the Moon, called maria, are ancient solidified lava plains.", "NASA"],
      ["The lunar far side has a much thicker crust and far fewer dark lava plains than the near side.", "NASA GRAIL"],
      ["Apollo 11, 14, and 15 left retroreflector mirrors on the Moon that scientists still bounce lasers off today.", "NASA"],
      ["Temperatures on the Moon swing from 120°C at lunar noon to -130°C at night.", "NASA LRO"],
      ["The Moon's exosphere is so thin that atoms rarely collide with each other.", "NASA LADEE"],
      ["Earth's days are lengthening by 1.7 milliseconds per century as tides transfer energy to the Moon.", "NASA"],
      ["A 'Blue Moon' happens when two full moons occur in a single calendar month.", "NASA"],
      ["A 'Supermoon' occurs when a full moon coincides with perigee, appearing up to 14% larger than at apogee.", "NASA"],
      ["Water ice in lunar south pole craters could be split into hydrogen and oxygen for future rocket fuel.", "NASA Artemis"],
      ["The Moon's core is tiny—only about 20% of its diameter, compared to Earth's 50%.", "NASA"],
      ["Apollo astronauts brought back 382 kilograms of lunar rocks and soil for laboratory study.", "NASA"],
      ["Lunar lava tubes—underground volcanic tunnels—could shelter future astronauts from radiation.", "NASA LRO"],
      ["The Moon's brightest crater, Aristarchus, reflects twice as much light as most of the lunar surface.", "NASA"],
      ["Tycho crater's bright ejecta rays stretch over 1,500 km across the Moon's southern highlands.", "NASA"],
      ["The Moon has 'mascons'—dense mass concentrations beneath impact basins that tug on orbiting spacecraft.", "NASA GRAIL"],
      ["Earthshine lets you see the dark side of a crescent Moon, lit by sunlight reflecting off Earth.", "NASA"],
      ["The Moon's orbit is tilted 5 degrees relative to Earth's orbit, which is why eclipses don't happen every month.", "NASA"],
      ["Chandrayaan-2's orbiter continues to map lunar surface elements and water-ice signatures in high resolution.", "ISRO"],
      ["Artemis II will send astronauts around the Moon for the first time since Apollo 17 in 1972.", "NASA"],
      ["Lunar dust is electrostatically charged by solar wind and clings stubbornly to spacesuits.", "NASA"],
      ["The Moon's largest mountain, Mons Huygens, rises about 5.5 km above the surrounding plain.", "NASA"],
      ["A 'Blood Moon' turns coppery red during a total lunar eclipse because Earth's atmosphere bends red light onto it.", "NASA"],
      ["The Moon is the fifth-largest natural satellite in the Solar System.", "NASA"],
      ["Without the Moon's tidal pull, Earth's ocean tides would be only about one-third as strong.", "NOAA / NASA"],
      ["The Moon has no twilight—because there is no air, the sky stays pitch black even at midday.", "NASA"],
      ["Seismometers on the Moon detected 'thermal moonquakes' triggered by sudden heating at lunar sunrise.", "NASA Apollo"],
      ["The Moon's average distance from Earth is 384,400 km—enough to fit all other Solar System planets side by side.", "NASA"],
      ["Apollo 15 astronaut David Scott dropped a hammer and a feather on the Moon, proving they fall at the same rate.", "NASA"],
      ["China's Chang'e-4 was the first spacecraft to soft-land on the far side of the Moon in 2019.", "CNSA"],
      ["The Moon's highlands are made mostly of anorthosite, a light-colored rock from an ancient magma ocean.", "NASA"],
      ["Tiny glass beads found in lunar soil formed from ancient explosive volcanic eruptions.", "NASA"],
      ["The Moon's orbital speed around Earth is roughly 3,683 km/h.", "NASA"],
      ["Lunar eclipses can only happen during a full moon, while solar eclipses only happen during a new moon.", "NASA"],
      ["Some lunar craters near the poles have 'peaks of eternal light' that receive sunlight almost year-round.", "NASA"],
      ["The Moon's surface area is roughly equal to the combined area of Africa and Europe.", "NASA"],
      ["Apollo 17's Harrison Schmitt was the first—and so far only—professional geologist to walk on the Moon.", "NASA"],
      ["Lunar regolith contains Helium-3, a rare isotope studied for potential future fusion energy.", "ESA"],
      ["The Moon's shadow during a total solar eclipse races across Earth at over 1,700 km/h.", "NASA"],
      ["Every year, thousands of tiny meteoroids strike the Moon unimpeded by an atmosphere.", "NASA"],
      ["The Moon's craters are named after famous scientists, scholars, and explorers—over 1,600 in total.", "IAU"],
      ["NASA's VIPER and CLPS missions target lunar polar volatiles to map ice deposits.", "NASA"],
      ["When the Moon is near the horizon, an optical illusion makes it appear much larger than overhead.", "NASA"],
      ["The Moon's gravitational pull creates two tidal bulges on Earth—one facing it and one on the opposite side.", "NOAA"],
      ["Ancient tides when the Moon was much closer to Earth may have helped mix early coastal chemicals for life.", "NASA Astrobiology"],
      ["Japan's SLIM lander demonstrated pinpoint lunar landing accuracy within 100 meters in 2024.", "JAXA"],
      ["The Moon's silvery glow reflects only about 12% of the sunlight that hits it—about as dark as worn asphalt.", "NASA"]
    ],
    "Black Holes": [
      ["Nothing—not even light—can escape once it crosses a black hole's event horizon.", "NASA"],
      ["The supermassive black hole at the center of the Milky Way, Sagittarius A*, has a mass of 4.3 million Suns.", "Event Horizon Telescope"],
      ["In 2019, the Event Horizon Telescope captured the first-ever direct image of a black hole's shadow in galaxy M87.", "EHT Collaboration"],
      ["Near a black hole, gravity is so strong that time itself runs noticeably slower compared to faraway observers.", "Einstein's General Relativity"],
      ["Spaghettification happens when tidal forces stretch an approaching object into a long thin stream.", "NASA"],
      ["Stellar-mass black holes form when massive stars collapse at the end of their lives in supernova explosions.", "NASA"],
      ["Rotating black holes drag spacetime itself around them in a region called the ergosphere.", "Kerr Solution / NASA"],
      ["Black holes can 'eat' wandering stars in tidal disruption events, launching bright X-ray flares.", "NASA Chandra"],
      ["Gravitational waves from two colliding black holes were first detected by LIGO in 2015.", "LIGO / Caltech"],
      ["A black hole's accretion disk glows brightly because friction heats infalling gas to millions of degrees.", "NASA"],
      ["TON 618 is one of the largest known black holes, weighing roughly 66 billion times the mass of our Sun.", "Astrophysical Journal"],
      ["Stephen Hawking predicted that black holes slowly evaporate over unimaginable timescales via Hawking radiation.", "Cambridge / Physics"],
      ["If the Sun were magically replaced by a black hole of the same mass, Earth's orbit would not change at all.", "NASA"],
      ["To turn Earth into a black hole, you would have to compress its entire mass into a marble about 1.8 cm wide.", "NASA"],
      ["Supermassive black holes sit at the hearts of nearly every large galaxy in the universe.", "NASA Hubble"],
      ["Some black holes launch relativistic jets of plasma at 99% the speed of light.", "NASA Chandra"],
      ["Quasars are feeding supermassive black holes that outshine entire galaxies of hundreds of billions of stars.", "NASA"],
      ["Gaia BH1, just 1,560 light-years away, is the closest known black hole to Earth.", "ESA Gaia"],
      ["Intermediate-mass black holes bridge the gap between stellar-mass and supermassive black holes.", "NASA"],
      ["When two black holes merge, a fraction of their mass converts into pure gravitational-wave energy.", "LIGO"],
      ["The photon sphere is a ring around a black hole where gravity bends light into unstable circular orbits.", "NASA"],
      ["A black hole has no hair—according to the no-hair theorem, it is defined only by mass, spin, and charge.", "General Relativity"],
      ["James Webb is spotting surprisingly massive black holes just a few hundred million years after the Big Bang.", "NASA JWST"],
      ["Cygnus X-1 was the first widely accepted black hole candidate, discovered in 1964.", "NASA"],
      ["Some black holes are 'rogue' wanderers kicked out of their home galaxies by asymmetric mergers.", "NASA Hubble"],
      ["The Event Horizon Telescope links radio dishes across Earth to form a virtual planet-sized telescope.", "EHT"],
      ["X-ray reverberation mapping lets astronomers measure how fast a black hole is spinning.", "ESA XMM-Newton"],
      ["At the center of a non-rotating black hole lies a singularity of theoretically infinite density.", "General Relativity"],
      ["Black holes don't 'suck' like vacuum cleaners; objects only fall in if they lose orbital momentum.", "NASA"],
      ["M87* is 6.5 billion times more massive than the Sun and 55 million light-years away.", "EHT"],
      ["Primordial black holes are hypothetical tiny black holes that may have formed right after the Big Bang.", "NASA"],
      ["Binary black holes can spiral together for millions of years before merging in fractions of a second.", "LIGO"],
      ["Astrophysicists use pulsar timing arrays to listen for ultra-low-frequency gravitational waves from giant black hole pairs.", "NANOGrav"],
      ["A black hole's shadow appears about 2.5 times larger than its actual event horizon due to light bending.", "EHT"],
      ["Some active galactic nuclei flicker on timescales of hours, revealing their compact event-horizon scale.", "NASA Fermi"],
      ["Black hole winds can blow gas out of a galaxy, shutting down new star formation.", "ESA"],
      ["The smallest known stellar black holes are only about 3 to 5 times the Sun's mass.", "NASA"],
      ["Sagittarius A* flares almost daily in infrared and X-ray light as magnetic fields reconnect.", "NASA / ESO"],
      ["Polarized light images of M87* revealed spiraling magnetic fields strong enough to launch its jet.", "EHT"],
      ["Microquasars are miniature versions of quasars powered by stellar-mass black holes in our own galaxy.", "NASA"],
      ["LISA, a future space-based gravitational wave observatory, will detect merging supermassive black holes.", "ESA / NASA"],
      ["A black hole's temperature is inversely proportional to its mass—giant black holes are unimaginably cold.", "Hawking Radiation"],
      ["A stellar black hole passing near a neutron star can tear it apart and trigger a kilonova.", "LIGO / Virgo"],
      ["Light escaping from just outside an event horizon is stretched to redder wavelengths—gravitational redshift.", "ESO"],
      ["Black holes can act as gravitational lenses, magnifying distant galaxies behind them.", "NASA Hubble"],
      ["Some black holes spin at more than 90% of the theoretical maximum speed limit.", "NASA NuSTAR"],
      ["The first gravitational wave detection, GW150914, came from two black holes merging 1.3 billion light-years away.", "LIGO"],
      ["In 2022, EHT released the first direct image of Sagittarius A*, our own galaxy's central black hole.", "EHT"],
      ["A black hole merger can give the final black hole a 'natal kick' of thousands of kilometers per second.", "LIGO"],
      ["Astronomers track stars orbiting Sgr A* at up to 7,600 km/s—about 2.5% the speed of light.", "ESO VLT"],
      ["The star S2 passes within just 120 astronomical units of Sgr A* every 16 years.", "ESO"],
      ["Black holes help regulate how galaxies grow by heating surrounding gas.", "NASA Chandra"],
      ["Neutron stars are the densest visible objects, but collapsing past ~2.2 solar masses creates a black hole.", "Astrophysics"],
      ["Tidal disruption events can continue glowing in radio waves years after the star was shredded.", "NASA"],
      ["Some black holes are hidden behind thick doughnuts of cosmic dust, revealed only in X-rays and infrared.", "NASA JWST"],
      ["The word 'black hole' was popularized by physicist John Archibald Wheeler in 1967.", "Physics History"],
      ["Karl Schwarzschild calculated the first exact black hole solution in 1916 while serving on the WWI front.", "History of Science"],
      ["A teaspoon of matter at a black hole's singularity has no defined volume.", "General Relativity"],
      ["Ultra-luminous X-ray sources may be powered by black holes feeding above their normal Eddington limit.", "NASA"],
      ["Observing black holes tests Einstein's general relativity in the most extreme gravity regimes known.", "NASA"],
      ["Future next-generation EHT arrays aim to film real-time movies of plasma orbiting M87*.", "EHT"]
    ],
    Stars: [
      ["A single teaspoon of neutron star matter would weigh roughly 4 billion tons on Earth.", "NASA Chandra"],
      ["Photons born in the Sun's core bounce around for over 100,000 years before reaching the surface, then take 8m 20s to reach Earth.", "NASA"],
      ["The Sun makes up 99.86% of all the mass in our entire Solar System.", "NASA"],
      ["Proxima Centauri, the closest star to our Sun, is 4.24 light-years away.", "ESO"],
      ["Red dwarfs are the most common stars in the Milky Way and can burn steadily for trillions of years.", "NASA"],
      ["Blue supergiants burn through their nuclear fuel in just a few million years before exploding as supernovae.", "NASA"],
      ["Betelgeuse is a red supergiant so huge that if placed at our Sun's spot, it would swallow Mars's orbit.", "NASA Hubble"],
      ["Neutron stars can spin hundreds of times per second, sweeping beams of radiation like cosmic lighthouses (pulsars).", "NASA"],
      ["Magnetars are neutron stars with magnetic fields a quadrillion times stronger than Earth's.", "NASA"],
      ["Every atom of iron in your blood and calcium in your bones was forged inside ancient stars.", "NASA"],
      ["Gold and platinum are forged mainly when two neutron stars collide in a kilonova explosion.", "LIGO / NASA"],
      ["White dwarfs are the cooling embers of Sun-like stars, packing a Sun's mass into an Earth-sized sphere.", "NASA"],
      ["Sirius is the brightest star in Earth's night sky, shining 25 times brighter than the Sun.", "ESA Gaia"],
      ["More than half of all Sun-like stars exist in binary or multiple-star systems.", "NASA"],
      ["Stephenson 2-18 is one of the largest known stars, over 2,000 times wider than our Sun.", "Astrophysics"],
      ["The Sun fuses roughly 600 million tons of hydrogen into helium every single second.", "NASA"],
      ["A star's color reveals its surface temperature: blue stars are hottest (>30,000 K), red stars coolest (~3,000 K).", "ESA"],
      ["Brown dwarfs are 'failed stars' too small to sustain hydrogen fusion in their cores.", "NASA WISE"],
      ["Supernovae can briefly outshine an entire galaxy of 100 billion stars.", "NASA"],
      ["The Crab Nebula is the expanding wreckage of a supernova witnessed by astronomers in 1054 AD.", "NASA Chandra"],
      ["Eta Carinae is an unstable hypergiant system that erupted in a 'Great Eruption' in the 1840s.", "NASA Hubble"],
      ["Stars are born inside cold, dense molecular clouds called stellar nurseries, like the Orion Nebula.", "NASA JWST"],
      ["Our Sun is roughly 4.6 billion years old—about halfway through its stable main-sequence life.", "NASA"],
      ["In about 5 billion years, the Sun will swell into a red giant and shed a glowing planetary nebula.", "NASA"],
      ["Globular clusters contain hundreds of thousands of ancient stars packed tightly together.", "ESA"],
      ["Hypervelocity stars are flung out of the Milky Way at millions of km/h after encountering the central black hole.", "NASA"],
      ["Polaris, the North Star, is actually a triple-star system.", "NASA Hubble"],
      ["The Pleiades (Seven Sisters) is an open star cluster surrounded by wispy blue reflection nebulae.", "NASA"],
      ["Wolf-Rayet stars blast away their outer hydrogen layers with ferocious stellar winds.", "NASA JWST"],
      ["Tabby's Star baffled astronomers with mysterious irregular dimming caused by orbiting dust.", "NASA Kepler"],
      ["Variable stars like Cepheids pulse rhythmically, allowing astronomers to measure cosmic distances.", "NASA Hubble"],
      ["The Parker Solar Probe has flown closer to the Sun than any spacecraft in history, touching its corona.", "NASA"],
      ["Solar flares release magnetic energy equivalent to millions of hydrogen bombs in minutes.", "NASA SDO"],
      ["Coronal mass ejections from the Sun trigger shimmering auroras when they hit Earth's magnetosphere.", "NOAA / NASA"],
      ["The Sun orbits the center of the Milky Way once every ~230 million years—a 'galactic year'.", "NASA"],
      ["Vega was the North Star around 12,000 BC and will be again in about 13,727 AD due to Earth's axial wobble.", "Astronomy"],
      ["UY Scuti is a pulsating red hypergiant in the constellation Scutum.", "ESO"],
      ["A kilonova happens when two neutron stars spiral together and merge.", "NASA Swift"],
      ["Type Ia supernovae explode with nearly uniform peak brightness, making them 'standard candles' for cosmology.", "Nobel Prize 2011"],
      ["Some white dwarfs crystallize from the inside out into giant cosmic diamonds as they cool.", "ESA Gaia"],
      ["Earendel, spotted by Hubble and JWST, is the most distant individual star ever detected (~12.9 billion light-years).", "NASA"],
      ["Protostars shoot twin jets of gas from their poles as they gather mass from surrounding disks.", "NASA JWST"],
      ["The Sun's corona is mysteriously hundreds of times hotter than its visible surface.", "NASA Parker Solar Probe"],
      ["Barnard's Star moves faster across Earth's sky than any other known star relative to the background.", "ESO"],
      ["Rigel in Orion is a blue supergiant shining roughly 120,000 times brighter than our Sun.", "ESA"],
      ["Algol, the 'Demon Star', visibly dims every 2.87 days as a dimmer companion eclipses it.", "Astronomy"],
      ["R136a1 in the Tarantula Nebula is one of the most massive stars known, around 200 times the Sun's mass.", "ESO"],
      ["Stars twinkle in Earth's sky because turbulent pockets of air bend their pinpoint light.", "NASA"],
      ["From space, stars do not twinkle at all—which is why space telescopes capture such sharp images.", "NASA"],
      ["A nova occurs when a white dwarf steals hydrogen from a companion star and ignites a surface explosion.", "NASA"],
      ["Neutron stars are typically only about 20 kilometers wide—the size of a city.", "NASA"],
      ["The oldest known stars, like Methuselah (HD 140283), formed shortly after the Big Bang.", "NASA Hubble"],
      ["Sunspots are cooler, darker magnetic regions on the Sun's surface.", "NASA SDO"],
      ["The 11-year solar cycle flips the Sun's magnetic north and south poles.", "NASA"],
      ["Binary pulsars lose energy by emitting gravitational waves, confirming Einstein's predictions.", "Nobel Prize 1993"],
      ["Some stars form in pairs so close they share a common outer envelope of gas.", "ESA"],
      ["The Pillars of Creation in the Eagle Nebula are giant trunks of dust sculpting newborn stars.", "NASA JWST"],
      ["Carbon stars glow deep ruby red because soot-rich atmospheres absorb blue light.", "ESO"],
      ["Most stars in the universe are smaller and cooler than our Sun.", "ESA Gaia"],
      ["The Milky Way forms roughly one to two new Sun-sized stars every year.", "NASA"],
      ["When a Sun-like star dies, its core becomes a white dwarf while its outer layers enrich space for future planets.", "NASA"]
    ],
    "ISRO/NASA": [
      ["ISRO's Mars Orbiter Mission (Mangalyaan) made India the first nation to reach Mars orbit on its maiden attempt.", "ISRO"],
      ["Voyager 1, launched in 1977, is the farthest human-made object from Earth—over 24 billion km away in interstellar space.", "NASA JPL"],
      ["NASA's James Webb Space Telescope operates at -233°C behind a five-layer sunshield at Lagrange Point L2.", "NASA"],
      ["ISRO's Aditya-L1 mission studies the Sun continuously from the Sun-Earth L1 point.", "ISRO"],
      ["NASA's Ingenuity helicopter completed 72 flights on Mars—far beyond its original 5-flight goal.", "NASA JPL"],
      ["ISRO's PSLV rocket has launched hundreds of satellites for dozens of countries with an extraordinary reliability record.", "ISRO"],
      ["The International Space Station orbits Earth 16 times every day at 28,000 km/h.", "NASA / Roscosmos / ESA"],
      ["Hubble Space Telescope has captured over 1.5 million observations since its launch in 1990.", "NASA / ESA"],
      ["NASA's DART mission intentionally slammed into asteroid Dimorphos in 2022, successfully altering its orbit.", "NASA"],
      ["ISRO's Chandrayaan-3 Vikram lander performed a surprise 'hop' experiment on the lunar surface.", "ISRO"],
      ["NASA's OSIRIS-REx returned pristine asteroid samples from Bennu to Earth in September 2023.", "NASA"],
      ["The Apollo 11 guidance computer had less processing power than a modern USB-C charger.", "NASA History"],
      ["ISRO's Gaganyaan program aims to send Indian astronauts into low-Earth orbit.", "ISRO"],
      ["NASA's Perseverance rover carries MOXIE, which successfully generated breathable oxygen from Mars's CO2 air.", "NASA JPL"],
      ["The Voyager Golden Records carry music, greetings in 55 languages, and Earth sounds for any extraterrestrial finders.", "NASA"],
      ["ISRO's Astrosat was India's first dedicated multi-wavelength space astronomy observatory.", "ISRO"],
      ["NASA's Juno spacecraft has been orbiting Jupiter since 2016, peering beneath its thick cloud tops.", "NASA"],
      ["ESA's Euclid telescope is mapping billions of galaxies to study dark energy and dark matter.", "ESA"],
      ["NASA's Europa Clipper launched in 2024 to investigate Jupiter's ocean moon Europa.", "NASA"],
      ["ISRO's XPoSat studies X-ray polarization from extreme cosmic sources like pulsars and black holes.", "ISRO"],
      ["NASA's Deep Space Network uses giant 70-meter dishes in California, Spain, and Australia to talk to distant probes.", "NASA JPL"],
      ["The Hubble Deep Field revealed thousands of galaxies in a tiny patch of sky no larger than a grain of sand held at arm's length.", "NASA"],
      ["ISRO's Vikram Sarabhai Space Centre in Thiruvananthapuram is the birthplace of India's rocket fleet.", "ISRO"],
      ["NASA's Kepler space telescope proved that planets outnumber stars in the Milky Way.", "NASA"],
      ["TESS (Transiting Exoplanet Survey Satellite) scans nearly the entire sky for planets orbiting nearby bright stars.", "NASA"],
      ["ESA's Rosetta mission achieved the first-ever soft landing on a comet (67P) with its Philae lander.", "ESA"],
      ["NASA's New Horizons flew past Pluto in 2015 and Ultima Thule (Arrokoth) in 2019.", "NASA"],
      ["ISRO and NASA partnered on NISAR—a dual-frequency radar satellite to monitor Earth's changing ecosystems and ice.", "NASA / ISRO"],
      ["NASA's Lucy mission is visiting eight different Trojan asteroids sharing Jupiter's orbit.", "NASA"],
      ["SpaceX and NASA's Crew Dragon restored regular orbital astronaut launches from U.S. soil in 2020.", "NASA"],
      ["ISRO's LVM3 (formerly GSLV Mk III) launched Chandrayaan-2 and Chandrayaan-3 to the Moon.", "ISRO"],
      ["NASA's Chandra X-ray Observatory has operated for over 25 years, imaging hot gas around black holes.", "NASA"],
      ["ESA's Gaia mission has mapped the positions and motions of nearly 2 billion stars in the Milky Way.", "ESA"],
      ["NASA's Psyche mission is flying to a metal-rich asteroid thought to be the exposed core of a planetesimal.", "NASA"],
      ["The Apollo 13 crew survived a crippling oxygen tank explosion by turning the Lunar Module into a lifeboat.", "NASA"],
      ["ISRO's SSLV is designed for rapid, on-demand launches of small satellites.", "ISRO"],
      ["NASA's Artemis program aims to build a sustainable human presence at the lunar south pole.", "NASA"],
      ["Voyager 2 is the only spacecraft to have visited all four giant planets: Jupiter, Saturn, Uranus, and Neptune.", "NASA"],
      ["NASA's Spitzer Space Telescope operated for 16 years in infrared, discovering the TRAPPIST-1 seven-planet system.", "NASA"],
      ["ISRO's Cartosat series provides sub-meter resolution Earth imaging for mapping and disaster management.", "ISRO"],
      ["NASA's Nancy Grace Roman Space Telescope will have a field of view 100 times larger than Hubble's.", "NASA"],
      ["ESA's Juice mission is en route to study Jupiter's icy ocean moons Ganymede, Callisto, and Europa.", "ESA"],
      ["NASA's Curiosity rover has been driving across Mars's Gale Crater since August 2012.", "NASA JPL"],
      ["ISRO's NavIC provides independent regional satellite navigation across India and surrounding regions.", "ISRO"],
      ["NASA's Dragonfly mission will fly a nuclear-powered octocopter across Saturn's moon Titan.", "NASA"],
      ["The Saturn V rocket stood 110.6 meters tall and remains the only launch vehicle to carry humans beyond low-Earth orbit.", "NASA"],
      ["ISRO's Space Docking Experiment (SpaDeX) tests autonomous orbital rendezvous and docking.", "ISRO"],
      ["NASA's Fermi Gamma-ray Space Telescope detects the highest-energy light in the universe.", "NASA"],
      ["Pioneer 10 was the first spacecraft to cross the asteroid belt and fly past Jupiter in 1973.", "NASA"],
      ["Cassini intentionally plunged into Saturn in 2017 to protect Enceladus and Titan from contamination.", "NASA / ESA"],
      ["ISRO's GSAT satellites connect remote regions across India with high-throughput communications.", "ISRO"],
      ["NASA's Swift observatory automatically slews within seconds to catch fading gamma-ray bursts.", "NASA"],
      ["Mars Reconnaissance Orbiter's HiRISE camera can spot boulders smaller than a meter on Mars.", "NASA"],
      ["ISRO's reusable launch vehicle (RLV) Pushpak tests autonomous runway landings.", "ISRO"],
      ["NASA's Solar Dynamics Observatory takes an ultra-HD photo of the Sun every 12 seconds.", "NASA"],
      ["Viking 1 and 2 were the first U.S. spacecraft to land safely on Mars in 1976.", "NASA"],
      ["ISRO's Shukrayaan mission is planned to study Venus's dense atmosphere and surface.", "ISRO"],
      ["NASA's Stardust mission captured comet dust in aerogel and returned it to Earth.", "NASA"],
      ["ESA's Solar Orbiter is capturing the first-ever close-up images of the Sun's polar regions.", "ESA / NASA"],
      ["NASA's James Webb mirrors are coated in a microscopic layer of gold to reflect infrared light.", "NASA"],
      ["ISRO's low-cost engineering philosophy has made it one of the most cost-effective space agencies on Earth.", "ISRO"]
    ],
    Mysteries: [
      ["Roughly 85% of all matter in the universe is invisible 'dark matter' that neither emits nor absorbs light.", "NASA / ESA"],
      ["Dark energy makes up about 68% of the cosmos and is accelerating the expansion of the universe.", "Nobel Prize 2011"],
      ["Fast Radio Bursts (FRBs) are millisecond-long radio flashes from distant galaxies—some repeating mysteriously.", "CHIME / NASA"],
      ["In 1977, the 'Wow! Signal'—a 72-second narrowband radio spike—was detected and never explained or repeated.", "Ohio State Radio Observatory"],
      ["Oumuamua was the first known interstellar object spotted tumbling through our Solar System in 2017.", "Pan-STARRS / NASA"],
      ["Scientists still don't know why the Sun's outer corona is millions of degrees hotter than its 5,500°C surface.", "NASA"],
      ["The 'Axis of Evil' refers to an unexpected alignment in the Cosmic Microwave Background radiation.", "ESA Planck"],
      ["Phosphine gas was controversially reported in Venus's clouds, sparking debate about exotic atmospheric chemistry.", "Nature Astronomy"],
      ["The Great Attractor is a mysterious gravitational anomaly pulling the Milky Way and nearby galaxies toward it.", "NASA"],
      ["Why is the universe made almost entirely of matter instead of equal amounts of matter and antimatter?", "CERN / NASA"],
      ["Planet Nine is a hypothesized unseen world far beyond Neptune that may be shepherding distant icy orbits.", "Caltech"],
      ["The Bootes Void is a spherical region 330 million light-years wide containing shockingly few galaxies.", "Astrophysics"],
      ["Tabby's Star's strange 22% brightness dips remain a classic puzzle of circumstellar dust dynamics.", "NASA Kepler"],
      ["Cosmic rays hit Earth's atmosphere with energies millions of times higher than anything CERN can produce.", "Pierre Auger Observatory"],
      ["Ball lightning is a rare, glowing atmospheric sphere reported for centuries that remains hard to reproduce in labs.", "Atmospheric Physics"],
      ["White holes are mathematical opposites of black holes that only eject matter, though none have ever been observed.", "General Relativity"],
      ["The Hubble Tension: two precision methods of measuring the universe's expansion rate disagree.", "NASA Hubble / JWST"],
      ["Seasonal methane spikes on Mars appear and vanish without a definitive geological or biological source yet.", "NASA Curiosity"],
      ["K2-18b showed hints of atmospheric molecules that raised debates over whether it is a Hycean ocean world.", "NASA JWST"],
      ["Ultra-diffuse galaxies can be as wide as the Milky Way yet hold 1,000 times fewer stars.", "NASA Hubble"],
      ["Rogue planets drift through interstellar space without orbiting any star at all.", "NASA Roman / JWST"],
      ["The Cold Spot in the Cosmic Microwave Background is an unusually chilly region spanning billions of light-years.", "ESA Planck"],
      ["Some gamma-ray bursts last under two seconds, while ultra-long bursts can glow for hours.", "NASA Swift"],
      ["Magnetar giant flares can briefly ionize Earth's upper atmosphere from halfway across the galaxy.", "NASA"],
      ["Why do giant elliptical galaxies stop forming stars even when gas is still present?", "NASA Chandra"],
      ["Odd Radio Circles (ORCs) are mysterious million-light-year-wide radio rings surrounding distant galaxies.", "ASKAP / MeerKAT"],
      ["The Fermi Paradox asks: if the galaxy is billions of years old, where are all the other civilizations?", "Astrophysics"],
      ["Life on Earth appeared remarkably fast after oceans formed—raising the question of how common life is.", "NASA Astrobiology"],
      ["Saturn's rings are disappearing into the planet as 'ring rain' faster than once thought.", "NASA Cassini"],
      ["Uranus's magnetic field is wildly off-center and tilted 59 degrees from its spin axis.", "NASA Voyager 2"],
      ["Venus's upper clouds rotate around the planet in 4 days while the solid planet takes 243 days.", "ESA Venus Express"],
      ["Some asteroids, like Phaethon, sprout comet-like tails when heated near the Sun.", "NASA"],
      ["Dark matter halos may contain invisible 'subhalos' with no stars at all.", "Cosmology"],
      ["High-energy neutrinos detected under Antarctic ice come from unknown cosmic accelerators.", "IceCube Observatory"],
      ["The origin of Earth's water—whether from asteroids, comets, or internal minerals—is still actively debated.", "NASA"],
      ["A 'Big Rip' or 'Heat Death' are among the competing theories for the ultimate fate of the cosmos.", "Cosmology"],
      ["Some pulsars suddenly 'glitch', speeding up their rotation in milliseconds due to superfluid interiors.", "Radio Astronomy"],
      ["Interstellar comet 2I/Borisov carried carbon monoxide ice unlike most Solar System comets.", "NASA Hubble"],
      ["Scientists are investigating whether cosmic inflation happened faster than light in the first trillionth of a second.", "Cosmology"],
      ["Quantum fluctuations before inflation may have seeded every galaxy cluster we see today.", "ESA Planck"],
      ["Mysterious 'Little Red Dots' spotted by JWST in the early universe may be dust-shrouded baby quasars.", "NASA JWST"],
      ["Some exoplanets orbit perpendicular to their star's equator—or even backward.", "Exoplanet Archive"],
      ["Super-Earths are the most common planet type in the Milky Way, yet our Solar System has none.", "NASA Kepler"],
      ["Hot Jupiters orbit so close to their stars that their years last only a few Earth hours.", "NASA"],
      ["Tidally locked exoplanets may have a permanent scorching day side, frozen night side, and twilight life zone.", "NASA"],
      ["Lunar swirls like Reiner Gamma are bright magnetic anomalies on the Moon whose origin is still studied.", "NASA LRO"],
      ["Io's volcanic plumes erupt sulfur compounds without any plate tectonics.", "NASA Juno"],
      ["Some galaxies appear to contain almost no dark matter at all, challenging formation models.", "NASA Hubble"],
      ["The 'lithium problem' asks why ancient stars have less lithium than Big Bang models predict.", "Astrophysics"],
      ["Ultra-massive galaxies found by JWST very early in cosmic history challenge how fast galaxies can assemble.", "NASA JWST"],
      ["Antimatter lightning flashes inside Earth's thunderstorms were discovered by space telescopes.", "NASA Fermi"],
      ["Sprites and blue jets are eerie electrical discharges shooting upward from thunderclouds toward space.", "ISS / ESA"],
      ["Earth's magnetic poles wander and have completely flipped hundreds of times over geological history.", "NASA"],
      ["Some comets brighten dramatically without warning—like Comet 17P/Holmes swelling larger than the Sun in 2007.", "Astronomy"],
      ["The Kuiper Cliff shows an abrupt drop-off in icy objects beyond 50 astronomical units from the Sun.", "NASA"],
      ["Deep-sea hydrothermal vents show life can thrive without sunlight—inspiring searches on Europa and Enceladus.", "NASA Astrobiology"],
      ["Time crystals and quantum gravity remain frontiers linking the smallest particles to the largest black holes.", "Physics"],
      ["Only about 5% of the universe is ordinary atomic matter like stars, planets, and us.", "NASA / ESA"],
      ["Every direction we look in the sky, galaxies are receding—meaning space itself has no center.", "Cosmology"],
      ["The observable universe spans 93 billion light-years across, yet the full universe may be infinite.", "Astrophysics"]
    ]
  };

  // Build exact 365-item array interleaving all 6 categories evenly
  const categories = ["Planets", "Moon", "Black Holes", "Stars", "ISRO/NASA", "Mysteries"];
  const allFacts = [];
  let round = 0;
  while (allFacts.length < 365) {
    let addedInRound = false;
    for (const cat of categories) {
      const list = CATEGORY_SEEDS[cat];
      if (round < list.length && allFacts.length < 365) {
        const [fact, source] = list[round];
        allFacts.push({
          id: `fact-${allFacts.length + 1}`,
          dayNumber: allFacts.length + 1,
          category: cat,
          fact,
          source
        });
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
    round += 1;
  }

  const SEEN_KEY = "cosmo_seen_facts_v1";
  const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

  function getDayOfYearIndex(date = new Date()) {
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = date - start;
    const oneDay = 1000 * 60 * 60 * 24;
    const dayOfYear = Math.floor(diff / oneDay); // 1..366
    return (dayOfYear - 1) % allFacts.length;
  }

  function getSeenFactsMap() {
    try {
      const raw = localStorage.getItem(SEEN_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      const now = Date.now();
      const pruned = {};
      for (const [id, ts] of Object.entries(parsed)) {
        if (typeof ts === "number" && now - ts < THIRTY_DAYS_MS) {
          pruned[id] = ts;
        }
      }
      localStorage.setItem(SEEN_KEY, JSON.stringify(pruned));
      return pruned;
    } catch {
      return {};
    }
  }

  function markFactSeen(factId) {
    const map = getSeenFactsMap();
    map[factId] = Date.now();
    try {
      localStorage.setItem(SEEN_KEY, JSON.stringify(map));
    } catch {
      // Ignore storage errors
    }
  }

  function getTodayFact(categoryFilter = "All", skipOffset = 0) {
    const seen = getSeenFactsMap();
    const baseIdx = (getDayOfYearIndex() + skipOffset) % allFacts.length;

    const pool = categoryFilter === "All"
      ? allFacts
      : allFacts.filter((f) => f.category === categoryFilter);

    if (pool.length === 0) return allFacts[baseIdx];

    // Start from today's day-of-year position in the pool
    const startPos = categoryFilter === "All" ? baseIdx : baseIdx % pool.length;
    for (let i = 0; i < pool.length; i += 1) {
      const candidate = pool[(startPos + i) % pool.length];
      if (!seen[candidate.id]) {
        return candidate;
      }
    }

    // If all facts in this category were marked seen in last 30 days, return today's slot
    return pool[startPos];
  }

  function getTomorrowPreviewFact() {
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
    const idx = getDayOfYearIndex(tomorrow);
    return allFacts[idx];
  }

  window.COSMO_FACTS_ENGINE = {
    CATEGORIES: ["All", ...categories],
    ALL_FACTS: allFacts,
    getDayOfYearIndex,
    getSeenFactsMap,
    markFactSeen,
    getTodayFact,
    getTomorrowPreviewFact
  };
})();
