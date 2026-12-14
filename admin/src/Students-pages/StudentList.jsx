import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Container, Table, Button } from "react-bootstrap"
const StudentList = () => {
    let navigate = useNavigate();
    let [students, setStudents] = useState([]);

    return (
      <>
        <Container className="mt-4">
          <div className="d-flex justify-content-end mb-3">
            <Button onClick={() => navigate("/")}>+Add Student</Button>
          </div>
          <h1 className="text-center mb-4 text-danger">Student List</h1>
          <Table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Mobile No</th>
                <th>Course</th>
                <th>Date of Birth</th>
                <th>Gender</th>
                <th>Action</th>
              </tr>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.mobile}</td>
                    <td>{student.course}</td>
                    <td>{student.dateofbirth}</td>
                    <td>{student.gender}</td>
                    <td>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => deleteStudent(student.id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </thead>
          </Table>
          {students.length === 0 && <h3 className="text-center text-danger mt-4 mb-5">No students found...</h3>}
        </Container>
      </>
    );
}
export default StudentList