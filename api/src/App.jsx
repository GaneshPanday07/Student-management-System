import Header from './components/Header'
import Footer from './components/Footer'
import AddStudent from './Students-pages/AddStudent'
import { BrowserRouter, Routes, Route} from "react-router-dom"
const App = () => {
  return (
    <>
      <Header />
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<AddStudent />}></Route>
        </Routes>
      </BrowserRouter>
      <Footer />
    </>
  );
}
export default App