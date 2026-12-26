export function validateStudent(values) {
  const errors = {};
  const name = values.name?.trim();
  const email = values.email?.trim();
  const mobileNumber = values.mobileNumber?.trim();
  const course = values.course?.trim();

  if (!name) errors.name = 'Student name is required.';
  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!mobileNumber) {
    errors.mobileNumber = 'Mobile number is required.';
  } else if (!/^\d{10}$/.test(mobileNumber)) {
    errors.mobileNumber = 'Mobile number must contain exactly 10 digits.';
  }
  if (!course) errors.course = 'Course is required.';
  if (!values.joiningDate) errors.joiningDate = 'Joining date is required.';

  return errors;
}

export function getErrorMessage(error) {
  if (!error.response) {
    return 'Backend unavailable. Check that Spring Boot is running on port 8080.';
  }
  const data = error.response.data;
  if (data?.validationErrors && Object.keys(data.validationErrors).length) {
    return Object.values(data.validationErrors).join(' ');
  }
  if (data?.message) return data.message;
  if (error.response.status === 409) return 'A student with this email already exists.';
  if (error.response.status === 404) return 'Student not found.';
  if (error.response.status === 400) return 'Invalid student information.';
  if (error.response.status === 500) return 'An unexpected server error occurred.';
  return 'Unable to complete the request.';
}
