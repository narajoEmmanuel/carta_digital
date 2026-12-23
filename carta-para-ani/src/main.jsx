import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { letters, isUnlocked as isDateUnlocked } from './letters.js';
import './styles.css';

const COVER = import.meta.env.BASE_URL + 'assets/carta_principal_v2.png';

// Only the Vercel preview for design-ani receives this build-time flag.
// Production continues to use the real release dates.
const DESIGN_PREVIEW = import.meta.env.VITE_ANI_DESIGN_PREVIEW === 'true';
const isUnlocked = (letter, now) => DESIGN_PREVIEW || isDateUnlocked(letter, now);

function App() {
  const [selected, setSelected] = useState(null);
  const [now, setNow] = useState(Date.now);
  const dialog = useRef(null);
  const origin = useRef(null);

  useEffect(() => {
    const refresh = () => setNow(Date.now());
    const interval = setInterval(refresh, 1000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  useEffect(() => {
    if (selected && !dialog.current.open) dialog.current.showModal();
  }, [selected]);

  function openLetter(letter, event) {
    origin.current = event.currentTarget;
    setNow(Date.now());
    setSelected(letter);
  }

  function closeLetter() {
    dialog.current.close();
  }

  function onClose() {
    setSelected(null);
    origin.current?.focus({ preventScroll: true });
  }

  return (
    <main className="experience" aria-label="Carta para Ani">
      <div className="scene">
        <img className="cover" src={COVER} alt="Tres sobres sobre una mesa de madera" draggable="false" width="852" height="1846" />
        {letters.map(letter => (
          <div key={letter.id} className="hit-zone" style={{ clipPath: 'polygon(' + letter.polygon + ')' }}>
            <button
              className="envelope"
              type="button"
              aria-label={letter.title + (isUnlocked(letter, now) ? ', disponible' : ', disponible el ' + letter.displayDate)}
              onClick={event => openLetter(letter, event)}
            />
          </div>
        ))}
      </div>
      <dialog ref={dialog} className={'letter-dialog ' + (selected?.color || '')} onClose={onClose}
        onClick={event => { if (event.target === dialog.current) closeLetter(); }}
        aria-labelledby="letter-title">
        {selected && (
          <section className="letter-status">
            <h1 id="letter-title">{selected.title}</h1>
            <p>{isUnlocked(selected, now) ? 'La carta aún está en preparación.' : 'Se abre el ' + selected.displayDate + '.'}</p>
            <button type="button" className="return-button" onClick={closeLetter} autoFocus>Volver</button>
          </section>
        )}
      </dialog>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
