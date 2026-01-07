import "./App.css";
import Login from "./Login";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Welcome from "./Welcome";
import DashBoard from "./DashBoard";
import EmployeeList from "./EmployeeList";
import AboutUs from "./AboutUs";
import Contact from "./Contact";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/DashBoard" element={<DashBoard />} />
        <Route path="/EmployeeList" element={<EmployeeList />} />
        <Route path="/AboutUs" element={<AboutUs />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
