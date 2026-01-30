"use client";

import React, { useState, useEffect } from "react";

// --- Interfaces (Type Definitions) ---
interface SearchValueDataType {
  q: string;
  attributesToRetrieve: string[];
  limit: number;
}

interface SearchResponseDataType {
  hits: Array<{
    slug: string;
    title: string;
    description: string;
    [key: string]: any; // Allows other properties
  }>;
  query: string;
  processingTimeMs: number;
  limit: number;
  offset: number;
  estimatedTotalHits: number;
}

// --- Reusable API Function ---
async function searchPost<T, U>(
  url: string,
  data: T,
  token: string,
): Promise<U> {
  const options: RequestInit = {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  };

  try {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json() as Promise<U>;
  } catch (error) {
    console.error("Error during fetch operation:", error);
    throw error;
  }
}

// --- Custom Hook for Debouncing ---
function useDebounce(value: string, delay: number): string {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}

function SearchBar() {
  const [inputValue, setInputValue] = useState("");
  const debouncedSearchTerm = useDebounce(inputValue, 200);

  const [searchResult, setSearchResult] =
    useState<SearchResponseDataType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function removeValue() {
    setInputValue("");
  }

  useEffect(() => {
    if (debouncedSearchTerm) {
      setIsLoading(true);
      setError(null);
      setSearchResult(null);

      const searchPayload: SearchValueDataType = {
        q: debouncedSearchTerm,
        attributesToRetrieve: [
          "title",
          "description",
          "tags",
          "overview",
          "slug",
        ],
        limit: 5,
      };

      const API_URL = "https://ml.7n8.uk/indexes/jurumiyah/search";
      const MEILI_TOKEN = "14abe47c1a21f54ffcf013b0fce1e8da";

      searchPost<SearchValueDataType, SearchResponseDataType>(
        API_URL,
        searchPayload,
        MEILI_TOKEN,
      )
        .then((data) => {
          setSearchResult(data);
        })
        .catch((err) => {
          setError("Failed to fetch search results.");
          console.error(err);
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setSearchResult(null);
      setError(null);
    }
  }, [debouncedSearchTerm]);

  return (
    <div
      className="relative md:mx-24 lg:mx-48 xl:mx-80 mx-16"
      data-aos="fade-up-sm"
      data-aos-delay="300"
    >
      {/* Search Input Label */}
      <label className="relative block group">
        <span className="absolute inset-y-0 md:left-5 left-4 flex items-center pointer-events-none">
          <svg
            className="h-6 w-6 fill-secondary group-focus-within:fill-secondary/80 transition-colors"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 30 30"
          >
            <path d="M 13 3 C 7.4889971 3 3 7.4889971 3 13 C 3 18.511003 7.4889971 23 13 23 C 15.396508 23 17.597385 22.148986 19.322266 20.736328 L 25.292969 26.707031 A 1.0001 1.0001 0 1 0 26.707031 25.292969 L 20.736328 19.322266 C 22.148986 17.597385 23 15.396508 23 13 C 23 7.4889971 18.511003 3 13 3 z M 13 5 C 17.430123 5 21 8.5698774 21 13 C 21 17.430123 17.430123 21 13 21 C 8.5698774 21 5 17.430123 5 13 C 5 8.5698774 8.5698774 5 13 5 z"></path>
          </svg>
        </span>
        
        {/* INPUT FIELD: Fuwari Style applied here */}
        <input
          type="text"
          placeholder="Search..."
          onChange={(e) => setInputValue(e.target.value)}
          value={inputValue}
          className="w-full pl-14 pr-12 py-3 rounded-full text-lg transition-all duration-300
                     bg-card/80 backdrop-blur-md
                     border border-border
                     text-text placeholder:text-text-muted
                     focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary"
        />
        
        {inputValue && (
          <button
            type="button"
            className="absolute inset-y-0 md:right-5 right-4 flex items-center cursor-pointer hover:opacity-70 transition-opacity"
            onClick={removeValue}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6 text-secondary"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        )}
      </label>

      {/* DROPDOWN RESULTS */}
      <div className="absolute w-full mt-2 z-20">
        
        {/* Loading State */}
        {isLoading && (
          <div className="rounded-2xl p-4 text-center text-text border border-border bg-card/90 backdrop-blur-xl">
            Loading...
          </div>
        )}
        
        {/* Error State */}
        {error && (
          <div
            className="bg-red-100/90 dark:bg-red-900/50 border border-red-400 text-red-700 dark:text-red-200 px-4 py-3 rounded-2xl backdrop-blur-md"
            role="alert"
          >
            <p>{error}</p>
          </div>
        )}
        
        {/* Results Found */}
        {searchResult && searchResult.hits.length > 0 && (
          <div className="rounded-2xl shadow-2xl overflow-hidden border border-border bg-card/90 backdrop-blur-xl">
            <ul className="divide-y divide-border/50">
              {searchResult.hits.map((hit) => (
                <li key={hit.slug}>
                  <a
                    href={`/qawaid/${hit.slug}`}
                    className="block p-4 hover:bg-secondary/10 transition-colors duration-200"
                  >
                    <strong className="block text-lg text-text font-secondary mb-1">
                      {hit.title}
                    </strong>
                    <p className="text-sm text-text-muted line-clamp-2">
                      {hit.description}
                    </p>
                  </a>
                </li>
              ))}
              <li className="text-xs text-text-muted font-bold text-center p-3 bg-surface/50">
                Found {searchResult.estimatedTotalHits} results in{" "}
                {searchResult.processingTimeMs}ms
              </li>
            </ul>
          </div>
        )}
        
        {/* No Results */}
        {searchResult && searchResult.hits.length === 0 && (
          <div className="rounded-2xl shadow-2xl overflow-hidden border border-border bg-card/90 backdrop-blur-xl">
            <p className="p-4 text-text text-center">No results found</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchBar;