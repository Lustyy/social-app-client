import { Routes, BrowserRouter, Route } from "react-router-dom";
import Registration from "./pages/Registration";
import Login from "./pages/Login";
import Header from "./components/Header";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Registration />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
