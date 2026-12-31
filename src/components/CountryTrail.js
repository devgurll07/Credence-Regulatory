"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import { countryPages, countryHref, largeFlag } from "../data/countryPages";
import "./country-trail.css";

const N = countryPages.length;
const SPEED = 0.42; // cards per second while it moves by itself
const wrap = (i) => ((i % N) + N) % N;

// Where a card stands. d = distance from the centre, in cards (negative = left).
function place(d) {
  const a = Math.abs(d);
  const near = Math.min(a, 1);
  const x = Math.sign(d) * (near * 0.68 + Math.max(a - 1, 0) * 0.46);
  const scale = a < 1 ? 1 - 0.22 * a : Math.max(0.78 - (a - 1) * 0.1, 0.3);
  return {
    transform: `translateX(${(x * 100).toFixed(2)}%) perspective(900px) rotateY(${(-Math.sign(d) * near * 24).toFixed(2)}deg) scale(${scale.toFixed(4)})`,
    zIndex: 100 - Math.round(a * 10),
    opacity: Math.max(0, Math.min(1, 6.2 - a)).toFixed(3),
    visibility: a > 6.2 ? "hidden" : "visible",
  };
}
// Shortest way round the loop from the centre to card i
const distance = (i, pos) => wrap(i - pos + N / 2) - N / 2;

export default function CountryTrail() {
  const stage = useRef(null);
  const cards = useRef([]);
  const move = useRef({ pos: 0, target: 0, hold: false, drag: null, moved: false, playing: true });
  const [centre, setCentre] = useState(0);
  const [playing, setPlaying] = useState(true);

  function play(on) {
    move.current.playing = on;
    if (!on) move.current.target = Math.round(move.current.target);
    setPlaying(on);
  }

  useEffect(() => {
    const m = move.current;
    const el = stage.current;
    let frame = 0;
    let last = 0;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      m.playing = false;
      setTimeout(() => setPlaying(false));
    }

    function tick(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (m.playing && !m.hold && !m.drag) m.target += SPEED * dt;
      m.pos += (m.target - m.pos) * Math.min(1, dt * 7);
      cards.current.forEach((c, i) => c && Object.assign(c.style, place(distance(i, m.pos))));
      setCentre(wrap(Math.round(m.pos)));
      frame = requestAnimationFrame(tick);
    }

    // Runs only while the section is on the screen
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    seen.observe(el);

    // Sideways scrolling on a trackpad or with shift + mouse wheel. Normal page scrolling is not touched.
    let idle;
    function onWheel(e) {
      const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
      if (Math.abs(dx) < Math.abs(e.shiftKey ? 0 : e.deltaY)) return;
      e.preventDefault();
      m.target += dx / 260;
      clearTimeout(idle);
      idle = setTimeout(() => (m.target = Math.round(m.target)), 180);
    }
    el.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(idle);
      seen.disconnect();
      el.removeEventListener("wheel", onWheel);
    };
  }, []);

  function step(by) {
    play(false);
    move.current.target = Math.round(move.current.target) + by;
  }

  function onPointerDown(e) {
    if (e.button) return;
    move.current.moved = false;
    move.current.drag = { x: e.clientX, from: move.current.target, id: e.pointerId };
  }
  function onPointerMove(e) {
    const m = move.current;
    if (!m.drag) return;
    const dx = e.clientX - m.drag.x;
    if (!m.moved && Math.abs(dx) > 6) {
      m.moved = true; // a drag, not a click
      stage.current.setPointerCapture(m.drag.id);
    }
    if (m.moved) m.target = m.drag.from - dx / (stage.current.querySelector("li").offsetWidth * 0.6);
  }
  function endDrag() {
    const m = move.current;
    if (m.drag && m.moved) m.target = Math.round(m.target);
    m.drag = null;
  }

  const now = countryPages[centre];

  return (
    <section className="cr-trail" aria-labelledby="cr-trail-title">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 id="cr-trail-title" className="cr-title">Compliance, country by country</h2>
        <p className="mt-3 sm:text-lg">Every market has its own rules. Choose a country to see its services.</p>
      </div>

      <div
        ref={stage}
        className="cr-trail-stage"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerEnter={(e) => e.pointerType === "mouse" && (move.current.hold = true)}
        onPointerLeave={() => (move.current.hold = false)}
        onClickCapture={(e) => {
          if (move.current.moved && e.detail) e.preventDefault();
        }}
      >
        <ul>
          {countryPages.map((c, i) => (
            <li key={c.slug} ref={(el) => { cards.current[i] = el; }} style={place(distance(i, 0))}>
              <Link
                href={countryHref(c)}
                draggable={false}
                title={c.name}
                aria-label={`${c.name}: ${c.ready ? "view services" : "coming soon"}`}
                onFocus={(e) => {
                  if (!e.currentTarget.matches(":focus-visible")) return;
                  play(false);
                  move.current.target += distance(i, move.current.target);
                }}
              >
                <Image src={largeFlag(c)} alt="" width={640} height={640} sizes="(min-width: 1300px) 208px, 40vw" draggable={false} />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="px-4 text-center">
        <p className="cr-trail-name">{now.name}</p>
        <p className="mt-1">{now.ready ? "Services available" : "Coming soon"}</p>

        <div className="mt-5 flex items-center justify-center gap-3">
          <button type="button" className="cr-trail-btn" onClick={() => step(-1)} aria-label="Previous country"><ArrowLeft aria-hidden="true" /></button>
          <Link href={countryHref(now)} className="cr-nav-btn cr-nav-solid cr-btn-big">
            {now.ready ? "View services" : "Open page"} <ArrowRight aria-hidden="true" />
          </Link>
          <button type="button" className="cr-trail-btn" onClick={() => step(1)} aria-label="Next country"><ArrowRight aria-hidden="true" /></button>
          <button type="button" className="cr-trail-btn" onClick={() => play(!playing)} aria-label={playing ? "Stop the movement" : "Start the movement"}>
            {playing ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
          </button>
        </div>
        <Link href="/countries" className="mt-5 inline-block py-2 font-semibold text-gold underline-offset-4 hover:underline">See all countries</Link>
      </div>
    </section>
  );
}
