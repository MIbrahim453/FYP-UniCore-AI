import { Outlet } from 'react-router-dom';
import Background3D from '../../components/Common/Background3D';
import PublicNavbar from '../../components/Navigation/PublicNavbar';
import PublicFooter from '../../components/Layout/PublicFooter';

export default function PublicLayout() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <Background3D />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-btn focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink focus:shadow-pop"
      >
        Skip to content
      </a>
      <PublicNavbar />
      <main id="main-content" className="relative z-10">
        <Outlet />
      </main>
      <PublicFooter />
    </div>
  );
}
