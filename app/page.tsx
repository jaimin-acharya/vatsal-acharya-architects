import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import FeaturedProjects from "@/components/FeaturedProjects";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import LoadingScreen from "@/components/LoadingScreen";

export default function HomePage() {
  return (
    <>
      <LoadingScreen />
      <ScrollProgress />
      <Navigation />
      <main>
        <Hero />
        <About />
        <FeaturedProjects />
        {/* <Services /> */}
        <Contact />
      </main>
      <Footer />
    </>
  );
}
