import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import SocialSection from "./components/SocialSection.jsx";

function App() {
  return (
    <div className="relative isolate min-h-screen bg-[#FFF8F5] text-gray-900 transition-colors dark:bg-[#17130F] dark:text-[#EAE1DA]">
      {/* Fixed, softly masked 56px grid background. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.055)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_70%_65%_at_50%_0%,#000_35%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_70%_65%_at_50%_0%,#000_35%,transparent_100%)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)]" />

        {/* Soft warm glow adds subtle depth near the top. */}
        <div className="absolute -top-48 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-amber-200/25 blur-[120px] dark:bg-amber-500/10" />

        {/* Bottom fade blends the background into the page edge. */}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#FFF8F5] to-transparent dark:from-[#17130F]" />
      </div>

      <Navbar />

      <main>
        <Hero />
        <SocialSection />
      </main>
    </div>
  );
}

export default App;
