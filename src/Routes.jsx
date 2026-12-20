import { Route, Routes } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout/PublicLayout';
import AuthLayout from './layouts/AuthLayout/AuthLayout';
import LandingPage from './features/landing/pages/LandingPage';
import NotFoundPage from './features/landing/pages/NotFoundPage';
import SignInPage from './features/auth/pages/SignInPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<SignInPage />} />
      </Route>
      <Route element={<PublicLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
