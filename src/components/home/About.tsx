import Image from "next/image";
import { assetPath } from "@/lib/assets";
import { ClipRevealText } from "./ClipRevealText";

// Draft copy: replace with the real bio, experience and clients.
const paragraphs = [
  "I'm a South African designer working across three disciplines: interior, product and graphic design. Each one feeds the others. Thinking about how people move through a room shapes how I design an object, and the way an object is held and used shapes how I build a brand around it.",
  "Every project starts with listening. Before sketching anything, I want to understand who the work is for, how it will be used and what success looks like for you. From there I explore ideas quickly, test them against those goals and refine the strongest direction until every detail earns its place.",
  "I care about work that is practical as well as beautiful: spaces that are comfortable to live in, products that can actually be made, and visual identities that stay clear and consistent wherever they appear.",
  "Whether you need a single logo, a new product or a full interior, I'm happy to talk it through. Browse my projects, or request a quote to get started.",
];

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:items-center">
        <Image
          src={assetPath("/about-portrait.jpeg")}
          alt="Portrait of Thapelo Ramahlo"
          width={1024}
          height={1024}
          sizes="(min-width: 768px) 560px, 100vw"
          className="aspect-square w-full rounded-2xl object-cover"
        />
        <div>
          <h2 className="text-sm uppercase tracking-widest opacity-60">About</h2>
          <p className="mt-4 text-3xl font-semibold tracking-tight">
            A multidisciplinary studio working across objects, brands and spaces.
          </p>
          <div className="mt-6">
            <ClipRevealText paragraphs={paragraphs} className="space-y-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
