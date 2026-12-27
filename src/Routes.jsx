import { Route, Routes } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout/PublicLayout';
import AuthLayout from './layouts/AuthLayout/AuthLayout';
import LandingPage from './features/landing/pages/LandingPage';
import NotFoundPage from './features/landing/pages/NotFoundPage';
import SignInPage from './features/auth/pages/SignInPage';
import ForgotPasswordPage from './features/auth/pages/ForgotPasswordPage';
import ResetPasswordPage from './features/auth/pages/ResetPasswordPage';
import SessionExpiredPage from './features/auth/pages/SessionExpiredPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<SignInPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
        <Route path="/session-expired" element={<SessionExpiredPage />} />
      </Route>
      <Route element={<PublicLayout />}>
        <Route index element={<LandingPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
