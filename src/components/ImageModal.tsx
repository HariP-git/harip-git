import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface ImageModalProps {
  image: { src: string; alt: string; caption?: string } | null;
  onClose: () => void;
}

export function ImageModal({ image, onClose }: ImageModalProps) {
  useEffect(() => {
    if (!image) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [image, onClose]);

  return (
    <AnimatePresence>
      {image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={image.caption || image.alt}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#130F26]/80 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border border-[#A68BEF]/40 bg-white p-3 shadow-2xl dark:border-[#3B3066] dark:bg-[#1B1536]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close image preview"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#25213D]/85 text-white shadow-md transition-transform hover:scale-105"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={image.src}
              alt={image.alt}
              className="max-h-[78vh] w-auto max-w-full rounded-xl object-contain"
            />
            {image.caption && (
              <p className="mt-2.5 px-2 pb-1 text-center text-xs font-semibold text-[#25213D] dark:text-[#E6E0F7]">
                {image.caption}
              </p>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
