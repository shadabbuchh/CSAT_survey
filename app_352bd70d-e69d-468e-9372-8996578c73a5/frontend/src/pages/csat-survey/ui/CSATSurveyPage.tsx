import { Helmet } from 'react-helmet-async';
import { CSATSurveyWidget } from '@/widgets/csat-survey';

export const CSATSurveyPage = () => {
  return (
    <>
      <Helmet>
        <title>Customer Satisfaction Survey | CSAT Survey</title>
      </Helmet>

      <CSATSurveyWidget />
    </>
  );
};
