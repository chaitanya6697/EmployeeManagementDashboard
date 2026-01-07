import { useNavigate } from "react-router-dom";
import "./App.css";
function MyWelcomePage() {
  const navigate = useNavigate();
  return (
    <>
      <center>
        <h3>Welcome to Employee Login page</h3>
        {/* <button onClick={() => navigate("/Registration")}>
          Registration
        </button>{" "}
        {""} */}
        <button onClick={() => navigate("/Login")}>Login</button>
      </center>
    </>
  );
}

export default MyWelcomePage;
