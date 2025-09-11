import {useState} from "react";
import "./LoginForm.css";

function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  function handlePassword() {
    if (showPassword) {
      setShowPassword(false);
    } else {
      setShowPassword(true);
    }
  }
  return (
    <>
      <div>
        <input className="login-input" placeholder="Email" />
      </div>
      <div>
        <input
          className="login-input"
          placeholder="Password"
          type={showPassword ? "password" : "text"}
        />
        <button onClick={handlePassword}>
          {showPassword ? "show" : "hide"}
        </button>
      </div>

      <button className="btn">Login</button>
      <button className="btn">Sign up</button>
    </>
  );
}

export default LoginForm;
