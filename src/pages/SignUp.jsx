import React, { useEffect, useState } from "react";
import "../css/signup.css";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import authService from "../services/allAPIs";
import Swal from "sweetalert2";


const SignUp = () => {
  const navigate = useNavigate();
  const MySwal = Swal;

  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    email: localStorage.getItem("user") || "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({
    password: "",
    confirmPassword: "",
  });

  /* 🔹 Redirect if already logged in */
  useEffect(() => {
    const user = localStorage.getItem("ORG");
    if (user) {
      navigate("/donate");
    }
  }, [navigate]);

  const handleInputChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({});
  };

  /* 🔹 Simple validation (no regex) */
  const validateForm = () => {
    if (form.password.length < 8) {
      setErrors({ password: "Password must be at least 8 characters." });
      return false;
    }

    if (form.password !== form.confirmPassword) {
      setErrors({ confirmPassword: "Passwords do not match." });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    try {
      await authService.register({
        email: form.email,
        password: form.confirmPassword,
      });

      MySwal.fire({
        icon: "success",
        title: "Registration Successful!",
        text: `Verification mail has been sent to ${form.email}`,
      }).then(() => {
        localStorage.removeItem("user");
        navigate("/donate");
      });
    } catch (error) {
      MySwal.fire({
        icon: "error",
        title: "Request Failed!",
        text: error || "Check your credentials or internet connection.",
      });
    }
  };

  return (
    <>
      <Navbar />

      <div className="wrapper d-flex align-items-center justify-content-center">
        <div className="signUp">
          <h2 className="title text-center pb-2 mb-3 border-bottom border-warning">
            Sign Up
          </h2>

          <form onSubmit={handleSubmit} noValidate>
            {/* Email */}
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleInputChange}
                required
              />
            </div>

            {/* Password */}
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                name="password"
                placeholder="Enter password"
                value={form.password}
                onChange={handleInputChange}
                minLength={8}
                required
              />
              {errors.password && (
                <div className="text-danger small mt-1">
                  {errors.password}
                </div>
              )}
            </div>

            {/* Confirm Password */}
            <div className="mb-3">
              <label className="form-label">Confirm Password</label>
              <input
                type={showPassword ? "text" : "password"}
                className="form-control"
                name="confirmPassword"
                placeholder="Confirm password"
                value={form.confirmPassword}
                onChange={handleInputChange}
                required
              />
              {errors.confirmPassword && (
                <div className="text-danger small mt-1">
                  {errors.confirmPassword}
                </div>
              )}
            </div>

            {/* Show password */}
            <div className="form-check text-end mb-3">
              <input
                className="form-check-input"
                type="checkbox"
                checked={showPassword}
                onChange={() => setShowPassword(!showPassword)}
                id="showPassword"
              />
              <label className="form-check-label" htmlFor="showPassword">
                Show Password
              </label>
            </div>

            {/* Terms */}
            <div className="form-check mb-3">
              <input className="form-check-input" type="checkbox" required />
              <label className="form-check-label">
                Agree to terms and conditions
              </label>
            </div>

            <button className="btn btn-success w-100">Sign Up</button>
          </form>
        </div>
      </div>
    </>
  );
};

export default SignUp;
