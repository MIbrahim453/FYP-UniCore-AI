import Reveal from '../../../components/Common/Reveal';
import { FEATURE_CARDS } from '../../../constants/landingContent';

export default function FeaturesSection() {
  return (
    <section aria-labelledby="features-title" className="py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">Core capabilities</p>
          <h2
            id="features-title"
            className="mt-3 text-[28px] font-bold leading-9 tracking-[-0.35px] text-ink sm:text-4xl sm:leading-[44px] sm:tracking-[-0.5px]"
          >
            Everything from <span className="text-primary">curriculum planning</span> to signed-off decisions
          </h2>
          <p className="mt-3 text-[15px] leading-6 text-ink-muted">
            Eight integrated capabilities engineered for multi-department university governance — sharing one consistent
            data model and permission layer.
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURE_CARDS.map(({ icon: Icon, title, text, ai }, index) => (
            <li key={title}>
              <Reveal delay={(index % 4) * 0.06} className="h-full">
                <article
                  className={`group flex h-full flex-col rounded-xl border bg-surface/90 p-5 shadow-hairline backdrop-blur-sm transition-colors duration-150 ease-out ${
                    ai ? 'border-ai/45 hover:border-ai' : 'border-line hover:border-primary/60'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`grid size-10 place-items-center rounded-btn ${
                        ai ? 'bg-ai-container text-on-ai-container' : 'bg-primary-container text-on-primary-container'
                      }`}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    {ai && (
                      <span className="rounded-sm bg-ai-container px-2 py-0.5 text-[11px] font-semibold text-on-ai-container">
                        AI-assisted
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-[15px] font-semibold text-ink">{title}</h3>
                  <p className="mt-2 text-[13px] leading-5 text-ink-muted">{text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
