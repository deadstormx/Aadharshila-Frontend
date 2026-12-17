import { useCallback, useEffect, useState } from "react";
import { CONTENT_EVENT, readContent, saveContent } from "../../lib/contentStore";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => readContent(key, initialValue));

  useEffect(() => {
    const sync = () => setValue(readContent(key, initialValue));
    window.addEventListener(CONTENT_EVENT, sync);
    return () => window.removeEventListener(CONTENT_EVENT, sync);
  }, [key, initialValue]);

  const update = useCallback(
    (next: T | ((current: T) => T)) => {
      const current = readContent(key, initialValue);
      saveContent(key, typeof next === "function" ? (next as (v: T) => T)(current) : next);
    },
    [key, initialValue],
  );

  return [value, update] as const;
}