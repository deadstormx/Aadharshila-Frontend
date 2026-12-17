import { useCallback, useEffect, useState } from "react";

const LOCAL_STORAGE_SYNC_EVENT = "aadharshila-local-storage";

interface LocalStorageSyncDetail {
  key: string;
}

function readStoredValue<T>(key: string, initialValue: T): T {
  try {
    const stored = window.localStorage.getItem(key);
    return stored ? (JSON.parse(stored) as T) : initialValue;
  } catch {
    return initialValue;
  }
}

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValueState] = useState<T>(() => readStoredValue(key, initialValue));

  useEffect(() => {
    setValueState(readStoredValue(key, initialValue));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === key) {
        setValueState(readStoredValue(key, initialValue));
      }
    };

    const handleLocalSync = (event: Event) => {
      const detail = (event as CustomEvent<LocalStorageSyncDetail>).detail;
      if (detail?.key === key) {
        setValueState(readStoredValue(key, initialValue));
      }
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener(LOCAL_STORAGE_SYNC_EVENT, handleLocalSync);
    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(LOCAL_STORAGE_SYNC_EVENT, handleLocalSync);
    };
  }, [initialValue, key]);

  const setValue = useCallback(
    (next: T | ((current: T) => T)) => {
      setValueState((current) => {
        const resolved = typeof next === "function" ? (next as (prev: T) => T)(current) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
          window.dispatchEvent(
            new CustomEvent<LocalStorageSyncDetail>(LOCAL_STORAGE_SYNC_EVENT, {
              detail: { key },
            }),
          );
        } catch {
          // Ignore quota errors in browser demo storage so UI state remains responsive.
        }
        return resolved;
      });
    },
    [key],
  );

  return [value, setValue] as const;
}
