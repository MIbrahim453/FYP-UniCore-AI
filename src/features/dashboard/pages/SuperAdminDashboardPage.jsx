import { useNavigate, useOutletContext } from 'react-router-dom';
import { toast } from 'sonner';
import { CalendarX2, Download, Plus } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import Badge from '../../../components/UI/Badge';
import Button from '../../../components/UI/Button';
import { Card } from '../../../components/UI/Card';
import AcademicActivityOverview from '../components/AcademicActivityOverview';
import AdminActivityFeed from '../components/AdminActivityFeed';
import DepartmentDistribution from '../components/DepartmentDistribution';
import EnrollmentTrendChart from '../components/EnrollmentTrendChart';
import FacultyDistributionChart from '../components/FacultyDistributionChart';
import NotificationsCard from '../components/NotificationsCard';
import PendingActionsCard from '../components/PendingActionsCard';
import RecentDepartmentsTable from '../components/RecentDepartmentsTable';
import StatCard from '../components/StatCard';
import { MOCK_SUPER_ADMIN_DASHBOARD } from '../data/superAdminDashboard.mock';
import { downloadOverviewReport } from '../utils/exportOverviewReport';

// The dashboard API is not available yet; data comes from an isolated mock module.
const IS_SAMPLE_DATA = true;

const WIDE_SPLIT = 'grid gap-4 xl:grid-cols-[minmax(0,1.42fr)_minmax(0,1fr)]';

export default function SuperAdminDashboardPage() {
  const { term, notifications } = useOutletContext();
  const navigate = useNavigate();
  const data = MOCK_SUPER_ADMIN_DASHBOARD[term.id];

  const handleExport = () => {
    if (!data) return;
    downloadOverviewReport(data, term.label, { isSample: IS_SAMPLE_DATA });
    toast.success('University overview exported', { description: `CSV report for ${term.label} downloaded.` });
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">University Overview</h1>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-ink-muted">
            Monitor and manage university-wide operations.
            {IS_SAMPLE_DATA && (
              <Badge tone="neutral" className="font-medium">
                Sample data
              </Badge>
            )}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={handleExport} disabled={!data}>
            <Download className="size-4" aria-hidden="true" />
            Export Report
          </Button>
          <Button onClick={() => navigate('/admin/departments')}>
            <Plus className="size-4" aria-hidden="true" />
            Add Department
          </Button>
        </div>
      </div>

      {!data ? (
        <Card>
          <EmptyState
            icon={CalendarX2}
            title={`No overview data for ${term.label}`}
            description="University-wide metrics for this academic session are not available. Switch back to the active session to view the overview."
          />
        </Card>
      ) : (
        <>
          {/* KPI cards */}
          <section aria-label="Key university metrics" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {data.stats.map((stat) => (
              <StatCard key={stat.id} {...stat} />
            ))}
          </section>

          <div className={WIDE_SPLIT}>
            <EnrollmentTrendChart enrollment={data.enrollment} />
            <FacultyDistributionChart distribution={data.facultyDistribution} />
          </div>

          <div className={WIDE_SPLIT}>
            <DepartmentDistribution departments={data.departments} termLabel={term.label} />
            <AcademicActivityOverview readiness={data.readiness} termLabel={term.label} />
          </div>

          <div className="grid gap-4 xl:grid-cols-2">
            <PendingActionsCard pendingActions={data.pendingActions} />
            <RecentDepartmentsTable departments={data.recentDepartments} viewAllPath="/admin/departments" />
          </div>

          <div className={WIDE_SPLIT}>
            <AdminActivityFeed activities={data.activities} />
            <NotificationsCard notifications={notifications} />
          </div>
        </>
      )}
    </div>
  );
}
