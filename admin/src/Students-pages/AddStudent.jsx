import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import axios from "axios";

const AddStudent = () => {
  let navigate = useNavigate();
  const [student, setStudent] = useState({
    name: "",
    email: "",
    mobile: "",
    course: "",
    dateofbirth: "",
    gender: "",
  });

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const addStudent = (e) => {
    e.preventDefault();

    const existingStudents = JSON.parse(
      localStorage.getItem("students") || "[]",
    );

    const newStudent = {
      ...student,
      id: Date.now(),
    };

    existingStudents.push(newStudent);

    localStorage.setItem("students", JSON.stringify(existingStudents));

    alert("Student Added Successfully!");

    resetForm();
    navigate("/students");
  };

  const resetForm = () => {
    setStudent({
      name: "",
      email: "",
      mobile: "",
      course: "",
      dateofbirth: "",
      gender: "",
    });
  };
  return (
    <>
      <Container className="d-flex align-items-center justify-content-center min-vh-100">
        <Row className="w-100 justify-content-center">
          <Col md={6}>
            <div className="d-flex justify-content-end">
              <Button
                type="button"
                variant="success"
                className="ms-2"
                onClick={() => navigate("/students")}
              >
                Students List...
              </Button>
            </div>
            <h1 className="text-center text-danger mb-4 ">Add Student</h1>
            <Form onSubmit={addStudent}>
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

              <Form.Group>
                <Form.Label>Date of birth</Form.Label>
                <Form.Control
                  type="date"
                  required
                  name="dateofbirth"
                  value={student.dateofbirth}
                  onChange={handleChange}
                ></Form.Control>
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
                Add Student
              </Button>
              <Button
                type="button"
                variant="secondary"
                className="ms-2"
                onClick={resetForm}
              >
                Reset
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </>
  );
};
export default AddStudent;
