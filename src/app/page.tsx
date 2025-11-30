import Hero from "@/components/Hero";
import Navigation from "@/components/Navigation";
import Scene from "@/components/Scene";
import ParticleSphere from "@/components/ParticleSphere";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function Home() {
  return (
    <main className="relative w-full min-h-screen bg-black overflow-x-hidden md:overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Scene>
          <ParticleSphere />
        </Scene>
      </div>

      {/* Ambient Gradients */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-cyan-900/20 rounded-full blur-[120px]" />
      </div>

      {/* Language Switcher */}
      <LanguageSwitcher />

      {/* Content */}
      <Hero />
      <Navigation />
    </main>
  );
}
