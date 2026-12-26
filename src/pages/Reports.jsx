import { useEffect, useState } from 'react';
import { Button, ProgressBar, Table } from 'react-bootstrap';
import { BsDownload } from 'react-icons/bs';
import Loading from '../components/Loading';
import { getReportSummary } from '../services/reportService';
import { getErrorMessage } from '../utils/validation';

function exportCourseReport(courses) {
  const escapeCell = (value) => {
    const text = String(value);
    const safeText = typeof value === 'string' && /^[=+\-@\t\r]/.test(text)
      ? `'${text}`
      : text;
    return `"${safeText.replaceAll('"', '""')}"`;
  };
  const rows = [
    ['Course', 'Student count'],
    ...courses.map(({ course, studentCount }) => [course, studentCount]),
  ];
  const csv = rows.map((row) => row.map(escapeCell).join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'student-course-report.csv';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function Reports() {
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

  if (loading) return <Loading text="Loading reports..." />;
  const courses = summary?.courses || [];
  const totalStudents = summary?.totalStudents || 0;

  return (
    <div className="page">
      <div className="page-heading">
        <div><p className="eyebrow">Analytics</p><h1>Reports</h1></div>
        <Button variant="outline-primary" disabled={!courses.length} onClick={() => exportCourseReport(courses)}>
          <BsDownload /> Export CSV
        </Button>
      </div>
      {error && <div className="alert alert-danger">{error}</div>}
      <section className="panel report-total">
        <span>Total enrolled students</span>
        <strong>{totalStudents}</strong>
      </section>
      <section className="panel report-section">
        <div className="panel-header"><h2>Student count by course</h2></div>
        {!courses.length ? (
          <div className="empty-state">No student records are available for reporting.</div>
        ) : (
          <div className="report-table-wrap">
            <Table responsive hover className="mb-0">
              <thead><tr><th>Course</th><th>Students</th><th>Share of enrollment</th></tr></thead>
              <tbody>
                {courses.map(({ course, studentCount }) => (
                  <tr key={course}>
                    <td>{course}</td>
                    <td>{studentCount}</td>
                    <td>
                      <div className="report-progress">
                        <ProgressBar now={totalStudents ? (studentCount / totalStudents) * 100 : 0} />
                        <span>{totalStudents ? Math.round((studentCount / totalStudents) * 100) : 0}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>
        )}
      </section>
      <section className="panel report-section">
        <div className="panel-header"><h2>Recently joined students</h2></div>
        {!summary?.recentStudents?.length ? (
          <div className="empty-state">No recent student records.</div>
        ) : (
          <div className="recent-list">
            {summary.recentStudents.map((student) => (
              <div className="recent-item" key={student.id}>
                <div className="avatar">{student.name?.charAt(0).toUpperCase()}</div>
                <div><strong>{student.name}</strong><span>{student.course}</span></div>
                <small>{student.joiningDate}</small>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
