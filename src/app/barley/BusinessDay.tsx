'use client';

import { useState } from 'react';

const cutoff = 4 * 60;

function clock(minutes: number) {
  const hours = Math.floor(minutes / 60);
  return (hours || 12) + ':' + String(minutes % 60).padStart(2, '0') + ' a.m.';
}

export default function BusinessDay() {
  const [minutes, setMinutes] = useState(cutoff - 1);
  const date = minutes < cutoff ? 'July 14' : 'July 15';

  return (
    <figure className="business-day">
      <figcaption>Edmonton · July 15 · 4 a.m. cutoff</figcaption>
      <div className="result">
        <div>
          Local time<b>{clock(minutes)}</b>
        </div>
        <div>
          Business date<b aria-live="polite">{date}</b>
        </div>
      </div>
      <label htmlFor="time">Change the time a closing task is completed</label>
      <input
        type="range"
        id="time"
        min={0}
        max={360}
        step={1}
        value={minutes}
        aria-valuetext={clock(minutes)}
        onChange={(e) => setMinutes(e.target.valueAsNumber)}
      />
      <div className="ticks" aria-hidden="true">
        <span>Midnight</span>
        <span>4 a.m.</span>
        <span>6 a.m.</span>
      </div>
      <div className="examples">
        {[cutoff - 1, cutoff].map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setMinutes(value)}
            aria-pressed={minutes === value}
          >
            {clock(value)}
          </button>
        ))}
      </div>
    </figure>
  );
}
