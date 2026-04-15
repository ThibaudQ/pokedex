import { useCallback, useRef } from "react";

export const useEvolutionsScroll = () => {
  const cleanupRef = useRef<(() => void) | null>(null);

  // Callback ref : React appelle cette fonction quand l'élément entre/sort du DOM
  const evolutionsRef = useCallback((el: HTMLDivElement | null) => {
    if (cleanupRef.current) {
      cleanupRef.current();
      cleanupRef.current = null;
    }
    if (!el) return;
    const handleWheel = (event: globalThis.WheelEvent) => {
      event.preventDefault();
      el.scrollTop += event.deltaY * 0.25;
    };
    el.addEventListener('wheel', handleWheel, { passive: false });
    cleanupRef.current = () => el.removeEventListener('wheel', handleWheel);
  }, []);

  return evolutionsRef;
};