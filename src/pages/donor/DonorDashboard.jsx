import Navbar from "../../components/Navbar";
import PageHeader from "../../components/PageHeader";
import Footer from "../../components/Footer";

export default function DonorDashboard() {
  return (
    <>
      <Navbar />

      <PageHeader
        title="Donor Dashboard"
        name="Dashboard"
      />

      <div className="container my-5">
        <div className="row mb-4">
          <div className="col-12">
            <h2 className="fw-bold">Welcome, Donor 💖</h2>
            <p className="text-muted">
              Thank you for your generous contributions. You can track your donations and impact here.
            </p>
          </div>
        </div>

        {/* Optional dashboard cards */}
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <i className="fa fa-hand-holding-heart fa-2x text-warning mb-3"></i>
                <h5 className="card-title">My Donations</h5>
                <p className="card-text text-muted">
                  View your donation history and details.
                </p>
                <button className="btn btn-outline-warning btn-sm">
                  View
                </button>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <i className="fa fa-chart-line fa-2x text-warning mb-3"></i>
                <h5 className="card-title">Impact</h5>
                <p className="card-text text-muted">
                  See how your donations are making a difference.
                </p>
                <button className="btn btn-outline-warning btn-sm">
                  Explore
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
                  Manage your profile and preferences.
                </p>
                <button className="btn btn-outline-warning btn-sm">
                  Manage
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
