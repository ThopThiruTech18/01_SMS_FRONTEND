import { useEffect, useState } from 'react';
import { Button, Form, Pagination } from 'react-bootstrap';
import { Link, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { BsPersonPlus, BsSearch } from 'react-icons/bs';
import StudentTable from '../components/StudentTable';
import ConfirmDialog from '../components/ConfirmDialog';
import Loading from '../components/Loading';
import {
  deleteStudent,
  getAllStudents,
  getStudentsByCourse,
  searchStudents,
} from '../services/studentService';
import { getCourseSummaries } from '../services/reportService';
import { getErrorMessage } from '../utils/validation';

export default function StudentList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);
  const [backendTotal, setBackendTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchName, setSearchName] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(searchParams.get('course') || '');
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(10);
  const [sortDirection, setSortDirection] = useState('asc');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const loadStudents = async () => {
    setLoading(true);
    setError('');
    try {
      let data;
      if (searchName.trim()) {
        data = await searchStudents(searchName.trim());
      } else if (selectedCourse) {
        data = await getStudentsByCourse(selectedCourse);
      } else {
        data = await getAllStudents(page, size, 'name', sortDirection);
      }

      if (Array.isArray(data)) {
        const sorted = [...data].sort((a, b) =>
          sortDirection === 'asc'
            ? String(a.name).localeCompare(String(b.name))
            : String(b.name).localeCompare(String(a.name)));
        setStudents(sorted);
        setBackendTotal(sorted.length);
      } else {
        setStudents(data.content || []);
        setBackendTotal(data.totalElements || 0);
      }
    } catch (requestError) {
      setError(getErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStudents();
  }, [page, size, sortDirection, selectedCourse]);

  useEffect(() => {
    let active = true;
    getCourseSummaries()
      .then((data) => active && setCourses(data.map(({ course }) => course)))
      .catch((requestError) => active && setError(getErrorMessage(requestError)));
    return () => { active = false; };
  }, []);

  const isFiltered = Boolean(searchName.trim()) || Boolean(selectedCourse);
  const start = isFiltered ? page * size : 0;
  const visibleStudents = isFiltered
    ? students.slice(start, start + size)
    : students;
  const totalRecords = isFiltered ? students.length : backendTotal;
  const totalPages = isFiltered ? Math.ceil(totalRecords / size) : Math.ceil(backendTotal / size);

  const handleSearch = (event) => {
    event.preventDefault();
    setPage(0);
    loadStudents();
  };

  const clearFilters = () => {
    setSearchName('');
    setSelectedCourse('');
    setSearchParams({});
    setPage(0);
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteStudent(deleteTarget.id);
      toast.success('Student deleted successfully.');
      setDeleteTarget(null);
      await loadStudents();
    } catch (requestError) {
      toast.error(getErrorMessage(requestError));
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Records</p>
          <h1>Students</h1>
        </div>
        <Link className="btn btn-primary" to="/students/add"><BsPersonPlus /> Add Student</Link>
      </div>

      <div className="list-toolbar">
        <form className="search-form" onSubmit={handleSearch}>
          <BsSearch />
          <Form.Control
            value={searchName}
            onChange={(event) => setSearchName(event.target.value)}
            placeholder="Search by student name..."
          />
          <Button type="submit" variant="primary">Search</Button>
        </form>
        <Form.Select
          aria-label="Filter by course"
          value={selectedCourse}
          onChange={(event) => {
            const course = event.target.value;
            setSelectedCourse(course);
            setSearchParams(course ? { course } : {});
            setPage(0);
          }}
        >
          <option value="">All Courses</option>
          {courses.map((course) => <option key={course} value={course}>{course}</option>)}
        </Form.Select>
        <Button variant="outline-secondary" onClick={clearFilters}>Clear</Button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}
      {loading ? <Loading text="Loading students..." /> : (
        <>
          <div className="table-meta">
            <strong>{totalRecords} student{totalRecords === 1 ? '' : 's'} found</strong>
            <div>
              <Form.Select
                size="sm"
                value={size}
                onChange={(event) => { setSize(Number(event.target.value)); setPage(0); }}
                aria-label="Page size"
              >
                {[10, 25, 50, 100].map((value) => <option key={value} value={value}>{value} / page</option>)}
              </Form.Select>
              <Form.Select
                size="sm"
                value={sortDirection}
                onChange={(event) => setSortDirection(event.target.value)}
                aria-label="Sort direction"
              >
                <option value="asc">Name A-Z</option>
                <option value="desc">Name Z-A</option>
              </Form.Select>
            </div>
          </div>
          {visibleStudents.length === 0 ? (
            <div className="empty-state panel">No students match the current filters.</div>
          ) : (
            <StudentTable students={visibleStudents} onDelete={setDeleteTarget} />
          )}
          {totalPages > 1 && (
            <div className="pagination-row">
              <span>Page {page + 1} of {totalPages}</span>
              <Pagination className="mb-0">
                <Pagination.Prev disabled={page === 0} onClick={() => setPage((current) => current - 1)} />
                {Array.from({ length: totalPages }, (_, index) => index)
                  .filter((index) => index === 0 || index === totalPages - 1 || Math.abs(index - page) <= 1)
                  .map((index) => (
                    <Pagination.Item key={index} active={index === page} onClick={() => setPage(index)}>
                      {index + 1}
                    </Pagination.Item>
                  ))}
                <Pagination.Next disabled={page + 1 >= totalPages} onClick={() => setPage((current) => current + 1)} />
              </Pagination>
            </div>
          )}
        </>
      )}
      <ConfirmDialog
        show={Boolean(deleteTarget)}
        title="Delete Student"
        body="Are you sure you want to delete this student?"
        confirmText={deleting ? 'Deleting...' : 'Yes, Delete'}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
