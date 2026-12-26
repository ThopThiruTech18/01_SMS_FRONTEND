import { useEffect, useState } from 'react';
import { Button, ProgressBar } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { BsBook, BsPeople, BsPersonPlus, BsCpu, BsGrid } from 'react-icons/bs';
import DashboardCard from '../components/DashboardCard';
import Loading from '../components/Loading';
import { getReportSummary } from '../services/reportService';
import { getErrorMessage } from '../utils/validation';

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    getReportSummary()
      .then((data) => active && setSummary(data))
      .catch((requestError) => active && setError(getErrorMessage(requestError)))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  if (loading) return <Loading text="Loading dashboard..." />;
  const courses = summary?.courses || [];
  const totalStudents = summary?.totalStudents || 0;
  const countMatching = (courseName) => courses
    .filter((course) => course.course.toLowerCase().includes(courseName))
    .reduce((count, course) => count + course.studentCount, 0);
  const javaCount = countMatching('java');
  const pythonCount = countMatching('python');
  const otherCount = Math.max(totalStudents - javaCount - pythonCount, 0);

  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">Overview</p>
          <h1>Dashboard</h1>
        </div>
        <Link className="btn btn-primary" to="/students/add"><BsPersonPlus /> Add Student</Link>
      </div>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="dashboard-grid">
        <DashboardCard title="Total Students" value={totalStudents} icon={<BsPeople />} tone="blue" />
        <DashboardCard title="Java Courses" value={javaCount} icon={<BsCpu />} tone="cyan" />
        <DashboardCard title="Python Courses" value={pythonCount} icon={<BsBook />} tone="green" />
        <DashboardCard title="Other Courses" value={otherCount} icon={<BsGrid />} tone="amber" />
      </div>
      <div className="dashboard-panels">
        <section className="panel">
          <div className="panel-header"><h2>Recently Added</h2><Link to="/students">View all</Link></div>
          {(summary?.recentStudents || []).length === 0 ? (
            <div className="empty-state">No students have been added yet.</div>
          ) : (
            <div className="recent-list">
              {summary.recentStudents.map((student) => (
                <Link key={student.id} to={`/students/${student.id}`} className="recent-item">
                  <div className="avatar">{student.name?.charAt(0).toUpperCase()}</div>
                  <div><strong>{student.name}</strong><span>{student.course}</span></div>
                  <small>{student.joiningDate}</small>
                </Link>
              ))}
            </div>
          )}
        </section>
        <section className="panel">
          <div className="panel-header"><h2>Course-wise Summary</h2><Link to="/courses">All courses</Link></div>
          {courses.length === 0 ? (
            <div className="empty-state">No course data available.</div>
          ) : (
            <div className="course-summary">
              {courses.slice(0, 6).map(({ course, studentCount }) => (
                <div key={course} className="course-progress">
                  <div><strong>{course}</strong><span>{studentCount}</span></div>
                  <ProgressBar now={totalStudents ? (studentCount / totalStudents) * 100 : 0} />
                </div>
              ))}
            </div>
          )}
        </section>
        <section className="panel quick-actions">
          <div className="panel-header"><h2>Quick Actions</h2></div>
          <div className="quick-action-grid">
            <Button as={Link} to="/students/add" variant="primary"><BsPersonPlus /> Add Student</Button>
            <Button as={Link} to="/students" variant="outline-primary"><BsPeople /> Manage Students</Button>
            <Button as={Link} to="/reports" variant="outline-primary">View Reports</Button>
          </div>
        </section>
      </div>
    </div>
  );
}
