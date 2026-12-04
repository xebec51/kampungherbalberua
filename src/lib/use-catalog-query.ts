"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Keep keystrokes authoritative while an older server navigation is in flight.
 * Back/forward remains an explicit request to restore the URL's query. */
export function useCatalogQuery(query: string) {
  const [input, setInput] = useState(query);
  const desired = useRef(query);
  const editing = useRef(false);
  const lastUrlQuery = useRef(query);

  const changeInput = useCallback((value: string) => {
    desired.current = value;
    editing.current = true;
    setInput(value);
  }, []);

  useEffect(() => {
    if (lastUrlQuery.current === query) return;
    lastUrlQuery.current = query;
    if (editing.current && desired.current.trim() !== query) return;
    editing.current = false;
    desired.current = query;
    const timer = window.setTimeout(() => setInput(query), 0);
    return () => window.clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    function restoreFromHistory() {
      const value = new URLSearchParams(window.location.search).get("q") ?? "";
      desired.current = value;
      editing.current = false;
      lastUrlQuery.current = value;
      setInput(value);
    }
    window.addEventListener("popstate", restoreFromHistory);
    return () => window.removeEventListener("popstate", restoreFromHistory);
  }, []);

  return [input, changeInput] as const;
}
