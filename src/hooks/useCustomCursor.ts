import { useEffect, useState } from 'react';

export type CursorVariant = 'default' | 'pointer' | 'link' | 'project' | 'button';

export interface CursorState {
  enabled: boolean;
  visible: boolean;
  variant: CursorVariant;
  label: string;
}

export function useCustomCursor() {
  const [state, setState] = useState<CursorState>({
    enabled: false,
    visible: false,
    variant: 'default',
    label: '',
  });

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasTouch = 'ontouchstart' in window && navigator.maxTouchPoints > 0 && !isFinePointer;

    if (!isFinePointer || prefersReducedMotion || hasTouch) {
      document.body.classList.remove('custom-cursor-active');
      setState((prev) => ({ ...prev, enabled: false, visible: false }));
      return;
    }

    document.body.classList.add('custom-cursor-active');
    setState((prev) => ({ ...prev, enabled: true }));

    const handleMouseEnter = () => {
      setState((prev) => ({ ...prev, visible: true }));
    };

    const handleMouseLeave = () => {
      setState((prev) => ({ ...prev, visible: false }));
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorEl = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        const type = cursorEl.getAttribute('data-cursor') as CursorVariant | null;
        const label = cursorEl.getAttribute('data-cursor-label') || '';
        setState((prev) => ({
          ...prev,
          visible: true,
          variant: type || 'pointer',
          label:
            label ||
            (type === 'project' ? 'VIEW' : type === 'link' ? 'OPEN' : ''),
        }));
        return;
      }

      const linkEl = target.closest('a');
      if (linkEl) {
        const isExternal = linkEl.getAttribute('target') === '_blank' || linkEl.href?.startsWith('mailto:');
        setState((prev) => ({
          ...prev,
          visible: true,
          variant: 'link',
          label: isExternal ? 'OPEN' : '',
        }));
        return;
      }

      const buttonEl = target.closest('button, [role="button"]');
      if (buttonEl) {
        setState((prev) => ({
          ...prev,
          visible: true,
          variant: 'button',
          label: '',
        }));
        return;
      }

      setState((prev) => ({
        ...prev,
        visible: true,
        variant: 'default',
        label: '',
      }));
    };

    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseover', handleMouseOver);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return state;
}
