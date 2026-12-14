import { useNavigate } from 'react-router-dom'
import { Container, Row, Col, Button } from "react-bootstrap"
const StudentList = () => {
    let navigate = useNavigate();

    return (
      <>
        <Container>
          <Row>
            <Button onClick={() => navigate('/')}>+Add Student</Button>
            <Col>
              <h1>we are show StudentList heree.....</h1>
            </Col>
          </Row>
        </Container>
      </>
    );
}
export default StudentList