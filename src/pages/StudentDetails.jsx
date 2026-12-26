import { useEffect, useState } from 'react';
import { Button } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import Loading from '../components/Loading';
import { getStudentById } from '../services/studentService';
import { getErrorMessage } from '../utils/validation';

export default function StudentDetails() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getStudentById(id)
      .then((data) => active && setStudent(data))
      .catch((error) => active && toast.error(getErrorMessage(error)))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [id]);

  if (loading) return <Loading text="Loading student details..." />;
  if (!student) return <div className="empty-state panel">Student not found.</div>;

  const fields = [
    ['Student ID', `#${student.id}`],
    ['Student Name', student.name],
    ['Email', student.email],
    ['Mobile Number', student.mobileNumber],
    ['Course', student.course],
    ['Joining Date', student.joiningDate],
  ];

  return (
    <div className="page narrow-page">
      <div className="page-heading">
        <div><p className="eyebrow">Student Profile</p><h1>{student.name}</h1></div>
        <Link className="btn btn-light" to="/students">Back</Link>
      </div>
      <section className="details-card panel">
        <div className="profile-header">
          <div className="profile-avatar">{student.name?.charAt(0).toUpperCase()}</div>
          <div><h2>{student.name}</h2><span>{student.course}</span></div>
        </div>
        <div className="details-grid">
          {fields.map(([label, value]) => (
            <div className="detail-item" key={label}>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
        <div className="form-actions">
          <Button as={Link} to="/students" variant="outline-secondary">Back to Students</Button>
          <Button as={Link} to={`/students/edit/${student.id}`} variant="primary">Edit Student</Button>
        </div>
      </section>
    </div>
  );
}
