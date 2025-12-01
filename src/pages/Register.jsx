import React, { useState } from "react";
import "../styles/Form.css";

function Register() {
  const [form, setForm] = useState({
    username: "",
    phone: "",
    email: "",
    password: "",
    role: "employee" 
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (
      users.find(
        (u) =>
          u.email === form.email ||
          u.phone === form.phone ||
          u.username === form.username
      )
    ) {
      setMessage(" User with this Email, Phone, or Username already exists!");
      return;
    }

    users.push(form);
    localStorage.setItem("users", JSON.stringify(users));
    setMessage(" Registration successful! You can now login.");
  };

  return (
    <div className="form-container">
      <h2>Register</h2>
      {message && (
        <p className={message.startsWith("⚠️") ? "error" : "message"}>{message}</p>
      )}
      <form onSubmit={handleSubmit}>
        <input
          name="username"
          placeholder="Username"
          onChange={handleChange}
          required
        />
        <input
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
          required
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          required
        />
        <select
          name="role"
          value={form.role}
          onChange={handleChange}
          required
          style={{ padding: "10px", borderRadius: "6px", marginBottom: "16px" }}
        >
          <option value="employee">Employee</option>
          <option value="hr">HR</option>
          
        </select>
        <button type="submit" className="btn">
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;

