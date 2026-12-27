import { Link } from 'react-router-dom';
import Badge from '../../../components/UI/Badge';
import { Card } from '../../../components/UI/Card';

const STATUS_TONES = {
  Active: 'success',
  Onboarding: 'primary',
  Inactive: 'neutral',
};

export default function RecentDepartmentsTable({ departments, viewAllPath }) {
  return (
    <Card className="overflow-hidden" aria-labelledby="recent-departments-title">
      <div className="flex items-center justify-between gap-3 border-b border-line px-6 py-4">
        <h2 id="recent-departments-title" className="text-base font-semibold text-ink">
          Recently Added Departments
        </h2>
        <Link to={viewAllPath} className="text-[13px] font-medium text-primary hover:underline">
          View all
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] text-left text-[13px]">
          <thead className="bg-surface-elevated text-xs font-semibold text-ink-muted">
            <tr>
              <th scope="col" className="px-4 py-2.5 font-semibold">
                Department
              </th>
              <th scope="col" className="px-4 py-2.5 font-semibold">
                Faculty
              </th>
              <th scope="col" className="px-4 py-2.5 font-semibold">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line border-t border-line">
            {departments.map((dept) => (
              <tr key={dept.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                <td className="px-4 py-3.5 font-medium text-ink">{dept.name}</td>
                <td className="px-4 py-3.5 text-ink-muted">{dept.faculty}</td>
                <td className="px-4 py-3.5">
                  <Badge tone={STATUS_TONES[dept.status] ?? 'neutral'}>{dept.status}</Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
