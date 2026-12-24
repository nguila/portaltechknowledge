import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { PlatformProvider } from './context/PlatformContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <PlatformProvider>
      <App />
    </PlatformProvider>
  </ErrorBoundary>
);
