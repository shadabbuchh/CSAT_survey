import { Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from '@/app/layouts';
import { CSATSurveyPage } from '@/pages/csat-survey';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        {/* Default redirect to main page */}
        <Route path="/" element={<Navigate to="/csatsurvey" replace />} />

        {/* Main application page */}
        <Route path="/csatsurvey" element={<CSATSurveyPage />} />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/csatsurvey" replace />} />
      </Route>
    </Routes>
  );
};
