"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { allCountries, CONTINENTS } from "../data/allCountries";
import "./country-picker.css";

// Other names people type in the search box
const ALSO = { GB: "uk england britain", AE: "uae dubai", US: "usa america", TR: "turkey", CZ: "czech republic", KR: "korea", NL: "holland", MM: "burma", CI: "ivory coast" };

export const findCountry = (iso) => allCountries.find((c) => c.iso === iso);

function Flag({ iso }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`/flags/${iso.toLowerCase()}.webp`} alt="" width={24} height={18} loading="lazy" className="cr-pick-flag" />;
}

// Searchable country list with flags and a continent filter.
// showDial: the closed button shows "+91" instead of the country name (for phone fields).
// The list opens as wide as the nearest parent with className="cr-pick-row".
export default function CountryPicker({ value, onChange, showDial = false, label, id, className = "" }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [continent, setContinent] = useState("All");
  const [active, setActive] = useState(0);
  const box = useRef(null);
  const button = useRef(null);
  const list = useRef(null);
  const listId = useId();

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    const hits = allCountries.filter(
      (c) =>
        (continent === "All" || c.continent === continent) &&
        (!s || c.name.toLowerCase().includes(s) || c.iso.toLowerCase() === s || ALSO[c.iso]?.includes(s) || (/\d/.test(s) && c.dial.startsWith(`+${s.replace(/\D/g, "")}`)))
    );
    if (!s) return hits;
    // Names that start with the typed text come first
    return hits.sort((a, b) => b.name.toLowerCase().startsWith(s) - a.name.toLowerCase().startsWith(s));
  }, [q, continent]);

  useEffect(() => {
    if (!open) return;
    const outside = (e) => !box.current?.contains(e.target) && setOpen(false);
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  function show() {
    setQ("");
    setContinent("All");
    setActive(0);
    setOpen(!open);
  }

  function pick(c) {
    onChange(c.iso);
    setOpen(false);
    button.current?.focus();
  }

  function onKeyDown(e) {
    if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      button.current?.focus();
    } else if (e.key === "Enter") {
      e.preventDefault(); // never submits the form from the search box
      if (e.target.tagName === "BUTTON") e.target.click();
      else if (shown[active]) pick(shown[active]);
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.max(0, Math.min(shown.length - 1, active + (e.key === "ArrowDown" ? 1 : -1)));
      setActive(next);
      list.current?.children[next]?.scrollIntoView({ block: "nearest" });
    }
  }

  const current = findCountry(value);

  return (
    <div
      ref={box}
      className={`cr-pick ${className}`}
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        ref={button}
        type="button"
        id={id}
        className="cr-pick-btn"
        onClick={show}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${label}: ${current ? `${current.name}${showDial ? ` ${current.dial}` : ""}` : "not selected"}`}
      >
        {current ? (
          <>
            <Flag iso={current.iso} />
            <span className="truncate">{showDial ? current.dial : current.name}</span>
          </>
        ) : (
          <span className="text-[#66708c]">Select your country</span>
        )}
        <ChevronDown className={`cr-pick-arrow ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>

      {open && (
        <div className="cr-pick-panel" onKeyDown={onKeyDown}>
          <div className="cr-pick-search">
            <Search aria-hidden="true" />
            <input
              autoFocus
              type="text"
              role="combobox"
              aria-expanded="true"
              aria-controls={listId}
              aria-activedescendant={shown[active] ? `${listId}-${shown[active].iso}` : undefined}
              aria-label="Search country or code"
              placeholder="Search country or code"
              autoComplete="off"
              value={q}
              onChange={(e) => {
                setQ(e.target.value);
                setActive(0);
              }}
            />
          </div>
          <div className="cr-pick-chips no-scrollbar" role="group" aria-label="Continent">
            {["All", ...CONTINENTS].map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={continent === c}
                onClick={() => {
                  setContinent(c);
                  setActive(0);
                  if (list.current) list.current.scrollTop = 0;
                }}
              >
                {c}
              </button>
            ))}
          </div>
          <ul ref={list} id={listId} role="listbox" aria-label={label} className="cr-pick-list">
            {shown.map((c, i) => (
              <li
                key={c.iso}
                id={`${listId}-${c.iso}`}
                role="option"
                aria-selected={c.iso === value}
                data-active={i === active || undefined}
                onClick={() => pick(c)}
              >
                <Flag iso={c.iso} />
                <span className="min-w-0 flex-1">{c.name}</span>
                <span className="text-[#56607c]">{c.dial}</span>
              </li>
            ))}
          </ul>
          {shown.length === 0 && <p className="px-4 pb-4 text-sm">No country found.</p>}
        </div>
      )}
    </div>
  );
}
