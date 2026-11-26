/**
 * MEFSPORTS – Match Fixtures & Results Sample Data
 *
 * This data is SAMPLE ONLY and clearly identified as such.
 * Replace with real fixture data or connect to a football data API.
 * The component architecture supports API integration.
 *
 * Supported APIs for future integration:
 * - api-football.com
 * - football-data.org (free tier available)
 */

export const competitions = [
  { id: 'pl', label: 'Premier League', flag: '🏴󠁧󠁢󠁥󠁮󠁧󠁿' },
  { id: 'ucl', label: 'Champions League', flag: '🇪🇺' },
  { id: 'laliga', label: 'La Liga', flag: '🇪🇸' },
  { id: 'npfl', label: 'NPFL', flag: '🇳🇬' },
  { id: 'afcon', label: 'AFCON', flag: '🌍' },
];

export const fixtures = [
  // Upcoming fixtures (sample)
  {
    id: 'f1',
    competition: 'pl',
    homeTeam: 'Arsenal',
    awayTeam: 'Chelsea',
    homeShort: 'ARS',
    awayShort: 'CHE',
    date: '30 Nov 2026',
    time: '12:30',
    venue: 'Emirates Stadium',
    status: 'upcoming',
    homeCrest: 'https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg',
    awayCrest: 'https://upload.wikimedia.org/wikipedia/en/c/cc/Chelsea_FC.svg',
  },
  {
    id: 'f2',
    competition: 'ucl',
    homeTeam: 'Real Madrid',
    awayTeam: 'Man City',
    homeShort: 'RMA',
    awayShort: 'MCI',
    date: '1 Dec 2026',
    time: '20:00',
    venue: 'Santiago Bernabéu',
    status: 'upcoming',
    homeCrest: 'https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg',
    awayCrest: 'https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg',
  },
  {
    id: 'f3',
    competition: 'npfl',
    homeTeam: 'Enyimba FC',
    awayTeam: 'Rangers Int\'l',
    homeShort: 'ENY',
    awayShort: 'RAN',
    date: '2 Dec 2026',
    time: '15:00',
    venue: 'Enyimba International Stadium',
    status: 'upcoming',
    homeCrest: null,
    awayCrest: null,
  },
  // Recent results (sample)
  {
    id: 'r1',
    competition: 'pl',
    homeTeam: 'Liverpool',
    awayTeam: 'Tottenham',
    homeShort: 'LIV',
    awayShort: 'TOT',
    homeScore: 3,
    awayScore: 1,
    date: '23 Nov 2026',
    time: 'FT',
    venue: 'Anfield',
    status: 'result',
    homeCrest: 'https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg',
    awayCrest: 'https://upload.wikimedia.org/wikipedia/en/b/b4/Tottenham_Hotspur.svg',
  },
  {
    id: 'r2',
    competition: 'ucl',
    homeTeam: 'Bayern Munich',
    awayTeam: 'Barcelona',
    homeShort: 'BAY',
    awayShort: 'BAR',
    homeScore: 2,
    awayScore: 2,
    date: '22 Nov 2026',
    time: 'FT',
    venue: 'Allianz Arena',
    status: 'result',
    homeCrest: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg',
    awayCrest: 'https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg',
  },
  {
    id: 'r3',
    competition: 'pl',
    homeTeam: 'Man City',
    awayTeam: 'Newcastle',
    homeShort: 'MCI',
    awayShort: 'NEW',
    homeScore: 1,
    awayScore: 0,
    date: '21 Nov 2026',
    time: 'FT',
    venue: 'Etihad Stadium',
    status: 'result',
    homeCrest: 'https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg',
    awayCrest: 'https://upload.wikimedia.org/wikipedia/en/5/56/Newcastle_United_Logo.svg',
  },
];

export const standings = [
  { pos: 1, team: 'Liverpool', p: 13, w: 10, d: 2, l: 1, gd: 22, pts: 32 },
  { pos: 2, team: 'Arsenal', p: 13, w: 9, d: 3, l: 1, gd: 18, pts: 30 },
  { pos: 3, team: 'Chelsea', p: 13, w: 8, d: 2, l: 3, gd: 10, pts: 26 },
  { pos: 4, team: 'Man City', p: 13, w: 7, d: 3, l: 3, gd: 8, pts: 24 },
  { pos: 5, team: 'Aston Villa', p: 13, w: 6, d: 3, l: 4, gd: 5, pts: 21 },
  { pos: 6, team: 'Tottenham', p: 13, w: 6, d: 2, l: 5, gd: 2, pts: 20 },
  { pos: 7, team: 'Newcastle', p: 13, w: 5, d: 4, l: 4, gd: 3, pts: 19 },
  { pos: 8, team: 'Man United', p: 13, w: 4, d: 3, l: 6, gd: -4, pts: 15 },
];
