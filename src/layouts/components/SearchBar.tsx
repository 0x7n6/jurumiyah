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
      <label className="relative block">
        <span className="absolute inset-y-0 md:left-5 left-4 flex items-center">
          <svg
            className="h-7 w-7 fill-secondary"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 30 30"
          >
            <path d="M 13 3 C 7.4889971 3 3 7.4889971 3 13 C 3 18.511003 7.4889971 23 13 23 C 15.396508 23 17.597385 22.148986 19.322266 20.736328 L 25.292969 26.707031 A 1.0001 1.0001 0 1 0 26.707031 25.292969 L 20.736328 19.322266 C 22.148986 17.597385 23 15.396508 23 13 C 23 7.4889971 18.511003 3 13 3 z M 13 5 C 17.430123 5 21 8.5698774 21 13 C 21 17.430123 17.430123 21 13 21 C 8.5698774 21 5 17.430123 5 13 C 5 8.5698774 8.5698774 5 13 5 z"></path>
          </svg>
        </span>
        <input
          type="text"
          placeholder="Search..."
          onChange={(e) => setInputValue(e.target.value)}
          value={inputValue}
          className="w-full bg-primary/70 pl-14 pr-4 py-4 border-none rounded-4xl text-text-light text-2xl focus:outline-none focus:ring-secondary focus:ring-2 transition"
        />
        {inputValue && (
          <span
            className="absolute inset-y-0 md:right-5 right-4 top-1 flex items-center cursor-pointer hover:opacity-80 transition-all"
            onClick={removeValue}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 30 30"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="lucide lucide-x-icon lucide-x h-7 w-7 fill-secondary"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </span>
        )}
      </label>

      {/* It's positioned absolutely relative to the parent and takes its full width */}
      <div className="absolute w-full mt-4 text-secondary z-10">
        {isLoading && (
          <div className="bg-background/90 rounded-lg p-4 text-center text-primary">
            Loading...
          </div>
        )}
        {error && (
          <div
            className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg"
            role="alert"
          >
            <p>{error}</p>
          </div>
        )}
        {searchResult && searchResult.hits.length > 0 && (
          <div className="bg-background/90 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden">
            <ul className="bg-background">
              {searchResult.hits.map((hit) => (
                <li key={hit.slug}>
                  <a
                    href={`/qawaid/${hit.slug}`}
                    className="block p-3 hover:bg-secondary/75 transition-colors"
                  >
                    <strong className="text-text-light font-secondary">
                      {hit.title}
                    </strong>
                    <p className="text-sm text-text-light">{hit.description}</p>
                  </a>
                </li>
              ))}
              <p className="text-sm text-secondary font-extrabold text-center p-4 bg-background">
                Found {searchResult.estimatedTotalHits} results in{" "}
                {searchResult.processingTimeMs}ms
              </p>
            </ul>
          </div>
        )}
        {/* If there is no data, show this section */}
        {searchResult && searchResult.hits.length === 0 && (
          <div className="bg-background/90 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden">
            <p className="p-4 text-text-light">No results found</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchBar;
