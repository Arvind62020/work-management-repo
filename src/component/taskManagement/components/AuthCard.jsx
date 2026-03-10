import { useState } from "react";
import { useDispatch } from "react-redux";
import { loginUser, registerUser } from "../../../redux/slices/authSlice";

function AuthCard({ role, users }) {
  const dispatch = useDispatch();
  const [registerForm, setRegisterForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });
  const [registerError, setRegisterError] = useState("");
  const [loginError, setLoginError] = useState("");

  const roleUsers = users.filter((user) => user.role === role);

  const onRegister = (event) => {
    event.preventDefault();
    const name = registerForm.name.trim();
    const email = registerForm.email.trim().toLowerCase();
    const password = registerForm.password.trim();

    if (!name || !email || !password) {
      setRegisterError("All fields are required.");
      return;
    }

    if (users.some((user) => user.email === email)) {
      setRegisterError("Email already exists.");
      return;
    }

    dispatch(registerUser({ ...registerForm, role }));
    setRegisterForm({ name: "", email: "", password: "" });
    setRegisterError("");
  };

  const onLogin = (event) => {
    event.preventDefault();
    const email = loginForm.email.trim().toLowerCase();
    const password = loginForm.password.trim();
    const matched = users.some(
      (user) =>
        user.role === role && user.email === email && user.password === password
    );
    if (!matched) {
      setLoginError("Invalid credentials for selected role.");
      return;
    }
    dispatch(loginUser({ email, password, role }));
    setLoginError("");
  };

  return (
    <article className="auth-card">
      <h2>{role === "admin" ? "Admin Access" : "User Access"}</h2>
      <p>Accounts in this role: {roleUsers.length}</p>

      <form onSubmit={onRegister} className="auth-form">
        <h3>Register {role}</h3>
        <input
          placeholder="Name"
          value={registerForm.name}
          onChange={(e) =>
            setRegisterForm((prev) => ({ ...prev, name: e.target.value }))
          }
        />
        <input
          placeholder="Email"
          value={registerForm.email}
          onChange={(e) =>
            setRegisterForm((prev) => ({ ...prev, email: e.target.value }))
          }
        />
        <input
          type="password"
          placeholder="Password"
          value={registerForm.password}
          onChange={(e) =>
            setRegisterForm((prev) => ({ ...prev, password: e.target.value }))
          }
        />
        <button type="submit">Register</button>
        {registerError && <small className="error">{registerError}</small>}
      </form>

      <form onSubmit={onLogin} className="auth-form">
        <h3>Login {role}</h3>
        <input
          placeholder="Email"
          value={loginForm.email}
          onChange={(e) =>
            setLoginForm((prev) => ({ ...prev, email: e.target.value }))
          }
        />
        <input
          type="password"
          placeholder="Password"
          value={loginForm.password}
          onChange={(e) =>
            setLoginForm((prev) => ({ ...prev, password: e.target.value }))
          }
        />
        <button type="submit">Login</button>
        {loginError && <small className="error">{loginError}</small>}
      </form>
    </article>
  );
}

export default AuthCard;
