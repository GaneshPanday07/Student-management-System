import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Row, Col, Form, Button, } from "react-bootstrap";
const AddStudent = () => {

  const addStudent = () => {
    alert("ok")
  }
  return (
    <>
      <Container className="mt-4">
        <Row className="jutify-content-center">
          <h1 className="text-center">Add Student</h1>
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
                  <option>B.Tech</option>
                  <option>M.Tech</option>
                  <option>BBA</option>
                  <option>MBA</option>
                </Form.Select>
              </Form.Group>
              <Button type="submit" onClick={addStudent} > Add Student</Button>
            </Form>
          </Col>
        </Row>
      </Container>
    </>
  );
};
export default AddStudent;
