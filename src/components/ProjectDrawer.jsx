import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProjectDrawer({
  project,
  onClose,
  onInquire,
  onNavigate,
}) {
  const [viewMode, setViewMode] = useState('photo'); // 'photo' | 'plan'
  const [activeZone, setActiveZone] = useState(null);

  useEffect(() => {
    setViewMode('photo');
    setActiveZone(null);
  }, [project?.code]);

  useEffect(() => {
    const handleKey = (e) => {
      if (!project) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {project && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#111110]/65 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            data-lenis-prevent
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-3xl bg-[#EAE7E1] border-l border-[#111110]/20 overflow-y-auto"
          >
            {/* Верхняя полоса досье с навигацией */}
            <div className="sticky top-0 z-10 bg-[#EAE7E1]/95 backdrop-blur-md border-b border-[#111110]/15 px-6 md:px-10 h-14 flex items-center justify-between gap-2">
              <div className="font-mono-tech text-xs uppercase tracking-wider flex items-center gap-3">
                <span className="text-[#C83E2B]">АРХИВ // {project.code}</span>
                <span className="hidden sm:inline text-[#5C5A55]">
                  — ОТМ. {project.elevation}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onNavigate(-1)}
                  title="Предыдущий объект (←)"
                  className="font-mono-tech text-xs border border-[#111110]/30 px-2.5 py-1 hover:bg-[#111110] hover:text-[#EAE7E1] transition-colors cursor-pointer"
                >
                  ←
                </button>
                <button
                  onClick={() => onNavigate(1)}
                  title="Следующий объект (→)"
                  className="font-mono-tech text-xs border border-[#111110]/30 px-2.5 py-1 hover:bg-[#111110] hover:text-[#EAE7E1] transition-colors cursor-pointer"
                >
                  →
                </button>
                <button
                  onClick={onClose}
                  className="font-mono-tech text-xs uppercase tracking-wider border border-[#111110] px-3 py-1 hover:bg-[#111110] hover:text-[#EAE7E1] transition-colors cursor-pointer ml-1"
                >
                  Закрыть [ESC]
                </button>
              </div>
            </div>

            <div className="p-6 md:p-10 space-y-8">
              {/* Заголовок и переключатель Фото / Чертёж */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="font-mono-tech text-xs uppercase text-[#5C5A55] mb-2">
                    {project.typology} · {project.location}
                  </p>
                  <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.04em] leading-none">
                    {project.title}
                  </h2>
                </div>

                <div className="flex border border-[#111110] self-start sm:self-auto shrink-0">
                  <button
                    onClick={() => setViewMode('photo')}
                    className={`font-mono-tech text-[11px] uppercase px-3 py-1.5 transition-colors cursor-pointer ${
                      viewMode === 'photo'
                        ? 'bg-[#111110] text-[#EAE7E1]'
                        : 'text-[#111110] hover:bg-[#DFDBD2]'
                    }`}
                  >
                    [01] Фото
                  </button>
                  <button
                    onClick={() => setViewMode('plan')}
                    className={`font-mono-tech text-[11px] uppercase px-3 py-1.5 transition-colors cursor-pointer ${
                      viewMode === 'plan'
                        ? 'bg-[#C83E2B] text-[#EAE7E1]'
                        : 'text-[#111110] hover:bg-[#DFDBD2]'
                    }`}
                  >
                    [02] План {project.scale}
                  </button>
                </div>
              </div>

              {/* Область кадра или интерактивного чертежа */}
              {viewMode === 'photo' ? (
                <div className="border border-[#111110]/15 overflow-hidden bg-[#DFDBD2]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-[320px] md:h-[420px] object-cover"
                  />
                </div>
              ) : (
                <div className="border border-[#111110] bg-[#141618] text-[#EAE7E1] p-4 md:p-6 space-y-4">
                  <div className="flex items-center justify-between font-mono-tech text-[11px] text-[#EAE7E1]/70 border-b border-[#EAE7E1]/15 pb-3">
                    <span>СХЕМА ПЛАНИРОВОЧНОЙ ОРГАНИЗАЦИИ // {project.scale}</span>
                    <span>ГАБАРИТЫ: {project.plan.dimensions}</span>
                  </div>

                  {/* Интерактивный векторный чертёж */}
                  <div className="relative">
                    <svg
                      viewBox="0 0 440 250"
                      className="w-full h-auto border border-[#EAE7E1]/15 bg-[#101214]"
                    >
                      <defs>
                        <pattern
                          id="cadGrid"
                          width="20"
                          height="20"
                          patternUnits="userSpaceOnUse"
                        >
                          <path
                            d="M 20 0 L 0 0 0 20"
                            fill="none"
                            stroke="rgba(234,231,225,0.07)"
                            strokeWidth="0.7"
                          />
                        </pattern>
                      </defs>
                      <rect width="440" height="250" fill="url(#cadGrid)" />

                      {/* Координатные оси */}
                      <line x1="20" y1="22" x2="420" y2="22" stroke="rgba(234,231,225,0.25)" strokeDasharray="3 3" strokeWidth="0.7" />
                      <line x1="25" y1="15" x2="25" y2="235" stroke="rgba(234,231,225,0.25)" strokeDasharray="3 3" strokeWidth="0.7" />

                      {/* Роза ветров / Север */}
                      <g transform="translate(405, 38)">
                        <circle cx="0" cy="0" r="10" fill="none" stroke="#EAE7E1" strokeWidth="0.8" />
                        <line x1="0" y1="10" x2="0" y2="-10" stroke="#C83E2B" strokeWidth="1.2" />
                        <text x="-3" y="-13" fill="#C83E2B" fontSize="7" fontFamily="monospace">N</text>
                      </g>

                      {/* Зоны плана */}
                      {project.plan.zones.map((z) => {
                        const isSelected = activeZone?.id === z.id;
                        return (
                          <g
                            key={z.id}
                            onMouseEnter={() => setActiveZone(z)}
                            onClick={() => setActiveZone(z)}
                            className="cursor-pointer"
                          >
                            <rect
                              x={z.x}
                              y={z.y}
                              width={z.w}
                              height={z.h}
                              fill={
                                isSelected
                                  ? 'rgba(200, 62, 43, 0.35)'
                                  : 'rgba(234, 231, 225, 0.06)'
                              }
                              stroke={isSelected ? '#C83E2B' : '#EAE7E1'}
                              strokeWidth={isSelected ? '1.6' : '1'}
                            />
                            <text
                              x={z.x + 6}
                              y={z.y + 13}
                              fill={isSelected ? '#FFFFFF' : '#EAE7E1'}
                              fontSize="8"
                              fontFamily="monospace"
                            >
                              {z.id}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>

                  {/* Экспликация помещений */}
                  <div className="grid sm:grid-cols-2 gap-2 pt-1">
                    {project.plan.zones.map((z) => {
                      const active = activeZone?.id === z.id;
                      return (
                        <div
                          key={z.id}
                          onMouseEnter={() => setActiveZone(z)}
                          className={`px-3 py-2 border font-mono-tech text-[11px] flex justify-between gap-2 transition-colors cursor-pointer ${
                            active
                              ? 'border-[#C83E2B] bg-[#C83E2B]/20 text-white'
                              : 'border-[#EAE7E1]/15 text-[#EAE7E1]/80'
                          }`}
                        >
                          <span>
                            <strong className="text-[#C83E2B]">{z.id}</strong> · {z.name}
                          </span>
                          <span className="shrink-0 opacity-75">{z.area}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Сетка ТЭП */}
              <div className="grid grid-cols-3 border-y border-[#111110]/20">
                <div className="py-4 pr-4 border-r border-[#111110]/15">
                  <div className="font-mono-tech text-[10px] uppercase text-[#5C5A55]">
                    Общая площадь
                  </div>
                  <div className="font-mono-tech text-base md:text-lg font-medium mt-1">
                    {project.area}
                  </div>
                </div>
                <div className="py-4 px-4 border-r border-[#111110]/15">
                  <div className="font-mono-tech text-[10px] uppercase text-[#5C5A55]">
                    Год / Стадия
                  </div>
                  <div className="font-mono-tech text-base md:text-lg font-medium mt-1">
                    {project.year}
                  </div>
                </div>
                <div className="py-4 pl-4">
                  <div className="font-mono-tech text-[10px] uppercase text-[#5C5A55]">
                    Основной материал
                  </div>
                  <div className="text-xs md:text-sm font-medium mt-1 leading-snug">
                    {project.structure}
                  </div>
                </div>
              </div>

              {/* Архитектурное описание */}
              <div className="space-y-3">
                <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[#5C5A55]">
                  Пояснительная записка
                </div>
                <p className="text-base md:text-lg leading-relaxed text-[#111110]/90">
                  {project.summary}
                </p>
              </div>

              {/* Детальный кадр и спецификации */}
              <div className="grid md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-6 border border-[#111110]/15 overflow-hidden">
                  <img
                    src={project.detailImage}
                    alt={`${project.title} — фрагмент`}
                    className="w-full h-56 object-cover"
                  />
                </div>
                <div className="md:col-span-6 divide-y divide-[#111110]/15 border-y border-[#111110]/15">
                  {project.specs.map((spec) => (
                    <div key={spec.label} className="py-3">
                      <div className="font-mono-tech text-[10px] uppercase text-[#5C5A55]">
                        {spec.label}
                      </div>
                      <div className="text-sm font-medium mt-0.5">{spec.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Нижний призыв */}
              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#111110]/20">
                <span className="font-mono-tech text-xs text-[#5C5A55]">
                  Используйте ← → для переключения между объектами архива
                </span>
                <button
                  onClick={() => {
                    onClose();
                    onInquire(project.typology);
                  }}
                  className="font-mono-tech text-xs uppercase tracking-wider bg-[#111110] text-[#EAE7E1] px-5 py-3 hover:bg-[#C83E2B] transition-colors cursor-pointer"
                >
                  Запросить похожий проект ↗
                </button>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}