import { useState } from "react";
import Navbar from "../../components/Navbar";
import { useNavigate, Link } from "react-router-dom";
import authService from "../../services/allAPIs";
import Swal from "sweetalert2";
import "../../css/signup.css";

export default function StudentRegister() {
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({
    password: "",
    confirmPassword: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({});
  };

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

    // HTML5 email + required validation
    if (!e.target.checkValidity()) return;

    if (!validateForm()) return;

    try {
      await authService.register({
        name: "Student",
        email: form.email,
        password: form.password,
        role: "STUDENT",
      });

      Swal.fire({
        icon: "success",
        title: "Registration Successful 🎉",
        text: `Verification mail has been sent to ${form.email}`,
      }).then(() => navigate("/student/login"));
    } catch (error) {
      Swal.fire(
        "Request Failed",
        error || "Check your credentials and internet connection.",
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
            Student Registration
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
                name="confirmPassword"
                className="form-control"
                placeholder="Confirm password"
                autoComplete="new-password"
                value={form.confirmPassword}
                onChange={handleChange}
                required
              />
              {errors.confirmPassword && (
                <div className="text-danger small mt-1">
                  {errors.confirmPassword}
                </div>
              )}
            </div>

            {/* Show Password */}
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
              <input
                className="form-check-input"
                type="checkbox"
                required
              />
              <label className="form-check-label">
                Agree to terms and conditions
              </label>
            </div>

            <button className="btn btn-success w-100 mb-2" type="submit">
              Sign Up
            </button>

            <p className="text-center mb-0">
              Already have an account?{" "}
              <Link to="/student/login">Login here</Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
