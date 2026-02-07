import About from "@/components/About";
import Blog from "@/components/Blog";
import Contact from "@/components/Contact";
import Services from "@/components/Services";
import Image from "next/image";

export default function Home() {
  return (
   <main className="max-w-7xl mx-auto px-5 lg:px-6">
   <Services />
   <Blog />
   <About />
   <Contact />
   </main>
  );
}
