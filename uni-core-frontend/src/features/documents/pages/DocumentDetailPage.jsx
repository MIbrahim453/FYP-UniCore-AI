import { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, FileText, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import { cn } from '../../../utils/cn';
import DocumentsSubNav from '../components/DocumentsSubNav';
import { MOCK_DOCUMENT_DETAIL } from '../data/documents.mock';

export default function DocumentDetailPage() {
  const doc = MOCK_DOCUMENT_DETAIL;
  const [comments, setComments] = useState(doc.initialComments);
  const [note, setNote] = useState('');
  const noteInputId = useId();

  const handleDecision = (action) => {
    toast.info(`${action} previewed locally`, {
      description: 'Document governance signing API is not connected yet — no record was modified.',
    });
  };

  const handlePostComment = (event) => {
    event.preventDefault();
    const trimmed = note.trim();
    if (!trimmed) return;
    setComments((prev) => [
      ...prev,
      {
        id: `cm-${prev.length + 1}`,
        author: 'Dr. Elena Rostova (Chairperson)',
        timestamp: 'Just now (Local Draft)',
        text: trimmed,
      },
    ]);
    setNote('');
    toast.info('Review note added locally', {
      description: 'Backend document comment API is not connected yet.',
    });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge tone="warning">{doc.statusLabel}</Badge>
            <span className="font-mono text-xs font-medium text-ink-muted tabular">
              {doc.docId} · {doc.version}
            </span>
          </div>
          <h1 className="mt-2 text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">{doc.title}</h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => handleDecision('Document rejection')}
            className="inline-flex h-8 items-center justify-center gap-1.5 rounded-btn border border-danger/35 bg-danger-container/60 px-3.5 text-xs font-semibold text-on-danger-container transition-colors duration-100 hover:bg-danger-container"
          >
            <XCircle className="size-4" aria-hidden="true" />
            <span>Reject Document</span>
          </button>
          <Button size="sm" onClick={() => handleDecision('Document approval & digital signature')}>
            <CheckCircle2 className="size-4" aria-hidden="true" />
            <span>Approve &amp; Sign</span>
          </Button>
        </div>
      </div>

      {/* Sub-navigation */}
      <DocumentsSubNav active="details" />

      {/* 2-Column Layout */}
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.95fr)_minmax(290px,1fr)]">
        {/* Left: Official Preview + Review Comments */}
        <div className="space-y-5">
          <Card className="overflow-hidden">
            <div className="flex items-center justify-between gap-2 border-b border-line bg-surface-elevated/60 px-6 py-3 text-xs">
              <span className="font-semibold text-ink">Official Document Preview</span>
              <span className="text-ink-muted">{doc.pageInfo}</span>
            </div>

            <div className="space-y-4 p-6">
              <header className="flex flex-col gap-2 border-b border-line pb-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
                    {doc.institutionHeader}
                  </p>
                  <h2 className="mt-1 text-base font-semibold text-ink">{doc.proposalTitle}</h2>
                </div>
                <span className="font-mono text-xs text-ink-muted tabular">Ref: {doc.refCode}</span>
              </header>

              <div className="space-y-3.5 text-[13px] leading-relaxed text-ink">
                <p>
                  <strong>1. Executive Summary:</strong> This proposal introduces two updated core electives in the BS
                  Computer Science (2026–2027) catalog:{' '}
                  <em>CS-412 Distributed Machine Learning Systems</em> (3 Credit Hours) and{' '}
                  <em>CS-418 Formal Verification &amp; Secure Compilers</em> (3 Credit Hours), replacing legacy elective
                  CS-390.
                </p>
                <p>
                  <strong>2. Accreditation &amp; Credit Alignment:</strong> Total degree credit hours remain unchanged
                  at 134 Cr.Hr. Prerequisite chains (CS-301 Algorithms and CS-305 Operating Systems) have been validated
                  by the Teaching &amp; Governance Moderation (TGM) committee.
                </p>
                <p>
                  <strong>3. Resource &amp; Faculty Readiness:</strong> Existing GPU cluster capacity and two assigned
                  senior faculty members (Dr. Tariq Mahmood, Dr. Sanaullah Khan) satisfy instructional coverage for
                  Spring 2027.
                </p>
              </div>
            </div>
          </Card>

          {/* Review Comments */}
          <Card className="p-6" aria-labelledby="review-comments-heading">
            <h2 id="review-comments-heading" className="text-[15px] font-semibold text-ink">
              Review Comments ({comments.length})
            </h2>

            <ul className="mt-4 space-y-3">
              {comments.map((comment) => (
                <li key={comment.id} className="rounded-lg border border-line bg-surface-elevated/60 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-ink">{comment.author}</span>
                    <span className="text-ink-muted tabular">{comment.timestamp}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{comment.text}</p>
                </li>
              ))}
            </ul>

            <form onSubmit={handlePostComment} className="mt-4 flex flex-col gap-2.5 sm:flex-row">
              <label htmlFor={noteInputId} className="sr-only">
                Add an auditable review note
              </label>
              <input
                id={noteInputId}
                type="text"
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="Add an auditable review note..."
                className="h-9 flex-1 rounded-btn border border-line bg-surface-elevated px-3 text-[13px] text-ink placeholder:text-ink-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
              />
              <Button type="submit" variant="secondary" className="shrink-0">
                Post Comment
              </Button>
            </form>
          </Card>
        </div>

        {/* Right Sidebar: Metadata, Submitter, Attachments, Approval History */}
        <aside className="space-y-4">
          <Card className="p-5">
            <h2 className="text-[15px] font-semibold text-ink">Document Metadata</h2>
            <dl className="mt-3.5 space-y-2.5 text-xs">
              {doc.metadata.map((item) => (
                <div key={item.label} className="flex items-start justify-between gap-3">
                  <dt className="text-ink-muted">{item.label}</dt>
                  <dd
                    className={cn(
                      'text-right font-semibold text-ink',
                      item.mono && 'font-mono tabular',
                    )}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card className="p-5">
            <h2 className="text-[15px] font-semibold text-ink">Submitter Details</h2>
            <div className="mt-3.5 flex items-center gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-container text-xs font-semibold text-on-primary-container">
                {doc.submitter.initials}
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-ink">{doc.submitter.name}</p>
                <p className="mt-0.5 text-[11px] text-ink-muted">{doc.submitter.role}</p>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <h2 className="text-[15px] font-semibold text-ink">Attached Files ({doc.attachments.length})</h2>
            <ul className="mt-3 space-y-2">
              {doc.attachments.map((file) => (
                <li key={file.id}>
                  <button
                    type="button"
                    onClick={() =>
                      toast.info(`Previewing ${file.filename}`, {
                        description: 'Attachment storage API is not connected yet.',
                      })
                    }
                    className="flex w-full items-center justify-between gap-2 rounded-lg border border-line bg-surface-elevated/60 px-3 py-2 text-left text-xs transition-colors duration-100 hover:bg-surface-elevated"
                  >
                    <span className="flex min-w-0 items-center gap-2 font-medium text-ink">
                      <FileText className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
                      <span className="truncate">{file.filename}</span>
                    </span>
                    <span className="shrink-0 text-[11px] text-ink-muted tabular">{file.size}</span>
                  </button>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[15px] font-semibold text-ink">Approval History</h2>
              <Link to="/chair/documents/timeline" className="text-xs font-semibold text-primary hover:underline">
                Full Timeline
              </Link>
            </div>
            <ul className="mt-3.5 space-y-2.5 text-xs">
              {doc.approvalSteps.map((step) => (
                <li key={step.id} className="flex items-center justify-between gap-2">
                  <span className={cn('font-medium', step.muted ? 'text-ink-muted' : 'text-ink')}>
                    {step.label}
                  </span>
                  <Badge tone={step.tone}>{step.status}</Badge>
                </li>
              ))}
            </ul>
          </Card>
        </aside>
      </div>
    </div>
  );
}
