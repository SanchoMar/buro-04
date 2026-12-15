import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function Navbar({ onOpenBrief, blueprintMode, onToggleBlueprint }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('ru-RU', {
        timeZone: 'Asia/Almaty',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }).format(now);
      setTime(formatted);
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#EAE7E1]/90 backdrop-blur-md border-b border-[#111110]/15">
      <motion.div
        style={{ scaleX }}
        className="h-[2px] bg-[#C83E2B] origin-left w-full"
      />

      <div className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-8 h-14 flex items-center justify-between gap-2">
        <a href="#top" className="flex items-center gap-2 sm:gap-3 group shrink-0">
          <span className="inline-block w-2.5 h-2.5 bg-[#111110] group-hover:bg-[#C83E2B] transition-colors" />
          <span className="font-semibold tracking-[-0.04em] text-base sm:text-lg uppercase">
            Buro 04
          </span>
          <span className="hidden xl:inline-block font-mono-tech text-[11px] text-[#5C5A55] border-l border-[#111110]/20 pl-3">
            АРХИТЕКТУРА / ПРОСТРАНСТВО
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7 font-mono-tech text-xs uppercase tracking-wider">
          <a href="#archive" className="hover:text-[#C83E2B] transition-colors">
            [01] Проекты
          </a>
          <a href="#manifesto" className="hover:text-[#C83E2B] transition-colors">
            [02] Метод
          </a>
          <a href="#materials" className="hover:text-[#C83E2B] transition-colors">
            [03] Материалы
          </a>
          <a href="#practice" className="hover:text-[#C83E2B] transition-colors">
            [04] Практика
          </a>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <span className="hidden md:inline-block font-mono-tech text-[11px] text-[#5C5A55]">
            AST {time || '14:00:00'}
          </span>

          <button
            onClick={onToggleBlueprint}
            title="Переключить чертёжную сетку (клавиша G)"
            className={`font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-wider px-2.5 sm:px-3 py-1.5 sm:py-2 border transition-colors cursor-pointer ${
              blueprintMode
                ? 'bg-[#C83E2B] text-[#EAE7E1] border-[#C83E2B]'
                : 'border-[#111110]/30 text-[#111110] hover:border-[#111110]'
            }`}
          >
            СЕТКА {blueprintMode ? 'ВКЛ' : '[G]'}
          </button>

          <button
            onClick={onOpenBrief}
            className="font-mono-tech text-[10px] sm:text-xs uppercase tracking-wider bg-[#111110] text-[#EAE7E1] px-3 sm:px-4 py-1.5 sm:py-2 hover:bg-[#C83E2B] transition-colors cursor-pointer"
          >
            <span className="sm:hidden">Заявка ↗</span>
            <span className="hidden sm:inline">Обсудить объект ↗</span>
          </button>
        </div>
      </div>
    </header>
  );
}