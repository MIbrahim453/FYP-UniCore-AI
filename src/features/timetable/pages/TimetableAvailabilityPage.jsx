import Badge from '../../../components/UI/Badge';
import { Card } from '../../../components/UI/Card';
import TimetableSubNav from '../components/TimetableSubNav';
import { MOCK_LECTURER_AVAILABILITY, MOCK_ROOM_AVAILABILITY } from '../data/timetable.mock';

export default function TimetableAvailabilityPage() {
  return (
    <div className="mx-auto max-w-[1600px] space-y-5">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-semibold leading-8 tracking-[-0.25px] text-ink">Availability Management</h1>
        <p className="mt-0.5 text-sm text-ink-muted">
          Inspect lecturer shift preferences, existing commitments, and classroom slots for Fall 2026.
        </p>
      </div>

      {/* Sub-navigation */}
      <TimetableSubNav active="availability" />

      {/* Lecturer Availability & Commitments */}
      <Card className="overflow-hidden" aria-labelledby="lecturer-availability-heading">
        <div className="border-b border-line px-6 py-4">
          <h2 id="lecturer-availability-heading" className="text-base font-semibold text-ink">
            Lecturer Availability &amp; Commitments
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] text-left">
            <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
              <tr>
                <th scope="col" className="px-6 py-3 font-semibold">
                  Lecturer
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Shift Preference
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Available Windows
                </th>
                <th scope="col" className="px-6 py-3 font-semibold">
                  Existing Commitments
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line text-[13px]">
              {MOCK_LECTURER_AVAILABILITY.map((row) => (
                <tr key={row.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                  <td className="px-6 py-4 font-semibold text-ink">{row.lecturer}</td>
                  <td className="px-4 py-4 text-ink tabular">{row.shiftPreference}</td>
                  <td className="px-4 py-4 text-ink tabular">{row.availableWindows}</td>
                  <td className="px-6 py-4 text-ink-muted tabular">{row.commitments}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Classroom & Lab Availability */}
      <Card className="overflow-hidden" aria-labelledby="room-availability-heading">
        <div className="border-b border-line px-6 py-4">
          <h2 id="room-availability-heading" className="text-base font-semibold text-ink">
            Classroom &amp; Lab Availability
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="bg-surface-elevated text-[11px] font-semibold uppercase tracking-[0.04em] text-ink-muted">
              <tr>
                <th scope="col" className="px-6 py-3 font-semibold">
                  Room / Lab
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Capacity
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  Booked Slots
                </th>
                <th scope="col" className="px-6 py-3 font-semibold">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line border-t border-line text-[13px]">
              {MOCK_ROOM_AVAILABILITY.map((row) => (
                <tr key={row.id} className="transition-colors duration-100 hover:bg-surface-elevated/60">
                  <td className="px-6 py-4 font-semibold text-ink">{row.room}</td>
                  <td className="px-4 py-4 text-ink tabular">{row.capacity}</td>
                  <td className="px-4 py-4 text-ink-muted tabular">{row.bookedSlots}</td>
                  <td className="px-6 py-4">
                    <Badge tone={row.statusTone}>{row.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
