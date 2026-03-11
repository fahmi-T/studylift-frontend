import Navbar from "../../components/Navbar";
import PageHeader from "../../components/PageHeader";
import Footer from "../../components/Footer";

export default function UserDashboard() {
  return (
    <>
      <Navbar />

      <PageHeader
        title="User Dashboard"
        path="/user/dashboard"
        name="Dashboard"
      />

      <div className="container my-5">
        <div className="row mb-4">
          <div className="col-12">
            <h2 className="fw-bold">Welcome, User 👋</h2>
            <p className="text-muted">
              Manage your profile, donations, and activity here.
            </p>
          </div>
        </div>

        {/* Dashboard Cards */}
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <i className="fa fa-user fa-2x text-warning mb-3"></i>
                <h5 className="card-title">Profile</h5>
                <p className="card-text text-muted">
                  View and update your profile details.
                </p>
                <button className="btn btn-outline-warning btn-sm">
                  View Profile
                </button>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <i className="fa fa-hand-holding-heart fa-2x text-warning mb-3"></i>
                <h5 className="card-title">My Donations</h5>
                <p className="card-text text-muted">
                  Track your past donations and impact.
                </p>
                <button className="btn btn-outline-warning btn-sm">
                  View Donations
                </button>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <i className="fa fa-cog fa-2x text-warning mb-3"></i>
                <h5 className="card-title">Settings</h5>
                <p className="card-text text-muted">
                  Manage your account preferences.
                </p>
                <button className="btn btn-outline-warning btn-sm">
                  Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
