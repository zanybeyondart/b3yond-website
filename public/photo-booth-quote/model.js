export const BOOTHS = [
  { id: 'mirror', name: 'Mirror Booth', description: 'A full-length interactive mirror for portraits and group photos.' },
  { id: 'classic', name: 'Display Stand', description: 'A freestanding photo booth with a 24, 27 or 32-inch screen.' },
];

const retiredKiosk = { id: 'grand', name: 'Touchscreen Kiosk', description: 'A large-format touchscreen for a more prominent event setup.' };
export const SCREEN_SIZES = [24, 27, 32];
export const VIDEO_SECONDS = [5, 10, 15];
export const VIDEO_RESOLUTIONS = ['720p', '1080p'];

export function getBooth(type) {
  return type === retiredKiosk.id ? retiredKiosk : BOOTHS.find(booth => booth.id === type);
}

export const EXPERIENCES = [
  { id: 'frame', name: 'Branded frame', description: 'A custom event frame around each guest photo.' },
  { id: 'aiPhoto', name: 'AI photo', description: 'A guest portrait transformed with an event-specific AI style.' },
  { id: 'aiVideo', name: 'AI video', description: 'A short AI-generated video featuring each guest.' },
];

export const ADDONS = [
  { id: 'queue', name: 'Collection screen & queue management', description: 'Guests can find their session on a second screen while the main booth serves the next group.' },
  { id: 'stanchions', name: 'Queue barriers', description: 'Stanchion posts and belts to guide the guest line.' },
  { id: 'props', name: 'Photo booth props', description: 'Add hats, novelty glasses and handheld signs for guests to use at the booth.' },
];

export const DELIVERY_OPTIONS = [
  { id: 'printer', name: 'On-site photo printer', description: 'Guests can collect physical prints of their still photos at the event.' },
  { id: 'qr', name: 'QR download', description: 'Guests scan a QR code to download their event photo or video.' },
  { id: 'email', name: 'Email delivery', description: 'Guests enter an email address to receive their event photo or video.' },
];

const optionalItems = [...ADDONS, ...DELIVERY_OPTIONS];
const digitalSetupIds = new Set(['qr', 'email']);

// Set an included item to 0. Leave an undecided rate null to keep its quotation pending.
export const RATE_CARD = {
  currency: 'AED',
  includedHours: 3,
  boothDay: { mirror: 1800, classic: 1400, grand: 2400 },
  displaySizePremiumDay: { 24: 0, 27: 100, 32: 200 },
  // A compact digital stand stays in place. Price each additional day only once.
  android24: { firstDay: 950, days2to7: 300, day8Plus: 225 },
  aiPhotoRate: 0.50,
  aiPhotoPrintRate: 1.50,
  customArtworkSetup: 350,
  customArtworkExtraPair: 250,
  videoRate10Seconds: { '720p': 6, '1080p': 12 },
  overtimeHour: 250,
  fullDay8: { mirror: 2800, classic: 2350, grand: 3400 },
  fullDay12: { mirror: 3400, classic: 2950, grand: 4000 },
  extendedDayHour: 150,
  repeatDayDiscount: 0.15,
  flexibleMultiplier: 1.25,
  autoQuoteDayLimit: 6000,
  videoUsageDayLimit: 3000,
  earlySetupHour: 100,
  addonDay: { queue: 500, stanchions: 150, printer: 350, props: 0 },
  displayPrinterDay: 200,
  deliverySetup: { qr: 100, email: 150 },
  promoterHour: 75,
  transportDay: { Ajman: 150, Sharjah: 175, Dubai: 200, 'Abu Dhabi': 500 },
};

export function createUnit(type, id = globalThis.crypto.randomUUID()) {
  return {
    id, type, experience: '', venue: '', startDate: '', endDate: '',
    startTime: '', endTime: '', earlySetup: false,
    reportTime: '', reportDayOffset: 0, addons: type === 'mirror' ? ['printer', 'email'] : [],
    screenSide: 'either', screenSize: 24, venueEmirate: '', longDayOffer: false,
    staffing: 'client', additionalStaff: 0, staffHoursPerDay: '',
    expectedGuests: '', aiMode: 'fixed', customArtwork: false, videoResolution: '720p', videoSeconds: 10,
  };
}

const DAY_MINUTES = 24 * 60;
const DAY_MS = DAY_MINUTES * 60 * 1000;

function normalizedVenue(venue) {
  if (typeof venue !== 'string') return '';
  return venue.normalize('NFKC').toLowerCase().replace(/['’]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

const emirateNames = [
  ['Ajman', / (?:ajman|عجمان) /],
  ['Sharjah', / (?:sharjah|الشارقة) /],
  ['Dubai', / (?:dubai|دبي) /],
  ['Abu Dhabi', / (?:abu dhabi|abudhabi|abu zabi|al ain|أبوظبي|أبو ظبي|ابوظبي|ابو ظبي|العين) /],
  ['Umm Al Quwain', / (?:umm al quwain|umm al qaiwain|umm al quwein|umm al qawain|uaq|أم القيوين|ام القيوين) /],
  ['Ras Al Khaimah', / (?:ras al khaimah?|ras al kheima?h?|rak|رأس الخيمة|راس الخيمة) /],
  ['Fujairah', / (?:fujairah|fujeirah|الفجيرة) /],
];

function inferEmirate(venue) {
  const name = ' ' + normalizedVenue(venue) + ' ';
  const matches = emirateNames.filter(([, pattern]) => pattern.test(name));
  return matches.length === 1 ? matches[0][0] : '';
}

// Retained for legacy callers. Transport is now assigned by individual emirate.
export function inferTravelZone(venue) {
  const emirate = inferEmirate(venue);
  if (!emirate) return '';
  return ['Ajman', 'Sharjah', 'Dubai'].includes(emirate) ? 'local' : 'regional';
}

export function transportInfo(unit, rates = RATE_CARD) {
  const mapEmirate = typeof unit.venueEmirate === 'string' ? unit.venueEmirate.trim() : '';
  const emirate = inferEmirate(mapEmirate || unit.venue);
  const rate = rates.transportDay?.[emirate];
  return { emirate, rate: validRate(rate) ? rate : null };
}

function dateValue(date) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const utc = Date.parse(date + 'T00:00:00Z');
  if (!Number.isFinite(utc) || new Date(utc).toISOString().slice(0, 10) !== date) return null;
  return utc;
}

function timeValue(time) {
  if (typeof time !== 'string' || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) return null;
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

function timeString(minutes) {
  const clock = (minutes + DAY_MINUTES) % DAY_MINUTES;
  const hour = String(Math.floor(clock / 60)).padStart(2, '0');
  return hour + ':' + String(clock % 60).padStart(2, '0');
}

function validOffset(offset) {
  return [0, '0', -1, '-1'].includes(offset);
}

export function scheduleInfo(unit) {
  const first = dateValue(unit.startDate);
  const last = dateValue(unit.endDate);
  const days = first !== null && last !== null && last >= first ? (last - first) / DAY_MS + 1 : null;
  const start = timeValue(unit.startTime);
  const end = timeValue(unit.endTime);
  const duration = start !== null && end !== null && start !== end
    ? (end - start + DAY_MINUTES) % DAY_MINUTES : null;
  const standard = start === null ? null : start - 120;
  let earlyHoursPerDay = 0;
  if (unit.earlySetup) {
    const report = timeValue(unit.reportTime);
    earlyHoursPerDay = null;
    if (report !== null && standard !== null && validOffset(unit.reportDayOffset)) {
      const extraMinutes = standard - (report + Number(unit.reportDayOffset) * DAY_MINUTES);
      if (extraMinutes > 0) earlyHoursPerDay = extraMinutes / 60;
    }
  }
  return {
    days,
    hoursPerDay: duration === null ? null : duration / 60,
    standardSetupTime: standard === null ? null : timeString(standard),
    standardSetupDayOffset: standard === null ? null : Math.floor(standard / DAY_MINUTES),
    earlyHoursPerDay,
  };
}

function blank(value) {
  return value == null || (typeof value === 'string' && value.trim() === '');
}

function positiveCount(value) {
  if (typeof value !== 'number' && typeof value !== 'string') return null;
  const count = Number(value);
  return Number.isSafeInteger(count) && count > 0 ? count : null;
}

export function generationInfo(unit, rates = RATE_CARD) {
  const ai = unit.experience === 'aiPhoto' || unit.experience === 'aiVideo';
  const mode = unit.aiMode ?? 'fixed';
  const expectedGuests = positiveCount(unit.expectedGuests);
  const addons = Array.isArray(unit.addons) ? unit.addons : [];
  const cycleSeconds = addons.includes('queue') ? 20 : 45;
  const photoWithPrint = unit.experience === 'aiPhoto' && addons.includes('printer');
  const { days, hoursPerDay } = scheduleInfo(unit);
  // Each daily session starts afresh. Partial cycles cannot carry into the next day.
  const sessionSeconds = hoursPerDay === null ? null : Math.round(hoursPerDay * 60) * 60;
  const capacityPerDay = sessionSeconds === null ? null : Math.floor(sessionSeconds / cycleSeconds);
  const capacity = days === null || capacityPerDay === null ? null : capacityPerDay * days;
  const allowance = expectedGuests === null ? null : Math.ceil(expectedGuests * rates.flexibleMultiplier);
  const quantity = !ai ? null : mode === 'fixed' ? expectedGuests :
    mode === 'unlimited' && capacity !== null && allowance !== null ? Math.min(capacity, allowance) : null;
  let unitPrice = null;
  if (unit.experience === 'aiPhoto') {
    const rate = photoWithPrint ? rates.aiPhotoPrintRate : rates.aiPhotoRate;
    if (validRate(rate)) unitPrice = rate;
  }
  if (unit.experience === 'aiVideo') {
    const resolution = unit.videoResolution ?? '720p';
    const seconds = Number(unit.videoSeconds ?? 15);
    const base = rates.videoRate10Seconds?.[resolution];
    if (VIDEO_RESOLUTIONS.includes(resolution) && VIDEO_SECONDS.includes(seconds) && validRate(base)) {
      unitPrice = money(base * seconds / 10);
    }
  }
  const amount = quantity === null || unitPrice === null ? null : money(quantity * unitPrice);
  const guestShortfall = expectedGuests === null || capacity === null ? null : Math.max(0, expectedGuests - capacity);
  // Attendance includes guests who may never use the booth. Capacity is advisory for both plans.
  const overCapacity = ai && guestShortfall > 0;
  return { mode, expectedGuests, cycleSeconds, capacityPerDay, capacity, quantity, unitPrice, amount, overCapacity, guestShortfall, photoWithPrint };
}

export function staffingInfo(unit, rates = RATE_CARD) {
  const { days, hoursPerDay: eventHours } = scheduleInfo(unit);
  const extra = unit.additionalStaff ?? 0;
  const people = (unit.staffing === 'b3yond' ? 1 : 0) + (Number.isInteger(extra) && extra >= 0 && extra <= 20 ? extra : 0);
  const rate = validRate(rates.promoterHour) ? rates.promoterHour : null;
  let hoursPerDay = eventHours;
  if (people && !blank(unit.staffHoursPerDay)) {
    const hours = Number(unit.staffHoursPerDay);
    const minutes = Math.round(hours * 60);
    const wholeMinutes = Number.isFinite(hours) && Math.abs(hours * 60 - minutes) < 1e-7;
    hoursPerDay = wholeMinutes && minutes > 0 && minutes < DAY_MINUTES &&
      (eventHours === null || minutes <= Math.round(eventHours * 60)) ? minutes / 60 : null;
  }
  const personHours = !people ? 0 : hoursPerDay === null || days === null ? null : Math.round(hoursPerDay * 60) * days * people / 60;
  const amount = personHours === null || rate === null ? null : money(personHours * rate);
  return { people, hoursPerDay, personHours, rate, amount };
}

export function validateUnit(unit) {
  const errors = {};
  const schedule = scheduleInfo(unit);
  if (!getBooth(unit.type)) errors.type = 'Choose a booth.';
  if (unit.type === 'classic' && unit.screenSize !== undefined && !SCREEN_SIZES.includes(unit.screenSize)) {
    errors.screenSize = 'Choose a 24, 27 or 32-inch screen.';
  }
  if (unit.staffing !== undefined && !['client', 'b3yond'].includes(unit.staffing)) {
    errors.staffing = 'Choose who will supply the on-site promoter.';
  }
  if (unit.additionalStaff !== undefined && (!Number.isInteger(unit.additionalStaff) || unit.additionalStaff < 0 || unit.additionalStaff > 20)) {
    errors.additionalStaff = 'Choose a whole number from 0 to 20.';
  }
  if (!EXPERIENCES.some(item => item.id === unit.experience)) errors.experience = 'Choose an experience.';
  const ai = unit.experience === 'aiPhoto' || unit.experience === 'aiVideo';
  if ((ai || !blank(unit.expectedGuests)) && positiveCount(unit.expectedGuests) === null) {
    errors.expectedGuests = 'Enter the number of guests as a positive whole number.';
  }
  if (ai) {
    const generation = generationInfo(unit);
    if (!['fixed', 'unlimited'].includes(generation.mode)) errors.aiMode = 'Choose a generation plan.';
    if (unit.experience === 'aiVideo') {
      if (!VIDEO_RESOLUTIONS.includes(unit.videoResolution ?? '720p')) errors.videoResolution = 'Choose 720p or 1080p.';
      if (!VIDEO_SECONDS.includes(Number(unit.videoSeconds ?? 15))) errors.videoSeconds = 'Choose a 5, 10 or 15-second video.';
    }
  }
  const staff = staffingInfo(unit);
  if (staff.people && !blank(unit.staffHoursPerDay) && staff.hoursPerDay === null) {
    errors.staffHoursPerDay = 'Enter at least one minute, up to the event duration each day.';
  }
  if (typeof unit.venue !== 'string' || !unit.venue.trim()) errors.venue = 'Enter the venue or event location.';
  if (dateValue(unit.startDate) === null) errors.startDate = 'Choose the first event date.';
  if (dateValue(unit.endDate) === null) errors.endDate = 'Choose the last event date.';
  else if (!errors.startDate && schedule.days === null) errors.endDate = 'Choose an end date on or after the start date.';
  if (timeValue(unit.startTime) === null) errors.startTime = 'Choose the daily start time.';
  if (timeValue(unit.endTime) === null) errors.endTime = 'Choose the daily end time.';
  else if (!errors.startTime && schedule.hoursPerDay === null) errors.endTime = 'Choose a different end time to specify the event duration.';
  if (unit.earlySetup) {
    if (!validOffset(unit.reportDayOffset)) errors.reportDayOffset = 'Choose the event day or the previous day.';
    if (timeValue(unit.reportTime) === null) errors.reportTime = 'Choose an earlier arrival time.';
    else if (!errors.startTime && !errors.reportDayOffset && schedule.earlyHoursPerDay === null) {
      errors.reportTime = 'Choose a reporting time earlier than the included setup time.';
    }
  }
  if (!Array.isArray(unit.addons) || unit.addons.some(id => !optionalItems.some(item => item.id === id))) {
    errors.addons = 'Choose an available add-on.';
  }
  if (unit.screenSide !== undefined && !['left', 'right', 'either'].includes(unit.screenSide)) {
    errors.screenSide = 'Choose a side for the collection screen.';
  }
  return errors;
}

function validRate(value) {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

// Quote Studio identifies the compact Android setup by size and output.
// Show its starting price before the customer chooses a photo experience.
export function usesAndroidHire(unit) {
  return unit.type === 'classic' && (unit.screenSize ?? 24) === 24 &&
    ['', 'frame', 'aiPhoto'].includes(unit.experience ?? '') &&
    !(Array.isArray(unit.addons) && unit.addons.includes('printer'));
}

function androidHire(days, rates) {
  const {firstDay, days2to7, day8Plus} = rates.android24 ?? RATE_CARD.android24;
  const lines = [line('24″ Android stand · first day and setup', days === null ? null : 1, firstDay, 'day')];
  if (days > 1) lines.push(line(days === 2 ? 'Stand hire · day 2' : 'Stand hire · days 2–' + Math.min(7, days), Math.min(6, days - 1), days2to7, 'day'));
  if (days > 7) lines.push(line('Stand hire · from day 8', days - 7, day8Plus, 'day'));
  const total = lines.some(item => item.amount === null) ? null : money(lines.reduce((sum, item) => sum + item.amount, 0));
  return {daily: lines[0].rate, discount: 0, total, lines};
}

export function hirePricing(unit, rates = RATE_CARD) {
  const {days, hoursPerDay} = scheduleInfo(unit);
  if (usesAndroidHire(unit)) return androidHire(days, rates);
  const base = boothHireRate(unit, rates);
  const premium = unit.type === 'classic' ? (rates.displaySizePremiumDay?.[unit.screenSize ?? 24] ?? 0) : 0;
  const cap8 = rates.fullDay8?.[unit.type];
  const cap12 = rates.fullDay12?.[unit.type];
  if (base === null || !validRate(cap8) || !validRate(cap12)) {
    return {daily:null, discount:null, total:null};
  }
  let daily;
  if (hoursPerDay === null) daily = base;
  else if (hoursPerDay <= 8) daily = Math.min(base + Math.max(0, hoursPerDay - rates.includedHours) * rates.overtimeHour, cap8 + premium);
  else if (hoursPerDay <= 12) daily = cap8 + premium + (hoursPerDay - 8) * rates.extendedDayHour;
  else daily = cap12 + premium + (hoursPerDay - 12) * rates.overtimeHour;
  daily = money(daily);
  const discount = days === null ? null : money(daily * Math.max(0, days - 1) * rates.repeatDayDiscount);
  return {daily, discount, total:days === null ? null : money(daily * days - discount)};
}

export function boothHireRate(unit, rates = RATE_CARD) {
  if (usesAndroidHire(unit)) return androidHire(1, rates).daily;
  const baseRate = rates.boothDay?.[unit.type];
  if (!validRate(baseRate)) return null;
  if (unit.type !== 'classic') return baseRate;
  const premiums = rates.displaySizePremiumDay ?? RATE_CARD.displaySizePremiumDay;
  const premium = premiums[unit.screenSize ?? 24];
  return validRate(premium) ? money(baseRate + premium) : null;
}

export function addonPrice(id, booth, rates = RATE_CARD) {
  const type = typeof booth === 'string' ? booth : booth?.type;
  if (id === 'printer' && type === 'classic' && rates.displayPrinterDay !== undefined) return rates.displayPrinterDay;
  return digitalSetupIds.has(id) ? rates.deliverySetup?.[id] : rates.addonDay?.[id];
}

export function addonIncluded(id, booth) {
  const type = typeof booth === 'string' ? booth : booth?.type;
  if (type === 'mirror') return id === 'printer' || id === 'email';
  return type === 'classic' && id === 'email' && Array.isArray(booth.addons) && booth.addons.includes('printer');
}

const money = value => Math.round((value + Number.EPSILON) * 100) / 100;

function line(label, quantity, price, unit, sign = 1) {
  const rate = validRate(price) ? sign * price : null;
  const amount = rate === null || quantity === null ? null : money(rate * quantity);
  return { label, quantity, rate, amount, unit };
}

export function priceUnit(unit, rates = RATE_CARD) {
  const { days, hoursPerDay, earlyHoursPerDay } = scheduleInfo(unit);
  const booth = getBooth(unit.type);
  const experience = EXPERIENCES.find(item => item.id === unit.experience);
  const hireLabel = unit.type === 'classic' ? 'Display Stand (' + (unit.screenSize ?? 24) + '″)' : booth?.name || 'Booth hire';
  const hire = hirePricing(unit, rates);
  const lines = hire.lines ?? [line(hireLabel + ' · booked-hours package', days, hire.daily, 'day')];
  if (hire.discount > 0) {
    lines.push(line('Multi-day hire saving · 15% from day two', 1, hire.discount, 'booking', -1));
  }
  if (experience?.id === 'frame') {
    lines.push(line('Branded frame', 1, 0, 'setup'));
  } else if (experience) {
    const generation = generationInfo(unit, rates);
    const video = experience.id === 'aiVideo';
    const format = video
      ? ' (' + (unit.videoResolution ?? '720p') + ', ' + (unit.videoSeconds ?? 15) + 's)'
      : (generation.photoWithPrint ? ' + one print' : ' (digital only)');
    const plan = generation.mode === 'unlimited' ? 'flexible session allowance' : 'based on estimated attendance';
    lines.push(line(experience.name + format + ' · ' + plan, generation.quantity, generation.unitPrice, video ? 'video' : 'photo'));
  }

  if (unit.earlySetup) {
    lines.push(line('Earlier reporting', days !== null && earlyHoursPerDay !== null ? days * earlyHoursPerDay : null, rates.earlySetupHour, 'hour'));
  }
  const staff = staffingInfo(unit, rates);
  if (staff.people) {
    const label = staff.people === 1 ? 'B3YOND on-site promoter' : 'B3YOND on-site promoters (' + staff.people + ' people)';
    lines.push(line(label, staff.personHours, staff.rate, 'person-hour'));
  }
  const selected = new Set(Array.isArray(unit.addons) ? unit.addons : []);
  for (const item of optionalItems) {
    if (!selected.has(item.id)) continue;
    const digital = digitalSetupIds.has(item.id);
    const included = addonIncluded(item.id, unit);
    const rate = included ? 0 : addonPrice(item.id, unit, rates);
    const quantity = digital ? 1 : days;
    const basis = digital ? 'setup' : 'day';
    let label = item.name;
    if (item.id === 'printer') {
      label = 'On-site photo printer hire';
      if (unit.experience === 'aiVideo') label += ' · video stills';
    }
    if (included) label += unit.type === 'mirror' ? ' · Mirror package' : ' · printer package';
    lines.push(line(label, quantity, rate, basis));
  }
  const complete = !Object.keys(validateUnit(unit)).length && lines.every(item => item.amount !== null);
  const total = complete ? money(lines.reduce((sum, item) => sum + item.amount, 0)) : null;
  const generation = generationInfo(unit, rates);
  const knownTotal = money(lines.reduce((sum, item) => sum + (item.amount ?? 0), 0));
  const requiresReview = days !== null && (
    (knownTotal > days * rates.autoQuoteDayLimit) ||
    (unit.experience === 'aiVideo' && generation.amount !== null && generation.amount > days * rates.videoUsageDayLimit)
  );
  return {lines, total, requiresReview};
}

function transportLines(units, rates) {
  const byEmirate = new Map();
  for (const unit of units) {
    const { emirate, rate } = transportInfo(unit, rates);
    if (!byEmirate.has(emirate)) byEmirate.set(emirate, { rate, venues: new Map(), incomplete: false });
    const group = byEmirate.get(emirate);
    const first = dateValue(unit.startDate);
    const last = dateValue(unit.endDate);
    const venue = normalizedVenue(unit.venue);
    if (!venue || first === null || last === null || last < first) {
      group.incomplete = true;
      continue;
    }
    if (!group.venues.has(venue)) group.venues.set(venue, []);
    group.venues.get(venue).push([first, last]);
  }

  return Array.from(byEmirate, ([emirate, group]) => {
    const days = group.incomplete ? null : transportDaysAtVenues(group.venues);
    const amount = days === null || group.rate === null ? null : money(days * group.rate);
    return { emirate, days, rate: group.rate, amount };
  });
}

function transportDaysAtVenues(venues) {
  let days = 0;
  for (const intervals of venues.values()) {
    intervals.sort(([a], [b]) => a - b);
    let [runStart, runEnd] = intervals[0];
    for (let i = 1; i < intervals.length; i++) {
      const [first, last] = intervals[i];
      if (first > runEnd + DAY_MS) {
        days += runStart === runEnd ? 1 : 2;
        runStart = first;
      }
      runEnd = Math.max(runEnd, last);
    }
    // Delivery and collection share one transport charge on a single-day booking.
    days += runStart === runEnd ? 1 : 2;
  }
  return days;
}

export function transportAtVenue(unit, units, rates = RATE_CARD) {
  const venue = normalizedVenue(unit.venue);
  const {emirate} = transportInfo(unit, rates);
  const sameVenue = units.filter(other =>
    normalizedVenue(other.venue) === venue && transportInfo(other, rates).emirate === emirate
  );
  return transportLines(sameVenue, rates)[0];
}

export function artworkPricing(count = 2, rates = RATE_CARD) {
  const designCount = positiveCount(count) ?? 2;
  const extraPairs = Math.ceil(designCount / 2) - 1;
  const base = rates.customArtworkSetup;
  const pairRate = rates.customArtworkExtraPair;
  const amount = validRate(base) && (!extraPairs || validRate(pairRate))
    ? money(base + (extraPairs ? extraPairs * pairRate : 0))
    : null;
  return { count: designCount, extraPairs, amount };
}

export function priceQuote(units, rates = RATE_CARD, artworkCount = 2) {
  const results = units.map(unit => priceUnit(unit, rates));
  const bookingLines = [];
  if (units.some(unit => unit.experience === 'aiPhoto' && unit.customArtwork === true)) {
    const artwork = artworkPricing(artworkCount, rates);
    bookingLines.push({
      ...line('Custom AI photo artwork', 1, artwork.amount, 'booking'),
      artworkCount: artwork.count,
      extraPairs: artwork.extraPairs,
    });
  }
  const priced = results.length > 0 && results.every(result => result.total !== null);
  const subtotal = priced ? money(results.reduce((sum, result) => sum + result.total, 0)) : null;
  const travelLines = transportLines(units, rates);
  const travelPending = travelLines.some(item => item.amount === null);
  const travelDays = travelLines.some(item => item.days === null) ? null : travelLines.reduce((sum, item) => sum + item.days, 0);
  const travelTotal = travelPending ? null : money(travelLines.reduce((sum, item) => sum + item.amount, 0));
  const bookingTotal = bookingLines.some(item => item.amount === null) ? null : money(bookingLines.reduce((sum, item) => sum + item.amount, 0));
  const total = subtotal === null || travelTotal === null || bookingTotal === null ? null : money(subtotal + bookingTotal + travelTotal);
  const boothDays = units.reduce((sum, unit) => sum + (scheduleInfo(unit).days ?? 0), 0);
  const knownTotal = (subtotal ?? 0) + (bookingTotal ?? 0) + (travelTotal ?? 0);
  const requiresReview = results.some(result => result.requiresReview) ||
    (boothDays > 0 && knownTotal > rates.autoQuoteDayLimit * boothDays);
  return { pricingPolicyVersion: 3, requiresReview, units: results, subtotal, bookingLines, travelDays, travelTotal, travelLines, travelPending, total };
}

export function quoteEstimate(units, rates = RATE_CARD, artworkCount = 2) {
  const quote = priceQuote(units, rates, artworkCount);
  const estimate = { requiresReview: quote.requiresReview, amount: quote.total, assumedDays: false, transportPending: quote.travelPending, incomplete: quote.total === null };
  if (!estimate.incomplete || !units.length) return estimate;

  let amount = quote.bookingLines.reduce((sum, item) => sum + (item.amount ?? 0), 0);
  const scheduledVenues = [];
  units.forEach((unit, index) => {
    let result = quote.units[index];
    if (scheduleInfo(unit).days === null) {
      // The provisional price covers one day until both dates are valid.
      const date = dateValue(unit.startDate) === null ? '2000-01-01' : unit.startDate;
      result = priceUnit({ ...unit, startDate: date, endDate: date }, rates);
      estimate.assumedDays = true;
    } else if (normalizedVenue(unit.venue)) {
      scheduledVenues.push(unit);
    }
    estimate.requiresReview ||= result.requiresReview;
    for (const item of result.lines) amount += item.amount ?? 0;
  });
  // Unscheduled booths must neither create travel charges nor hide scheduled ones at the same venue.
  for (const item of transportLines(scheduledVenues, rates)) amount += item.amount ?? 0;
  estimate.amount = money(amount);
  return estimate;
}

