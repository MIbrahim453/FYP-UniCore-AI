function escapeCell(value) {
  const text = String(value ?? '');
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
}

function toCsv(rows) {
  return rows.map((row) => row.map(escapeCell).join(',')).join('\r\n');
}

/** Builds the University Overview CSV rows from dashboard data. */
export function buildOverviewReportRows(data, termLabel, { isSample = false } = {}) {
  const rows = [['UniCore University Overview', termLabel]];
  if (isSample) rows.push(['Note', 'Sample data for UI preview - not institutional records']);
  rows.push([]);

  rows.push(['Key metrics', 'Value', 'Context']);
  data.stats.forEach((stat) => rows.push([stat.label, stat.value, stat.badge?.label ?? '']));
  rows.push([]);

  rows.push(['Student enrollment trend', 'Headcount']);
  data.enrollment.points.forEach((point) => rows.push([point.term, point.headcount]));
  rows.push([]);

  rows.push(['Faculty distribution', 'Count', 'Share (%)']);
  data.facultyDistribution.segments.forEach((segment) => rows.push([segment.label, segment.count, segment.share]));
  rows.push([]);

  rows.push(['Department', 'Enrolled headcount']);
  data.departments.forEach((dept) => rows.push([dept.name, dept.headcount]));
  rows.push([]);

  rows.push(['Academic readiness milestone', 'Value']);
  data.readiness.forEach((item) => rows.push([item.label, item.value]));

  return rows;
}

/** Triggers a client-side CSV download of the overview report. */
export function downloadOverviewReport(data, termLabel, options) {
  const csv = toCsv(buildOverviewReportRows(data, termLabel, options));
  const blob = new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const slug = termLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  const link = document.createElement('a');
  link.href = url;
  link.download = `unicore-university-overview-${slug}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
