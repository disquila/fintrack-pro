import { lazy, Suspense } from 'react';
import { Navigate, Outlet, Route, Routes } from 'react-router-dom';

import { selectAuthUser, selectIsAuthInitialized } from '@fintrack-pro/features/auth';
import { useAppSelector } from '@fintrack-pro/app/store';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { GlobalLoadingBar, TopLoadingBar } from './components/common/TopLoadingBar';
// EAGER LOAD
import { HomePage } from './pages/HomePage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';
// LAZY LOAD
const LayoutApp = lazy(() => import('./components/layout/LayoutApp'));
const TransactionsPage = lazy(() => import('./pages/TransactionsPage'));

function ProtectedRoute() {
  const user = useAppSelector(selectAuthUser);
  const isInitialized = useAppSelector(selectIsAuthInitialized);

  if (!isInitialized) return <TopLoadingBar />;
  if (!user) return <Navigate to={'/'} replace />;

  return <Outlet />;
}

function App() {
  return (
    <ErrorBoundary>
      <GlobalLoadingBar />
      <Suspense fallback={<TopLoadingBar />}>
        <Routes>
          <Route path={'/'} element={<HomePage />} />
          <Route path={'/login'} element={<LoginPage />} />
          <Route path={'/register'} element={<RegisterPage />} />

          <Route element={<ProtectedRoute />}>
            <Route element={<LayoutApp />}>
              <Route path={'/transactions'} element={<TransactionsPage />} />
            </Route>
          </Route>

          <Route path={'*'} element={<Navigate to={'/'} replace />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  );
}

export default App;
