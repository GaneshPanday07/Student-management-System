import "bootstrap/dist/css/bootstrap.min.css";
import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Container, Row, Col, Form, Button } from "react-bootstrap";

const EditStudent = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [student, setStudent] = useState({
    name: "",
    email: "",
    mobile: "",
    course: "",
    dateofbirth: "",
    gender: "",
  });

  useEffect(() => {
    const existingStudents = JSON.parse(
      localStorage.getItem("students") || "[]",
    );

    const selectedStudent = existingStudents.find(
      (item) => item.id === Number(id),
    );

    if (selectedStudent) {
      setStudent(selectedStudent);
    } else {
      alert("Student not found!");
      navigate("/students");
    }
  }, [id, navigate]);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const updateStudent = (e) => {
    e.preventDefault();

    const existingStudents = JSON.parse(
      localStorage.getItem("students") || "[]",
    );

    const updatedStudents = existingStudents.map((item) =>
      item.id === Number(id) ? student : item,
    );

    localStorage.setItem("students", JSON.stringify(updatedStudents));

    alert("Student Updated Successfully!");

    navigate("/students");
  };

  return (
    <>
      <Container className=" d-flex align-items-center justify-content-center min-vh-100 ">
        <Row className=" w-100 justify-content-center">
          <Col md={6}>
            <div className="d-flex justify-content-end">
              <Button
                variant="success"
                onClick={() => navigate("/studentList")}
              >
                Student List...
              </Button>
            </div>

            <h1 className="text-center text-danger mb-4">Edit Student</h1>

            <Form onSubmit={updateStudent}>
              <Form.Group className="mb-3">
                <Form.Label>Student Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={student.name}
                  required
                  placeholder="Enter student name"
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={student.email}
                  required
                  placeholder="Enter email"
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Mobile Number</Form.Label>
                <Form.Control
                  type="tel"
                  name="mobile"
                  value={student.mobile}
                  required
                  placeholder="Enter mobile number"
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Course</Form.Label>
                <Form.Select
                  name="course"
                  value={student.course}
                  required
                  onChange={handleChange}
                >
                  <option value="">Select Course</option>
                  <option>BCA</option>
                  <option>MCA</option>
                  <option>B.Tech</option>
                  <option>M.Tech</option>
                  <option>BBA</option>
                  <option>MBA</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Date of Birth</Form.Label>
                <Form.Control
                  type="date"
                  name="dateofbirth"
                  value={student.dateofbirth}
                  required
                  onChange={handleChange}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Gender</Form.Label>
                <Form.Select
                  name="gender"
                  value={student.gender}
                  required
                  onChange={handleChange}
                >
                  <option value="">Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </Form.Select>
              </Form.Group>

              <Button type="submit" variant="success">
                Update Student
              </Button>

              <Button
                type="button"
                variant="secondary"
                className="ms-2"
                onClick={() => navigate("/students")}
              >
                Cancel
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default EditStudent;
