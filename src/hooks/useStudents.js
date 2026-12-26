import { useCallback, useState } from 'react';
import { getAllStudents } from '../services/studentService';
import { getErrorMessage } from '../utils/validation';

export default function useStudents(initialSize = 10) {
  const [students, setStudents] = useState([]);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(initialSize);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadStudents = useCallback(async (nextPage = page, nextSize = size) => {
    setLoading(true);
    setError('');
    try {
      const data = await getAllStudents(nextPage, nextSize);
      if (Array.isArray(data)) {
        setStudents(data);
        setTotalElements(data.length);
        setTotalPages(Math.ceil(data.length / nextSize));
      } else {
        setStudents(data.content || []);
        setPage(data.page ?? nextPage);
        setTotalElements(data.totalElements ?? data.content?.length ?? 0);
        setTotalPages(data.totalPages ?? 0);
      }
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, [page, size]);

  return {
    students,
    setStudents,
    page,
    setPage,
    size,
    setSize,
    totalElements,
    setTotalElements,
    totalPages,
    setTotalPages,
    loading,
    error,
    loadStudents,
  };
}
