import Reveal from './Reveal';

export default function SectionHeading({ eyebrow, title, description, align = 'left', id }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : '';

  return (
    <Reveal className={`max-w-2xl ${alignment}`}>
      {eyebrow && <p className="text-sm font-semibold text-primary">{eyebrow}</p>}
      <h2 id={id} className="mt-2 text-[28px] font-bold leading-9 tracking-[-0.25px] text-ink sm:text-4xl sm:leading-[44px] sm:tracking-[-0.5px]">
        {title}
      </h2>
      {description && <p className="mt-3 text-[15px] leading-6 text-ink-muted">{description}</p>}
    </Reveal>
  );
}
