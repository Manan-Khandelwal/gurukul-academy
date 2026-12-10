import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LoginCards from "./components/LoginCards";
import Features from "./components/Features";
import About from "./components/About";
import Stats from "./components/Stats";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";
import Contact from "./components/Contact";
import Map from "./components/Map";
import FloatingButtons from "./components/FloatingButtons";
import AdmissionForm from "./components/AdmissionForm";
import NoticeBoard from "./components/NoticeBoard";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <LoginCards />
      <Features />
      <About />
      <Stats />
      <NoticeBoard />
      <Gallery />
      <Contact />
      <Map />
      <AdmissionForm />
      <Footer />
      <FloatingButtons />
    </>
  );
}