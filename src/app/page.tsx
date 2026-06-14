import LoadingScreen from '@/components/ui/loading-screen';
import RoomBackground from '@/components/ui/room-background';
import Navbar from '@/components/ui/navbar';
import Footer from '@/components/ui/footer';
import HeroSection from '@/components/sections/hero';
import TechMarquee from '@/components/sections/tech-marquee';
import AboutSection from '@/components/sections/about';
import TechStackSection from '@/components/sections/tech-stack';
import GitHubEcosystem from '@/components/sections/github-ecosystem';
import ProjectsSection from '@/components/sections/projects';
import ExperienceSection from '@/components/sections/experience';
import ContactSection from '@/components/sections/contact';

export default function Home() {
  return (
    <>
      <RoomBackground />
      <LoadingScreen />
      <Navbar />
      <main>
        <HeroSection />
        <TechMarquee />
        <div className="section-divider" />
        <AboutSection />
        <TechStackSection />
        <GitHubEcosystem />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
