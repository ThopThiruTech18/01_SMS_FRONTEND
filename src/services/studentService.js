import api from './api';

const basePath = '/students';

export const createStudent = (student) =>
  api.post(basePath, student).then(({ data }) => data);

export const getAllStudents = (page = 0, size = 10, sortBy = 'name', direction = 'asc') =>
  api
    .get(basePath, { params: { page, size, sortBy, direction } })
    .then(({ data }) => data);

export const getStudentById = (id) =>
  api.get(`${basePath}/${id}`).then(({ data }) => data);

export const updateStudent = (id, student) =>
  api.put(`${basePath}/${id}`, student).then(({ data }) => data);

export const deleteStudent = (id) =>
  api.delete(`${basePath}/${id}`).then(({ data }) => data);

export const searchStudents = (name) =>
  api
    .get(`${basePath}/search`, { params: { name } })
    .then(({ data }) => data);

export const getStudentsByCourse = (course) =>
  api
    .get(`${basePath}/course/${encodeURIComponent(course)}`)
    .then(({ data }) => data);
