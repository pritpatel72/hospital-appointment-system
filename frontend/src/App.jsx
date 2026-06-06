import { Routes,Route } from 'react-router-dom'
import 'react-toastify/dist/ReactToastify.css'
import Home from './pages/Home'
import Doctors from './pages/Doctors'
import Login from './pages/Login'
import About from './pages/About'
import Contact from './pages/Contact'
import MyProfile from './pages/MyProfile'
import MyAppoinment from './pages/MyAppointments'
import Appoinment from './pages/Appoinment'
import Navbar from './componets/Navbar'
import Footer from './componets/Footer'
import DoctorApply from "./pages/DoctorApply";

function App() {
  return (<>
  <div className='mx-4 sm:mx-[10%]'>

  </div>
  <Navbar />
  <Routes>
    <Route path='/' element={<Home />} /> 
    <Route path='/doctors' element={<Doctors />} /> 
    <Route path='/doctors/:speciality' element={<Doctors />} /> 
    <Route path='/login' element={<Login />} /> 
    <Route path='/about' element={<About />} /> 
    <Route path='/contact' element={<Contact />} /> 
    <Route path='/my-profile' element={<MyProfile />} /> 
    <Route path='/my-appoinment' element={<MyAppoinment />} /> 
    <Route path='/appoinment/:docId' element={<Appoinment />} /> 
    <Route path="/doctor-apply" element={<DoctorApply />} />

  </Routes>
  <Footer/>
  </> 
  )
}

export default App