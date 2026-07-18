import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/landing/LandingPage";
import TechnicianDashboardApp from "./pages/technician-dashboard/TechnicianDashboardApp";
// import UserDashboardApp from "./pages/userdashboard/UserDashboardApp";
import SignupPage from "./pages/landing/SignupPage"
import LoginPage from "./pages/landing/LoginPage";
import TechnicianLoginPage from "./pages/technician-dashboard/TechnicianLoginPage";
import UserDashboardPage from "./pages/user-dashboard/UserDashboardPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/technician-dashboard/*" element={<TechnicianDashboardApp />} />
        {/* <Route path="/user-dashboard/*" element={<UserDashboardApp />} /> */}
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/technician-login" element={<TechnicianLoginPage />} />
        <Route path="/user-dashboard" element={<UserDashboardPage />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}
