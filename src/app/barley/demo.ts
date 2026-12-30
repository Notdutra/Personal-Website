// Fictional examples for the portfolio. No restaurant data or API calls.
export const drinks = [
  {
    name: 'Lime Margarita',
    base: 'Tequila',
    ingredients: [
      ['Tequila', 45],
      ['Lime juice', 25],
      ['Orange liqueur', 20],
    ],
  },
  {
    name: 'Lime Caipirinha',
    base: 'Cachaça',
    ingredients: [
      ['Cachaça', 50],
      ['Lime juice', 25],
      ['Cane syrup', 15],
    ],
  },
  {
    name: 'Mojito',
    base: 'White rum',
    ingredients: [
      ['White rum', 45],
      ['Lime juice', 20],
      ['Mint syrup', 15],
      ['Soda water', 60],
    ],
  },
  {
    name: 'Paloma',
    base: 'Tequila',
    ingredients: [
      ['Tequila', 45],
      ['Lime juice', 15],
      ['Grapefruit soda', 90],
    ],
  },
  {
    name: 'Espresso Martini',
    base: 'Vodka',
    ingredients: [
      ['Vodka', 40],
      ['Espresso', 30],
      ['Coffee liqueur', 20],
    ],
  },
] as const;

export type SearchMode = 'name' | 'ingredient';

function words(value: string) {
  return value.trim().toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').split(/\s+/);
}

export function searchRecipes(query: string, mode: SearchMode) {
  const tokens = words(query);
  return drinks
    .filter(({ name, ingredients }) => {
      const labels = mode === 'name' ? [name] : ingredients.map(([ingredient]) => ingredient);
      return labels.some((label) => {
        const parts = words(label);
        return tokens.every((token) => parts.some((part) => part.startsWith(token)));
      });
    })
    .map(({ name }) => name);
}

// Limit completion to a matching title prefix. A complete word gets a normal space.
export function completeWord(query: string) {
  if (query.trim().length < 3 || /\s$/.test(query)) return null;
  const prefix = words(query).join(' ');
  const match = drinks.find(({ name }) => words(name).join(' ').startsWith(prefix));
  if (!match) return null;
  const suggestion = match.name.split(' ').slice(0, words(query).length).join(' ');
  return words(suggestion).join(' ') === prefix ? null : suggestion;
}

export function adjustStock(tenths: number, step: number) {
  return Math.max(0, tenths + step);
}

export function calculateTipOut(salesCents: number, tipsCents: number) {
  const bar = Math.round((salesCents * 2) / 100);
  const kitchen = Math.round(salesCents / 100);
  return { bar, kitchen, keep: tipsCents - bar - kitchen };
}
