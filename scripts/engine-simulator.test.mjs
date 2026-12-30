import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculateGrowth, switchSimulatorMode, parseSimulatorNumber, formatProjection } from '../src/lib/engine-simulator.ts';

const fixture = { mode: 'budget', amount: 1000, costPerLead: 20, conversionPercent: 10, customerRevenue: 300 };
test('acceptance fixture and equivalent mode round trip', () => {
  const expected = { leads: 50, spend: 1000, customers: 5, revenue: 1500, roas: 1.5 };
  assert.deepEqual(calculateGrowth(fixture), expected);
  const reverse = switchSimulatorMode(fixture, 'leads');
  assert.equal(reverse.amount, 50);
  assert.deepEqual(calculateGrowth(reverse), expected);
  assert.deepEqual(switchSimulatorMode(reverse, 'budget'), fixture);
});
test('zero spend and conversion boundaries', () => {
  assert.equal(calculateGrowth({ ...fixture, amount: 0 }).roas, null);
  assert.equal(calculateGrowth({ ...fixture, conversionPercent: 0 }).revenue, 0);
  assert.equal(calculateGrowth({ ...fixture, conversionPercent: 100 }).customers, 50);
});
test('invalid values and arithmetic overflow are rejected', () => {
  for (const value of [-1, NaN, Infinity]) {
    for (const key of ['amount', 'costPerLead', 'conversionPercent', 'customerRevenue'])
      assert.equal(calculateGrowth({ ...fixture, [key]: value }), null);
  }
  assert.equal(calculateGrowth({ ...fixture, costPerLead: 0 }), null);
  assert.equal(calculateGrowth({ ...fixture, conversionPercent: 101 }), null);
  assert.equal(calculateGrowth({ ...fixture, amount: Number.MAX_VALUE, customerRevenue: Number.MAX_VALUE }), null);
  for (const value of ['', ' ', 'Infinity', '-1', 'abc']) assert.equal(parseSimulatorNumber(value), null);
  assert.equal(parseSimulatorNumber('0'), 0);
});
test('rounding affects display only', () => {
  const result = calculateGrowth({ ...fixture, costPerLead: 3 });
  assert.equal(result.leads, 1000 / 3);
  assert.equal(formatProjection(result.leads), '333.33');
  assert.equal(switchSimulatorMode({ ...fixture, costPerLead: 3 }, 'leads').amount, 1000 / 3);
});
