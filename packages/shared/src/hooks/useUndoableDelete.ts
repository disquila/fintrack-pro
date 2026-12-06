import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

interface PendingDeletion<T> {
  item: T;
  timerId: ReturnType<typeof setTimeout>;
}

interface UseUndoableDeleteOptions<T> {
  items: T[];
  onDelete: (id: string) => void;
  delay?: number;
}

interface UseUndoableDeleteResult {
  markForDeletion: (id: string) => void;
  undo: (id: string) => void;
  isPending: Set<string>;
}

export const useUndoableDelete = <T extends { id: string }>({ items, onDelete, delay = 2000 }: UseUndoableDeleteOptions<T>): UseUndoableDeleteResult => {
  const [pendingDeletions, setPendingDeletions] = useState<Map<string, PendingDeletion<T>>>(new Map());
  const pendingRef = useRef(pendingDeletions);
  pendingRef.current = pendingDeletions;
  const itemsRef = useRef(items);
  itemsRef.current = items;
  const onDeleteRef = useRef(onDelete);
  onDeleteRef.current = onDelete;

  const markForDeletion = useCallback(
    (id: string) => {
      if (pendingRef.current.has(id)) return;

      const item = itemsRef.current.find(i => i.id === id);
      if (!item) return;

      const timerId = setTimeout(() => {
        onDeleteRef.current(id);
        setPendingDeletions(prev => {
          const next = new Map(prev);
          next.delete(id);
          return next;
        });
      }, delay);

      setPendingDeletions(prev => {
        const next = new Map(prev);
        next.set(id, { item, timerId });
        return next;
      });
    },
    [delay],
  );

  const undo = useCallback((id: string) => {
    setPendingDeletions(prev => {
      const entry = prev.get(id);
      if (!entry) return prev;
      clearTimeout(entry.timerId);
      const next = new Map(prev);
      next.delete(id);
      return next;
    });
  }, []);

  const isPending = useMemo(() => new Set(pendingDeletions.keys()), [pendingDeletions]);

  useEffect(() => {
    return () => {
      pendingRef.current.forEach(({ timerId }) => clearTimeout(timerId));
    };
  }, []);

  return useMemo(() => ({ markForDeletion, undo, isPending }), [markForDeletion, undo, isPending]);
};
