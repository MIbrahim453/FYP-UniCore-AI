import { useRef, useState } from 'react';
import { CircleCheck } from 'lucide-react';
import Reveal from '../../../components/Common/Reveal';
import WorkflowPreviewPanel from './WorkflowPreviewPanel';
import usePrefersReducedMotion from '../../../hooks/usePrefersReducedMotion';
import { ALLOCATION_STEPS, VALUE_STRIP } from '../../../constants/landingContent';

const STACKED_LAYOUT_QUERY = '(max-width: 1023px)';

export default function SolutionSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = ALLOCATION_STEPS[activeIndex] ?? ALLOCATION_STEPS[0];
  const previewRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();

  // In the stacked (mobile/tablet) layout the preview sits below the stepper,
  // so bring it into view after a step is tapped.
  const handleStepClick = (index) => {
    setActiveIndex(index);
    if (!previewRef.current || !window.matchMedia(STACKED_LAYOUT_QUERY).matches) return;
    previewRef.current.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <section aria-labelledby="solution-title" className="py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Institutional Section Header */}
        <Reveal className="max-w-3xl">
          <span className="inline-flex items-center rounded-sm bg-primary-container px-2.5 py-1 text-xs font-semibold text-on-primary-container">
            The UniCore solution
          </span>
          <h2
            id="solution-title"
            className="mt-3 text-[28px] font-bold leading-9 tracking-[-0.25px] text-ink sm:text-4xl sm:leading-[44px] sm:tracking-[-0.5px]"
          >
            AI-assisted lecturer allocation under human governance
          </h2>
          <p className="mt-3 text-[15px] leading-6 text-ink-muted">
            UniCore evaluates mandatory eligibility constraints first, generates explainable advisory rankings second,
            and requires authorised departmental approval before any allocation is recorded.
          </p>
        </Reveal>

        {/* Split-View Interactive Stepper (Desktop 12-col) / Stacked Stepper (Mobile) */}
        <div className="mt-10 grid items-start gap-8 sm:mt-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column (5 cols): Left-aligned 5-step vertical stepper with 2px spine */}
          <div className="lg:col-span-5">
            <ol role="tablist" aria-label="Lecturer allocation workflow stages" className="relative space-y-3">
              {ALLOCATION_STEPS.map((item, index) => {
                const Icon = item.icon;
                const isActive = index === activeIndex;
                const isCompleted = index < activeIndex;
                const isLast = index === ALLOCATION_STEPS.length - 1;

                const pillStyle = item.ai
                  ? 'bg-ai-container text-on-ai-container'
                  : isActive
                    ? 'bg-primary-container text-on-primary-container'
                    : 'bg-surface-elevated text-ink-muted';

                const nodeStyle = isActive
                  ? item.ai
                    ? 'border-ai bg-ai-container text-on-ai-container'
                    : 'border-primary bg-primary text-on-primary'
                  : isCompleted
                    ? 'border-primary bg-primary-container text-on-primary-container'
                    : 'border-line bg-surface text-ink-muted';

                const cardBorder = isActive
                  ? item.ai
                    ? 'border-ai bg-surface shadow-hairline'
                    : 'border-primary bg-surface shadow-hairline'
                  : 'border-line bg-surface hover:border-primary/45';

                return (
                  <li key={item.step} className="relative pl-12">
                    {/* 2px Vertical Connector Spine */}
                    {!isLast && (
                      <span
                        aria-hidden="true"
                        className={`absolute left-[17px] top-10 h-[calc(100%-16px)] w-0.5 transition-colors duration-150 ${
                          isCompleted ? 'bg-primary' : 'bg-line'
                        }`}
                      />
                    )}

                    {/* Step Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-0 top-4 z-10 grid size-9 place-items-center rounded-full border-2 transition-colors duration-150 ${nodeStyle}`}
                    >
                      {isCompleted ? <CircleCheck className="size-4" /> : <Icon className="size-4" />}
                    </span>

                    {/* Left-Aligned Interactive Step Card */}
                    <button
                      id={`allocation-tab-${item.step}`}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`allocation-panel-${item.step}`}
                      onClick={() => handleStepClick(index)}
                      onMouseEnter={() => setActiveIndex(index)}
                      className={`w-full rounded-xl border p-4 text-left transition-colors duration-150 ease-out ${cardBorder}`}
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold text-ink-muted tabular">Step {item.step}</span>
                        <span className={`rounded-sm px-2 py-0.5 text-[11px] font-semibold ${pillStyle}`}>
                          {item.tag}
                        </span>
                      </div>
                      <h3 className="mt-2 text-[15px] font-semibold leading-5 text-ink">{item.title}</h3>
                      <p className="mt-1.5 text-[13px] leading-5 text-ink-muted">{item.text}</p>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Right Column (7 cols): Sticky Interactive Workflow Preview Panel */}
          <div ref={previewRef} className="scroll-mt-[84px] lg:sticky lg:top-24 lg:col-span-7">
            <WorkflowPreviewPanel
              step={activeStep}
              stepIndex={activeIndex}
              totalSteps={ALLOCATION_STEPS.length}
              onSelectStep={setActiveIndex}
            />
          </div>
        </div>

        {/* 4-Column Institutional Value Strip (opaque flat cards) */}
        <ul className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_STRIP.map(({ icon: Icon, label, title, text }) => (
            <li key={label}>
              <article className="flex h-full flex-col rounded-xl border border-line bg-surface p-5 shadow-hairline">
                <span className="grid size-9 place-items-center rounded-btn bg-primary-container text-on-primary-container">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <p className="mt-3 text-xs font-semibold text-primary">{label}</p>
                <h3 className="mt-1 text-sm font-semibold text-ink">{title}</h3>
                <p className="mt-1 text-[13px] leading-5 text-ink-muted">{text}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
