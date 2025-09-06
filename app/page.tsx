import Hero from "@/components/Hero";
import About from "@/components/About";
import Programming from "@/components/Programming";
import Contact from "@/components/Contact";
import Navigation from "@/components/Navigation";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-900">
      <Navigation />
      <Hero />
      <About />
      <Programming />
      <Contact />
    </main>
  );
}
