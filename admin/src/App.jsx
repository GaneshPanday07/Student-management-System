import Header from './components/Header'
import Footer from './components/Footer'
import AddStudent from './Students-pages/AddStudent'
import 
import { BrowserRouter, Routes, Route} from "react-router-dom"
import StudentList from './Students-pages/StudentList'
const App = () => {
  return (
    <>
      
      <BrowserRouter>
        <Routes>
          <Header />
          <Route path='/' element={<AddStudent />}></Route>
          <Route path='/studentList' element={<StudentList />} />
          <Footer />
        </Routes>
      </BrowserRouter>
     
    </>
  );
}
export default App