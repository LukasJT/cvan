/* =========================================================================
   CVAN — astronomy core. All client-side, no external deps.
   References (see src/components/Sources.jsx for full citations):
   - Meeus, Astronomical Algorithms, 2nd ed., 1998
   - NOAA SPA solar position algorithm
   - Krisciunas & Schaefer 1991 (PASP 103, 1033) — moon sky brightness
   - IGRF-13 dipole approximation for geomagnetic coords
   - NOAA SWPC Kp/auroral oval model (KP_VIEW_LAT)
   - Bortle 2001 — Bortle dark-sky scale class definitions (BORTLE table)
   ========================================================================= */
export const DEG = Math.PI / 180;
export const RAD = 180 / Math.PI;
export const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

export function toJulian(date) {
  return date.getTime() / 86400000 + 2440587.5;
}
export function julianCentury(jd) {
  return (jd - 2451545.0) / 36525;
}
export function gmst(jd) {
  const T = julianCentury(jd);
  let g =
    280.46061837 +
    360.98564736629 * (jd - 2451545.0) +
    0.000387933 * T * T -
    (T * T * T) / 38710000;
  g = ((g % 360) + 360) % 360;
  return g;
}
export function lst(jd, lonDeg) {
  return ((gmst(jd) + lonDeg) % 360 + 360) % 360;
}

export function sunPosition(jd) {
  const n = jd - 2451545.0;
  const L = ((280.460 + 0.9856474 * n) % 360 + 360) % 360;
  const g = (((357.528 + 0.9856003 * n) % 360 + 360) % 360) * DEG;
  const lambda = (L + 1.915 * Math.sin(g) + 0.020 * Math.sin(2 * g)) * DEG;
  const eps = (23.439 - 0.0000004 * n) * DEG;
  const ra = Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda));
  const dec = Math.asin(Math.sin(eps) * Math.sin(lambda));
  return { ra: ra * RAD, dec: dec * RAD, lambda: lambda * RAD };
}

export function moonPosition(jd) {
  const Lp = (218.316 + 13.176396 * (jd - 2451545.0)) * DEG;
  const M = (134.963 + 13.064993 * (jd - 2451545.0)) * DEG;
  const F = (93.272 + 13.229350 * (jd - 2451545.0)) * DEG;
  const lambda = Lp + 6.289 * DEG * Math.sin(M);
  const beta = 5.128 * DEG * Math.sin(F);
  const dist = 385001 - 20905 * Math.cos(M);
  const eps = 23.439 * DEG;
  const ra = Math.atan2(
    Math.sin(lambda) * Math.cos(eps) - Math.tan(beta) * Math.sin(eps),
    Math.cos(lambda)
  );
  const dec = Math.asin(
    Math.sin(beta) * Math.cos(eps) + Math.cos(beta) * Math.sin(eps) * Math.sin(lambda)
  );
  return { ra: ra * RAD, dec: dec * RAD, dist };
}

export function equatorialToHorizontal(raDeg, decDeg, lstDeg, latDeg) {
  const ha = ((lstDeg - raDeg) % 360 + 360) % 360;
  const haR = ha * DEG;
  const decR = decDeg * DEG;
  const latR = latDeg * DEG;
  const alt = Math.asin(
    Math.sin(decR) * Math.sin(latR) + Math.cos(decR) * Math.cos(latR) * Math.cos(haR)
  );
  const az = Math.atan2(
    -Math.sin(haR),
    Math.tan(decR) * Math.cos(latR) - Math.sin(latR) * Math.cos(haR)
  );
  return { alt: alt * RAD, az: ((az * RAD) + 360) % 360 };
}

export function moonPhase(jd) {
  const sun = sunPosition(jd);
  const moon = moonPosition(jd);
  const sR = sun.ra * DEG, sD = sun.dec * DEG;
  const mR = moon.ra * DEG, mD = moon.dec * DEG;
  const cosElong = Math.sin(sD) * Math.sin(mD) + Math.cos(sD) * Math.cos(mD) * Math.cos(sR - mR);
  const elong = Math.acos(clamp(cosElong, -1, 1));
  const phase = (1 - Math.cos(elong)) / 2;
  const synodic = 29.530588;
  const refNew = 2451550.1; // Jan 6 2000 new moon (Meeus §49)
  const age = ((jd - refNew) % synodic + synodic) % synodic;
  return { illumination: phase, ageDays: age, phaseFraction: age / synodic };
}

export function moonPhaseName(frac) {
  if (frac < 0.03 || frac > 0.97) return "New Moon";
  if (frac < 0.22) return "Waxing Crescent";
  if (frac < 0.28) return "First Quarter";
  if (frac < 0.47) return "Waxing Gibbous";
  if (frac < 0.53) return "Full Moon";
  if (frac < 0.72) return "Waning Gibbous";
  if (frac < 0.78) return "Last Quarter";
  return "Waning Crescent";
}

export function findEvents(date, lat, lon, bodyFn, h0Deg = -0.833) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const events = { rise: null, set: null, transit: null, maxAlt: -90 };
  let prevAlt = null;
  let prevT = null;
  for (let m = -360; m <= 1800; m += 5) {
    const t = new Date(start.getTime() + m * 60000);
    const jd = toJulian(t);
    const eq = bodyFn(jd);
    const sidereal = lst(jd, lon);
    const { alt } = equatorialToHorizontal(eq.ra, eq.dec, sidereal, lat);
    if (alt > events.maxAlt) {
      events.maxAlt = alt;
      events.transit = t;
    }
    if (prevAlt !== null) {
      if (prevAlt < h0Deg && alt >= h0Deg && !events.rise) {
        events.rise = new Date(prevT.getTime() + ((h0Deg - prevAlt) / (alt - prevAlt)) * (t - prevT));
      }
      if (prevAlt > h0Deg && alt <= h0Deg && events.rise && !events.set) {
        events.set = new Date(prevT.getTime() + ((prevAlt - h0Deg) / (prevAlt - alt)) * (t - prevT));
      }
    }
    prevAlt = alt;
    prevT = t;
  }
  return events;
}

export function twilightClass(sunAlt) {
  if (sunAlt > -0.833) return { name: "Daylight", code: "day" };
  if (sunAlt > -6) return { name: "Civil Twilight", code: "civil" };
  if (sunAlt > -12) return { name: "Nautical Twilight", code: "nautical" };
  if (sunAlt > -18) return { name: "Astronomical Twilight", code: "astro" };
  return { name: "Astronomical Night", code: "night" };
}

/* Krisciunas–Schaefer (1991) moon sky brightness, simplified.
   Returns delta-V (mag/arcsec²) sky brightening at zenith. Threshold for
   "negligible moonlight" is delta-V < ~0.1 mag, which corresponds to the
   moon being below roughly −5° altitude (refraction-corrected). */
export const MOON_NEGLIGIBLE_ALT_DEG = -5;

export function moonSkyBrightness(moonAltDeg, phaseAngleDeg) {
  if (moonAltDeg <= MOON_NEGLIGIBLE_ALT_DEG) return 0;
  const phaseFactor = Math.pow(10, -0.4 * (0.026 * Math.abs(phaseAngleDeg) + 4e-9 * Math.pow(phaseAngleDeg, 4)));
  const altFactor = Math.sin(Math.max(0, moonAltDeg) * DEG);
  return 3.0 * phaseFactor * altFactor;
}

export const BORTLE = [
  { c: 1, name: "Excellent dark-sky site", sqm: "21.7–22.0", sqmMin: 21.7, sqmMax: 22.0, mw: "Milky Way casts visible shadows; M33 obvious to the naked eye.", color: "#0a1a3e" },
  { c: 2, name: "Typical truly dark site", sqm: "21.5–21.7", sqmMin: 21.5, sqmMax: 21.7, mw: "Milky Way highly structured; zodiacal light obvious.", color: "#11244d" },
  { c: 3, name: "Rural sky", sqm: "21.3–21.5", sqmMin: 21.3, sqmMax: 21.5, mw: "Milky Way appears complex; some light domes on horizon.", color: "#1a325c" },
  { c: 4, name: "Rural/suburban transition", sqm: "20.4–21.3", sqmMin: 20.4, sqmMax: 21.3, mw: "Milky Way shows structure overhead; washed out near horizon.", color: "#284b6b" },
  { c: 5, name: "Suburban sky", sqm: "19.1–20.4", sqmMin: 19.1, sqmMax: 20.4, mw: "Milky Way very weak or invisible near horizon; only overhead.", color: "#3b6072" },
  { c: 6, name: "Bright suburban", sqm: "18.4–19.1", sqmMin: 18.4, sqmMax: 19.1, mw: "Milky Way invisible or barely seen near zenith.", color: "#5b6b6f" },
  { c: 7, name: "Suburban/urban transition", sqm: "18.0–18.4", sqmMin: 18.0, sqmMax: 18.4, mw: "Milky Way invisible. Sky has grayish-orange glow.", color: "#7a6a5d" },
  { c: 8, name: "City sky", sqm: "<18.0", sqmMin: 17.0, sqmMax: 18.0, mw: "Milky Way invisible. Only bright Messier objects visible.", color: "#8e6749" },
  { c: 9, name: "Inner-city sky", sqm: "<17.0", sqmMin: 0, sqmMax: 17.0, mw: "Milky Way invisible. Only Moon, planets, brightest stars.", color: "#a0623a" },
];

/* NOAA SWPC: equatorward extent of auroral oval vs Kp (geomagnetic latitude). */
export const KP_VIEW_LAT = {
  0: 67, 1: 66, 2: 65, 3: 63, 4: 60, 5: 56, 6: 54, 7: 52, 8: 50, 9: 48,
};

export const CONSTELLATIONS = [
  { name: "Orion", ra: 82.5, dec: -1.2, season: "winter", brightStars: "Betelgeuse, Rigel" },
  { name: "Ursa Major", ra: 165, dec: 56, season: "spring", brightStars: "Dubhe, Merak (Big Dipper)" },
  { name: "Cassiopeia", ra: 15, dec: 60, season: "autumn", brightStars: "Schedar, Caph" },
  { name: "Cygnus", ra: 305, dec: 40, season: "summer", brightStars: "Deneb (Summer Triangle)" },
  { name: "Lyra", ra: 285, dec: 38, season: "summer", brightStars: "Vega" },
  { name: "Scorpius", ra: 245, dec: -26, season: "summer", brightStars: "Antares" },
  { name: "Sagittarius", ra: 285, dec: -25, season: "summer", brightStars: "Galactic Core direction" },
  { name: "Leo", ra: 152, dec: 12, season: "spring", brightStars: "Regulus, Denebola" },
  { name: "Taurus", ra: 68, dec: 17, season: "winter", brightStars: "Aldebaran, Pleiades" },
  { name: "Gemini", ra: 113, dec: 23, season: "winter", brightStars: "Castor, Pollux" },
  { name: "Canis Major", ra: 105, dec: -22, season: "winter", brightStars: "Sirius (brightest star)" },
  { name: "Auriga", ra: 90, dec: 42, season: "winter", brightStars: "Capella" },
  { name: "Boötes", ra: 215, dec: 30, season: "spring", brightStars: "Arcturus" },
  { name: "Andromeda", ra: 10, dec: 38, season: "autumn", brightStars: "M31 Andromeda Galaxy" },
  { name: "Perseus", ra: 50, dec: 42, season: "autumn", brightStars: "Algol, Mirfak" },
  { name: "Pegasus", ra: 345, dec: 20, season: "autumn", brightStars: "Great Square" },
  { name: "Aquila", ra: 297, dec: 9, season: "summer", brightStars: "Altair (Summer Triangle)" },
  { name: "Crux", ra: 187, dec: -60, season: "southern sky", brightStars: "Acrux, Gacrux" },
  { name: "Draco", ra: 270, dec: 65, season: "circumpolar (N)", brightStars: "Thuban, Eltanin" },
];

export const GALACTIC_CORE = { ra: 266.4, dec: -29.0 };

/* Convert galactic coordinates (l, b in degrees) to equatorial (RA, Dec).
   Uses the standard J2000 galactic→equatorial rotation matrix (transpose
   of the equatorial→galactic matrix in the Hipparcos catalog). Verified
   against Sgr A* (l=0, b=0) → (RA ≈ 266.4°, Dec ≈ −28.94°). */
export function galacticToEquatorial(lDeg, bDeg) {
  const l = lDeg * DEG;
  const b = bDeg * DEG;
  const xg = Math.cos(b) * Math.cos(l);
  const yg = Math.cos(b) * Math.sin(l);
  const zg = Math.sin(b);
  const xe = -0.054876 * xg + 0.494109 * yg - 0.867666 * zg;
  const ye = -0.873437 * xg - 0.444830 * yg - 0.198076 * zg;
  const ze = -0.483835 * xg + 0.746982 * yg + 0.455984 * zg;
  let ra = Math.atan2(ye, xe) * RAD;
  if (ra < 0) ra += 360;
  return { ra, dec: Math.asin(clamp(ze, -1, 1)) * RAD };
}

/* Two points straddling the Galactic Core along galactic longitude. They
   define a small chord on the Milky Way band whose endpoints, projected
   into the observer's horizontal frame, give the local tilt of the
   band at the core — used by the altitude chart to draw angled tick
   marks (à la Travis Hance's milky-way-planner). */
export const MILKY_WAY_BAND_TANGENT = {
  before: galacticToEquatorial(-15, 0),
  after:  galacticToEquatorial(+15, 0),
};

/* Pre-sampled equatorial positions along the bright Milky Way band, b=0,
   from the Norma area (l=-60°) through the bulge (l=0°) and on through
   Cygnus to Cassiopeia (l=+120°). Used to measure how much of the band
   is actually above the horizon at any given moment, so chart ticks can
   be scaled to the visible arc instead of always drawing full-length. */
export const MILKY_WAY_BRIGHT_BAND = (() => {
  const out = [];
  for (let l = -60; l <= 120; l += 5) {
    out.push({ l, ...galacticToEquatorial(l, 0) });
  }
  return out;
})();
export const MILKY_WAY_BRIGHT_BAND_SPAN = 180; // degrees of l covered above

/* IGRF-13 geomagnetic north pole, epoch 2025 (NCEI). Drifts ~10 km/yr;
   the dipole approximation is good to ~3° magnetic latitude — adequate
   for aurora visibility, where the equatorward boundary shifts ~3° per Kp. */
export const GEOMAG_POLE = { lat: 80.65, lon: -72.68 };

export function geomagneticLatitude(latDeg, lonDeg) {
  const lat = latDeg * DEG;
  const lon = lonDeg * DEG;
  const pLat = GEOMAG_POLE.lat * DEG;
  const pLon = GEOMAG_POLE.lon * DEG;
  const sinMagLat =
    Math.sin(lat) * Math.sin(pLat) +
    Math.cos(lat) * Math.cos(pLat) * Math.cos(lon - pLon);
  return Math.asin(clamp(sinMagLat, -1, 1)) * RAD;
}

/* Convert (geomag lat, geomag lon) → (geographic lat, geographic lon).
   Inverse of geomagneticLatitude using the dipole spherical rotation. */
export function geomagneticToGeographic(magLatDeg, magLonDeg) {
  const mLat = magLatDeg * DEG;
  const mLon = magLonDeg * DEG;
  const pLat = GEOMAG_POLE.lat * DEG;
  const pLon = GEOMAG_POLE.lon * DEG;
  // Treat the geomagnetic pole as the "north pole" of a rotated sphere.
  const sinLat =
    Math.sin(mLat) * Math.sin(pLat) +
    Math.cos(mLat) * Math.cos(pLat) * Math.cos(mLon);
  const lat = Math.asin(clamp(sinLat, -1, 1));
  const y = Math.cos(mLat) * Math.sin(mLon);
  const x = Math.sin(mLat) * Math.cos(pLat) - Math.cos(mLat) * Math.sin(pLat) * Math.cos(mLon);
  const lonOffset = Math.atan2(y, x);
  let lon = pLon + lonOffset;
  lon = ((lon * RAD + 540) % 360) - 180;
  return { lat: lat * RAD, lon };
}

/* Geographic → geomagnetic (full rotation: returns both lat and lon). The
   inverse of geomagneticToGeographic; built by transposing the same dipole
   rotation matrix. Used to compute Magnetic Local Time of a point. */
export function geographicToGeomagnetic(latDeg, lonDeg) {
  const lat = latDeg * DEG;
  const lon = lonDeg * DEG;
  const pLat = GEOMAG_POLE.lat * DEG;
  const pLon = GEOMAG_POLE.lon * DEG;
  const gx = Math.cos(lat) * Math.cos(lon);
  const gy = Math.cos(lat) * Math.sin(lon);
  const gz = Math.sin(lat);
  const A = -Math.sin(pLat) * Math.cos(pLon) * gx
            - Math.sin(pLat) * Math.sin(pLon) * gy
            + Math.cos(pLat) * gz;
  const B = -Math.sin(pLon) * gx + Math.cos(pLon) * gy;
  const C =  Math.cos(pLat) * Math.cos(pLon) * gx
            + Math.cos(pLat) * Math.sin(pLon) * gy
            + Math.sin(pLat) * gz;
  const mLat = Math.asin(clamp(C, -1, 1)) * RAD;
  const mLon = Math.atan2(B, A) * RAD;
  return { lat: mLat, lon: ((mLon + 540) % 360) - 180 };
}

/* Subsolar geographic point at date — the point on Earth where the sun is
   directly overhead. lat = solar declination; lon = -GHA_sun. */
export function subsolarPoint(date) {
  const jd = toJulian(date);
  const sun = sunPosition(jd);
  const gha = ((gmst(jd) - sun.ra) % 360 + 360) % 360;
  const lon = ((-gha + 540) % 360) - 180;
  return { lat: sun.dec, lon };
}

/* Auroral oval rings for a given Kp and instant. The oval is asymmetric in
   Magnetic Local Time: dipped equatorward at magnetic midnight, narrower
   at noon. Returns equatorward + poleward boundaries for both hemispheres
   as arrays of { lat, lon, day } where `day` is true on the sunlit side
   (aurora invisible). Resolution is one sample per 5° MLT. */
export function auroralOvalRings(kp, date) {
  // Linear interpolation between integer Kp thresholds — the oval glides
  // smoothly as Kp ticks fractionally instead of jumping at each integer.
  const kpClamped = clamp(kp, 0, 9);
  const k0 = Math.floor(kpClamped);
  const k1 = Math.min(9, k0 + 1);
  const f = kpClamped - k0;
  const baseEq = (KP_VIEW_LAT[k0] ?? 50) * (1 - f) + (KP_VIEW_LAT[k1] ?? 50) * f;
  const sub = subsolarPoint(date);
  const subMag = geographicToGeomagnetic(sub.lat, sub.lon);

  // Midnight-dip asymmetry: tuned so the nightside equatorward edge lands
  // within ~1° of NOAA's published Kp→viewing-latitude table across Kp 0–9.
  // The previous 3° dip was overdoing it at moderate-high Kp.
  const NIGHT_DIP_DEG = 1.5;
  const WIDTH_BASE_DEG = 5;          // band width at noon
  const WIDTH_NIGHT_BONUS_DEG = 2.0; // extra width at midnight (was 3)

  const samples = [];
  // MLT from 0 (magnetic midnight) to 24 in 5° magnetic-longitude steps
  for (let dLon = -180; dLon <= 180; dLon += 5) {
    // dLon is offset from subsolar magnetic longitude; magnetic noon is dLon=0,
    // magnetic midnight is dLon=±180. MLT = 12 + dLon/15 (mod 24).
    const mLon = ((subMag.lon + dLon + 540) % 360) - 180;
    // Asymmetry term: 0 at noon (dLon=0), 1 at midnight (|dLon|=180).
    const a = (1 - Math.cos(dLon * DEG)) / 2;
    const eqLat = baseEq - NIGHT_DIP_DEG * a;
    const poleLat = eqLat + WIDTH_BASE_DEG + WIDTH_NIGHT_BONUS_DEG * a;
    samples.push({ mLon, eqLat, poleLat, midnightFraction: a });
  }

  const toGeo = (mLat, mLon) => geomagneticToGeographic(mLat, mLon);
  // Day flag = subsolar angular distance < 90°
  const dayFlag = (lat, lon) => {
    const cosArc = Math.sin(lat * DEG) * Math.sin(sub.lat * DEG)
                 + Math.cos(lat * DEG) * Math.cos(sub.lat * DEG) * Math.cos((lon - sub.lon) * DEG);
    return cosArc > 0;
  };

  const build = (signLat) => {
    const eq = [], pole = [];
    for (const s of samples) {
      const e = toGeo(signLat * s.eqLat, s.mLon);
      const p = toGeo(signLat * s.poleLat, s.mLon);
      eq.push({ lat: e.lat, lon: e.lon, day: dayFlag(e.lat, e.lon) });
      pole.push({ lat: p.lat, lon: p.lon, day: dayFlag(p.lat, p.lon) });
    }
    return { eq, pole };
  };

  return {
    north: build(+1),
    south: build(-1),
    subsolar: sub,
    kp,
    baseEq,
  };
}

/* Open-Meteo returns hourly timestamps as "YYYY-MM-DDTHH:MM" with no TZ marker;
   they represent the LOCATION's local wall-clock (when fetched with timezone=auto).
   Parse them as a UTC instant by reversing the location's UTC offset. */
export function parseLocationTime(ts, utcOffsetSec) {
  const [datePart, timePart] = ts.split("T");
  const [y, mo, d] = datePart.split("-").map(Number);
  const [h, mi] = (timePart || "00:00").split(":").map(Number);
  return Date.UTC(y, mo - 1, d, h, mi || 0, 0) - (utcOffsetSec || 0) * 1000;
}

/* Compute the full sky snapshot used everywhere in the app for a given
   instant and observer. Mirrors the inline computation in CVAN.jsx so any
   tab can preview a future moment without going through the app-level
   `now` state. */
export function computeSky(date, coords) {
  const jd = toJulian(date);
  const sun = sunPosition(jd);
  const moon = moonPosition(jd);
  const sidereal = lst(jd, coords.lon);
  const sunHz = equatorialToHorizontal(sun.ra, sun.dec, sidereal, coords.lat);
  const moonHz = equatorialToHorizontal(moon.ra, moon.dec, sidereal, coords.lat);
  const coreHz = equatorialToHorizontal(GALACTIC_CORE.ra, GALACTIC_CORE.dec, sidereal, coords.lat);
  const phase = moonPhase(jd);
  const phaseAngle = Math.acos(2 * phase.illumination - 1) * RAD;
  const moonBrightness = moonSkyBrightness(moonHz.alt, phaseAngle);
  const tw = twilightClass(sunHz.alt);
  return { jd, sun, moon, sunHz, moonHz, coreHz, phase, phaseAngle, moonBrightness, tw };
}

/* Hourly cloud-cover lookup from Open-Meteo response. Returns the
   nearest-hour cloud_cover percentage if within 90 min of the target,
   else null (out of forecast range). */
export function cloudCoverAt(weather, targetMs) {
  if (!weather?.hourly?.time || !weather.hourly.cloud_cover) return null;
  const tz = weather.utc_offset_seconds ?? 0;
  let bestIdx = -1, bestDelta = Infinity;
  for (let i = 0; i < weather.hourly.time.length; i++) {
    const t = parseLocationTime(weather.hourly.time[i], tz);
    const d = Math.abs(t - targetMs);
    if (d < bestDelta) { bestDelta = d; bestIdx = i; }
  }
  if (bestIdx < 0 || bestDelta > 90 * 60 * 1000) return null;
  return weather.hourly.cloud_cover[bestIdx];
}

/* Latest-on-or-before Kp lookup from the SWPC 3-day forecast. Each
   forecast entry covers a 3-hour bucket. Returns null if the target is
   before the first bucket or after the last; the caller can fall back. */
export function kpAt(kpForecast, targetMs) {
  if (!Array.isArray(kpForecast) || !kpForecast.length) return null;
  if (targetMs < kpForecast[0].time.getTime()) return null;
  if (targetMs > kpForecast[kpForecast.length - 1].time.getTime() + 3 * 3600000) return null;
  let bucket = kpForecast[0];
  for (const f of kpForecast) {
    if (f.time.getTime() <= targetMs) bucket = f;
    else break;
  }
  return bucket;
}

/* Construct a Date for "wall-clock at location" given an anchor instant. */
export function dateAtLocationWallClock(anchor, utcOffsetSec, hh, mm = 0) {
  const offsetMs = (utcOffsetSec || 0) * 1000;
  const locAnchor = new Date(anchor.getTime() + offsetMs);
  const yy = locAnchor.getUTCFullYear();
  const mo = locAnchor.getUTCMonth();
  const dd = locAnchor.getUTCDate();
  return new Date(Date.UTC(yy, mo, dd, hh, mm, 0) - offsetMs);
}

export const fmtTime = (d) => {
  if (!d) return "—";
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

/* NOAA SWPC's time_tag strings are UTC but the format ("YYYY-MM-DD HH:MM:SS"
   with a space instead of T, no Z suffix) makes JavaScript's Date parser
   treat them as LOCAL by default. Parse explicitly as UTC. */
export function parseUtcTimeTag(s) {
  if (!s) return null;
  if (s instanceof Date) return s;
  // Accept both "YYYY-MM-DD HH:MM:SS" and "YYYY-MM-DDTHH:MM:SS"
  const m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2}):(\d{2})/);
  if (!m) {
    // Fall back to the native parser (handles strings with explicit Z / offset).
    const d = new Date(s);
    return isNaN(d.getTime()) ? null : d;
  }
  return new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]));
}

/* Short timezone abbreviation for a Date in the given zone (or browser
   default if zone omitted). Falls back to the GMT offset for browsers
   that don't return a name. */
export function tzAbbrev(d, zone) {
  if (!d) return "";
  try {
    const opts = { timeZoneName: "short" };
    if (zone) opts.timeZone = zone;
    const parts = new Intl.DateTimeFormat([], opts).formatToParts(d);
    const tz = parts.find(p => p.type === "timeZoneName");
    if (tz && tz.value) return tz.value;
  } catch {/* fall through */}
  if (zone) return zone;
  const offMin = -d.getTimezoneOffset();
  const sign = offMin >= 0 ? "+" : "-";
  const ah = Math.floor(Math.abs(offMin) / 60).toString().padStart(2, "0");
  const am = (Math.abs(offMin) % 60).toString().padStart(2, "0");
  return `UTC${sign}${ah}:${am}`;
}

/* Format a time honoring the user's display-tz preference. `displayTz`:
   "local" | "utc" | any IANA zone name like "America/New_York". */
export function fmtTimeTz(d, displayTz) {
  if (!d) return "—";
  if (displayTz === "utc") {
    return d.toLocaleTimeString([], {
      hour: "2-digit", minute: "2-digit", timeZone: "UTC", hour12: false,
    }) + " UTC";
  }
  if (displayTz && displayTz !== "local") {
    // Specific IANA zone
    try {
      const time = d.toLocaleTimeString([], {
        hour: "2-digit", minute: "2-digit", timeZone: displayTz,
      });
      return time + " " + tzAbbrev(d, displayTz);
    } catch {/* invalid zone — fall through to local */}
  }
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + " " + tzAbbrev(d);
}

/* All IANA zones the runtime supports, or a curated fallback list for
   browsers that don't expose Intl.supportedValuesOf. */
export function listTimeZones() {
  try {
    if (typeof Intl.supportedValuesOf === "function") {
      return Intl.supportedValuesOf("timeZone");
    }
  } catch {/* fall through */}
  return [
    "UTC",
    "America/Anchorage", "America/Chicago", "America/Denver", "America/Halifax",
    "America/Los_Angeles", "America/Mexico_City", "America/New_York", "America/Phoenix",
    "America/Sao_Paulo", "America/St_Johns", "America/Toronto", "America/Vancouver",
    "Asia/Dubai", "Asia/Hong_Kong", "Asia/Kolkata", "Asia/Seoul", "Asia/Shanghai",
    "Asia/Singapore", "Asia/Tokyo",
    "Australia/Brisbane", "Australia/Sydney",
    "Europe/Amsterdam", "Europe/Athens", "Europe/Berlin", "Europe/Dublin",
    "Europe/Istanbul", "Europe/Lisbon", "Europe/London", "Europe/Madrid",
    "Europe/Moscow", "Europe/Oslo", "Europe/Paris", "Europe/Rome", "Europe/Stockholm",
    "Europe/Vienna", "Europe/Warsaw", "Europe/Zurich",
    "Pacific/Auckland", "Pacific/Honolulu",
  ];
}
export const fmtDeg = (n, p = 1) => `${n.toFixed(p)}°`;

export function azimuthName(az) {
  const dirs = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
  return dirs[Math.round(az / 22.5) % 16];
}

/* Compute a 36-hour altitude curve (sun, moon, MW core) at half-hour steps.
   `start` defaults to noon of `anchor` (so the night is centered in the
   window). Each sample also carries the MW band's local tilt at the
   core: `coreAz` plus the (alt, az) of two points straddling the core
   along the band — combined, those let the chart draw a small angled
   tick mark at each time showing how the Milky Way is tilted in the
   sky at that moment. */
export function altitudeCurve(anchor, lat, lon) {
  const start = new Date(anchor);
  start.setHours(12, 0, 0, 0);
  const samples = [];
  for (let h = 0; h <= 36; h += 0.5) {
    const t = new Date(start.getTime() + h * 3600000);
    const jd = toJulian(t);
    const sun = sunPosition(jd);
    const moon = moonPosition(jd);
    const sidereal = lst(jd, lon);
    const sunHz = equatorialToHorizontal(sun.ra, sun.dec, sidereal, lat);
    const moonHz = equatorialToHorizontal(moon.ra, moon.dec, sidereal, lat);
    const coreHz = equatorialToHorizontal(GALACTIC_CORE.ra, GALACTIC_CORE.dec, sidereal, lat);
    const bBefore = MILKY_WAY_BAND_TANGENT.before;
    const bAfter  = MILKY_WAY_BAND_TANGENT.after;
    const tangBefore = equatorialToHorizontal(bBefore.ra, bBefore.dec, sidereal, lat);
    const tangAfter  = equatorialToHorizontal(bAfter.ra,  bAfter.dec,  sidereal, lat);
    /* Walk the bright band starting at the core in both galactic-
       longitude directions; sum degrees of l where the band stays above
       the horizon. The first sample to drop below the horizon (in either
       direction) ends the contiguous visible arc through the core. This
       gives the angular extent of the bright Milky Way that's actually
       above your local horizon at this moment. */
    let arcForward = 0, arcBackward = 0;
    for (const p of MILKY_WAY_BRIGHT_BAND) {
      if (p.l <= 0) continue;
      const a = equatorialToHorizontal(p.ra, p.dec, sidereal, lat).alt;
      if (a < 0) break;
      arcForward = p.l;
    }
    for (let i = MILKY_WAY_BRIGHT_BAND.length - 1; i >= 0; i--) {
      const p = MILKY_WAY_BRIGHT_BAND[i];
      if (p.l >= 0) continue;
      const a = equatorialToHorizontal(p.ra, p.dec, sidereal, lat).alt;
      if (a < 0) break;
      arcBackward = -p.l;
    }
    const bandVisibleArc = coreHz.alt > 0 ? arcForward + arcBackward : 0;
    const phase = moonPhase(jd);
    const phaseAngle = Math.acos(2 * phase.illumination - 1) * RAD;
    samples.push({
      t, h,
      sunAlt: sunHz.alt,
      sunAz: sunHz.az,
      moonAlt: moonHz.alt,
      moonAz: moonHz.az,
      coreAlt: coreHz.alt,
      coreAz: coreHz.az,
      bandTangent: {
        beforeAlt: tangBefore.alt, beforeAz: tangBefore.az,
        afterAlt:  tangAfter.alt,  afterAz:  tangAfter.az,
      },
      bandVisibleArc,
      moonIllum: phase.illumination,
      moonBrightness: moonSkyBrightness(moonHz.alt, phaseAngle),
    });
  }
  return samples;
}

/* Compute a per-day "best window" from a 36h altitude curve.
   Returns { bestStart, bestEnd, peakCoreAlt, peakTime } for the window where
   sun < -18°, moon below the negligible threshold, core above 10°. */
export function bestNightWindow(curve) {
  if (!curve) return null;
  let bestStart = null, bestEnd = null, peakCoreAlt = -90, peakTime = null;
  let inWindow = false;
  for (const s of curve) {
    const ok = s.sunAlt < -18 && s.moonAlt < MOON_NEGLIGIBLE_ALT_DEG && s.coreAlt > 10;
    if (ok) {
      if (!inWindow) { bestStart = s.t; inWindow = true; }
      bestEnd = s.t;
      if (s.coreAlt > peakCoreAlt) { peakCoreAlt = s.coreAlt; peakTime = s.t; }
    } else if (inWindow) {
      inWindow = false;
    }
  }
  return bestStart ? { bestStart, bestEnd, peakCoreAlt, peakTime } : null;
}

/* Composite visibility score 0-100 — agrees with original heuristic but
   takes explicit cloud cover (or null) so callers can score forecast hours. */
export function compositeScore({ sky, cloud, bortle }) {
  let s = 100;
  if (sky.tw.code === "day") s -= 100;
  else if (sky.tw.code === "civil") s -= 50;
  else if (sky.tw.code === "nautical") s -= 25;
  else if (sky.tw.code === "astro") s -= 10;
  s -= (bortle - 1) * 7;
  s -= sky.moonBrightness * 8;
  if (cloud != null) s -= cloud * 0.4;
  return clamp(Math.round(s), 0, 100);
}

/* Predict the next time the Milky Way core will be observable within a
   given horizon (hours). Returns the first sample where conditions align. */
export function predictNextMilkyWayWindow(curve, bortle, hourHorizon = 12) {
  if (!curve || bortle >= 7) return null;
  const cutoff = new Date(curve[0].t.getTime() + hourHorizon * 3600000);
  for (const s of curve) {
    if (s.t > cutoff) break;
    if (
      s.sunAlt < -12 &&
      s.coreAlt > 10 &&
      s.moonAlt < MOON_NEGLIGIBLE_ALT_DEG
    ) {
      return { start: s.t, coreAlt: s.coreAlt };
    }
  }
  return null;
}
