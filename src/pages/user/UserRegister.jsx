import { useState } from "react";
import Navbar from "../../components/Navbar";
import { useNavigate, Link } from "react-router-dom";
import authService from "../../services/allAPIs";
import Swal from "sweetalert2";
import "../../css/signup.css";

export default function UserRegister() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // HTML5 validation
    if (!e.target.checkValidity()) {
      e.stopPropagation();
      return;
    }

    if (form.password !== form.confirmPassword) {
      Swal.fire("Error", "Passwords do not match", "error");
      return;
    }

    try {
      await authService.register({
        name: "User",
        email: form.email,
        password: form.password,
        role: "STUDENT", // NOTE: Kept role as STUDENT based on original code, please verify if it should be "USER"
      });

      Swal.fire({
        icon: "success",
        title: "Registration Successful 🎉",
        text: `Verification mail sent to ${form.email}`,
      }).then(() => navigate("/user/login"));
    } catch (error) {
      Swal.fire(
        "Registration Failed",
        error || "Check your details and try again.",
        "error"
      );
    }
  };

  return (
    <>
      <Navbar />

      <div className="wrapper d-flex align-items-center justify-content-center">
        <div className="signUp shadow">
          <h2 className="title text-center pb-2 mb-3 border-bottom border-warning">
            User Registration
          </h2>

          <form onSubmit={handleSubmit} noValidate>
            {/* Email */}
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-control"
                placeholder="Enter your email"
                autoComplete="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Password */}
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="form-control"
                placeholder="Enter password (min 8 chars)"
                autoComplete="new-password"
                value={form.password}
                onChange={handleChange}
                minLength={8}
                required
              />
            </div>

            {/* Confirm Password */}
            <div className="mb-3">
              <label className="form-label">Confirm Password</label>
              <input
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                className="form-control"
                placeholder="Confirm password"
                autoComplete="new-password"
                value={form.confirmPassword}
                onChange={handleChange}
                minLength={8}
                required
              />
            </div>

            {/* Show password */}
            <div className="form-check mb-2 text-end">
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
              <input
                className="form-check-input"
                type="checkbox"
                id="terms"
                required
              />
              <label className="form-check-label" htmlFor="terms">
                Agree to terms and conditions
              </label>
            </div>

            <button className="btn btn-success w-100 mb-2" type="submit">
              Sign Up
            </button>

            <p className="text-center mb-0">
              Already have an account?{" "}
              <Link to="/user/login">Login here</Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
