'use client';

import { useId, useRef, useState, type ReactNode } from 'react';
import { FiChevronDown, FiRefreshCw, FiSearch, FiX } from 'react-icons/fi';
import {
  adjustStock,
  calculateTipOut,
  completeWord,
  drinks,
  searchRecipes,
  type SearchMode,
} from './demo';

function Example({
  id,
  title,
  children,
  reset,
}: {
  id: string;
  title: string;
  children: ReactNode;
  reset: () => void;
}) {
  return (
    <div className="example" role="region" id={id} aria-labelledby={id + '-title'}>
      <div className="example-top">
        Interactive demo · Sample data
        <button type="button" aria-label={'Reset ' + title.toLowerCase()} onClick={reset}>
          <FiRefreshCw aria-hidden="true" /> Reset
        </button>
      </div>
      <div className="example-body">
        <h2 id={id + '-title'}>{title}</h2>
        {children}
      </div>
    </div>
  );
}

// Each drink has a different glass, garnish and fill.
function Glass({ name }: { name: string }) {
  const tall = name === 'Mojito' || name === 'Paloma';
  const rocks = name === 'Lime Caipirinha';
  const coffee = name === 'Espresso Martini';
  return (
    <svg
      className="glass"
      viewBox="0 0 56 56"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="54"
        height="54"
        rx="15"
        fill={coffee ? '#f7e8db' : tall ? '#e2f2ed' : rocks ? '#e8f2d9' : '#fff0ca'}
      />
      {tall || rocks ? (
        <>
          <path
            d={rocks ? 'M14 23H42L39 44H17Z' : 'M17 15H39L37 45H19Z'}
            fill="white"
            stroke="#4b5749"
            strokeWidth="1.7"
          />
          <path
            d={rocks ? 'M16 28H40L38 42H18Z' : 'M19 20H37L35.5 43H20.5Z'}
            fill={name === 'Paloma' ? '#f99e7b' : rocks ? '#cee279' : '#93d9b4'}
          />
          <path d="M21 33l6 -3 3 6 -6 3Z M29 27l6 1 -1 6 -6 -1Z" fill="white" opacity=".66" />
          <path d="M29 33L38 9" stroke="#586d41" strokeWidth="1.7" />
        </>
      ) : (
        <>
          <path
            d="M10 17H46L28 34ZM28 34V44M19 44H37"
            fill="white"
            stroke="#534735"
            strokeWidth="1.8"
          />
          <path d="M15 20H41L28 32Z" fill={coffee ? '#784327' : '#ffc946'} />
        </>
      )}
      {coffee ? (
        <path d="M23 18l2 1m2 -2 2 1m2 0 2 -1" stroke="#7d4428" strokeWidth="2.5" />
      ) : (
        <g transform={rocks ? 'translate(17 21)' : 'translate(16 15)'}>
          <circle r="7.5" stroke="#5a7a38" strokeWidth="1.5" fill="#bfdc6a" />
          <path d="M0 -6V6M-5 -3L5 3M-5 3L5 -3" stroke="#ffffd8" strokeWidth="1.5" />
        </g>
      )}
    </svg>
  );
}

export function Recipes() {
  const [mode, setMode] = useState<SearchMode>('name');
  const [query, setQuery] = useState('lime');
  const [open, setOpen] = useState('');
  const [batch, setBatch] = useState(1);
  const input = useRef<HTMLInputElement>(null);
  const results = searchRecipes(query, mode);
  const suggestion = mode === 'name' ? completeWord(query) : null;

  function search(value: string) {
    setOpen('');
    setQuery(value);
  }
  function accept() {
    if (!suggestion) return;
    search(suggestion + ' ');
    input.current?.focus();
  }

  return (
    <Example
      title="Bar recipes"
      id="recipes"
      reset={() => {
        setMode('name');
        search('lime');
      }}
    >
      <div className="choices" role="group" aria-label="Search by">
        {(['name', 'ingredient'] as const).map((key) => (
          <button
            type="button"
            key={key}
            aria-pressed={mode === key}
            onClick={() => {
              setMode(key);
              setOpen('');
            }}
          >
            {key === 'name' ? 'Recipe name' : 'Ingredient'}
          </button>
        ))}
      </div>
      <div className="search-row">
        <FiSearch aria-hidden="true" />
        <input
          ref={input}
          type="text"
          autoComplete="off"
          spellCheck={false}
          aria-label="Search bar recipes"
          placeholder={mode === 'name' ? 'Find a drink' : 'Find an ingredient'}
          value={query}
          maxLength={60}
          onChange={(event) => search(event.target.value)}
          onKeyDown={(event) => {
            const field = event.currentTarget;
            if (
              suggestion &&
              event.key === ' ' &&
              !event.ctrlKey &&
              !event.metaKey &&
              !event.altKey &&
              !event.nativeEvent.isComposing &&
              field.selectionStart === query.length &&
              field.selectionEnd === query.length
            ) {
              event.preventDefault();
              accept();
            }
          }}
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              search('');
              input.current?.focus();
            }}
          >
            <FiX aria-hidden="true" />
          </button>
        )}
      </div>
      {suggestion && (
        <button type="button" className="suggestion" onClick={accept}>
          Complete “{suggestion}” <kbd>Space</kbd>
        </button>
      )}
      <div className="matches" role="status">
        {results.length === 0
          ? 'No matches. Try “lime” or clear the search.'
          : results.length === 1
            ? '1 recipe'
            : results.length + ' recipes'}
      </div>
      {drinks
        .filter((drink) => results.includes(drink.name))
        .map((drink) => (
          <div key={drink.name} className="drink">
            <button
              type="button"
              className="recipe-toggle"
              aria-expanded={open === drink.name}
              onClick={() => {
                setOpen(open === drink.name ? '' : drink.name);
                setBatch(1);
              }}
            >
              <Glass name={drink.name} />
              <span>
                {drink.name}
                <span>
                  {mode === 'name'
                    ? drink.base
                    : drink.ingredients.map(([name]) => name).join(' · ')}
                </span>
              </span>
              <FiChevronDown aria-hidden="true" />
            </button>
            {open === drink.name && (
              <div className="amounts">
                <div className="choices" role="group" aria-label="Servings">
                  {[1, 2, 3].map((size) => (
                    <button
                      type="button"
                      key={size}
                      aria-pressed={batch === size}
                      onClick={() => setBatch(size)}
                    >
                      {size}×
                    </button>
                  ))}
                </div>
                <dl aria-live="polite">
                  {drink.ingredients.map(([name, qty]) => (
                    <div key={name}>
                      <dt>{name}</dt>
                      <dd>{qty * batch} ml</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>
        ))}
      <p className="example-hint">
        Switch to Ingredient to find every drink that uses lime. Open a recipe to change the batch
        size.
      </p>
    </Example>
  );
}

function Bottle({ fraction }: { fraction: number }) {
  const shape = useId();
  return (
    <svg width="52" height="102" viewBox="0 0 52 102" aria-hidden="true">
      <defs>
        <clipPath id={shape}>
          <rect x="6" y={90 - 60 * fraction} width="40" height={60 * fraction} />
        </clipPath>
      </defs>
      <path
        d="M20 7h12v17c0 10 13 7 13 19v48q0 6-6 6H13q-6 0-6-6V43c0-12 13-9 13-19Z"
        fill="#fff"
        stroke="#605033"
        strokeWidth="2"
      />
      <rect x="18" y="3" width="16" height="10" rx="2" fill="#564327" />
      <rect
        x="11"
        y="33"
        width="30"
        height="57"
        rx="7"
        fill="#eca632"
        clipPath={`url(#${shape})`}
      />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
        <path
          key={n}
          d={`M11 ${90 - 6 * n}h${n % 5 === 0 ? 11 : 5}`}
          stroke="#805011"
          strokeWidth="1.6"
        />
      ))}
    </svg>
  );
}

export function Stock() {
  const [count, setCount] = useState(98);
  const whole = Math.floor(count / 10);
  const part = count % 10;
  return (
    <Example title="Bottle count" id="inventory" reset={() => setCount(98)}>
      <div className="bottle-count">
        <Bottle fraction={part / 10} />
        <div role="status" aria-atomic="true">
          <b>{(count / 10).toFixed(1)}</b> {count === 10 ? 'bottle' : 'bottles'}
          <div>
            {whole} sealed {part ? ' + ' + part * 10 + '% of an open bottle' : ' · No open bottle'}
          </div>
        </div>
      </div>
      {[10, 1].map((unit) => (
        <div key={unit} className="quantity">
          {unit === 10 ? 'Whole bottles' : 'Tenths'}
          {[-unit, unit].map((step) => (
            <button
              type="button"
              key={step}
              disabled={count === 0 && step < 0}
              aria-label={
                (step < 0 ? 'Remove ' : 'Add ') + (unit === 10 ? 'one bottle' : 'one tenth')
              }
              onClick={() => setCount((n) => adjustStock(n, step))}
            >
              {step < 0 ? '−' : '+'}
              {unit / 10}
            </button>
          ))}
        </div>
      ))}
      <p className="example-hint">
        Try taking four tenths off the count, then adding a sealed bottle.
      </p>
    </Example>
  );
}

const jobs = [
  { name: 'Stock the bar', when: 'Daily' },
  { name: 'Clean the grills', when: 'Weekly' },
  { name: 'Deep clean the ice bin', when: 'Monthly' },
  { name: 'Wipe down the counter', when: 'Daily' },
];

export function Tasks() {
  const [day, setDay] = useState(0);
  const [done, setDone] = useState<string[]>([]);
  const list = jobs.filter((task) => day === 0 || task.when === 'Daily');
  const total = list.filter((task) => done.includes(day + task.name)).length;
  return (
    <Example
      title="What’s due"
      id="tasks"
      reset={() => {
        setDay(0);
        setDone([]);
      }}
    >
      <div className="choices" role="group" aria-label="Checklist day">
        {['Monday, June 1', 'Tuesday, June 2'].map((label, i) => (
          <button type="button" key={label} aria-pressed={day === i} onClick={() => setDay(i)}>
            {label}
          </button>
        ))}
      </div>
      <div className="task-count" role="status">
        {total === list.length ? 'All done' : total + ' of ' + list.length + ' done'}
      </div>
      <progress aria-label="Checklist progress" max={list.length} value={total} />
      {list.map((task) => {
        const key = day + task.name;
        return (
          <label key={key} className="job">
            <input
              type="checkbox"
              checked={done.includes(key)}
              onChange={() =>
                setDone((items) =>
                  items.includes(key) ? items.filter((k) => k !== key) : [...items, key],
                )
              }
            />
            <span>{task.name}</span>
            <span>{task.when}</span>
          </label>
        );
      })}
      <p className="example-hint">
        Check off a daily task, then open the next day. Each day has its own list.
      </p>
    </Example>
  );
}

const money = new Intl.NumberFormat('en-CA', { style: 'currency', currency: 'CAD' });
const fields = ['Net sales', 'Tips collected'];
const initialAmounts = ['1850.00', '320.00'];

export function Tips() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState(initialAmounts);
  const [error, setError] = useState('');
  const result = calculateTipOut(
    Math.round(Number(values[0]) * 100),
    Math.round(Number(values[1]) * 100),
  );
  const input = useRef<HTMLInputElement>(null);
  function reset() {
    setValues(initialAmounts);
    setStep(0);
    setError('');
  }
  function advance() {
    if (!/^\d{1,7}(\.\d{1,2})?$/.test(values[step])) {
      setError('Enter 0 to 9,999,999.99 with up to two decimal places. Leave out commas.');
      input.current?.focus();
      return;
    }
    setError('');
    setStep(step + 1);
  }
  return (
    <Example title="Server tip-out" id="tips" reset={reset}>
      <div className="receipt">
        <b>{step === 2 ? 'Your entries' : 'Sample receipt'}</b>
        <dl>
          {fields.map((label, i) => (
            <div key={label} className={i === step ? 'receipt-active' : ''}>
              <dt>{label}</dt>
              <dd>{money.format(Number(step === 2 ? values[i] : initialAmounts[i]))}</dd>
            </div>
          ))}
        </dl>
      </div>
      {step < 2 ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            advance();
          }}
        >
          <label className="money-field" htmlFor="receipt-value">
            {step + 1} of 2 · {fields[step]}
          </label>
          <div className="search-row">
            $
            <input
              id="receipt-value"
              ref={input}
              inputMode="decimal"
              value={values[step]}
              maxLength={10}
              aria-invalid={!!error}
              onFocus={(e) => e.target.select()}
              onChange={(e) => {
                setValues(values.map((v, i) => (i === step ? e.target.value : v)));
                setError('');
              }}
            />
          </div>
          {error && (
            <p className="input-error" role="alert">
              {error}
            </p>
          )}
          <div className="tip-actions">
            {step === 1 && (
              <button
                type="button"
                onClick={() => {
                  setStep(0);
                  setError('');
                }}
              >
                Back
              </button>
            )}
            <button type="submit">{step === 0 ? 'Next' : 'Calculate tip-out'}</button>
          </div>
        </form>
      ) : (
        <>
          <div role="status" className="tip-summary">
            <dl>
              {[
                ['Bar', result.bar],
                ['Kitchen', result.kitchen],
                [result.keep < 0 ? 'Shortfall' : 'You keep', Math.abs(result.keep)],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{money.format(Number(value) / 100)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <button className="tip-edit" type="button" onClick={() => setStep(0)}>
            Edit amounts
          </button>
        </>
      )}
      <p className="example-hint">
        This example uses 2% of net sales for the bar and 1% for the kitchen. Try the sample amounts
        or enter your own.
      </p>
    </Example>
  );
}
