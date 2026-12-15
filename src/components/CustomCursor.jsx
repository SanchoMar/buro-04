import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CustomCursor({ label }) {
  const [visible, setVisible] = useState(false);

  const cursorX = useSpring(0, { stiffness: 500, damping: 38 });
  const cursorY = useSpring(0, { stiffness: 500, damping: 38 });

  useEffect(() => {
    // Отключаем на сенсорных экранах
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const move = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!visible) setVisible(true);
    };

    const leave = () => setVisible(false);

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', leave);
    };
  }, [cursorX, cursorY, visible]);

  if (!visible) return null;

  const hasLabel = Boolean(label);

  return (
    <motion.div
      style={{
        x: cursorX,
        y: cursorY,
      }}
      className="pointer-events-none fixed top-0 left-0 z-[100] hidden md:flex items-center justify-center -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div
        animate={{
          width: hasLabel ? 112 : 12,
          height: hasLabel ? 32 : 12,
          backgroundColor: hasLabel ? '#C83E2B' : '#111110',
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-center justify-center overflow-hidden"
      >
        {hasLabel && (
          <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[#EAE7E1] whitespace-nowrap px-2">
            {label}
          </span>
        )}
      </motion.div>
    </motion.div>
  );
}