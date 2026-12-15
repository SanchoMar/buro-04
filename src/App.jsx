import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from 'framer-motion';
import { PROJECTS, PRINCIPLES, MATERIALS } from './data/archiveData';
import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import BlueprintOverlay from './components/BlueprintOverlay';
import ProjectDrawer from './components/ProjectDrawer';
import BriefModal from './components/BriefModal';

export default function App() {
  const [cursorLabel, setCursorLabel] = useState('');
  const [hoveredProject, setHoveredProject] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('Все');
  const [activePrinciple, setActivePrinciple] = useState(0);
  const [activeMaterial, setActiveMaterial] = useState(MATERIALS[0]);
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefTypology, setBriefTypology] = useState('');
  const [blueprintMode, setBlueprintMode] = useState(false);

  const lenisRef = useRef(null);

  // Горячая клавиша G для переключения чертёжной сетки (вне полей ввода)
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key.toLowerCase() === 'g' || e.key.toLowerCase() === 'п') {
        setBlueprintMode((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Инициализация тяжелого инерционного скролла Lenis
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Останавливаем фоновый скролл Lenis, когда открыто досье или форма заявки
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (selectedProject || briefOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [selectedProject, briefOpen]);

  // Параллакс главного кадра при скролле
  const heroRef = useRef(null);
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(heroProgress, [0, 1], ['0%', '18%']);
  const heroImgScale = useTransform(heroProgress, [0, 1], [1, 1.08]);

  const filters = ['Все', 'Реализован', 'Строительство', 'Проектирование'];
  const filteredProjects =
    activeFilter === 'Все'
      ? PROJECTS
      : PROJECTS.filter((p) => p.status === activeFilter);

  const openBriefWith = (typology = '') => {
    setBriefTypology(typology);
    setBriefOpen(true);
  };

  const navigateProject = (direction) => {
    if (!selectedProject) return;
    const idx = PROJECTS.findIndex((p) => p.code === selectedProject.code);
    const nextIdx = (idx + direction + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIdx]);
  };

  return (
    <div id="top" className="min-h-screen paper-grain relative">
      <CustomCursor label={cursorLabel} />
      <BlueprintOverlay enabled={blueprintMode} />
      <Navbar
        onOpenBrief={() => openBriefWith()}
        blueprintMode={blueprintMode}
        onToggleBlueprint={() => setBlueprintMode((prev) => !prev)}
      />

      {/* Фоновая архитектурная сетка (вертикальные направляющие) */}
      <div className="pointer-events-none fixed inset-0 z-0 max-w-[1440px] mx-auto px-4 md:px-8 grid grid-cols-4 md:grid-cols-12">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className={`border-l border-[#111110]/[0.05] h-full ${
              i >= 4 ? 'hidden md:block' : ''
            }`}
          />
        ))}
      </div>

      <main className="relative z-10 pt-14">
        {/* ================= 01. HERO — ТИТУЛЬНЫЙ ЛИСТ ================= */}
        <section
          ref={heroRef}
          className="max-w-[1440px] mx-auto px-4 md:px-8 pt-10 md:pt-16 pb-16 border-b border-[#111110]/20"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#111110]/15 font-mono-tech text-[11px] uppercase tracking-wider text-[#5C5A55]">
            <span>ИНДЕКС ПРАКТИКИ // № 04 — ОСН. 2019</span>
            <span className="text-[#111110]">51°09′39″N 71°26′58″E — АСТАНА / АЛМАТЫ</span>
            <span>ЛИЦЕНЗИЯ I КАТЕГОРИИ</span>
          </div>

          <div className="py-10 md:py-14 grid md:grid-cols-12 gap-8 items-end">
            <div className="md:col-span-9">
              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="text-[clamp(2.75rem,7.2vw,6.8rem)] font-medium tracking-[-0.045em] leading-[0.94] uppercase"
              >
                Архитектура
                <br />
                <span className="text-[#5C5A55]">сурового</span> ландшафта
                <br />и чистой формы
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-3 space-y-5"
            >
              <p className="text-sm leading-relaxed text-[#111110]/85">
                Проектируем частные резиденции, культурные павильоны и общественные здания в
                Центральной Азии. Работаем с монолитным бетоном, местным камнем и светом.
              </p>
              <div className="pt-2 border-t border-[#111110]/20 flex items-center justify-between font-mono-tech text-xs">
                <span className="text-[#5C5A55]">ОБЪЕКТОВ В АРХИВЕ</span>
                <span className="font-medium">34 ПРОЕКТА</span>
              </div>
            </motion.div>
          </div>

          {/* Широкоформатный кадр с параллаксом */}
          <div
            onMouseEnter={() => setCursorLabel('АРХИВ 04')}
            onMouseLeave={() => setCursorLabel('')}
            onClick={() => setSelectedProject(PROJECTS[0])}
            className="relative h-[46vh] md:h-[68vh] overflow-hidden border border-[#111110]/20 bg-[#DFDBD2] cursor-pointer group"
          >
            <motion.img
              style={{ y: heroImgY, scale: heroImgScale }}
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85"
              alt="Резиденция Коргалжын — Buro 04"
              className="w-full h-full object-cover"
            />

            <div className="absolute bottom-0 left-0 right-0 bg-[#EAE7E1]/95 backdrop-blur-sm border-t border-[#111110]/20 px-4 md:px-6 py-3 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4 font-mono-tech text-xs">
                <span className="text-[#C83E2B] font-medium">ОБЛОЖКА // 04—01</span>
                <span>Резиденция «Коргалжын», 640 м²</span>
              </div>
              <span className="font-mono-tech text-xs uppercase group-hover:text-[#C83E2B] transition-colors">
                Открыть досье и план-схему →
              </span>
            </div>
          </div>
        </section>

        {/* ================= 02. ВЕДОМОСТЬ ПРОЕКТОВ ================= */}
        <section
          id="archive"
          className="max-w-[1440px] mx-auto px-4 md:px-8 py-20 md:py-28 border-b border-[#111110]/20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
            <div>
              <div className="font-mono-tech text-xs uppercase text-[#C83E2B] mb-2">
                [01] ИЗБРАННЫЙ АРХИВ
              </div>
              <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.04em]">
                Реестр объектов 2024—2026
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {filters.map((filter) => {
                const active = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`font-mono-tech text-xs uppercase px-3.5 py-2 border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#111110] text-[#EAE7E1] border-[#111110]'
                        : 'border-[#111110]/20 text-[#5C5A55] hover:border-[#111110] hover:text-[#111110]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 border-t border-[#111110]">
              <div className="hidden md:grid grid-cols-12 py-3 border-b border-[#111110]/20 font-mono-tech text-[11px] uppercase text-[#5C5A55]">
                <div className="col-span-2">Шифр</div>
                <div className="col-span-4">Наименование</div>
                <div className="col-span-3">Типология</div>
                <div className="col-span-2">Площадь</div>
                <div className="col-span-1 text-right">Год</div>
              </div>

              {filteredProjects.map((project) => {
                const isHovered = hoveredProject?.code === project.code;
                return (
                  <div
                    key={project.code}
                    onMouseEnter={() => {
                      setHoveredProject(project);
                      setCursorLabel('ЧЕРТЁЖ');
                    }}
                    onMouseLeave={() => {
                      setHoveredProject(null);
                      setCursorLabel('');
                    }}
                    onClick={() => setSelectedProject(project)}
                    className="group grid grid-cols-1 md:grid-cols-12 items-center py-5 md:py-6 border-b border-[#111110]/20 hover:bg-[#111110] hover:text-[#EAE7E1] transition-colors px-2 -mx-2 cursor-pointer gap-2 md:gap-0"
                  >
                    <div className="md:col-span-2 font-mono-tech text-xs text-[#C83E2B] group-hover:text-[#EAE7E1]">
                      {project.code}
                    </div>
                    <div className="md:col-span-4 text-lg md:text-xl font-medium tracking-[-0.02em] flex items-center justify-between">
                      <span>{project.title}</span>
                      <span className="md:hidden font-mono-tech text-xs">↗</span>
                    </div>
                    <div className="md:col-span-3 text-xs font-mono-tech text-[#5C5A55] group-hover:text-[#EAE7E1]/75">
                      {project.typology}
                    </div>
                    <div className="md:col-span-2 font-mono-tech text-xs">
                      {project.area}
                    </div>
                    <div className="hidden md:block md:col-span-1 text-right font-mono-tech text-xs">
                      {isHovered ? '↗' : project.year}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="hidden lg:block lg:col-span-4 sticky top-24">
              <div className="border border-[#111110]/20 bg-[#DFDBD2] p-3">
                <div className="aspect-[4/3] overflow-hidden bg-[#111110]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={(hoveredProject || filteredProjects[0])?.code}
                      src={(hoveredProject || filteredProjects[0])?.image}
                      alt={(hoveredProject || filteredProjects[0])?.title}
                      initial={{ opacity: 0.3, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0.3 }}
                      transition={{ duration: 0.3 }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                </div>
                <div className="pt-3 flex items-center justify-between font-mono-tech text-[11px]">
                  <span className="text-[#5C5A55]">
                    {(hoveredProject || filteredProjects[0])?.location}
                  </span>
                  <span className="text-[#C83E2B]">
                    {(hoveredProject || filteredProjects[0])?.status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 03. STICKY-МАНИФЕСТ ================= */}
        <section
          id="manifesto"
          className="max-w-[1440px] mx-auto px-4 md:px-8 py-20 md:py-28 border-b border-[#111110]/20"
        >
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <div className="font-mono-tech text-xs uppercase text-[#C83E2B]">
                [02] МЕТОД И ПРИНЦИПЫ
              </div>
              <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.04em] leading-[1.02]">
                Проектируем от климата, рельефа и конструкции
              </h2>
              <div className="border border-[#111110]/20 overflow-hidden aspect-[16/10] bg-[#DFDBD2]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={PRINCIPLES[activePrinciple].num}
                    src={PRINCIPLES[activePrinciple].image}
                    alt={PRINCIPLES[activePrinciple].title}
                    initial={{ opacity: 0.25 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.35 }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>
              </div>
              <div className="font-mono-tech text-xs text-[#5C5A55] flex justify-between border-t border-[#111110]/15 pt-3">
                <span>ПРИНЦИП {PRINCIPLES[activePrinciple].num} / 03</span>
                <span className="text-[#111110]">{PRINCIPLES[activePrinciple].metric}</span>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-12 md:space-y-20 lg:pt-12">
              {PRINCIPLES.map((item, index) => (
                <motion.div
                  key={item.num}
                  onViewportEnter={() => setActivePrinciple(index)}
                  viewport={{ amount: 0.3 }}
                  onMouseEnter={() => setActivePrinciple(index)}
                  onClick={() => setActivePrinciple(index)}
                  className={`p-6 md:p-10 border transition-colors cursor-pointer ${
                    activePrinciple === index
                      ? 'border-[#111110] bg-[#DFDBD2]/55'
                      : 'border-[#111110]/15 bg-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between font-mono-tech text-xs mb-6">
                    <span className="text-[#C83E2B] font-medium">[{item.num}]</span>
                    <span className="text-[#5C5A55]">{item.tag}</span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-medium tracking-[-0.03em] mb-4">
                    {item.title}
                  </h3>
                  <p className="text-base leading-relaxed text-[#111110]/85 mb-6">
                    {item.body}
                  </p>
                  <div className="pt-4 border-t border-[#111110]/15 font-mono-tech text-xs text-[#5C5A55]">
                    КОНТРОЛЬНЫЙ ПАРАМЕТР: <span className="text-[#111110]">{item.metric}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= 04. МАТЕРИАЛЬНАЯ ПАЛИТРА ================= */}
        <section
          id="materials"
          className="max-w-[1440px] mx-auto px-4 md:px-8 py-20 md:py-28 border-b border-[#111110]/20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10">
            <div>
              <div className="font-mono-tech text-xs uppercase text-[#C83E2B] mb-2">
                [03] БИБЛИОТЕКА МАТЕРИАЛОВ
              </div>
              <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.04em]">
                Тактильный стандарт бюро
              </h2>
            </div>
            <p className="font-mono-tech text-xs text-[#5C5A55] max-w-sm">
              Выберите образец для просмотра физико-технической спецификации
            </p>
          </div>

          <div className="grid lg:grid-cols-12 border border-[#111110]/20">
            <div className="lg:col-span-5 divide-y divide-[#111110]/20 border-b lg:border-b-0 lg:border-r border-[#111110]/20">
              {MATERIALS.map((mat) => {
                const isSelected = activeMaterial.id === mat.id;
                return (
                  <button
                    key={mat.id}
                    onClick={() => setActiveMaterial(mat)}
                    className={`w-full text-left p-5 md:p-6 flex items-center justify-between transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#111110] text-[#EAE7E1]'
                        : 'hover:bg-[#DFDBD2]/60 text-[#111110]'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        style={{ backgroundColor: mat.swatch }}
                        className="w-6 h-6 border border-[#111110]/30 shrink-0"
                      />
                      <div>
                        <div className="font-mono-tech text-[10px] opacity-65">
                          {mat.code}
                        </div>
                        <div className="text-base font-medium">{mat.name}</div>
                      </div>
                    </div>
                    <span className="font-mono-tech text-xs">
                      {isSelected ? '●' : '○'}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7 p-6 md:p-10 flex flex-col justify-between bg-[#DFDBD2]/35">
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-[#111110]/15 pb-4">
                  <span className="font-mono-tech text-xs text-[#C83E2B]">
                    ПАСПОРТ ОБРАЗЦА // {activeMaterial.code}
                  </span>
                  <span className="font-mono-tech text-xs text-[#5C5A55]">
                    Плотность: {activeMaterial.density}
                  </span>
                </div>

                <div className="flex items-center gap-5">
                  <div
                    style={{ backgroundColor: activeMaterial.swatch }}
                    className="w-20 h-20 border border-[#111110]/30 shrink-0"
                  />
                  <div>
                    <h3 className="text-2xl md:text-3xl font-medium tracking-[-0.03em]">
                      {activeMaterial.name}
                    </h3>
                    <p className="font-mono-tech text-xs text-[#5C5A55] mt-1">
                      {activeMaterial.origin}
                    </p>
                  </div>
                </div>

                <p className="text-base leading-relaxed text-[#111110]/90">
                  {activeMaterial.note}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#111110]/15 flex flex-wrap justify-between gap-2 font-mono-tech text-xs">
                <span className="text-[#5C5A55]">ФИНИШНАЯ ОБРАБОТКА:</span>
                <span>{activeMaterial.finish}</span>
              </div>
            </div>
          </div>
        </section>

        {/* ================= 05. ПРАКТИКА И КОНТАКТЫ ================= */}
        <section
          id="practice"
          className="max-w-[1440px] mx-auto px-4 md:px-8 py-20 md:py-28"
        >
          <div className="grid md:grid-cols-12 gap-10 pb-16 border-b border-[#111110]/20">
            <div className="md:col-span-6 space-y-5">
              <div className="font-mono-tech text-xs uppercase text-[#C83E2B]">
                [04] ПРАКТИКА И КОМАНДА
              </div>
              <h2 className="text-3xl md:text-5xl font-medium tracking-[-0.04em] leading-tight">
                Ведём объект от эскизного поиска до авторского надзора на стройплощадке
              </h2>
            </div>

            <div className="md:col-span-6 grid grid-cols-2 gap-6 content-end">
              <div className="border-t border-[#111110] pt-4">
                <div className="font-mono-tech text-3xl md:text-4xl font-medium">14</div>
                <div className="font-mono-tech text-xs text-[#5C5A55] mt-1">
                  Архитекторов и конструкторов в штате
                </div>
              </div>
              <div className="border-t border-[#111110] pt-4">
                <div className="font-mono-tech text-3xl md:text-4xl font-medium">100%</div>
                <div className="font-mono-tech text-xs text-[#5C5A55] mt-1">
                  BIM-моделирование всех разделов (Revit)
                </div>
              </div>
              <div className="border-t border-[#111110] pt-4">
                <div className="font-mono-tech text-3xl md:text-4xl font-medium">42 000</div>
                <div className="font-mono-tech text-xs text-[#5C5A55] mt-1">
                  м² реализованной площади с 2019 года
                </div>
              </div>
              <div className="border-t border-[#111110] pt-4">
                <div className="font-mono-tech text-3xl md:text-4xl font-medium">04</div>
                <div className="font-mono-tech text-xs text-[#5C5A55] mt-1">
                  Международные архитектурные премии
                </div>
              </div>
            </div>
          </div>

          <div className="pt-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div>
              <div className="font-mono-tech text-xs text-[#5C5A55] uppercase mb-2">
                НОВЫЕ ПРОЕКТЫ — I–II КВАРТАЛ 2027
              </div>
              <div className="text-2xl md:text-4xl font-medium tracking-[-0.03em]">
                Есть участок или задача на реконструкцию?
              </div>
            </div>

            <button
              onClick={() => openBriefWith()}
              onMouseEnter={() => setCursorLabel('ЗАПОЛНИТЬ')}
              onMouseLeave={() => setCursorLabel('')}
              className="font-mono-tech text-sm uppercase tracking-wider bg-[#111110] text-[#EAE7E1] px-8 py-5 hover:bg-[#C83E2B] transition-colors cursor-pointer self-start lg:self-auto"
            >
              Заполнить техническое задание ↗
            </button>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-[#111110]/20 bg-[#DFDBD2]/60">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 font-mono-tech text-xs text-[#5C5A55]">
          <div className="text-[#111110]">
            BURO 04 ARCHITECTURE © 2026 — АСТАНА, ПР. МӘҢГІЛІК ЕЛ, 55/2
          </div>
          <div className="flex flex-wrap gap-6">
            <a href="mailto:office@buro04.kz" className="hover:text-[#111110]">
              office@buro04.kz
            </a>
            <span>+7 (7172) 48-04-04</span>
            <span>@buro04.arch</span>
          </div>
        </div>
      </footer>

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={(typology) => openBriefWith(typology)}
        onNavigate={navigateProject}
      />
      <BriefModal
        isOpen={briefOpen}
        initialTypology={briefTypology}
        onClose={() => setBriefOpen(false)}
      />
    </div>
  );
}