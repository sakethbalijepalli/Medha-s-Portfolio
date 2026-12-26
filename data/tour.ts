// Source for every fact here: https://her-stories-tour.pages.dev/
export const TOUR = {
  name: 'Her Stories',
  site: 'https://her-stories-tour.pages.dev/',
  partner: 'Swathi Krishnakumar',
  partnerInstagram: 'https://www.instagram.com/swathi_krishnakumar_/',
};

export interface Show {
  start: string; // ISO time with the India offset
  venue: string;
  area: string;
  city: string;
  entry: string;
  mapQuery: string;
  tickets?: string;
}

export const SHOWS: Show[] = [
  { start: '2026-12-26T18:00:00+05:30', venue: 'Madhura Kala Niketan', area: 'Kodambakkam', city: 'Chennai', entry: 'Free entry', mapQuery: 'Madhura Kala Niketan, Kodambakkam, Chennai' },
  { start: '2026-12-28T18:00:00+05:30', venue: 'Medai', area: 'Alwarpet', city: 'Chennai', entry: 'Free entry', mapQuery: 'Medai, Alwarpet, Chennai' },
  { start: '2026-12-30T18:00:00+05:30', venue: 'Ananya Saketam', area: 'Kottivakkam, Nritya Saketam festival', city: 'Chennai', entry: 'Free entry', mapQuery: 'Ananya Saketam, Kottivakkam, Chennai' },
  { start: '2027-01-04T20:00:00+05:30', venue: 'Great KV Kathakali Centre', area: 'Fort Kochi', city: 'Kochi', entry: 'Free entry', mapQuery: 'Great KV Kathakali Centre, Fort Kochi' },
  { start: '2027-01-06T18:30:00+05:30', venue: 'Isha Utsavam', area: '', city: 'Coimbatore', entry: 'Free entry', mapQuery: 'Isha Yoga Center, Coimbatore' },
  { start: '2027-01-07T19:00:00+05:30', venue: 'Natyachakra', area: '', city: 'Pondicherry', entry: 'Free entry', mapQuery: 'Natyachakra, Pondicherry' },
  { start: '2027-01-08T18:30:00+05:30', venue: 'Kalasindhu', area: 'Banashankari', city: 'Bangalore', entry: '₹350', mapQuery: 'Kalasindhu, Banashankari, Bangalore', tickets: 'https://allevents.in/bangalore/her-stories-by-medha-srigiri-and-swathi-krishnakumar-tickets/80003181958126' },
  { start: '2027-01-09T19:30:00+05:30', venue: 'Shoonya', area: 'Lalbagh Road', city: 'Bangalore', entry: 'Early bird ₹375, regular ₹500, student ₹300', mapQuery: 'Shoonya, Lalbagh Road, Bangalore', tickets: 'https://urbanaut.app/booking/her-stories-margazhi-india-tour' },
];

export const PROGRAMME = [
  { piece: 'Pushpanjali', by: 'Choreography by Poornima Gururaja' },
  { piece: 'Tunga Tarange Gange', by: 'Choreography by DSV Sastry' },
  { piece: 'Aandaal Shabdam', by: 'Choreography by Poornima Gururaja' },
  { piece: 'Yenta Singarinchukonteve', by: 'Choreography by Sreelakshmy Govardhanan' },
  { piece: 'Yentha Chakkani Vaadey', by: 'Choreography by Katyayani Kanak' },
];

const HOUR = 3_600_000;
const startMs = (s: Show) => new Date(s.start).getTime();

export const isOver = (s: Show, now: number) => now >= startMs(s) + HOUR;
export const isOn = (s: Show, now: number) => now >= startMs(s) && !isOver(s, now);
export const nextShow = (now: number) => SHOWS.find(s => !isOver(s, now));

const fmt = (o: Intl.DateTimeFormatOptions) => (s: Show) =>
  new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', ...o }).format(new Date(s.start));
export const showDay = fmt({ month: 'short', day: 'numeric' });
export const showWeekday = fmt({ weekday: 'long' });
const clock = fmt({ hour: 'numeric', minute: '2-digit' });
export const showTime = (s: Show) => clock(s).replace(/\s/, '\u00a0'); // keeps “6:30 PM” on one line

export const mapUrl = (s: Show) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.mapQuery)}`;
export const calendarUrl = (s: Show) => {
  const z = (ms: number) => new Date(ms).toISOString().replace(/[-:]|\.\d{3}/g, '');
  const q = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Her Stories, ${s.venue}`,
    dates: `${z(startMs(s))}/${z(startMs(s) + HOUR)}`,
    location: s.mapQuery,
  });
  return `https://calendar.google.com/calendar/render?${q}`;
};
