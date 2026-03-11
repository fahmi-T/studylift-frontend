import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import "../../css/admin.css";
import Swal from "sweetalert2";
import { useNavigate } from "react-router-dom";
import adminService from "../../services/allAPIs";

function AdminDashboard() {
  const [allDonations, setAllDonations] = useState([]);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [selectedMail, setSelectedMail] = useState(null);
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const MySwal = Swal;

  /* ---------- AUTH CHECK ---------- */
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/admin");
    } else {
      fetchAllDonations(token);
    }
  }, [navigate]);

  /* ---------- API ---------- */
  const fetchAllDonations = async (token) => {
    setLoading(true);
    try {
      const data = await adminService.fetchAllDonations(token);
      setAllDonations(data);
    } catch (error) {
      console.error(error);
      MySwal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to load donation data. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const searchUsers = async (value) => {
    if (!value || value.length < 2) {
      setResults([]);
      return;
    }
    try {
      const data = await adminService.searchUsers(value, localStorage.getItem("token"));
      // Ensure we have an array of emails
      if (Array.isArray(data)) {
        setResults(data);
      } else if (data && typeof data === 'object') {
        // If backend returns object, extract emails
        setResults(Object.keys(data));
      } else {
        setResults([]);
      }
    } catch (error) {
      console.error("Search error:", error);
      setResults([]);
      MySwal.fire({
        icon: "error",
        title: "Search Failed",
        text: "Unable to search users. Please try again.",
      });
    }
  };

  const fetchUserInfo = async (email) => {
    try {
      const data = await adminService.fetchUserInfo(email, localStorage.getItem("token"));
      setUserData(data);
      setSelectedMail(email);
    } catch (error) {
      console.error(error);
    }
  };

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

          <div className="mb-4">
            <h2 className="text-center text-light fw-bold mb-0">ADMIN DASHBOARD</h2>
            <p className="text-muted mb-0 text-center">Welcome to the admin management panel</p>
          </div>

          {/* SEARCH SECTION */}
          <div className="search-container my-4">
            <div className="row">
              <div className="col-md-6">
                <input
                  className="form-control bg-dark text-light"
                  placeholder="Search users by email..."
                  value={query}
                  onChange={handleSearch}
                />
              </div>
            </div>

            {results.length > 0 && (
              <div className="search-result list-group mt-2">
                {results.map((mail) => (
                  <button
                    key={mail}
                    className="list-group-item list-group-item-action d-flex justify-content-between align-items-center"
                    onClick={() => fetchUserInfo(mail)}
                  >
                    <span>{mail}</span>
                    <span className="badge bg-warning text-dark">View Details</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* USER MODAL */}
          {selectedMail && userData && (
            <div className="popup">
              <div className="popupContent">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="text-warning mb-0">{selectedMail}</h5>
                  <button
                    className="btn btn-danger"
                    onClick={() => setSelectedMail(null)}
                  >
                    Close
                  </button>
                </div>
                <div className="row">
                  <div className="col-md-6">
                    <p><strong>Total Donated:</strong> <span className="text-success">₹{userData.totalAmount || 0}</span></p>
                  </div>
                  <div className="col-md-6">
                    <p><strong>Status:</strong> 
                      <span className={`badge ${userData.isEnabled ? 'bg-success' : 'bg-danger'} ms-2`}>
                        {userData.isEnabled ? "Active" : "Disabled"}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* DONATION TABLE */}
          <div className="table-responsive mt-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h4 className="text-light">Donation Overview</h4>
              <div className="d-flex flex-column align-items-end">
                <span className="text-muted">Total Records: {allDonations.length}</span>
                {query && (
                  <span className="text-warning small">
                    Filtering by: "{query}"
                  </span>
                )}
              </div>
            </div>
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-warning" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2 text-light">Loading donation data...</p>
              </div>
            ) : (
              <table className="table table-dark table-hover">
                <thead className="table-warning">
                  <tr>
                    <th>#</th>
                    <th>Email Address</th>
                    <th>Total Amount</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {allDonations.length > 0 ? (
                    allDonations.map((d, i) => (
                      <tr key={i}>
                        <td>{i + 1}</td>
                        <td>{d._id}</td>
                        <td>
                          <span className="badge bg-success fs-6">₹{d.totalAmount}</span>
                        </td>
                        <td>
                          <button
                            className="btn btn-sm btn-outline-warning"
                            onClick={() => fetchUserInfo(d._id)}
                          >
                            View Details
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="4" className="text-center text-muted py-4">
                        No donation records found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>

        </div>
      </div>
    </>
  );
}

export default AdminDashboard;
