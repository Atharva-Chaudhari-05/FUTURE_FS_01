import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";
import ResumeSection from "@/components/ResumeSection";
import ContactSection from "@/components/ContactSection";
import AmbientBackground from "@/components/AmbientBackground";

export default function Home() {
  return (
    <main className="bg-[#050505] min-h-screen relative selection:bg-fuchsia-500/30">
      <AmbientBackground />
      <div className="relative z-10">
        <ScrollyCanvas />
        <Projects />
        <ResumeSection />
        <ContactSection />
      </div>
    </main>
  );
}
