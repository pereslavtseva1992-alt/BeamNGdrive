// Салоны: вид (kind) задаёт форму панели, руль, приборы и кресла; цвета у каждой машины свои
// main — обшивка, seat — вставки кресел и дверей, trim — накладка панели, acc — строчка, подсветка и метки
const KIND = {
  sport: { dash: 'soft', wheel: 'three', gauge: 'twin', screen: 'square', vents: 'slat', shift: 'ball', seats: 'sport', main: '#33353b', seat: '#484b53', trim: '#8d9198', tex: null, liner: '#2b2c30' },
  super: { dash: 'wedge', wheel: 'flat', gauge: 'digital', screen: 'square', vents: 'hex', shift: 'buttons', seats: 'bucket', main: '#26282d', seat: '#3a3d45', trim: '#5b5f68', tex: 'carbon', liner: '#202125' },
  race: { dash: 'panel', wheel: 'race', gauge: 'race', screen: 'gps', vents: 'none', shift: 'tall', seats: 'bucket', main: '#2e3035', seat: '#26282c', trim: '#6b7078', tex: 'carbon', liner: '#8b9097', bars: true, toggles: true },
  retro: { dash: 'flat', wheel: 'wood', gauge: 'retro', screen: 'aux', vents: 'round', shift: 'ball', seats: 'sofa', main: '#7a4a2a', seat: '#9a6238', trim: '#8a4f27', tex: 'wood', liner: '#cdbf9f' },
  lux: { dash: 'soft', wheel: 'lux', gauge: 'twin', screen: 'wide', vents: 'slat', shift: 'auto', seats: 'sofa', main: '#3a2a22', seat: '#c49a6c', trim: '#6a3c20', tex: 'wood', liner: '#d6c8ae', glow: true },
  jeep: { dash: 'upright', wheel: 'jeep', gauge: 'jeep', screen: 'square', vents: 'big', shift: 'twin', seats: 'plain', main: '#3b3d3c', seat: '#6b6650', trim: '#6b6f70', tex: null, liner: '#a5a294', handle: true },
  ev: { dash: 'slim', wheel: 'yoke', gauge: 'slim', screen: 'wide', vents: 'line', shift: 'none', seats: 'sport', main: '#c9ccd0', seat: '#eceef0', trim: '#dcdfe2', tex: null, liner: '#dfe2e5', glow: true },
  brick: { dash: 'brick', wheel: 'brick', gauge: 'brick', screen: 'none', vents: 'none', shift: 'none', seats: 'brick', main: '#8f959b', seat: '#2453b8', trim: '#ffcf26', tex: null, liner: '#2b2c30' },
};
const CAR = {
  kubik: ['brick', { acc: '#ffcf26' }], rocket: ['super', { acc: '#ff5a1f', seat: '#8e2a1c' }], frog: ['sport', { acc: '#ffd23f', seat: '#2f7d32', main: '#26352a' }],
  voltr: ['ev', { acc: '#ff3b30', seat: '#b3222e', main: '#d8d6d2' }], volt: ['ev', { acc: '#27c4ff' }],
  k92: ['sport', { acc: '#e0302a' }], s15: ['sport', { acc: '#27b5cc', seat: '#29545c' }], nova: ['sport', { acc: '#f2c21a', seat: '#6d5f27' }], kite: ['sport', { acc: '#e8761a', main: '#3d434a', trim: '#e8761a' }],
  aerovr: ['super', { acc: '#3d8bff', seat: '#c9ccd2' }], blitz: ['super', { acc: '#a4d020', seat: '#5d7420' }],
  zenith: ['retro', { acc: '#e8761a', main: '#2f2f31', seat: '#3b3b3e', trim: '#b9bdc2', tex: 'brushed', liner: '#2f2f31', wheel: 'three' }], mistral: ['retro', { acc: '#f0dcb0' }],
  lumen: ['lux', { acc: '#ffc46b' }], orion: ['lux', { acc: '#b26bff', main: '#2b2730', seat: '#5a2f73', trim: '#5b5f68', tex: 'carbon', liner: '#34313a' }], veloce: ['lux', { acc: '#ffd9a0', main: '#5a1622', seat: '#e2d2b4', trim: '#4a2a18' }],
  shin: ['race', { acc: '#4f86ff', seat: '#2453b8' }], swift: ['race', { acc: '#2fe08f', seat: '#1d7a50' }], draco: ['race', { acc: '#ff4f8b', seat: '#a82f5a' }],
  dune: ['race', { acc: '#ffb020', main: '#8b8674', trim: '#b7b09a', tex: 'brushed', wheel: 'jeep' }], titan: ['race', { acc: '#f08c00', main: '#4a4c50', seat: '#a65f00', trim: '#a4a8ac', tex: 'brushed' }],
  atlas: ['jeep', { acc: '#c8d08a' }], bison: ['jeep', { acc: '#ff8a5c', main: '#4a3529', seat: '#8a5a3c', trim: '#9a8a76', liner: '#b5a58d' }], nord: ['jeep', { acc: '#ff9d2e', main: '#2f3336', seat: '#5b6166', liner: '#4a4d50' }],
};
export const salonOf = (spec) => { const [kind, o] = CAR[spec.id] || ['sport', { acc: '#e0302a' }]; return { kind, ...KIND[kind], ...o }; };
export const SALONS = Object.keys(KIND);
