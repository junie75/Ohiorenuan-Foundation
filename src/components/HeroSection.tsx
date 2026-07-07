// import { siteConfig } from "@/data/siteConfig";

// export function HeroSection() {
//   return (
//     <section className="min-h-[90vh] bg-slate-950 text-white">
//       {/* <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
//         <a href="#" className="text-lg font-bold">
//           {siteConfig.businessName}
//         </a>

//         <nav className="hidden gap-6 md:flex">
//           {siteConfig.nav.map((item) => (
//             <a
//               key={item.href}
//               href={item.href}
//               className="text-sm text-slate-300 hover:text-white"
//             >
//               {item.label}
//             </a>
//           ))}
//         </nav>
//       </header> */}

//       <div className="mx-auto flex max-w-6xl flex-col items-start justify-center px-6 py-24">
//         <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-sky-300">
//           {siteConfig.address}
//         </p>

//         <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
//           {siteConfig.tagline}
//         </h1>

//         <p className="mt-6 max-w-2xl text-lg text-slate-300">
//           {siteConfig.description}
//         </p>

//         <div className="mt-8 flex flex-col gap-4 sm:flex-row">
//           <a
//             href={siteConfig.primaryCta.href}
//             className="rounded-full bg-white px-6 py-3 text-center font-semibold text-slate-950 hover:bg-slate-200"
//           >
//             {siteConfig.primaryCta.label}
//           </a>

//           <a
//             href={siteConfig.secondaryCta.href}
//             className="rounded-full border border-white/30 px-6 py-3 text-center font-semibold text-white hover:bg-white/10"
//           >
//             {siteConfig.secondaryCta.label}
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// }

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden px-5 py-16 text-center sm:py-20 "
    >
      {/* <div className="absolute left-8 top-20 text-3xl text-red-300">✦</div>
      <div className="absolute right-12 top-32 text-2xl text-red-300">✦</div>
      <div className="absolute bottom-12 left-16 text-2xl text-red-200">✦</div> */}
      <div className="mx-auto max-w-3xl ">
        <div className="flex-col flex items-center justify-center gap-6 sm:flex-row">
          <img
            src="/images/AbbrLogo_Lightv2.png"
            alt=""
            className="h-50 w-50 sm:h-60 sm:w-60 "
          />
          <h1 className="text-4xl font-black uppercase leading-none tracking-tight text-blue-950 xs:text-5xl sm:text-7xl">
            Ohiorenuan Foundation
          </h1>
        </div>
        <p className="mt-1 text-lg font-bold text-red-600 sm:text-xl">
          Youth Empowerment, Free Health Care and Poverty Alleviation
        </p>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-700">
          We are committed to uplifting lives and building stronger communities
          by empowering young people, improving health access, and reducing
          poverty across Edo State.
        </p>
        <a
          href="#contact"
          className="mt-8 inline-flex rounded-xl bg-red-600 px-8 py-4 font-bold text-white shadow-lg shadow-red-600/20 hover:bg-red-700 cursor-pointer"
        >
          Contact Us
        </a>
        <p className="mt-4 text-sm text-slate-600">
          Your support. Their future. Our shared responsibility.
        </p>
      </div>
    </section>
  );
}
