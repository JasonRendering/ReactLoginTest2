import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { getActiveUser } from "./LocalStorage";
import Home from "./Components/Home";
import "./App.css";
import Login from "./Components/Login";
import Register from "./Components/Register";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootRoute />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/home" element={<PrivateRoute />} />
      </Routes>
    </BrowserRouter>
  );
}

const RootRoute = () => {
  const activeUser = getActiveUser();
  if (activeUser == null) return <Navigate to="/login" />;
  else return <Navigate to="/home" />;
};

const PrivateRoute = () => {
  const activeUser = getActiveUser();
  if (activeUser == null) return <Navigate to="/login" />;
  else return <Home />;
};

export default App;
