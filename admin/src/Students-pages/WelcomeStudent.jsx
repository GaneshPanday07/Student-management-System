import { Button } from "react-bootstrap"
import { useNavigate } from "react-router-dom"
const WelcomeStudent =() => {
    let navigate = useNavigate();
    return (
      <>
        <h1 className="text-center mb-4">Welcome, Students For more details..</h1>
        <div className="text-center">
          <Button className="mt-3" onClick={() => navigate("/add/student")}>+Add Student</Button>
          <Button className="mt-3 ms-2" onClick={() => navigate("/students")}>Student List</Button>
        </div>
      </>
    );
}
export default WelcomeStudent