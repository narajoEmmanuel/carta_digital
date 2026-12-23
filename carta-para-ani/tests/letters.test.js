import test from 'node:test';
import assert from 'node:assert/strict';
import { letters, isUnlocked } from '../src/letters.js';

test('Año Nuevo y cumpleaños se desbloquean en las fechas acordadas, a medianoche de Costa Rica', () => {
  const times = {
    'ano-nuevo': '2026-12-31T06:00:00Z',
    cumpleanos: '2027-01-18T06:00:00Z',
  };
  for (const letter of letters.filter(item => item.id !== 'navidad')) {
    const boundary = Date.parse(times[letter.id]);
    assert.equal(isUnlocked(letter, boundary - 1), false);
    assert.equal(isUnlocked(letter, boundary), true);
  }
});
test('Las cartas se habilitan progresivamente', () => {
  const count = time => letters.filter(letter => isUnlocked(letter, Date.parse(time))).length;
  assert.equal(count('2026-12-22T00:00:00Z'), 1);
  assert.equal(count('2026-12-25T06:00:00Z'), 1);
  assert.equal(count('2026-12-31T06:00:00Z'), 2);
  assert.equal(count('2027-01-18T06:00:00Z'), 3);
});

import { countdown } from '../src/letters.js';

test('Cuenta regresiva y cambio de año, sin anticipar el último segundo', () => {
  const midnight = Date.parse('2026-12-23T00:00:00-06:00');
  assert.deepEqual(countdown(letters[0], midnight), [8,0,0,0]);
  assert.deepEqual(countdown(letters[2], midnight), [26,0,0,0]);
  for (const letter of letters.filter(item => item.id !== 'navidad')) {
    const end = Date.parse(letter.releaseAt);
    assert.deepEqual(countdown(letter, end - 86399000), [0,23,59,59]);
    assert.deepEqual(countdown(letter, end - 1), [0,0,0,1]);
    assert.deepEqual(countdown(letter, end), [0,0,0,0]);
    assert.deepEqual(countdown(letter, end + 1000), [0,0,0,0]);
  }
});

test('Navidad abre sin esperar al 25', () => {
  const christmas = letters.find(l => l.id === 'navidad');
  assert.equal(isUnlocked(christmas, 0), true);
  assert.deepEqual(countdown(christmas, 0), [0, 0, 0, 0]);
});
