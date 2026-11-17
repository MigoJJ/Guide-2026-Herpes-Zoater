import React from 'react';
import { DashboardLayout } from './app/DashboardLayout';
import { ErrorBoundary } from './shared/ui/ErrorBoundary';
import { I18nProvider } from './i18n/I18nProvider';

export default function App(): React.JSX.Element {
  return (
    <ErrorBoundary>
      <I18nProvider>
        <DashboardLayout />
      </I18nProvider>
    </ErrorBoundary>
  );
}
