// Fechas locales de Costa Rica (UTC-06:00).
// No guardar textos privados antes de su aprobación o publicación.
export const letters = Object.freeze([
  {
    id: 'ano-nuevo',
    title: 'Año Nuevo',
    releaseAt: '2026-12-31T00:00:00-06:00',
    displayDate: '31 de diciembre',
    color: 'gold',
    polygon: '12.2% 29.1%, 75.4% 24.8%, 84% 43.55%, 81.7% 43.85%, 77.5% 36.84%, 16.8% 42.47%',
  },
  {
    id: 'navidad',
    title: 'Navidad',
    releaseAt: null,
    displayDate: '25 de diciembre',
    color: 'green',
    polygon: '12.2% 42.9%, 77.5% 36.84%, 88% 57.1%, 85.4% 57.3%, 82% 48.65%, 17% 54.6%',
  },
  {
    id: 'cumpleanos',
    title: 'Cumpleaños',
    releaseAt: '2027-01-18T00:00:00-06:00',
    displayDate: '18 de enero',
    color: 'lilac',
    polygon: '13.5% 55.1%, 82% 48.65%, 90.35% 69.62%, 22% 75.85%',
  },
]);

export function isUnlocked(letter, now = Date.now()) {
  return letter.releaseAt === null || Number(now) >= Date.parse(letter.releaseAt);
}

export function countdown(letter, now = Date.now()) {
  if (letter.releaseAt === null) return [0, 0, 0, 0];
  const seconds = Math.max(0, Math.ceil((Date.parse(letter.releaseAt) - Number(now)) / 1000));
  return [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60, seconds % 60];
}
