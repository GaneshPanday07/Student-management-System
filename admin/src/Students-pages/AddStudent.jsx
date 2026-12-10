import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from 'react'
import { Container, Row, Col, Form, Button, } from "react-bootstrap";
const AddStudent = () => {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    mobile: "",
    course: "",
  })

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const addStudent = (e) => {
    e.preventDefault();

    console.log(student);
    alert("Student Added Successfully!");

    setStudent({
      name: "",
      email: "",
      mobile: "",
      course: "",
    });
  };
  return (
    <>
      <Container className="mt-4">
        <Row className="justify-content-center">
          <Col md={6}>
            <h1 className="text-center mb-4">Add Student</h1>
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

              <col>
              
              </col>
              <Button type="submit" variant="primary">
                Add Student
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </>
  );
};
export default AddStudent;
