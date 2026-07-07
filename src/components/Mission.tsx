import { LucideIcon } from "./FoundationIcons";

export function Mission() {
  //   const MissionIcon = foundationIcons.mission;
  return (
    <section id="about" className="px-5 py-8 bg-slate-50">
      <div className="mx-auto grid max-w-3xl gap-6 rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200/70 sm:grid-cols-[120px_1fr]">
        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-950 text-5xl text-white justify-self-center">
          {/* <MissionIcon size={26} strokeWidth={2.5} />
           */}
          <LucideIcon iconName="mission" scale={2} />
        </div>
        <div>
          <h2 className="text-2xl font-black text-blue-950 text-center sm:text-left">
            Our Mission
          </h2>
          <p className="mt-3 leading-7 text-slate-700">
            To empower youth, provide free health care, and alleviate proverty
            through education, support programs, and sustainable community
            development.
          </p>
          <p className=" leading-7 text-slate-700">
            We believe every person deserves the opportunity to live with
            dignity, hope, and a better future.
          </p>
        </div>
      </div>
    </section>
  );
}
