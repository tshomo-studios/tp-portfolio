import { ServiceCubeRow } from "@/components/shared/ServiceCubeRow";

export function Services() {
  return (
    <section id="services" className="overflow-hidden py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-sm uppercase tracking-widest opacity-60">Services</h2>
        <div className="mt-12">
          <ServiceCubeRow />
        </div>
      </div>
    </section>
  );
}
