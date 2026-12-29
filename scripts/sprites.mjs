// Pixel art as matrices of characters: each letter is a color of the palette and '.' is transparent.
// The droid, the football, the pump, the cap, the car, the sugar cube and the arcade come from the sprites of
// https://github.com/enylrad/portfolio.

export const PALETTE = {
  W: '#ffffff',
  R: '#ff5c7a',
  P: '#8b6cff',
  Y: '#ffc233',
  O: '#f59e0b',
  C: '#22d3ee',
  N: '#1b1f4b',
  U: '#3b82f6',
  u: '#93c5fd',
  M: '#f4f1de',
  H: '#ff5c8a',
};

const DROID_BODY = [
  '...G........G...',
  '....G......G....',
  '.....GGGGGG.....',
  '...GGGGGGGGGG...',
  '..GGGWGGGGWGGG..',
  '..GGGGGGGGGGGG..',
  '................',
  'G.GGGGGGGGGGGG.G',
  'G.GGGGGGGGGGGG.G',
  'G.GGGGGGGGGGGG.G',
  'G.GGGGGGGGGGGG.G',
  '..GGGGGGGGGGGG..',
  '..GGGGGGGGGGGG..',
  '....GG....GG....',
];

export const DROID_STEPS = [
  [...DROID_BODY, '...GG......GG...'],
  [...DROID_BODY, '.....GG..GG.....'],
];

const FOOTBALL = [
  '.....KKKKKK.....',
  '...KKWWWWWWKK...',
  '..KWWWWKKWWWWK..',
  '.KWWWWKKKKWWWWK.',
  '.KWWWWWKKWWWWWK.',
  'KKKWWWWWWWWWWKKK',
  'KKWWWWWWWWWWWWKK',
  'KWWWWWWWWWWWWWWK',
  'KWWWKKWWWWKKWWWK',
  '.KWKKKKWWKKKKWK.',
  '.KWWKKWWWWKKWWK.',
  '..KWWWWWWWWWWK..',
  '...KKWWWWWWKK...',
  '.....KKKKKK.....',
];

const FUEL_PUMP = [
  '..GGGGGGGG......',
  '..GWWWWWWG.K....',
  '..GWKKKKWG..K...',
  '..GWWWWWWG..K...',
  '..GGGGGGGGK.K...',
  '..GGGGGGGG.KK...',
  '..GGGGGGGG..K...',
  '..GGGGGGGG..K...',
  '..GGYYYYGG..K...',
  '..GGGGGGGG..K...',
  '..GGGGGGGG.KK...',
  '..GGGGGGGGK.....',
  '.KKKKKKKKKK.....',
  '.KKKKKKKKKK.....',
];

const GRADUATION_CAP = [
  '.......KK.......',
  '.....KKPPKK.....',
  '...KKPPPPPPKK...',
  '.KKPPPPPPPPPPKK.',
  'KPPPPPPPPPPPPPPK',
  '.KKPPPPPPPPPPKKY',
  '...KKPPPPPPKK.Y.',
  '...KDKKPPKKDK.Y.',
  '...KDDDKKDDDK.Y.',
  '...KDDDDDDDDK.YY',
  '...KDDDDDDDDK...',
  '....KKDDDDKK....',
  '......KKKK......',
];

const VIDEO_CALL_TV = [
  '....K......K....',
  '.....K....K.....',
  '......K..K......',
  'KKKKKKKKKKKKKKKK',
  'KNNNNNNNNNNNNNNK',
  'KNNNMMMMNNNNNNNK',
  'KNNNMKMKNNNCCCNK',
  'KNNNMMMMNNNCCCNK',
  'KNNNNMMNNNNNNNNK',
  'KNNHHHHHHNNNRRNK',
  'KNNHHHHHHNNNRRNK',
  'KKKKKKKKKKKKKKKK',
  '...KK......KK...',
];

const CAR = [
  '....UUUUUUUU....',
  '...UuuuuuuuuU...',
  '..UuuuuuuuuuuU..',
  '..UuuuuuuuuuuU..',
  '.UUUUUUUUUUUUUU.',
  'UUUUUUUUUUUUUUUU',
  'UYYUUUUUUUUUUYYU',
  'UYYUUKKKKKKUUYYU',
  'UUUUUUUUUUUUUUUU',
  '.UUUUUUUUUUUUUU.',
  '.KKK........KKK.',
  '.KKK........KKK.',
];

const SUGAR_CUBE = [
  '....KKKKKKKKKK..',
  '...KWWWWWWWWWKK.',
  '..KWWWWWWWWWKEK.',
  '.KKKKKKKKKKKEEK.',
  '.KMMMMMMMMMKEEK.',
  '.KMMKMMMKMMKEEK.',
  '.KMMKMMMKMMKEEK.',
  '.KHMMMMMMMHKEEK.',
  '.KMMKMMMKMMKEEK.',
  '.KMMMKKKMMMKEK..',
  '.KMMMMMMMMMKK...',
  '.KKKKKKKKKKK....',
];

const LIGHTNING = [
  '......YYYYY.',
  '.....YYYYY..',
  '....YYYYY...',
  '...YYYYY....',
  '..YYYYYYYYY.',
  '.YYYYYYYYY..',
  '.....YYYY...',
  '....YYYY....',
  '....YYY.....',
  '...YYY......',
  '...YY.......',
  '..YY........',
  '..Y.........',
];

const TRIVIA_ARCADE = [
  '..KKKKKKKKKKKK..',
  '.KRRRRRRRRRRRRK.',
  '.KRYYYYYYYYYYRK.',
  '.KRYKKKKKKKKYRK.',
  '.KRYKNNWWNNKYRK.',
  '.KRYKNWNNWNKYRK.',
  '.KRYKNNNNWNKYRK.',
  '.KRYKNNWWNNKYRK.',
  '.KRYKNNNNNNKYRK.',
  '.KRYKNNWWNNKYRK.',
  '.KRYKKKKKKKKYRK.',
  '.KRRRRRRRRRRRRK.',
  '..KKKKKKKKKKKK..',
];

const NEARBY_PHONES = [
  'EEEEEE....EEEEEE',
  'ENNNNE....ENNNNE',
  'ENGGNE....ENPPNE',
  'ENGGNE.CC.ENPPNE',
  'ENNNNEC..CENNNNE',
  'ENCCNE....ENCCNE',
  'ENNNNEC..CENNNNE',
  'ENYYNE.CC.ENYYNE',
  'ENYYNE....ENYYNE',
  'ENNNNE....ENNNNE',
  'EEEEEE....EEEEEE',
];

const SWORD = [
  '...........EEE',
  '..........EWWE',
  '.........EWWE.',
  '........EWWE..',
  '.......EWWE...',
  '......EWWE....',
  '.....EWWE.....',
  '.YY.EWWE......',
  '..YYEWE.......',
  '...YYE........',
  '..OOYYY.......',
  '.OOO..YY......',
  'ROO...........',
  'RR............',
];

// In the order they were built: LaLiga Fantasy, SmartStation, Mercurio, telecare on the TV, software for vehicles,
// Azucarillo, Luzhora, Trivial, nearby-rooms and the World of Warcraft addons.
export const WORKS = [
  FOOTBALL,
  FUEL_PUMP,
  GRADUATION_CAP,
  VIDEO_CALL_TV,
  CAR,
  SUGAR_CUBE,
  LIGHTNING,
  TRIVIA_ARCADE,
  NEARBY_PHONES,
  SWORD,
];
