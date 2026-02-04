import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [login, setLogin] = useState({ identifier: "", password: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    if (localStorage.getItem("isLoggedIn")) {
      navigate("/user");
    }
  }, [navigate]);

  const handleChange = (e) => {
    setLogin({ ...login, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));

    if (!login.identifier || !login.password) {
      setError("All fields are required");
      return;
    }

    if (
      user &&
      (login.identifier === user.email ||
        login.identifier === user.phone) &&
      login.password === user.password
    ) {
      localStorage.setItem("isLoggedIn", "true");
      navigate("/user");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <form onSubmit={handleLogin} className="w-96 space-y-3">
        <h2 className="text-xl font-bold">Login</h2>

        {error && <p className="text-red-600">{error}</p>}

        <input
          name="identifier"
          placeholder="Email or Phone"
          className="border w-full"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          className="border w-full"
          onChange={handleChange}
        />

        <button className="bg-green-600 text-white w-full">Login</button>
      </form>
    </div>
  );
}

export default Login;
