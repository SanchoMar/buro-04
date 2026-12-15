import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const TYPOLOGIES = [
  'Частная резиденция',
  'Общественное пространство',
  'Коммерческий объект',
  'Реконструкция',
];

export default function BriefModal({ isOpen, initialTypology, onClose }) {
  const [typology, setTypology] = useState(TYPOLOGIES[0]);
  const [area, setArea] = useState('450');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [note, setNote] = useState('');
  const [submittedCode, setSubmittedCode] = useState(null);

  useEffect(() => {
    if (initialTypology) {
      const match = TYPOLOGIES.find((t) =>
        initialTypology.toLowerCase().includes(t.split(' ')[0].toLowerCase())
      );
      if (match) setTypology(match);
    }
  }, [initialTypology]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const randomId = Math.floor(100 + Math.random() * 900);
    setSubmittedCode(`BRF-04-${randomId}`);
  };

  const resetAndClose = () => {
    setSubmittedCode(null);
    setName('');
    setContact('');
    setNote('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="fixed inset-0 z-50 bg-[#111110]/70 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              data-lenis-prevent
              className="pointer-events-auto w-full max-w-2xl bg-[#EAE7E1] border border-[#111110] p-6 md:p-10 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-5 border-b border-[#111110]/20">
                <div>
                  <div className="font-mono-tech text-[11px] uppercase text-[#C83E2B]">
                    ФОРМА ТЕХНИЧЕСКОГО ЗАДАНИЯ
                  </div>
                  <h3 className="text-2xl font-medium tracking-[-0.03em] mt-1">
                    Инициировать проект с Buro 04
                  </h3>
                </div>
                <button
                  onClick={resetAndClose}
                  className="font-mono-tech text-xs uppercase border border-[#111110] px-3 py-1.5 hover:bg-[#111110] hover:text-[#EAE7E1] transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {submittedCode ? (
                <div className="py-10 space-y-6">
                  <div className="inline-block font-mono-tech text-xs uppercase bg-[#C83E2B] text-[#EAE7E1] px-3 py-1">
                    ЗАЯВКА ЗАРЕГИСТРИРОВАНА // {submittedCode}
                  </div>
                  <h4 className="text-3xl font-medium tracking-[-0.03em]">
                    Материалы переданы главному архитектору.
                  </h4>
                  <p className="text-sm text-[#5C5A55] leading-relaxed max-w-lg">
                    Мы изучим исходные параметры участка ({typology.toLowerCase()}, ориентировочно{' '}
                    <span className="font-mono-tech text-[#111110]">{area} м²</span>) и свяжемся с
                    вами в течение одного рабочего дня для назначения установочной встречи.
                  </p>
                  <button
                    onClick={resetAndClose}
                    className="font-mono-tech text-xs uppercase tracking-wider bg-[#111110] text-[#EAE7E1] px-6 py-3 hover:bg-[#C83E2B] transition-colors cursor-pointer"
                  >
                    Вернуться в архив бюро
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="pt-6 space-y-6">
                  {/* Выбор типологии */}
                  <div>
                    <label className="block font-mono-tech text-[11px] uppercase text-[#5C5A55] mb-2.5">
                      01 / Типология объекта
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      {TYPOLOGIES.map((item) => {
                        const active = typology === item;
                        return (
                          <button
                            type="button"
                            key={item}
                            onClick={() => setTypology(item)}
                            className={`text-left px-3.5 py-2.5 text-xs font-mono-tech border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#111110] text-[#EAE7E1] border-[#111110]'
                                : 'bg-transparent text-[#111110] border-[#111110]/25 hover:border-[#111110]'
                            }`}
                          >
                            {active ? '■ ' : '□ '}
                            {item}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Ориентировочная площадь */}
                  <div>
                    <div className="flex justify-between font-mono-tech text-[11px] uppercase mb-2">
                      <span className="text-[#5C5A55]">02 / Ориентировочная площадь</span>
                      <span className="text-[#111110] font-medium">{area} м²</span>
                    </div>
                    <input
                      type="range"
                      min="120"
                      max="5000"
                      step="50"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full accent-[#C83E2B] cursor-pointer"
                    />
                    <div className="flex justify-between font-mono-tech text-[10px] text-[#5C5A55] mt-1">
                      <span>120 м²</span>
                      <span>2 500 м²</span>
                      <span>5 000+ м²</span>
                    </div>
                  </div>

                  {/* Контактные поля */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono-tech text-[11px] uppercase text-[#5C5A55] mb-1.5">
                        03 / Имя или компания *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Тимур Сагындыков"
                        className="w-full bg-transparent border-b border-[#111110]/40 py-2 text-sm focus:outline-none focus:border-[#C83E2B]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono-tech text-[11px] uppercase text-[#5C5A55] mb-1.5">
                        04 / Телефон или Telegram *
                      </label>
                      <input
                        type="text"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="+7 (701) 000-00-00"
                        className="w-full bg-transparent border-b border-[#111110]/40 py-2 text-sm font-mono-tech focus:outline-none focus:border-[#C83E2B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono-tech text-[11px] uppercase text-[#5C5A55] mb-1.5">
                      05 / Локация участка и вводные
                    </label>
                    <textarea
                      rows="2"
                      value={note}
                      onChange={(e) => setNote(e.target.value)}
                      placeholder="Город, наличие геодезии, желаемые сроки начала проектирования..."
                      className="w-full bg-transparent border-b border-[#111110]/40 py-2 text-sm focus:outline-none focus:border-[#C83E2B] resize-none"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between gap-4">
                    <span className="font-mono-tech text-[10px] text-[#5C5A55]">
                      Работаем по договору авторского надзора
                    </span>
                    <button
                      type="submit"
                      className="font-mono-tech text-xs uppercase tracking-wider bg-[#111110] text-[#EAE7E1] px-6 py-3.5 hover:bg-[#C83E2B] transition-colors cursor-pointer"
                    >
                      Отправить ТЗ ↗
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}