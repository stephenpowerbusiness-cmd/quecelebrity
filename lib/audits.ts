export interface AuditCard {
  id: string;
  sport: 'TENNIS' | 'COMBAT' | 'CRICKET' | 'NRL';
  event: string;
  matchup: string;
  kickoff: string;
  selectionA: { name: string; odds: string };
  selectionB: { name: string; odds: string };
  overroundTag: string;
  verdictBadge: string;
  angles: string[];
  deskNote: string;
}

export const DAILY_AUDITS: AuditCard[] = [
  {
    id: 'paul-doumbe-dubai-audit',
    sport: 'COMBAT',
    event: 'DEC 24 • DUBAI HEAVYWEIGHT SHOWCASE',
    matchup: 'Jake Paul vs. Cédric Doumbé',
    kickoff: 'Dec 24 • Main Event',
    selectionA: { name: 'Jake Paul', odds: '2.35' },
    selectionB: { name: 'Cédric Doumbé', odds: '1.60' },
    overroundTag: '5.05% Standard Bookie Margin',
    verdictBadge: 'FATIGUE & RING-TIMING TRAP',
    angles: [
      'Durability Check: Paul returns straight off a broken jaw against Anthony Joshua—early pocket pressure tests recovery immediately.',
      'Ruleset Shift: Doumbé carries elite Glory kickboxing timing and explosive left-hook power, but 10oz boxing gloves alter his clinch exits.',
      'Market Sanity: Early public money leans on Paul name recognition, compressing his price below true probability.'
    ],
    deskNote: 'Click "Load Into Calculator" above to test live bookmaker juice as fight-night money moves the line.'
  },
  {
    id: 'lower-tier-tennis-hardcourt-audit',
    sport: 'TENNIS',
    event: 'AU SUMMER SWING • LOWER-TIER & QUALIFYING WATCH',
    matchup: 'Hardcourt Fatigue & 2nd-Serve Hold Audit',
    kickoff: 'Daily Challenger / ITF Slate',
    selectionA: { name: 'Fresh Qualifier (High 2nd-Serve %)', odds: '2.15' },
    selectionB: { name: 'Fatigued Seed (3x 3-Setters)', odds: '1.70' },
    overroundTag: '5.33% Market Juice',
    verdictBadge: 'FLASHSCORE BLIND SPOT',
    angles: [
      'Workload Tax: Flashscore only shows W/L—seeds coming off back-to-back 2.5-hour three-setters drop first-serve speed by 6–9 km/h in Set 2.',
      'Second-Serve Floor: On fast Australian acrylic courts, players holding >54% on second serves cover tight +2.5 game spreads at a high clip.',
      'Travel & Heat Delta: Late-arriving European travelers adjusting to 32°C+ Australian afternoon sessions fade sharply after 75 minutes.'
    ],
    deskNote: 'Use our Overround Watchdog before touching thin Challenger/ITF lines—many books quietly inflate margins past 7.5% on lower-tier draws.'
  },
  {
    id: 'boxing-day-test-spin-audit',
    sport: 'CRICKET',
    event: 'BOXING DAY TEST • MCG SELECTION RESET',
    matchup: 'Australia Spin Transition (Todd Murphy In / Nathan Lyon Out)',
    kickoff: 'Dec 26 • 10:30 AM AEDT',
    selectionA: { name: 'Australia (New Attack)', odds: '1.68' },
    selectionB: { name: 'Touring Side / Draw', odds: '2.25' },
    overroundTag: '3.97% Sharp Market',
    verdictBadge: 'TACTICAL PACE & BOUNCE SHIFT',
    angles: [
      'MCG Surface Factor: Early Days 1–2 seam movement rewards tall hit-the-deck quicks before Day 4–5 footmarks bring Murphy into play.',
      'Selection Pressure: Dropping a 500-wicket veteran signals selectors are prioritizing athleticism and fresh overs over reputation.',
      'In-Play Edge: Watch first-session boundary rates—if the new ball swings, early innings totals are systematically overpriced.'
    ],
    deskNote: 'Sharpest pre-match margin on the holiday slate—audit live session lines before jumping in.'
  }
];
