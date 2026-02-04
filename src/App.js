import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./page/Register.js";
import Login from "./page/Login.js";
import UserData from "./page/UserData.js";
import EditProfile from "./page/EditProfile.js";
import ChangePassword from "./page/ChangePassword.js";
import ProtectedRoute from "./components/ProtectedRoute.js";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/user" element={<ProtectedRoute><UserData /></ProtectedRoute>} />
        <Route path="/edit-profile" element={<ProtectedRoute><EditProfile /></ProtectedRoute>} />
        <Route path="/change-password" element={<ProtectedRoute><ChangePassword /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
