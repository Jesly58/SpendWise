import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div>
      <h1>SpendWise</h1>

      <Link to="/login">Login</Link>

      <br />

      <Link to="/signup">Signup</Link>
    </div>
  );
}