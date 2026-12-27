import { Link, useOutletContext } from 'react-router-dom';
import { ArrowLeft, Construction } from 'lucide-react';
import EmptyState from '../../../components/Feedback/EmptyState';
import { buttonVariants } from '../../../components/UI/buttonVariants';
import { Card } from '../../../components/UI/Card';

/** Rendered inside the app shell for modules that are planned but not built yet. */
export default function ModuleUnavailablePage() {
  const { currentItem, user } = useOutletContext();
  const dashboardPath = user?.homePath ?? '/admin/dashboard';
  const title = currentItem ? `${currentItem.label} is not available yet` : 'Page not found';
  const description = currentItem
    ? 'This module is part of the UniCore plan but has not been implemented in this build.'
    : 'The page you requested does not exist or you do not have access to it.';

  return (
    <div className="mx-auto max-w-[1600px]">
      <Card>
        <EmptyState
          icon={Construction}
          title={title}
          description={description}
          action={
            <Link to={dashboardPath} className={buttonVariants({ variant: 'secondary' })}>
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to dashboard
            </Link>
          }
        />
      </Card>
    </div>
  );
}
