import { siteConfig } from "@/data/siteConfig";
import { SectionHeading } from "@/components/SectionHeader";

export function ServicesSection() {
  return (
    <section id="services" className="bg-slate-50 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Services"
          title="What we offer"
          description="Clear, practical services designed to help customers quickly understand what you do."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {siteConfig.services.map((service) => (
            <article
              key={service.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h3 className="text-xl font-semibold text-slate-950">
                {service.title}
              </h3>

              <p className="mt-3 text-slate-600">{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
