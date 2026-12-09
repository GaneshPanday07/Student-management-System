import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Form, } from "react-bootstrap";
const AddStudent = () => {
  return (
    <>
      <Container className="mt-4">
        <Row className="jutify-content-center">
          <h1>Add Student</h1>
          <Col md={6}>
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Student Name</Form.Label>
                <Form.Control type="text" placeholder="Enter student name" />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control type="text" placeholder="Enter email" />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Mobile Number</Form.Label>
                <Form.Control type="text" placeholder="Enter mobile number" />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Course</Form.Label>
                <Form.Select>
                  <option>Select Course</option>
                  <option>BCA</option>
                  <option>MCA</option>
                </Form.Select>
              </Form.Group>
            </Form>
          </Col>
        </Row>
      </Container>
    </>
  );
};
export default AddStudent;
