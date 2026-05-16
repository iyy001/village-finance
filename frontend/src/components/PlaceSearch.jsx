import { useState, useRef, useEffect } from "react";
import { searchPlaces } from "../data/tamilnaduPlaces";

/**
 * PlaceSearch — Smart autocomplete for Tamil Nadu locations
 *
 * Searches across 200+ places with District → Taluk → Village hierarchy.
 * Keyboard navigable (↑ ↓ Enter Escape).
 *
 * Props:
 *   value      {string}   controlled value
 *   onChange   {fn}       called with { place, taluk, district, label }
 *   placeholder{string}
 *   lang       {"en"|"ta"}
 */
export default function PlaceSearch({ value, onChange, placeholder, lang = "en" }) {
  const [query, setQuery]           = useState(value || "");
  const [suggestions, setSuggestions] = useState([]);
  const [open, setOpen]             = useState(false);
  const [cursor, setCursor]         = useState(0);
  const wrapRef = useRef(null);

  useEffect(() => {
    const close = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const handleInput = (e) => {
    const val = e.target.value;
    setQuery(val);
    if (val.length >= 2) {
      const results = searchPlaces(val);
      setSuggestions(results);
      setOpen(results.length > 0);
      setCursor(0);
    } else {
      setSuggestions([]);
      setOpen(false);
    }
    if (!val) onChange({ place: "", taluk: "", district: "" });
  };

  const handleSelect = (item) => {
    setQuery(item.label);
    setSuggestions([]);
    setOpen(false);
    onChange(item);
  };

  const handleKey = (e) => {
    if (!open) return;
    if (e.key === "ArrowDown") setCursor((c) => Math.min(c + 1, suggestions.length - 1));
    if (e.key === "ArrowUp")   setCursor((c) => Math.max(c - 1, 0));
    if (e.key === "Enter")     { e.preventDefault(); handleSelect(suggestions[cursor]); }
    if (e.key === "Escape")    setOpen(false);
  };

  return (
    <div ref={wrapRef} className="place-search-wrap">
      <div className="place-input-row">
        <span className="place-pin">📍</span>
        <input
          className="place-input"
          value={query}
          onChange={handleInput}
          onKeyDown={handleKey}
          onFocus={() => suggestions.length > 0 && setOpen(true)}
          placeholder={placeholder || (lang === "ta" ? "இடத்தை தட்டச்சு செய்யுங்கள்..." : "Type place name...")}
          autoComplete="off"
        />
        {query && (
          <button
            className="place-clear"
            onClick={() => { setQuery(""); setSuggestions([]); setOpen(false); onChange({}); }}
          >
            ✕
          </button>
        )}
      </div>

      {open && (
        <ul className="place-dropdown" role="listbox">
          {suggestions.map((s, i) => (
            <li
              key={s.label}
              role="option"
              aria-selected={i === cursor}
              className={`place-option ${i === cursor ? "active" : ""}`}
              onMouseDown={() => handleSelect(s)}
              onMouseEnter={() => setCursor(i)}
            >
              <span className="place-option-name">{s.place}</span>
              <span className="place-option-meta">
                {s.taluk} Taluk · {s.district} District
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
