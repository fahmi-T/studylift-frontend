import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import "../css/admin.css";
import Swal from "sweetalert2";

import { useNavigate } from "react-router-dom";
import adminService from "../services/allAPIs";
import authService from "../services/allAPIs";



function Admin() {
  const [auth, setAuth] = useState(() => localStorage.getItem("token") || "");
  const [allDonations, setAllDonations] = useState([]);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [selectedMail, setSelectedMail] = useState(null);
  const [userData, setUserData] = useState(null);

  const navigate = useNavigate();
  const MySwal = Swal;


  

  /* ---------- LOGIN ---------- */
  const adminLogin = async () => {
    MySwal.fire({
      title: "ADMIN LOGIN",
      html: `
        <input id="email" class="form-control mb-3" placeholder="Admin Email" />
        <input id="password" type="password" class="form-control" placeholder="Password" />
      `,
      showCancelButton: true,
      confirmButtonText: "Login",
      allowOutsideClick: false,
      preConfirm: async () => {
        try {
          const email = document.getElementById("email").value;
          const password = document.getElementById("password").value;

          const data = await authService.login({ email, password });
          const role = data?.user?.role || data?.role || "";
          if (String(role).toUpperCase() !== "ADMIN") {
            throw "Access denied: account is not ADMIN";
          }
          const token = data.token;
          localStorage.setItem("token", token);
          setAuth(token);
          await fetchAllDonations(token);
          return true;
        } catch (error) {
          MySwal.showValidationMessage(error || "Invalid credentials");
        }
      },
    }).then((res) => {
      if (res.isConfirmed) {
        // Show success popup before navigating to dashboard
        MySwal.fire({
          title: "Login Successful! 🎉",
          text: "Welcome to the Admin Dashboard",
          icon: "success",
          timer: 2000,
          showConfirmButton: false
        }).then(() => {
          navigate("/admin/dashboard");
        });
      } else {
        navigate("/");
      }
    });
  };



  /* ---------- API ---------- */
  const fetchAllDonations = async (token) => {
    try {
      const data = await adminService.fetchAllDonations(token);
      setAllDonations(data);
    } catch (error) {
      const status = error?.response?.status;
      const msg =
        status === 401
          ? "Unauthorized. Please log in again."
          : status === 403
          ? "Access denied. Admin privileges required."
          : "Failed to load donation data.";
      MySwal.fire({ icon: "error", title: "Error", text: msg });
    }
  };

  const searchUsers = async (value) => {
    if (!value) {
      setResults([]);
      return;
    }
    try {
      const data = await adminService.searchUsers(value, auth);
      setResults(Array.from(new Set(data)));
    } catch (error) {
      console.error(error);
    }
  };

  const fetchUserInfo = async (email) => {
    try {
      const data = await adminService.fetchUserInfo(email, auth);
      setUserData(data);
      setSelectedMail(email);
    } catch (error) {
      console.error(error);
    }
  };

  /* ---------- AUTH ---------- */
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      fetchAllDonations(token);
    } else {
      adminLogin();
    }
  }, []);

  /* ---------- SEARCH ---------- */
  const handleSearch = (e) => {
    const value = e.target.value.trim().toLowerCase();
    setQuery(value);
    searchUsers(value);
  };

  return (
    <>
      <Navbar />

      <div className="admin">
        <div className="container">

          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 className="text-center text-light fw-bold mb-0">ADMIN PANEL</h2>
          </div>

          {/* SEARCH */}
          <div className="search-container my-3">
            <input
              className="form-control bg-dark text-light"
              placeholder="Search by email"
              value={query}
              onChange={handleSearch}
            />

            {results.length > 0 && (
              <div className="search-result list-group">
                {results.map((mail) => (
                  <button
                    key={mail}
                    className="list-group-item list-group-item-action"
                    onClick={() => fetchUserInfo(mail)}
                  >
                    {mail}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* USER MODAL */}
          {selectedMail && userData && (
            <div className="popup">
              <div className="popupContent">
                <button
                  className="btn btn-danger mb-3"
                  onClick={() => setSelectedMail(null)}
                >
                  Close
                </button>

                <h5 className="text-warning">{selectedMail}</h5>
                <p>Total Donated: ₹{userData.totalAmount}</p>
                <p>Status: {userData.isEnabled ? "Enabled" : "Disabled"}</p>
              </div>
            </div>
          )}

          {/* DONATION TABLE */}
          <div className="table-responsive mt-4">
            <table className="table table-dark table-hover">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Email</th>
                  <th>Total Amount</th>
                </tr>
              </thead>
              <tbody>
                {allDonations.map((d, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{d._id}</td>
                    <td>₹{d.totalAmount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </div>
    </>
  );
}

export default Admin;
