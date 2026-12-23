// Hit regions on the approved 852 x 1846 photograph; no asset edits.
// These details only acknowledge a tap. Their personal contents are not yet implemented.
export const details = Object.freeze([
  { id: 'napkin', title: 'Servilleta', polygon: '0% 81.3%, 2.6% 79.0%, 35.6% 85.1%, 25.1% 100%, 0% 100%' },
  { id: 'cuff', title: 'Pulsera metálica', polygon: '0% 94.2%, 2% 93.1%, 5% 92.6%, 11% 92.7%, 17% 93.7%, 20.4% 95.4%, 20.9% 97.0%, 16.3% 99.1%, 12.7% 100%, 0% 100%, 0% 97.7%, 8.7% 99.0%, 13.4% 98.0%, 16.2% 96.7%, 14.0% 95.4%, 8.2% 94.4%, 0% 95.4%' },
  { id: 'paper', title: 'Papel', polygon: '81% 36.8%, 86% 36.3%, 98.8% 65.4%, 84.4% 66.5%, 81% 45%' },
  { id: 'pen', title: 'Pluma', polygon: '91% 27.5%, 94% 27%, 97.4% 29.7%, 100% 33%, 100% 39.5%, 97.7% 37.5%, 92% 30.1%' },
  { id: 'conchas', title: 'Estampa de las conchas', polygon: '5.2% 20.8%, 11.4% 14.6%, 22.1% 16.3%, 18.0% 22.8%, 17% 23.3%' },
  { id: 'biblioteca', title: 'Estampa de la biblioteca', polygon: '21.2% 15.6%, 36.1% 16.8%, 32.6% 23.3%, 18.5% 21.9%' },
  { id: 'costa-rica', title: 'Estampa de Costa Rica', polygon: '11.4% 11.2%, 23.2% 9.3%, 28.6% 15%, 17.6% 17.0%' },
  { id: 'beads', title: 'Pulseras de cuentas', polygon: '87% 0%, 100% 0%, 100% 20.3%, 90% 19.6%, 79% 17.5%, 75.5% 13%, 75.5% 8.6%, 79.2% 4.0%' },
]);

// Original seal pixels, individually masked; the photograph remains unchanged.
export const seals = Object.freeze({
  'ano-nuevo': { mask: 'ellipse(6.45% 2.88% at 47.89% 35.81%)', origin: '47.89% 35.81%', delay: '0.5s' },
  navidad: { mask: 'ellipse(6.85% 3.05% at 49.53% 48.97%)', origin: '49.53% 48.97%', delay: '1.05s' },
  cumpleanos: { mask: 'ellipse(7.18% 3.33% at 52.99% 63.84%)', origin: '52.99% 63.84%', delay: '1.6s' },
});

export const TOUCH_DURATION = 180;
