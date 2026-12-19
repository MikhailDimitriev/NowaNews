import {useEffect, useRef, useState} from 'react';
import {useLocation} from "react-router";
import {SearchedNewsBody} from "~/features/search-news-body";
import type {Categories} from "~/entities/article";

const Search = ({category}: {category?: Categories}) => {
  const [query, setQuery] = useState<string>('')
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const location = useLocation()

  useEffect(() => {
    setQuery('')
    setIsOpen(false)
  }, [location]);

  useEffect(() => {
    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, []);

  const showResults = Boolean(query) && isOpen

  return (
    <div ref={containerRef} className="w-full flex flex-row items-center gap-3 xl:gap-5 relative xl:w-full">
      <label className="visually-hidden" htmlFor="news-search">Search news</label>
      <input
        id="news-search"
        className="max-w-45 xl:max-w-60 p-1.5 border-2 border-gray-400 rounded-xl self-stretch"
        type="search"
        name="q"
        autoComplete="off"
        placeholder={`Search${category ? ` by category ${category}` : ''}`}
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setIsOpen(true)
        }}
        onFocus={() => setIsOpen(true)}
        aria-expanded={showResults}
        aria-controls="search-results"
      />

      {showResults &&
        <div id="search-results">
          <SearchedNewsBody query={query} category={category} />
        </div>
      }

      <svg xmlns="http://www.w3.org/2000/svg" x="0px" y="0px" width="30" height="30" viewBox="0 0 50 50" className="fill-current hidden md:block" aria-hidden="true">
        <path d="M 21 3 C 11.621094 3 4 10.621094 4 20 C 4 29.378906 11.621094 37 21 37 C 24.710938 37 28.140625 35.804688 30.9375 33.78125 L 44.09375 46.90625 L 46.90625 44.09375 L 33.90625 31.0625 C 36.460938 28.085938 38 24.222656 38 20 C 38 10.621094 30.378906 3 21 3 Z M 21 5 C 29.296875 5 36 11.703125 36 20 C 36 28.296875 29.296875 35 21 35 C 12.703125 35 6 28.296875 6 20 C 6 11.703125 12.703125 5 21 5 Z"></path>
      </svg>
    </div>
  );
};

export default Search;
