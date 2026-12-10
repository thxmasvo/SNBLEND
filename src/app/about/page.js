import Navbar from "../../components/Navbar";
import About from "../../components/About";
import Footer from "../../components/Footer";

export const metadata = {
  title: "About Sebastian | SNBLENDZ",
  description:
    "Discover the story behind SNBLENDZ. From backyard barbering in 2019 to Head Barber and independent barbering in Inala, Brisbane.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#080808]">
      <Navbar />

      <div className="pt-[72px] lg:pt-[80px]">
        <About />
      </div>

      <Footer />
    </main>
  );
}