const KEY = 'drift92'; // прежнее имя ключа оставлено, чтобы не потерять сохранения
export const state = { car: 'k92', map: 'polygon', colors: {}, quality: /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'medium' : 'high', volume: 0.7, sound: true, assist: true, fps: false, best: 0 };
try { Object.assign(state, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch {}
if (!['low', 'medium', 'high'].includes(state.quality)) state.quality = 'medium';
export const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} };
