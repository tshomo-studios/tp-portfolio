import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { AboutHeadline } from "@/components/home/AboutHeadline";
import { Services } from "@/components/home/Services";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutHeadline />
      <About />
      <Services />
    </>
  );
}
