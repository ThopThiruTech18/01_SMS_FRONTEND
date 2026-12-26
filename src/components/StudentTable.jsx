import { Button, Table } from 'react-bootstrap';
import { BsEye, BsPencil, BsTrash } from 'react-icons/bs';
import { useNavigate } from 'react-router-dom';

export default function StudentTable({ students, onDelete }) {
  const navigate = useNavigate();
  return (
    <div className="table-responsive student-table-wrap">
      <Table hover className="student-table align-middle">
        <thead>
          <tr>
            <th>ID</th>
            <th>Student Name</th>
            <th>Email</th>
            <th>Mobile Number</th>
            <th>Course</th>
            <th>Joining Date</th>
            <th className="text-end">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td><span className="student-id">#{student.id}</span></td>
              <td><strong>{student.name}</strong></td>
              <td>{student.email}</td>
              <td>{student.mobileNumber}</td>
              <td><span className="course-badge">{student.course}</span></td>
              <td>{student.joiningDate}</td>
              <td>
                <div className="action-buttons">
                  <Button size="sm" variant="light" title="View" onClick={() => navigate(`/students/${student.id}`)}>
                    <BsEye />
                  </Button>
                  <Button size="sm" variant="light" title="Edit" onClick={() => navigate(`/students/edit/${student.id}`)}>
                    <BsPencil />
                  </Button>
                  <Button size="sm" variant="light" title="Delete" onClick={() => onDelete(student)}>
                    <BsTrash />
                  </Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
