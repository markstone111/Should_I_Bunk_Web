import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { HOME_FAQS } from '@/data/homeData';

export default function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(HOME_FAQS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {HOME_FAQS.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="neo-card flex flex-col justify-start">
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-start justify-between gap-3 p-5 text-left cursor-pointer"
            >
              <div className="space-y-1.5">
                <span className="inline-block border border-[var(--border-color)] bg-[var(--bg-muted)] px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase">
                  {item.tag}
                </span>
                <h3 className="font-display text-base font-extrabold leading-snug sm:text-lg">
                  {item.question}
                </h3>
              </div>
              <span
                className={`mt-1 flex h-7 w-7 shrink-0 items-center justify-center border-2 border-[var(--border-color)] ${
                  isOpen ? 'bg-[#CCFF00] text-black' : 'bg-[var(--bg-muted)]'
                }`}
              >
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>

            {isOpen && (
              <div className="border-t-2 border-[var(--border-color)] bg-[var(--bg-muted)]/60 px-5 py-4 text-sm leading-relaxed text-[var(--ink-muted)]">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
