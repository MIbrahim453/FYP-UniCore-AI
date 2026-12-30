import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Reveal from '../../../components/Common/Reveal';
import { FAQ_ITEMS } from '../../../constants/landingContent';

function FaqItem({ question, answer, isOpen, onToggle }) {
  const baseId = useId();
  const buttonId = `${baseId}-button`;
  const panelId = `${baseId}-panel`;

  return (
    <li className="overflow-hidden rounded-xl border border-line bg-surface/90 shadow-hairline backdrop-blur-sm">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left text-[15px] font-semibold text-ink transition-colors duration-100 ease-out hover:text-primary sm:px-6"
        >
          {question}
          <ChevronDown
            className={`size-5 shrink-0 text-ink-muted transition-transform duration-200 ${isOpen ? 'rotate-180 text-primary' : ''}`}
            aria-hidden="true"
          />
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="overflow-hidden"
          >
            <p className="border-t border-line px-4 pb-5 pt-4 text-sm leading-6 text-ink-muted sm:px-6">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section aria-labelledby="faq-title" className="pb-20 pt-16 sm:pb-24 sm:pt-20 lg:pb-32 lg:pt-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">FAQ</p>
          <h2
            id="faq-title"
            className="mt-3 text-[28px] font-bold leading-9 tracking-[-0.35px] text-ink sm:text-4xl sm:leading-[44px]"
          >
            Questions we <span className="text-primary">hear most</span>
          </h2>
          <p className="mt-3 text-[15px] leading-6 text-ink-muted">
            Answers on roles, advisory AI recommendations, approval workflows, and academic record integrity.
          </p>
        </Reveal>

        <Reveal delay={0.05} className="mt-10">
          <ul className="space-y-3">
            {FAQ_ITEMS.map((item, index) => (
              <FaqItem
                key={item.question}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex((current) => (current === index ? -1 : index))}
              />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
