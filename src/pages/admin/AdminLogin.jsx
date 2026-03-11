import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

import { GoogleProvider } from "../../services/allAPIs";
import Navbar from "../../components/Navbar";
import "../../css/signup.css";
import "../../css/google-login.css";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  // ================= EMAIL / PASSWORD LOGIN =================
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("/api/auth/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        throw new Error("Invalid admin credentials");
      }

      await response.json();

      Swal.fire({
        icon: "success",
        title: "Admin logged in successfully!",
        timer: 2000,
        showConfirmButton: false,
      });

      // ⚠️ Not secure – kept to match your existing backend logic
      localStorage.setItem("ORG", btoa(`${email}:${password}`));
      localStorage.setItem("ROLE", "ADMIN");
      localStorage.setItem("ADMIN_ORG", btoa(`${email}:${password}`));

      navigate("/admin/dashboard");
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Login Failed",
        text: error.message || "Invalid email or password",
      });
    }
  };

  // ================= GOOGLE LOGIN =================
  const handleGoogleLogin = async (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);
      console.log("Google Admin:", decoded);

      const response = await fetch("/api/auth/admin/google-login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: decoded.name,
          email: decoded.email,
          profile: decoded.picture,
        }),
      });

      if (!response.ok) {
        throw new Error("Google admin login failed");
      }

      const data = await response.json();

      sessionStorage.setItem("token", data.token);
      sessionStorage.setItem(
        "userDetails",
        JSON.stringify(data.admin)
      );

      Swal.fire({
        icon: "success",
        title: "Google login successful!",
        timer: 1500,
        showConfirmButton: false,
      });

      navigate("/admin/dashboard");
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
            Admin Login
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
        </div>
      </div>
    </GoogleProvider>
  );
}
