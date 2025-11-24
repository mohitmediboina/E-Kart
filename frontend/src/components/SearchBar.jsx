import { useNavigate, useSearchParams } from "react-router-dom";
import { useState, useEffect } from "react";
import searchimag from "../../public/searchimg.png";
import { BACKEND_URL } from "../config/config.js";

export default function SearchBar() {
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q");
  const [query, setQuery] = useState(q);
  const [suggestions, setSuggestions] = useState([]);
  const [focused, setFocused] = useState(false);
  const navigate = useNavigate();

  const goSearch = () => {
    if (!query) return;
    navigate(`/s/results?q=${query}`);
    setSuggestions([]);
  };

  useEffect(() => {
    if (!query?.trim()) return ;

    const timer = setTimeout(async () => {
      const res = await fetch(`${BACKEND_URL}/search?q=${query}`);
      const data = await res.json();
      if (focused) setSuggestions(data);
    }, 300);

    return () => clearTimeout(timer);
  }, [query, focused]);

  return (
    <div className="relative w-full">
      <div className="flex items-center">
        <input
          className="w-full px-4 py-2 border-[1px] border-stone-400 md:min-w-[350px] rounded-full shadow-lg outline-none text-sm"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && goSearch()}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 150)}
          placeholder="Search products..."
        />

        <button className="w-[40px]" onClick={goSearch}>
          <img src={searchimag} className="w-full" />
        </button>
      </div>

      {focused && suggestions.length > 0 && (
        <ul className="absolute bg-white w-full mt-1 shadow-lg rounded-md z-50">
          {suggestions.map((s) => (
            <li
              key={s._id}
              onMouseDown={() => {
                // 👈 This guarantees click works BEFORE blur
                setQuery(s.title);
                setSuggestions([]);

                // optional: auto navigate
                // navigate(`/s/results?q=${s.title}`);
              }}
              className="px-4 py-2 cursor-pointer hover:bg-gray-100"
            >
              {s.title}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
