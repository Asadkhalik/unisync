import { Link } from 'react-router';
import { CalendarDays, CalendarPlus, Upload, Building2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/common/EmptyState';
import { PORTALS, navHref, type Role } from '@/config/portals';
import { formatLongDate, greeting } from '@/lib/time';

/** Empty dashboards for Step 1. Each explains what will appear and offers the next action. */
export function PortalHome({ role }: { role: Role }) {
  const { user } = PORTALS[role];
  const firstName = user.name.replace(/^Dr\.\s+/, '').split(' ')[0];

  return (
    <div>
      <p className="text-sm text-slate">{formatLongDate()}</p>
      <h1 className="mt-1 text-xl sm:text-2xl">
        {greeting()}, {role === 'teacher' ? user.name : firstName}
      </h1>

      <div className="mt-8">
        {role === 'student' ? (
          <EmptyState
            icon={CalendarDays}
            title="No classes scheduled yet"
            description="When your teachers schedule classes for BSE-5A, today's classes appear here. Each one gets a Join button that switches on the moment the class goes live."
            actions={
              <Button asChild variant="secondary">
                <Link to={navHref('student', 'timetable')}>Open timetable</Link>
              </Button>
            }
          />
        ) : null}

        {role === 'teacher' ? (
          <EmptyState
            icon={CalendarPlus}
            title="No classes scheduled yet"
            description="Schedule your first class for CSC-301 Software Design and Architecture. Students in BSE-5A see it in their timetable and get a reminder 15 minutes before it starts."
            actions={
              <Button asChild>
                <Link to={navHref('teacher', 'schedule')}>Schedule a class</Link>
              </Button>
            }
          />
        ) : null}

        {role === 'admin' ? (
          <EmptyState
            icon={Building2}
            title="Set up the academic structure"
            description="Add departments, courses and sections, or import teachers and students from a spreadsheet. The class compliance report fills in once classes start running."
            actions={
              <>
                <Button asChild>
                  <Link to={navHref('admin', 'import')}>
                    <Upload aria-hidden />
                    Import from spreadsheet
                  </Link>
                </Button>
                <Button asChild variant="secondary">
                  <Link to={navHref('admin', 'departments')}>Add a department</Link>
                </Button>
              </>
            }
          />
        ) : null}
      </div>
    </div>
  );
}
