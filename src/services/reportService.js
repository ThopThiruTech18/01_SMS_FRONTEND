import api from './api';

export const getCourseSummaries = () =>
  api.get('/courses').then(({ data }) => data);

export const getReportSummary = () =>
  api.get('/reports/summary').then(({ data }) => data);
