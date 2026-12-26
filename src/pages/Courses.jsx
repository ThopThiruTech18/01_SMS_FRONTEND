import { useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';
import { BsBook, BsPeople } from 'react-icons/bs';
import { Link } from 'react-router-dom';
import Loading from '../components/Loading';
import { getCourseSummaries } from '../services/reportService';
import { getErrorMessage } from '../utils/validation';

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getCourseSummaries()
      .then((data) => active && setCourses(data))
      .catch((requestError) => active && setError(getErrorMessage(requestError)))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  if (loading) return <Loading text="Loading courses..." />;

  const totalStudents = courses.reduce((total, course) => total + course.studentCount, 0);

  return (
    <div className="page">
      <div className="page-heading">
        <div><p className="eyebrow">Programs</p><h1>Courses</h1></div>
        <span className="summary-pill"><BsPeople /> {totalStudents} students</span>
      </div>
      {error && <div className="alert alert-danger">{error}</div>}
      {!courses.length ? (
        <div className="empty-state panel">No courses are available yet. Add students to see course summaries.</div>
      ) : (
        <div className="course-card-grid">
          {courses.map(({ course, studentCount }) => (
            <section className="course-card panel" key={course}>
              <div className="course-card-icon"><BsBook /></div>
              <p className="eyebrow">Student course</p>
              <h2>{course}</h2>
              <p className="course-card-count"><strong>{studentCount}</strong> enrolled student{studentCount === 1 ? '' : 's'}</p>
              <Button
                as={Link}
                to={`/students?course=${encodeURIComponent(course)}`}
                variant="outline-primary"
              >
                View students
              </Button>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
