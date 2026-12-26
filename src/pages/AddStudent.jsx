import { useState } from 'react';
import { Button, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { createStudent } from '../services/studentService';
import { getErrorMessage, validateStudent } from '../utils/validation';

const initialValues = {
  name: '',
  email: '',
  mobileNumber: '',
  course: '',
  joiningDate: '',
};

export default function AddStudent() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const updateValue = (event) => {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateStudent(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) return;

    setSubmitting(true);
    try {
      await createStudent({
        ...values,
        name: values.name.trim(),
        email: values.email.trim(),
        mobileNumber: values.mobileNumber.trim(),
        course: values.course.trim(),
      });
      toast.success('Student registered successfully.');
      navigate('/students');
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page narrow-page">
      <div className="page-heading">
        <div><p className="eyebrow">Registration</p><h1>Add Student</h1></div>
      </div>
      <Form className="form-card panel" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <Form.Group>
            <Form.Label>Student Name</Form.Label>
            <Form.Control name="name" value={values.name} onChange={updateValue} isInvalid={Boolean(errors.name)} placeholder="Enter full name" />
            <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group>
            <Form.Label>Email Address</Form.Label>
            <Form.Control name="email" type="email" value={values.email} onChange={updateValue} isInvalid={Boolean(errors.email)} placeholder="student@example.com" />
            <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group>
            <Form.Label>Mobile Number</Form.Label>
            <Form.Control name="mobileNumber" value={values.mobileNumber} onChange={updateValue} isInvalid={Boolean(errors.mobileNumber)} placeholder="10-digit number" maxLength={10} />
            <Form.Control.Feedback type="invalid">{errors.mobileNumber}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group>
            <Form.Label>Course</Form.Label>
            <Form.Control name="course" value={values.course} onChange={updateValue} isInvalid={Boolean(errors.course)} placeholder="e.g. Java Full Stack" />
            <Form.Control.Feedback type="invalid">{errors.course}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group>
            <Form.Label>Joining Date</Form.Label>
            <Form.Control name="joiningDate" type="date" value={values.joiningDate} onChange={updateValue} isInvalid={Boolean(errors.joiningDate)} />
            <Form.Control.Feedback type="invalid">{errors.joiningDate}</Form.Control.Feedback>
          </Form.Group>
        </div>
        <div className="form-actions">
          <Button type="button" variant="outline-secondary" onClick={() => setValues(initialValues)}>Reset</Button>
          <Button type="button" variant="light" onClick={() => navigate('/students')}>Cancel</Button>
          <Button type="submit" variant="primary" disabled={submitting}>{submitting ? 'Submitting...' : 'Submit Student'}</Button>
        </div>
      </Form>
    </div>
  );
}
