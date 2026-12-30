'use client';

import { useState } from 'react';
import { FiCheck, FiClock, FiRefreshCw, FiAlertCircle, FiRepeat } from 'react-icons/fi';

const bar = { start: 17, end: 22 };
const options = [null, { start: 15, end: 17 }, { start: 19, end: 23 }];
const hours = [15, 17, 19, 21, 23];

type Shift = typeof bar;

function range({ start, end }: Shift) {
  return `${start - 12}–${end - 12} pm`;
}

// The demo only covers same-day shifts. Touching endpoints are allowed.
function overlaps(a: Shift, b: Shift) {
  return a.start < b.end && a.end > b.start;
}

function period({ start, end }: Shift) {
  return {
    left: `${((start - 15) / 8) * 100}%`,
    width: `${((end - start) / 8) * 100}%`,
  };
}

export default function ShiftSwap() {
  const [other, setOther] = useState<Shift | null>(options[2]);
  const [attempted, setAttempted] = useState(false);
  const conflict = other && overlaps(other, bar);
  const blocked = attempted && conflict;
  const approved = attempted && !conflict;
  const owner = approved ? 'Sam' : 'Alex';

  function choose(shift: Shift | null) {
    setOther(shift);
    setAttempted(false);
  }

  return (
    <section className="swap" id="shift-swap" aria-labelledby="swap-title">
      <div className="swap-banner">
        <FiRepeat aria-hidden="true" /> Interactive demo
        <button type="button" onClick={() => choose(options[2])}>
          <FiRefreshCw aria-hidden="true" /> Reset
        </button>
      </div>
      <div className="swap-body">
        <h2 id="swap-title">Friday’s shift swap</h2>
        <p>
          Sam agreed to cover Alex’s bar shift. You’re the manager. What if Sam picked up a patio
          shift while waiting for your approval?
        </p>
        <fieldset>
          <legend>Sam’s patio shift</legend>
          <div className="swap-options">
            {options.map((shift) => (
              <button
                type="button"
                key={shift?.start ?? 'none'}
                aria-pressed={other === shift}
                onClick={() => choose(shift)}
              >
                {shift ? range(shift) : 'None'}
              </button>
            ))}
          </div>
        </fieldset>
        <div className="swap-grid" aria-label="Friday schedule" role="group">
          <div className="swap-time" aria-hidden="true">
            {hours.map((hour) => (
              <span key={hour}>{hour - 12} pm</span>
            ))}
          </div>
          <div className="swap-track">
            <div className="swap-bar" style={period(bar)}>
              {owner} · Bar<span className="sr-only">, {range(bar)}</span>
            </div>
          </div>
          <div className="swap-track">
            {other ? (
              <div className="swap-patio" style={period(other)}>
                Sam<span className="sr-only"> · Patio, {range(other)}</span>
              </div>
            ) : (
              <div className="swap-free">No patio shift</div>
            )}
          </div>
          {blocked && other && (
            <div
              className="swap-clash"
              aria-hidden="true"
              style={period({
                start: Math.max(bar.start, other.start),
                end: Math.min(bar.end, other.end),
              })}
            />
          )}
        </div>
        <button
          className="swap-action"
          type="button"
          onClick={() =>
            attempted ? choose(blocked ? options[1] : options[2]) : setAttempted(true)
          }
        >
          {blocked ? 'Try a 3–5 pm patio shift' : approved ? 'Try the overlap' : 'Approve swap'}
        </button>
        <div
          className={`swap-note ${approved ? 'is-approved' : blocked ? 'is-blocked' : ''}`}
          role="status"
          aria-atomic="true"
        >
          {blocked ? (
            <>
              <FiAlertCircle aria-hidden="true" />
              Sam would be in two places from 7 to 10 pm. The request stays pending and Alex keeps
              the bar shift.
            </>
          ) : approved ? (
            <>
              <FiCheck aria-hidden="true" />
              {other
                ? 'Approved. Sam finishes on the patio at 5 pm and starts at the bar at 5 pm.'
                : 'Approved. Sam now covers the bar from 5 to 10 pm. Alex is off that shift.'}
            </>
          ) : (
            <>
              <FiClock aria-hidden="true" />
              Pending approval. Alex is still on the bar schedule from 5 to 10 pm.
            </>
          )}
        </div>
      </div>
    </section>
  );
}
