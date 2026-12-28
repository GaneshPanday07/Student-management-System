import { useState } from "react";
import axios from "axios";

import { Container, Row, Col, Form, Button } from "react-bootstrap";

import { useNavigate } from "react-router-dom";

const AddStudent = () => {
  const navigate = useNavigate();

  const [student, setStudent] = useState({
    name: "",
    email: "",
    mobile: "",
    course: "",
    dateofbirth: "",
    gender: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const addStudent = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:3000/api/students",
        student,
      );

      alert(response.data.message);

      setStudent({
        name: "",
        email: "",
        mobile: "",
        course: "",
        dateofbirth: "",
        gender: "",
      });

      navigate("/studentList");
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="mt-4">
      <Row className="justify-content-center">
        <Col md={6}>
          <h3 className="text-center mb-4">Add Student</h3>

          <Form onSubmit={addStudent}>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>

              <Form.Control
                type="text"
                name="name"
                value={student.name}
                onChange={handleChange}
                placeholder="Enter Name"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>

              <Form.Control
                type="email"
                name="email"
                value={student.email}
                onChange={handleChange}
                placeholder="Enter Email"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Mobile</Form.Label>

              <Form.Control
                type="tel"
                name="mobile"
                value={student.mobile}
                onChange={handleChange}
                placeholder="Enter Mobile"
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Course</Form.Label>

              <Form.Select
                name="course"
                value={student.course}
                onChange={handleChange}
                required
              >
                <option value="">Select Course</option>
                <option value="MCA">MCA</option>
                <option value="BCA">BCA</option>
                <option value="B.Tech">B.Tech</option>
                <option value="MBA">MBA</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Date of Birth</Form.Label>

              <Form.Control
                type="date"
                name="dateofbirth"
                value={student.dateofbirth}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Gender</Form.Label>

              <Form.Select
                name="gender"
                value={student.gender}
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </Form.Select>
            </Form.Group>

            <div className="d-flex gap-2">
              <Button type="submit" variant="success" disabled={loading}>
                {loading ? "Saving..." : "Add Student"}
              </Button>

              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate("/studentList")}
              >
                Cancel
              </Button>
            </div>
          </Form>
        </Col>
      </Row>
    </Container>
  );
};

export default AddStudent;
