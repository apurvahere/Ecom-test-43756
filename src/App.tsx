import './App.css';

import { BrowserRouter, Outlet, Route, Routes } from 'react-router-dom';

import { Configurator } from './features/configurator/components/Configurator';
import { NotFoundPage } from './pages/NotFoundPage';
import { ErrorBoundary } from './shared/components/ErrorBoundary';
import { Layout } from './shared/components/layout/Layout';

const AppLayout = () => (
  <Layout>
    <Outlet />
  </Layout>
);

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Configurator />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
