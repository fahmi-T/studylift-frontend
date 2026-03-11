import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import About from "./pages/About";
import Events from "./pages/Events";
import Contact from "./pages/Contact";
import Donate from "./pages/Donate";
import SignUp from "./pages/SignUp";
import Admin from "./pages/Admin";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";

import StudentLogin from "./pages/student/StudentLogin";
import StudentRegister from "./pages/student/StudentRegister";
import StudentDashboard from "./pages/student/StudentDashboard";
import DonorLogin from "./pages/donor/DonorLogin";
import DonorRegister from "./pages/donor/DonorRegister";
import DonorDashboard from "./pages/donor/DonorDashboard";
import UserLogin from "./pages/user/UserLogin";
import UserRegister from "./pages/user/UserRegister";
import UserDashboard from "./pages/user/UserDashboard";

export default function App() {
  return (
      <Routes>
        <Route exact path="/" element={<Home />} />
        <Route exact path="/about" element={<About />} />
        <Route exact path="/event" element={<Events />} />
        <Route exact path="/contact" element={<Contact />} />
        <Route exact path="/donate" element={<Donate />} />
        <Route exact path="/signup" element={<SignUp />} />
        <Route exact path="/admin" element={<Admin />} />
        <Route exact path="/admin/login" element={<AdminLogin />} />
        <Route exact path="/admin/dashboard" element={<AdminDashboard />} />

        {/* Student Module Routes */}
        <Route exact path="/student/login" element={<StudentLogin />} />
        <Route exact path="/student/register" element={<StudentRegister />} />
        <Route exact path="/student/dashboard" element={<StudentDashboard />} />

        {/* Donor Module Routes */}
        <Route exact path="/donor/login" element={<DonorLogin />} />
        <Route exact path="/donor/register" element={<DonorRegister />} />
        <Route exact path="/donor/dashboard" element={<DonorDashboard />} />

        {/* User Module Routes */}
        <Route exact path="/user/login" element={<UserLogin />} />
        <Route exact path="/user/register" element={<UserRegister />} />
        <Route exact path="/user/dashboard" element={<UserDashboard />} />

        <Route exact path="*" element={<Navigate to={"/"} />} />
      </Routes>

  );
}
