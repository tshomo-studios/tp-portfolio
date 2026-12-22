import { services } from "@/data/services";
import { ServiceCard } from "./ServiceCard";

export function Services() {
  return (
    <section id="services" className="overflow-hidden py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-sm uppercase tracking-widest opacity-60">Services</h2>
        <div className="mt-12 flex flex-col items-center justify-center gap-16 lg:flex-row lg:gap-20">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
