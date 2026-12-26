import { useEffect, useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import Loading from '../components/Loading';
import { getStudentById, updateStudent } from '../services/studentService';
import { getErrorMessage, validateStudent } from '../utils/validation';

export default function EditStudent() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [values, setValues] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    getStudentById(id)
      .then((student) => active && setValues(student))
      .catch((error) => {
        if (active) toast.error(getErrorMessage(error));
      })
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, [id]);

  const updateValue = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateStudent(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) return;
    setSubmitting(true);
    try {
      await updateStudent(id, values);
      toast.success('Student updated successfully.');
      navigate('/students');
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <Loading text="Loading student details..." />;
  if (!values) return <div className="empty-state panel">Student could not be loaded.</div>;

  return (
    <div className="page narrow-page">
      <div className="page-heading"><div><p className="eyebrow">Student #{id}</p><h1>Edit Student</h1></div></div>
      <Form className="form-card panel" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          {[
            ['name', 'Student Name', 'text', 'Enter full name'],
            ['email', 'Email Address', 'email', 'student@example.com'],
            ['mobileNumber', 'Mobile Number', 'text', '10-digit number'],
            ['course', 'Course', 'text', 'e.g. Java Full Stack'],
            ['joiningDate', 'Joining Date', 'date', ''],
          ].map(([name, label, type, placeholder]) => (
            <Form.Group key={name}>
              <Form.Label>{label}</Form.Label>
              <Form.Control
                name={name}
                type={type}
                value={values[name] || ''}
                onChange={updateValue}
                isInvalid={Boolean(errors[name])}
                placeholder={placeholder}
                maxLength={name === 'mobileNumber' ? 10 : undefined}
              />
              <Form.Control.Feedback type="invalid">{errors[name]}</Form.Control.Feedback>
            </Form.Group>
          ))}
        </div>
        <div className="form-actions">
          <Button type="button" variant="light" onClick={() => navigate('/students')}>Cancel</Button>
          <Button type="submit" variant="primary" disabled={submitting}>{submitting ? 'Saving...' : 'Save Changes'}</Button>
        </div>
      </Form>
    </div>
  );
}
