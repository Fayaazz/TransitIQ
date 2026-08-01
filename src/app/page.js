import Navbar from "../components/Landing/Navbar/Navbar";
import Hero from "../components/Landing/Hero/Hero";
import Stats from "../components/Landing/Stats/Stats";
import Features from "../components/Landing/Features/Features";
import Footer from "../components/Landing/Footer/Footer";
import HowItWorks from "../components/Landing/HowItWorks/HowItWorks";
import PlatformPreview from "../components/Landing/PlatformPreview/PlatformPreview";
import Statistics from "../components/Landing/Statistics/Statistics";
import OpenSource from "../components/Landing/OpenSource/OpenSource";
import FAQ from "../components/Landing/FAQ/FAQ";

export default function Home() {
  return (
   <>
  <Navbar />
  <Hero />
  <HowItWorks />
  <PlatformPreview />
  <Statistics />
  <Features />
  <OpenSource />
  <FAQ />
  <Footer />
</>
  );
}