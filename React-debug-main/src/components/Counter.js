import { useState } from 'react';

export default function Counter({ initialCount = 0 }) {
  const [count, setCount] = useState(initialCount);
  // Derive double directly to avoid state sync bugs
  const double = count * 2;

  // Intentional issue: derives double only once, doesn't update when count changes
  // no effect needed; double derives from count

  return (
    <div className="row" style={{ alignItems: 'flex-start' }}>
      <div style={{ flex: 1 }}>
        <div className="counter-value">{count}</div>
        <div className="muted">Double: <span className="counter-double">{double}</span></div>
      </div>
      <div className="btn-group">
        <button type="button" aria-label="Increment" onClick={() => setCount((c) => c + 1)}>Increment</button>
        <button type="button" aria-label="Decrement" className="secondary" onClick={() => setCount((c) => Math.max(0, c - 1))}>Decrement</button>
        <button type="button" aria-label="Reset" className="danger" onClick={() => setCount(initialCount)}>Reset</button>
      </div>
    </div>
  );
}
