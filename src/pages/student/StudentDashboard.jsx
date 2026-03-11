import Navbar from "../../components/Navbar";
import PageHeader from "../../components/PageHeader";
import Footer from "../../components/Footer";

export default function StudentDashboard() {
  return (
    <>
      <Navbar />

      <PageHeader
        title="Student Dashboard"
        name="Dashboard"
      />

      <div className="container my-5">
        <div className="row mb-4">
          <div className="col-12">
            <h2 className="fw-bold">Welcome, Student 👋</h2>
            <p className="text-muted">
              This is your dashboard area. Manage your activities and progress here.
            </p>
          </div>
        </div>

        {/* Example dashboard cards (optional, removable) */}
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow-sm h-100">
              <div className="card-body text-center">
                <i className="fa fa-book fa-2x text-warning mb-3"></i>
                <h5 className="card-title">My Courses</h5>
                <p className="card-text text-muted">
                  View enrolled courses and materials.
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
                <i className="fa fa-calendar-check fa-2x text-warning mb-3"></i>
                <h5 className="card-title">Attendance</h5>
                <p className="card-text text-muted">
                  Track your attendance records.
                </p>
                <button className="btn btn-outline-warning btn-sm">
                  Check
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
                  Update your profile and preferences.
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
