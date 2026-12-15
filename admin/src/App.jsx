import Header from './components/Header'
import Footer from './components/Footer'

import { BrowserRouter, Routes, Route } from "react-router-dom";

//Student Pages
import AddStudent from './Students-pages/AddStudent'
import StudentList from './Students-pages/StudentList'
import EditStudent from './Students-pages/EditStudent';

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Header />

        <Routes>
          <Route path="/" element={<AddStudent />}></Route>
          <Route path="/studentList" element={<StudentList />} />
          <Route path="/editStudent/:id" element={<EditStudent />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </>
  );
}
export default App