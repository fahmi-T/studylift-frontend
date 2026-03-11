import Navbar from "../components/Navbar";
import PageHeader from "../components/PageHeader";
import Landing from "../components/Landing";
import Funds from "../components/Funds";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";

export default function About() {
  return (
    <>
      <Navbar />

      <PageHeader
        title="About Us"
        name="About Us"
      />

      <Landing />
      <Funds />

      <Footer />
      <BackToTop />
    </>
  );
}
