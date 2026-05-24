import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "../Pages/Dashboard";
import Login from "../Pages/Login";
import Welcome from "../Pages/Welcome";
import Messages from "../Pages/Messages";
import Profile from "../Pages/Profile";
import NewChat from "../pages/NewChat";


function AppRoutes() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Welcome/>} />

        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/messages" element={<Messages/>} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/new-chat" element={<NewChat />} />

      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;