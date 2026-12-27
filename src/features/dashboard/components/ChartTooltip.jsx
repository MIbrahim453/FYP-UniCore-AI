/** Themed tooltip body shared by dashboard charts. */
export default function ChartTooltip({ active, payload, label, valueLabel, formatValue = (value) => value }) {
  if (!active || !payload?.length) return null;
  const entry = payload[0];
  const heading = label ?? entry.name;

  return (
    <div className="rounded-btn border border-line bg-surface px-3 py-2 text-xs shadow-pop">
      {heading && <p className="font-semibold text-ink">{heading}</p>}
      <p className="mt-0.5 text-ink-muted tabular">
        {valueLabel ? `${valueLabel}: ` : ''}
        <span className="font-semibold text-ink">{formatValue(entry.value, entry)}</span>
      </p>
    </div>
  );
}
