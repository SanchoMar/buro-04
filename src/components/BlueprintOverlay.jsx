import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function BlueprintOverlay({ enabled }) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e) => {
      setCoords({ x: Math.round(e.clientX), y: Math.round(e.clientY + window.scrollY) });
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [enabled]);

  return (
    <AnimatePresence>
      {enabled && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
        >
          {/* Мелкая миллиметровка 40x40px */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(200, 62, 43, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(200, 62, 43, 0.14) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          {/* Осевые линии по центру экрана */}
          <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-[#C83E2B]/40 border-dashed" />
          <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-[#C83E2B]/40" />

          {/* Координатные маркеры осей сверху */}
          <div className="max-w-[1440px] mx-auto px-4 md:px-8 pt-16 flex justify-between font-mono-tech text-[10px] text-[#C83E2B]">
            {['ОСЬ А / 0.00', 'ОСЬ Б / +7.20', 'ОСЬ В / +14.40', 'ОСЬ Г / +21.60', 'ОСЬ Д / +28.80'].map(
              (axis) => (
                <span
                  key={axis}
                  className="bg-[#EAE7E1] border border-[#C83E2B] px-1.5 py-0.5"
                >
                  {axis}
                </span>
              )
            )}
          </div>

          {/* Нижний CAD-штамп с живыми координатами курсора */}
          <div className="fixed bottom-4 left-4 md:left-8 bg-[#111110] text-[#EAE7E1] border border-[#C83E2B] px-3 py-1.5 font-mono-tech text-[10px] flex items-center gap-4">
            <span className="text-[#C83E2B]">● CAD-СЛОЙ АКТИВЕН [G]</span>
            <span>X: {String(coords.x).padStart(4, '0')} мм</span>
            <span>Y: {String(coords.y).padStart(5, '0')} мм</span>
            <span className="hidden sm:inline">МОДУЛЬ: 1200×1200</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}