import { useState } from 'react';
import { Send } from 'lucide-react';
import { toast } from 'sonner';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import TimetableSubNav from '../components/TimetableSubNav';
import { MOCK_TIMETABLE_VERSIONS } from '../data/timetable.mock';

const VALIDATION_CARDS = [
  {
    id: 'room',
    badge: { label: 'Passed', tone: 'success' },
    title: 'Zero Room Conflicts',
    description: 'All 15 weekly slots have exclusive room assignments.',
  },
  {
    id: 'lecturer',
    badge: { label: 'Passed', tone: 'success' },
    title: 'Zero Lecturer Overlaps',
    description: 'All assigned lecturers are free during scheduled hours.',
  },
  {
    id: 'credits',
    badge: { label: '100% Complete', tone: 'primary' },
    title: '15 / 15 Credit Hours',
    description: 'All 5 Semester 5A courses scheduled.',
  },
];

export default function TimetablePublishPage() {
  const [previewPublished, setPreviewPublished] = useState(false);

  const handlePublish = () => {
    setPreviewPublished(true);
    toast.info('Timetable release previewed locally', {
      description: 'Backend timetable publish API is not connected yet — no live schedule was published.',
    });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Publish Timetable</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Final validation, preview, and versioned release for BS Computer Science · Sem 5A.
          </p>
        </div>

        <Button onClick={handlePublish} disabled={previewPublished}>
          <Send className="size-4" aria-hidden="true" />
          <span>{previewPublished ? 'Release Previewed' : 'Publish Timetable'}</span>
        </Button>
      </div>

      {/* Sub-navigation */}
      <TimetableSubNav active="publish" />

      {/* 3 Validation Cards */}
      <section aria-label="Publish readiness checks" className="grid gap-4 md:grid-cols-3">
        {VALIDATION_CARDS.map((card) => (
          <Card key={card.id} as="article" className="p-5">
            <Badge tone={card.badge.tone}>{card.badge.label}</Badge>
            <h2 className="mt-3 text-[15px] font-semibold text-ink">{card.title}</h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted">{card.description}</p>
          </Card>
        ))}
      </section>

      {/* Timetable Version History */}
      <Card className="overflow-hidden" aria-labelledby="version-history-heading">
        <div className="border-b border-line px-6 py-4">
          <h2 id="version-history-heading" className="text-base font-semibold text-ink">
            Timetable Version History
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
              <tr>
                <th scope="col" className="px-6 py-3 font-semibold">Version</th>
                <th scope="col" className="px-4 py-3 font-semibold">Timestamp</th>
                <th scope="col" className="px-4 py-3 font-semibold">Updated By</th>
                <th scope="col" className="px-6 py-3 font-semibold">Summary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line text-[13px]">
              {MOCK_TIMETABLE_VERSIONS.map((item) => (
                <tr key={item.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                  <td className="px-6 py-4 font-semibold text-ink tabular">{item.version}</td>
                  <td className="px-4 py-4 text-ink-muted tabular">{item.timestamp}</td>
                  <td className="px-4 py-4 text-ink">{item.updatedBy}</td>
                  <td className="px-6 py-4 text-ink">{item.summary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
