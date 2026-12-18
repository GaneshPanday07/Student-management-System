import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Container, Table, Button } from "react-bootstrap"

const StudentList = () => {
    let navigate = useNavigate();
    let [students, setStudents] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("students") || "[]");
    setStudents(data);
  }, []);

  const deleteStudent = (id) => {
    const updatedStudents = students.filter(
      (student) => student.id !== id
    );

    localStorage.setItem("students", JSON.stringify(updatedStudents));
    setStudents(updatedStudents);
  };

    return (
      <>
        <Container className="mt-4">
          <div className="d-flex justify-content-end mb-3">
            <Button onClick={() => navigate("/add/student")} variant="success">
              +Add Student
            </Button>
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
            </thead>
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
                      variant="warning"
                      size="sm"
                      className="me-2"
                      onClick={() => navigate(`/edit/student/${student.id}`)}
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      className="ms-2"
                      onClick={() => deleteStudent(student.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
          {students.length === 0 && (
            <h3 className="text-center text-danger mt-4 mb-5">
              No students found...
            </h3>
          )}
        </Container>
      </>
    );
}
export default StudentList