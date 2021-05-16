import React, { useState } from 'react';

function randomHex() {
  const value = Math.floor(Math.random() * 0x1000000);
  return '#' + value.toString(16).padStart(6, '0');
}

function textColor(hex) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  return r * 0.299 + g * 0.587 + b * 0.114 > 150 ? '#1a1a1e' : '#ffffff';
}

const newSwatch = () => ({ hex: randomHex(), locked: false });

export default function App() {
  const [swatches, setSwatches] = useState(() => Array.from({ length: 5 }, newSwatch));
  const [copied, setCopied] = useState('');

  function generate() {
    setSwatches(swatches.map(s => (s.locked ? s : newSwatch())));
    setCopied('');
  }

  function toggleLock(index) {
    setSwatches(swatches.map((s, i) => (i === index ? { ...s, locked: !s.locked } : s)));
  }

  async function copy() {
    const css = swatches.map((s, i) => `--color-${i + 1}: ${s.hex};`).join('\n');
    try {
      await navigator.clipboard.writeText(css);
      setCopied('Copied as CSS variables.');
    } catch (err) {
      setCopied('Could not reach the clipboard.');
    }
  }

  return (
    <div className="app">
      <h1>Palette Picker</h1>
      <div className="swatches" id="swatches">
        {swatches.map((s, i) => (
          <div key={i} className="sw" style={{ background: s.hex, color: textColor(s.hex) }}>
            <button aria-pressed={s.locked} onClick={() => toggleLock(i)}>
              {s.locked ? 'Unlock' : 'Lock'}
            </button>
            <span>{s.hex}</span>
          </div>
        ))}
      </div>
      <button id="gen" onClick={generate}>
        Generate
      </button>
      <button id="copy" onClick={copy}>
        Copy CSS
      </button>
      <p role="status">{copied}</p>
    </div>
  );
}
