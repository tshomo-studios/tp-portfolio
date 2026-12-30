import { Hero } from "@/components/home/Hero";
import { About } from "@/components/home/About";
import { AboutHeadline } from "@/components/home/AboutHeadline";
import { Services } from "@/components/home/Services";
import { TileScrollShowcase } from "@/components/home/TileScrollShowcase";

export default function HomePage() {
  return (
    <>
      <TileScrollShowcase
        after={
          <>
            <AboutHeadline />
            <About />
          </>
        }
      >
        <Hero />
      </TileScrollShowcase>
      <Services />
    </>
  );
}
