import Navbar from "../components/Landing/Navbar/Navbar";
import Hero from "../components/Landing/Hero/Hero";
import Stats from "../components/Landing/Stats/Stats";
import Features from "../components/Landing/Features/Features";
import Footer from "../components/Landing/Footer/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <Footer />
    </>
  );
}