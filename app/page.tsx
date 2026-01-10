import Navbar from "@/component/Navbar";
import Hero from "@/component/Hero";
import Aboutus from "@/component/Aboutus";
import Service from "@/component/Service";
export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Aboutus />
      <Service />
    </main>
  );
}
