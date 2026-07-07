import { LucideIcon } from "./FoundationIcons";

type FocusAreaIcon =
  | "youth"
  | "health"
  | "poverty"
  | "mission"
  | "support"
  | "location"
  | "email"
  | "phone"
  | "leadership"
  | "arrow";

interface FocusArea {
  title: string;
  icon: FocusAreaIcon;
  bg: string;
  iconBg: string;
  text: string;
}

const focusAreas: FocusArea[] = [
  {
    title: "Youth Empowerment",
    icon: "youth",
    bg: "bg-blue-50",
    iconBg: "bg-blue-950",
    text: "We support education, skills training, mentorship, and opportunities that help young people discover their potential.",
  },
  {
    title: "Free Health Care",
    icon: "health",
    bg: "bg-red-50",
    iconBg: "bg-red-600",
    text: "We organize medical outreach, health education, and support services to promote wellness and improve access to quality care.",
  },
  {
    title: "Poverty Alleviation",
    icon: "poverty",
    bg: "bg-amber-50",
    iconBg: "bg-blue-950",
    text: "We provide food support, resources, and empowerment programs that help families become self-reliant.",
  },
];

export function FocusAreas() {
  return (
    <section id="focus" className="px-5 py-12 bg-slate-50">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-black text-blue-950">
          Our Focus Areas
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {focusAreas.map((area) => {
            // const Icon = area.icon;
            return (
              <article
                key={area.title}
                className={`rounded-3xl border border-slate-200 ${area.bg} p-8 text-center shadow-sm`}
              >
                <div
                  className={`mx-auto flex h-20 w-20 items-center justify-center rounded-full ${area.iconBg} text-4xl text-white`}
                >
                  <LucideIcon iconName={area.icon} scale={1.3} />
                </div>
                <h3 className="mt-5 text-xl font-black text-blue-950">
                  {area.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-700">
                  {area.text}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
