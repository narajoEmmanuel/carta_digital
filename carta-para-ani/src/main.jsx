import christmasPreview from './navidad.html?raw';
import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { letters, countdown, isUnlocked as isDateUnlocked } from './letters.js';
import { details, seals, TOUCH_DURATION } from './scene.js';
import './styles.css';

const COVER = import.meta.env.BASE_URL + 'assets/carta_principal_v2.png';
const CHRISTMAS_COVER = import.meta.env.BASE_URL + 'assets/portada_navidad_aprobada.png';

// Only the Vercel preview for design-ani receives this build-time flag.
// Production continues to use the real release dates.
const DESIGN_PREVIEW = import.meta.env.VITE_ANI_DESIGN_PREVIEW === 'true';
const isUnlocked = (letter, now) => (DESIGN_PREVIEW && letter.id === 'navidad') || isDateUnlocked(letter, now);

function App() {
  const [selected, setSelected] = useState(null);
  const [now, setNow] = useState(Date.now);
  const [tapped, setTapped] = useState(null);
  const dialog = useRef(null);
  const origin = useRef(null);
  const animationTimer = useRef(null);
  const tapSequence = useRef(0);

  useEffect(() => {
    const refresh = () => setNow(Date.now());
    const interval = setInterval(refresh, 1000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      clearInterval(interval);
      clearTimeout(animationTimer.current);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  useEffect(() => {
    if (selected && !dialog.current.open) dialog.current.showModal();
  }, [selected]);

  function touch(item, event, open = false) {
    clearTimeout(animationTimer.current);
    if (open) {
      origin.current = event.currentTarget;
      setTapped(null);
      setNow(Date.now());
      setSelected(item);
      return;
    }
    // Native haptic feedback is optional; iPhone web browsers may not support it.
    try { navigator.vibrate?.(22); } catch { /* visual feedback remains available */ }
    const sequence = ++tapSequence.current;
    setTapped({ id: item.id, sequence });
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    animationTimer.current = setTimeout(() => {
      setTapped(null);
    }, reducedMotion ? 0 : TOUCH_DURATION);
  }

  function closeLetter() { dialog.current.close(); }

  const viewer = useRef(null);
  useEffect(() => {
    function onMessage(event) {
      if (event.origin === location.origin && event.source === viewer.current?.contentWindow && event.data === 'cerrar-navidad') closeLetter();
    }
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  function onClose() {
    setSelected(null);
    origin.current?.focus({ preventScroll: true });
  }

  function renderZone(item, isLetter = false) {
    const seal = isLetter ? seals[item.id] : null;
    return (
      <div key={item.id} className="hit-zone"
        style={{ clipPath: 'polygon(' + item.polygon + ')' }}>
        <button
          className="envelope"
          type="button"
          aria-label={item.title + (isLetter
            ? isUnlocked(item, now) ? ', disponible' : ', disponible el ' + item.displayDate
            : '')}
          onClick={event => touch(item, event, isLetter)}
        />
        {seal && (
          <img aria-hidden="true" alt=""
            className={'seal-heartbeat' + (tapped?.id === item.id ? ' seal-heartbeat--hidden' : '')}
            src={COVER} width="852" height="1846" draggable="false"
            style={{
              '--seal-mask': seal.mask,
              '--seal-origin': seal.origin,
              '--seal-delay': seal.delay
            }} />
        )}
        {tapped?.id === item.id && (
          <img key={tapped.sequence} aria-hidden="true" alt="" className="touch-vibration"
            src={COVER} width="852" height="1846" draggable="false" />
        )}
      </div>
    );
  }

  const showChristmasCover = selected?.id === 'navidad' && isUnlocked(selected, now);

  return (
    <main className="experience" aria-label="Carta para Ani">
      <div className="scene">
        <img className="cover" src={COVER} alt="Tres sobres sobre una mesa de madera" draggable="false" width="852" height="1846" />
        {details.map(item => renderZone(item))}
        {letters.map(item => renderZone(item, true))}
      </div>
      <dialog ref={dialog} className={'letter-dialog ' + (selected?.color || '') + (showChristmasCover ? ' letter-dialog--photo' : '')} onClose={onClose}
        onClick={event => { if (!showChristmasCover && event.target === dialog.current) closeLetter(); }}
        aria-labelledby="letter-title">
        {showChristmasCover ? (
          <section className="christmas-cover">
            <h1 id="letter-title" className="sr-only">Carta de Navidad</h1>
            {DESIGN_PREVIEW ? (
              <iframe ref={viewer} title="Navidad" srcDoc={christmasPreview} style={{display:'block', width:'100%', height:'100%', border:0, position:'absolute', inset:0}} />
            ) : <>
            <img src={CHRISTMAS_COVER} alt="Feliz Navidad. De: Emma. Carta con corona de flores dibujadas a lápiz." width="887" height="1774" draggable="false" />
            <button type="button" className="christmas-back" aria-label="Volver a las tres cartas" onClick={closeLetter} autoFocus>‹</button>
            </>}
          </section>
        ) : selected && (
          <section className="letter-status">
            <h1 id="letter-title">{selected.title}</h1>
            {isUnlocked(selected, now) ? <p>La carta aún está en preparación.</p> : <>
              <p>Se abre el {selected.displayDate}</p>
              {selected.id !== 'navidad' && (
                <div className="countdown" role="timer" aria-label="Tiempo para abrir la carta">
                  {countdown(selected, now).map((value,i) => (
                    <span key={i}>{String(value).padStart(2,'0')}
                      <small>{(value === 1 ? ['día','hora','minuto','segundo'] : ['días','horas','minutos','segundos'])[i]}</small>
                    </span>
                  ))}
                </div>
              )}
            </>}
            <button type="button" className="return-button" onClick={closeLetter} autoFocus>Volver</button>
          </section>
        )}
      </dialog>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);

