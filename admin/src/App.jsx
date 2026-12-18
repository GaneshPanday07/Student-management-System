import Header from './components/Header'
import Footer from './components/Footer'

import { BrowserRouter, Routes, Route } from "react-router-dom";

//Student Pages
import AddStudent from './Students-pages/AddStudent'
import StudentList from './Students-pages/StudentList'
import EditStudent from './Students-pages/EditStudent';
import WelcomeStudent from './Students-pages/WelcomeStudent';

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Header />

        <Routes>
          <Route path="/" element={<WelcomeStudent />} />
          <Route path="/add/student" element={<AddStudent />}></Route>
          <Route path="/students" element={<StudentList />} />
          <Route path="/edit/student/:id" element={<EditStudent />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </>
  );
}
export default App