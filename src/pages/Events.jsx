import Navbar from "../components/Navbar";
import PageHeader from "../components/PageHeader";
import Initiatives from "../components/Initiatives";
import Footer from "../components/Footer";
import BackToTop from "../components/BackToTop";

export default function Events() {
  return (
    <>
      <Navbar />

      <PageHeader
        title="Flagship Events"
        name="Events"
      />

      <Initiatives />

      <Footer />
      <BackToTop />
    </>
  );
}
