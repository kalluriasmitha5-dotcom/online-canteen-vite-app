import { useNavigate } from 'react-router-dom';
import './login.css';

function Login() {
  const navigate = useNavigate();
  return (
    <div className="Login">
      <h1>Login</h1>
      <form className="login-form">
        <input type="email" placeholder="Email Id" />
        <input type="password" placeholder="Password" />
        <div className="login-btn-container">
          <button type="submit">Login</button>
        </div>
        If you don't have an account, please sign up
        <label htmlFor="signup-toggle" className="signup-btn">
          Signup
        </label>
      </form>
      
      <input type="checkbox" id="signup-toggle" />

      <form className="login-form signup-form">
        <h2>Sign Up</h2>
        <input type="text" placeholder="Username" />
        <input type="email" placeholder="Email Id" />
        <input type="password" placeholder="Create Password" />
        <div className="login-btn-container">
          <button type="submit">Create Account</button>
        </div>
      </form>
      <button className="login-home" onClick={() => navigate('/')}>Back to Home</button>
    </div>
  );
}
export default Login;