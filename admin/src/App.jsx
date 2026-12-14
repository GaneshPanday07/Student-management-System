import Header from './components/Header'
import Footer from './components/Footer'
import AddStudent from './Students-pages/AddStudent'
import { BrowserRouter, Routes, Route} from "react-router-dom"
import StudentList from './Students-pages/StudentList'
const App = () => {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<AddStudent />}></Route>
          <Route path="/studentList" element={<StudentList />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
}
export default App