import "./App.css";
import { useNavigate } from "react-router-dom";
function MyDashBoard() {
  const navigate = useNavigate();
  return (
    <>
      <h2 style={{ margin: "10px" }}>Welcome Back</h2>
      <div className={"left-nav"}>
        <button onClick={() => navigate("/Contact")}>Contact</button>{" "}
        <button onClick={() => navigate("/AboutUs")}>About Us</button>{" "}
        <button onClick={() => navigate("/EmployeeList")}>EmployeeList</button>{" "}
        <button onClick={() => navigate("/Login")}>Logout</button>
      </div>
    </>
  );
}
export default MyDashBoard;
