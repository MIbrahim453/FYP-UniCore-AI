import { useId, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Inbox, SearchX } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import FilterSelect from '../../../components/Forms/FilterSelect';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import DocumentsSubNav from '../components/DocumentsSubNav';
import { DOCUMENT_STATUS_TONES, MOCK_DOCUMENT_DIRECTORY } from '../data/documents.mock';

const DOC_TYPES = ['Curriculum Proposal', 'Faculty & HR Memo', 'Examination Moderation', 'Lab Procurement'];
const STAGES = [
  'Stage 2 · Chairperson',
  'Stage 3 · Dean Sign-off',
  'Completed / Sealed',
  'Returned at Stage 2',
];
const STATUSES = ['Pending', 'Approved', 'In Review', 'Rejected'];

export default function DocumentDirectoryPage() {
  const [search, setSearch] = useState('');
  const [docType, setDocType] = useState('all');
  const [stage, setStage] = useState('all');
  const [status, setStatus] = useState('all');
  const searchId = useId();

  const filteredDocs = useMemo(() => {
    const query = search.trim().toLowerCase();
    return MOCK_DOCUMENT_DIRECTORY.filter((row) => {
      if (docType !== 'all' && row.type !== docType) return false;
      if (stage !== 'all' && row.stage !== stage) return false;
      if (status !== 'all' && row.status !== status) return false;
      if (!query) return true;
      return (
        row.title.toLowerCase().includes(query) ||
        row.docId.toLowerCase().includes(query) ||
        row.submittedBy.toLowerCase().includes(query)
      );
    });
  }, [search, docType, stage, status]);

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Document Directory</h1>
          <p className="mt-0.5 text-sm text-ink-muted">
            Search and audit all departmental documents, submitters, approval stages, and current statuses.
          </p>
        </div>

        <Link
          to="/chair/documents/inbox"
          className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-btn bg-primary px-3.5 text-xs font-semibold text-on-primary transition-colors duration-100 hover:bg-primary-hover"
        >
          <Inbox className="size-4" aria-hidden="true" />
          <span>Pending Reviews (4)</span>
        </Link>
      </div>

      {/* Sub-navigation */}
      <DocumentsSubNav active="directory" />

      {/* 4-Filter Card */}
      <Card className="p-4">
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <div>
            <label htmlFor={searchId} className="sr-only">
              Search title, ID, or submitter
            </label>
            <input
              id={searchId}
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search title, ID, or submitter..."
              className="h-9 w-full rounded-btn border border-line bg-surface-elevated px-3 text-[13px] text-ink placeholder:text-ink-muted transition-colors duration-100 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
            />
          </div>

          <FilterSelect
            label="Filter by document type"
            value={docType}
            onChange={setDocType}
            options={DOC_TYPES}
            placeholder="All Document Types"
            className="w-full"
          />

          <FilterSelect
            label="Filter by approval stage"
            value={stage}
            onChange={setStage}
            options={STAGES}
            placeholder="All Approval Stages"
            className="w-full"
          />

          <FilterSelect
            label="Filter by status"
            value={status}
            onChange={setStatus}
            options={STATUSES}
            placeholder="All Statuses"
            className="w-full"
          />
        </div>
      </Card>

      {/* Directory Table Card */}
      <Card className="overflow-hidden">
        {filteredDocs.length === 0 ? (
          <EmptyState
            icon={SearchX}
            title="No documents match your filters"
            description="Adjust your search query or filter selections."
            action={
              <Button
                variant="secondary"
                onClick={() => {
                  setSearch('');
                  setDocType('all');
                  setStage('all');
                  setStatus('all');
                }}
              >
                Reset filters
              </Button>
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="bg-surface-elevated text-[11px] font-semibold text-ink-muted">
                <tr>
                  <th scope="col" className="w-[230px] px-6 py-3 font-semibold">Document Title</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Document Type</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Submitted By</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Submission Date</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Current Stage</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                  <th scope="col" className="px-6 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line border-t border-line text-[13px]">
                {filteredDocs.map((row) => (
                  <tr key={row.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                    <td className="px-6 py-4">
                      <Link
                        to="/chair/documents/details"
                        className="font-semibold leading-snug text-ink hover:text-primary hover:underline"
                      >
                        {row.title}
                      </Link>
                      <p className="mt-1 font-mono text-[11px] text-ink-muted tabular">{row.docId}</p>
                    </td>
                    <td className="px-4 py-4 text-ink">{row.type}</td>
                    <td className="px-4 py-4 text-ink">{row.submittedBy}</td>
                    <td className="px-4 py-4 text-ink tabular">{row.date}</td>
                    <td className="px-4 py-4 text-ink">{row.stage}</td>
                    <td className="px-4 py-4">
                      <Badge tone={DOCUMENT_STATUS_TONES[row.status] ?? 'neutral'}>{row.status}</Badge>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-3 text-xs font-semibold">
                        <Link to="/chair/documents/details" className="text-primary hover:underline">
                          Details
                        </Link>
                        <Link to="/chair/documents/timeline" className="text-ink hover:underline">
                          Timeline
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
