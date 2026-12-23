import { monitorReleases } from './updates.js';
import christmasLetter from './navidad.html?raw';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { letters, countdown, isUnlocked } from './letters.js';
import { details, seals, TOUCH_DURATION } from './scene.js';
import './styles.css';

const COVER = import.meta.env.BASE_URL + 'assets/carta_principal_v2.png';

function App() {
  useEffect(() => monitorReleases(), [])
  useEffect(() => {
    // Prepare the first spread while the recipient looks at the envelopes.
    const initial = ['lectura/0.webp','lectura/1.webp','hojas/m0.png','hojas/m1.png','mesa-verde.webp']
    const images = initial.map(path => {
      const img = new Image()
      img.decoding = 'async'
      img.fetchPriority = 'low'
      img.src = import.meta.env.BASE_URL + 'assets/' + path
      img.decode?.().catch(() => {})
      return img
    })
    return () => { images.length = 0 }
  }, [])
  const [selected, setSelected] = useState(null);
  const [now, setNow] = useState(Date.now);
  const [tapped, setTapped] = useState(null);
  const dialog = useRef(null);
  const origin = useRef(null);
  const animationTimer = useRef(null);
  const tapSequence = useRef(0);

  useEffect(() => {
    const refresh = () => setNow(Date.now());
    const interval = selected?.id === "navidad" ? null : setInterval(refresh, 1000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      clearInterval(interval);
      clearTimeout(animationTimer.current);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, [selected]);

  useLayoutEffect(() => {
    if (selected && !dialog.current.open) dialog.current.showModal();
  }, [selected]);

  function touch(item, event, open = false) {
    clearTimeout(animationTimer.current);
    if (open) {
      origin.current = event.currentTarget;
      setTapped(null);
      setNow(Date.now());
      setSelected({...item, opening:++tapSequence.current});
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

  function closeLetter() {
    dialog.current?.close();
    setSelected(null);
    origin.current?.focus({ preventScroll: true });
  }

  const viewer = useRef(null);
  useEffect(() => {
    function onMessage(event) {
      if (event.origin === location.origin && event.source === viewer.current?.contentWindow && event.data === 'cerrar-navidad') closeLetter();
    }
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  function onClose(event) {
    // Native close events may arrive after another envelope has opened.
    if (event.currentTarget !== dialog.current || event.currentTarget.open) return;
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
          <span aria-hidden="true" className="seal-heartbeat"
            style={{
              left: seal.x / 852 * 100 + '%',
              top: seal.y / 1846 * 100 + '%',
              width: seal.w / 852 * 100 + '%',
              height: seal.h / 1846 * 100 + '%',
              backgroundImage: 'url("' + COVER + '")',
              backgroundSize: (852 / seal.w * 100) + '% ' + (1846 / seal.h * 100) + '%',
              backgroundPosition: (seal.x / (852 - seal.w) * 100) + '% ' + (seal.y / (1846 - seal.h) * 100) + '%',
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
        <div className="piece piece-seals" style={{'--dw':64,'--x':0,'--y':-65}}>
          <img className="piece-image" src={import.meta.env.BASE_URL+'assets/scene/seals.webp'} alt="" draggable="false" />
          {details.filter(item => ["conchas","biblioteca","costa-rica"].includes(item.id)).map(item => renderZone(item))}
        </div>
        <div className="piece piece-gifts" style={{'--dw':68,'--x':133,'--y':0}}>
          <img className="piece-image" src={import.meta.env.BASE_URL+'assets/scene/gifts.webp'} alt="" draggable="false" />
          {details.filter(item => ["beads"].includes(item.id)).map(item => renderZone(item))}
        </div>
        <div className="piece piece-pen" style={{'--dw':32,'--x':169,'--y':-23}}>
          <img className="piece-image" src={import.meta.env.BASE_URL+'assets/scene/pen.webp'} alt="" draggable="false" />
          {details.filter(item => ["pen"].includes(item.id)).map(item => renderZone(item))}
        </div>
        <div className="piece piece-napkin" style={{'--dw':47,'--x':0,'--y':-102}}>
          <img className="piece-image" src={import.meta.env.BASE_URL+'assets/scene/napkin.webp'} alt="" draggable="false" />
          {details.filter(item => ["napkin","cuff"].includes(item.id)).map(item => renderZone(item))}
        </div>
        <div className="piece piece-cards" style={{'--dw':101,'--x':32,'--y':-110}}>
          <img className="piece-image" src={import.meta.env.BASE_URL+'assets/scene/cards.webp'} alt="" draggable="false" />
          {details.filter(item => ["paper"].includes(item.id)).map(item => renderZone(item))}
          {letters.map(item => renderZone(item, true))}
        </div>
      </div>
      <dialog key={selected?.opening ?? 0} ref={dialog} className={'letter-dialog ' + (selected?.color || '') + (showChristmasCover ? ' letter-dialog--photo' : '')} onClose={onClose}
        onClick={event => { if (!showChristmasCover && event.target === dialog.current) closeLetter(); }}
        aria-labelledby="letter-title">
        {showChristmasCover ? (
          <section className="christmas-cover">
            <h1 id="letter-title" className="sr-only">Carta de Navidad</h1>
            <iframe ref={viewer} title="Navidad" srcDoc={christmasLetter} style={{display:'block', width:'100%', height:'100%', border:0, position:'absolute', inset:0}} />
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


