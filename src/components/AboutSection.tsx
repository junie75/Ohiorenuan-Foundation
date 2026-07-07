import { siteConfig } from "@/data/siteConfig";
import { SectionHeading } from "@/components/SectionHeader";

export function AboutSection() {
  return (
    <section id="about" className="bg-white px-6 py-20">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="About"
          title={`About ${siteConfig.businessName}`}
          description={siteConfig.about}
        />
      </div>
    </section>
  );
}
