import Navbar from "../components/Navbar";
import Landing from "../components/Landing";
import Initiatives from "../components/Initiatives";
import Funds from "../components/Funds";
import ContactForm from "../components/ContactForm";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";

import space from "../assets/space.mp4";
import "../css/home.css";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* Hero Video Section */}
      <section className="video-container">
        <video
          src={space}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
        >
          Your browser does not support the video tag.
        </video>

        <div className="hero-overlay">
          <h2 className="typewriter">
            ACTION, SERVICE, HOPE FOR AIDS...
          </h2>
        </div>
      </section>

      <Landing />
      <Initiatives />
      <Funds />
      <ContactForm />

      <Footer />
      <BackToTop />
    </>
  );
}
