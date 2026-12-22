"use client";

import React from "react";
import { Provider } from "react-redux";
import { AppStore, makeStore } from "@/store";

import { setCatalog, setManagerOrders } from "@/store/managerSlice";
export function Providers({
  children,
}: {
  children: React.ReactNode;
}): React.ReactElement {
  const storeRef = React.useRef<AppStore | null>(null);
  if (!storeRef.current) {
    storeRef.current = makeStore();
  }

  const store = storeRef.current;
  const [error, setError] = React.useState(false);
  React.useEffect(() => {
    const key = "fastta.manager.v1";
    let loading = false;
    function restore() {
      loading = true;
      try {
        const saved = localStorage.getItem(key);
        if (saved) {
          const { catalog, orders } = JSON.parse(saved);
          if (
            Array.isArray(catalog?.items) &&
            Array.isArray(catalog.categories) &&
            Array.isArray(orders)
          ) {
            store.dispatch(setCatalog(catalog));
            store.dispatch(setManagerOrders(orders));
          }
        }
      } catch {
        setError(true);
      } finally {
        loading = false;
      }
    }
    restore();
    const sync = (event: StorageEvent) => {
      if (event.key === key) restore();
    };
    window.addEventListener("storage", sync);
    let previous = store.getState().manager;
    const unsubscribe = store.subscribe(() => {
      const manager = store.getState().manager;
      if (manager === previous) return;
      previous = manager;
      if (loading) return;
      try {
        localStorage.setItem(
          key,
          JSON.stringify({ catalog: manager.catalog, orders: manager.orders }),
        );
        setError(false);
      } catch {
        setError(true);
      }
    });
    return () => {
      unsubscribe();
      window.removeEventListener("storage", sync);
    };
  }, [store]);
  return (
    <Provider store={store}>
      {error && (
        <p role="alert">
          Browser storage unavailable or full. Changes may be lost on refresh.
        </p>
      )}
      {children}
    </Provider>
  );
}
