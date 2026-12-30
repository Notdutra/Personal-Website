import assert from 'node:assert/strict';
import test from 'node:test';
import {
  adjustStock,
  calculateTipOut,
  completeWord,
  searchRecipes,
} from '../src/app/barley/demo.ts';

test('searching drink names skips recipes that only use lime as an ingredient', () => {
  const names = searchRecipes('lime', 'name');
  assert.ok(names.includes('Lime Margarita'));
  assert.ok(names.includes('Lime Caipirinha'));
  assert.ok(!names.includes('Mojito'));

  const ingredients = searchRecipes('lime', 'ingredient');
  for (const drink of ['Lime Margarita', 'Lime Caipirinha', 'Mojito']) {
    assert.ok(ingredients.includes(drink), drink);
  }
});

test('search and autocomplete agree on partial drink names', () => {
  for (const [query, drink] of [
    ['lime m', 'Lime Margarita'],
    ['lime c', 'Lime Caipirinha'],
  ]) {
    assert.ok(searchRecipes(query, 'name').includes(drink));
    assert.equal(completeWord(query), drink);
  }
  assert.equal(completeWord('lim'), 'Lime');
  assert.equal(completeWord('lime'), null);
  assert.equal(completeWord(''), null);
});

test('stock controls distinguish whole bottles from tenths and stop at zero', () => {
  assert.equal(adjustStock(98, -10), 88);
  assert.equal(adjustStock(98, -1), 97);
  assert.equal(adjustStock(99, 1), 100);
  assert.equal(adjustStock(0, 10), 10);
  assert.equal(adjustStock(4, -10), 0);
});

test('tip-outs use sales for the bar and kitchen shares and deduct both from tips', () => {
  assert.deepEqual(calculateTipOut(185_000, 32_000), { bar: 3700, kitchen: 1850, keep: 26_450 });
});

test('rounding each share separately preserves every cent of the tips', () => {
  const { bar, kitchen, keep } = calculateTipOut(10_075, 2000);
  assert.equal(bar, 202);
  assert.equal(kitchen, 101);
  assert.equal(bar + kitchen + keep, 2000);
});
