import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

import authService, { GoogleProvider } from "../../services/allAPIs";

import Navbar from "../../components/Navbar";
import "../../css/signup.css";
import "../../css/google-login.css";

export default function DonorLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // ================= NORMAL LOGIN =================
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      await authService.login({ email, password });

      Swal.fire({
        icon: "success",
        title: "Logged in successfully!",
        timer: 2000,
        showConfirmButton: false,
      });

      // ⚠️ not secure, kept to match your existing backend logic
      localStorage.setItem("ORG", btoa(`${email}:${password}`));
      localStorage.setItem("ROLE", "DONOR");
      localStorage.removeItem("ADMIN_ORG");

      navigate("/donor/dashboard");
    } catch {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: "Invalid email or password",
      });
    }
  };

  // ================= GOOGLE LOGIN =================
  const handleGoogleLogin = async (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);
      console.log("Google user:", decoded);

      const response = await authService.googleLogin({
        name: decoded.name,
        email: decoded.email,
        profile: decoded.picture,
        role: "DONOR",
      });

      if (response.status === 200) {
        sessionStorage.setItem("token", response.data.token);
        sessionStorage.setItem(
          "userDetails",
          JSON.stringify(response.data.user)
        );

        Swal.fire({
          icon: "success",
          title: "Google login successful!",
          timer: 1500,
          showConfirmButton: false,
        });

        navigate("/donor/dashboard");
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Google Login Failed",
      });
    }
  };

  return (
    <GoogleProvider>
      <Navbar />

      <div className="wrapper d-flex align-items-center justify-content-center">
        <div className="signUp shadow">
          <h2 className="title text-center pb-2 mb-3 border-bottom border-warning">
            Donor Login
          </h2>

          {/* EMAIL LOGIN */}
          <form onSubmit={handleLogin}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-success w-100 mb-3">
              Login
            </button>
          </form>

          <div className="text-center mb-3">
            <hr />
            <span className="text-muted">OR</span>
            <hr />
          </div>

          {/* ✅ GOOGLE LOGIN (CORRECT WAY) */}
          <div className="d-flex justify-content-center mb-3">
            <GoogleLogin
              onSuccess={handleGoogleLogin}
              onError={() =>
                Swal.fire({
                  icon: "error",
                  title: "Google Login Failed",
                })
              }
            />
          </div>

          <p className="text-center mt-3 mb-0">
            Don’t have an account?{" "}
            <Link to="/donor/register">Register here</Link>
          </p>
        </div>
      </div>
    </GoogleProvider>
  );
}
