import {test} from 'node:test';
import assert from 'node:assert/strict';
import {app, observedOrder, quadrature} from './app.mjs';

test(app.title, () => app.check());

test('Simpson rule refuses unpaired intervals', () => {
  assert.throws(() => quadrature(x => x ** 3, 3), RangeError);
  assert.equal(quadrature(x => x ** 3, 8)[2], .25);
});

test('order matches the exact decay rate for a quadratic and suppresses round-off', () => {
  const exact = 1/3;
  const coarse = quadrature(x => x * x, 4);
  const fine = quadrature(x => x * x, 8);
  assert.ok(Math.abs(observedOrder(Math.abs(coarse[0] - exact), Math.abs(fine[0] - exact)) - 2) < 1e-11);
  assert.equal(observedOrder(0, 0), null);
});
