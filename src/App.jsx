import "./App.css";
import { Route, Routes } from "react-router-dom";
import Login from "./components/Login.jsx";
import Logout from "./components/ Logout.jsx";
import Profile from "./components/Profile.jsx";
import RequireAuth from "./middleware/RequireAuth";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route
        path="/profile"
        element={
          <RequireAuth>
            <Profile />
          </RequireAuth>
        }
      />

      <Route
        path="/logout"
        element={
          <RequireAuth>
            <Logout />
          </RequireAuth>
        }
      />
    </Routes>
  );
}

export default App;
