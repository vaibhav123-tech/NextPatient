import { BrowserRouter as Router , Routes,Route } from "react-router-dom"
import Navbar from "./components/Navbar"
import LandingPage from "./pages/LandingPage"
import Login from "./pages/Login"
import Register from "./pages/Register"
import GetDoctors from "./pages/GetDoctors"
import DoctorLogin from "./pages/DoctorLogin"
import DoctorRegister from "./pages/DoctorRegister"
import AvailableSlots from "./pages/Available-slots"
import CreateSlots from "./pages/CreateSlots"
import SlotBooking from "./pages/SlotBooking"
import Appointments from "./pages/Appointments"
import Reviews from "./pages/Reviews"
import DoctorProfile from "./pages/DoctorProfile"
import DoctorAppointments from "./pages/ViewSlots"
import Notifications from "./pages/Notifications"
import DoctorMessages from "./pages/DoctorMessages"

function App() {

  return (
    <>
      <Navbar/>
        <Routes>
          <Route path="/" element={<LandingPage/>}/>
          <Route path="/login" element= {<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/get_doctors" element={<GetDoctors/>}/>
          <Route path="login-doc" element ={<DoctorLogin/>}/>
          <Route path="/doctor-register" element={<DoctorRegister/>}/>
          <Route path="/available-slots/:doctorId" element={<AvailableSlots />} />
          <Route path="/create-slot" element={<CreateSlots/>}/>
          <Route path="/slot-booking" element ={<SlotBooking/>}/>
          <Route path='/appointments' element={<Appointments/>}/>
          <Route path="/reviews" element={<Reviews/>}/>
          <Route path='/doctor-profile' element ={<DoctorProfile/>}/>
          <Route path="/view-slots" element={<DoctorAppointments/>}/>
          <Route path = "/notifications" element={<Notifications/>}/>
          <Route path="/doctor-messages" element ={<DoctorMessages/>}/>
        </Routes>
    </>
  )
}

export default App
