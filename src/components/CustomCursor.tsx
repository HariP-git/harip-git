import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { useCustomCursor } from '../hooks/useCustomCursor';

export function CustomCursor() {
  const { enabled, visible, variant, label } = useCustomCursor();

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Inner dot follows closely; outer ring trails smoothly with spring physics
  const dotX = useSpring(mouseX, { stiffness: 900, damping: 45, mass: 0.25 });
  const dotY = useSpring(mouseY, { stiffness: 900, damping: 45, mass: 0.25 });

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 24, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [enabled, mouseX, mouseY]);

  if (!enabled || !visible) return null;

  const isExpanded = variant === 'project' || variant === 'link';
  const isButton = variant === 'button' || variant === 'pointer';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Trailing outer ring / pill */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isExpanded ? 64 : isButton ? 44 : 34,
          height: isExpanded ? 64 : isButton ? 44 : 34,
          backgroundColor: isExpanded
            ? 'rgba(118, 83, 214, 0.92)'
            : isButton
              ? 'rgba(118, 83, 214, 0.14)'
              : 'rgba(118, 83, 214, 0.05)',
          borderColor: isExpanded
            ? 'rgba(166, 139, 239, 0.9)'
            : 'rgba(118, 83, 214, 0.55)',
          boxShadow: isExpanded
            ? '0 8px 24px rgba(118, 83, 214, 0.42)'
            : '0 4px 14px rgba(118, 83, 214, 0.18)',
        }}
        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border-[1.5px] backdrop-blur-[1px]"
      >
        {isExpanded && label ? (
          <motion.span
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-[10px] font-bold tracking-wider text-white select-none"
          >
            {label}
          </motion.span>
        ) : null}
      </motion.div>

      {/* Crisp central dot */}
      {!isExpanded && (
        <motion.div
          style={{
            x: dotX,
            y: dotY,
            translateX: '-50%',
            translateY: '-50%',
          }}
          animate={{
            scale: isButton ? 0.65 : 1,
          }}
          className="fixed top-0 left-0 h-2.5 w-2.5 rounded-full bg-[#7653D6] shadow-[0_0_10px_rgba(118,83,214,0.65)]"
        />
      )}
    </div>
  );
}
