import React, { useState, useEffect } from 'react';
import Dashboard from './Dashboard';
import { useNavigate } from 'react-router-dom';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  // ✅ Clear form on initial page load
  useEffect(() => {
    setForm({ name: '', email: '', password: '' });
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const validateName = (name) => {
    return /^[A-Za-z ]+$/.test(name);
  };

  const validatePassword = (password) => {
    return /^\d{6,}$/.test(password); // at least 6 digits
  };

  const handleSignup = (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      alert("All fields are required.");
      return;
    }

    if (!validateName(form.name)) {
      alert("Name must contain only alphabets.");
      return;
    }

    if (!validateEmail(form.email)) {
      alert("Invalid email format.");
      return;
    }

    if (!validatePassword(form.password)) {
      alert("Password must be at least 6 digits.");
      return;
    }

    localStorage.setItem("user", JSON.stringify(form));
    alert("Signup successful. You can now login.");
    setIsLogin(true);
    setForm({ name: '', email: '', password: '' });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      alert("No user found. Please sign up first.");
      return;
    }

    if (form.email === savedUser.email && form.password === savedUser.password) {
      localStorage.setItem("loggedIn", true);
      alert("Login successful!");
      navigate("/dashboard"); // ✅ Redirect to dashboard
    } else {
      alert("Invalid email or password.");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded shadow">
      <h2 className="text-2xl font-bold mb-4 text-center">
        {isLogin ? "Login" : "Sign Up"}
      </h2>

      <form onSubmit={isLogin ? handleLogin : handleSignup}>
        {!isLogin && (
          <input
            name="name"
            placeholder="Name"
            onChange={handleChange}
            value={form.name}
            className="border p-2 mb-3 w-full"
            type="text"
          />
        )}
        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          value={form.email}
          className="border p-2 mb-3 w-full"
          type="email"
        />
        <input
          name="password"
          placeholder="Password"
          onChange={handleChange}
          value={form.password}
          className="border p-2 mb-4 w-full"
          type="password"
        />

        <button type="submit" className="bg-blue-500 text-white px-4 py-2 w-full">
          {isLogin ? "login" : "Sign Up"}
        </button>
      </form>

      <p className="mt-4 text-center">
        {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
        <button
          className="text-blue-600 underline"
          onClick={() => {
            setIsLogin(!isLogin);
            setForm({ name: '', email: '', password: '' });
          }}
        >
          {isLogin ? "Sign Up" : "login"}
        </button>
      </p>
    </div>
  );
};

export default Auth;
