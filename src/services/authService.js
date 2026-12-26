import api from './api';

export const login = (credentials) =>
  api.post('/auth/login', credentials).then(({ data }) => data);

export const getMyProfile = () =>
  api.get('/auth/me').then(({ data }) => data);

export const updateMyProfile = (profile) =>
  api.put('/auth/me', profile).then(({ data }) => data);

export const changeMyPassword = (passwords) =>
  api.put('/auth/password', passwords).then(({ data }) => data);
