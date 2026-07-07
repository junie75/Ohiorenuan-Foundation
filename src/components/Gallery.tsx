// "use client";
// import React from "react";

// const galleryImages = [
//   "/GalleryImages/Gallery1.jpg",
//   "/GalleryImages/Gallery2.jpg",
//   "/GalleryImages/Gallery3.jpg",
//   "/GalleryImages/Gallery4.jpg",
//   "/GalleryImages/Gallery5.jpg",
//   "/GalleryImages/Gallery6.jpg",
//   "/GalleryImages/Gallery7.jpg",
//   "/GalleryImages/Gallery8.jpg",
//   "/GalleryImages/Gallery9.jpg",
//   "/GalleryImages/Gallery10.jpg",
//   "/GalleryImages/Gallery11.jpg",
//   "/GalleryImages/Gallery12.jpg",
//   "/GalleryImages/Gallery13.jpg",
//   "/GalleryImages/Gallery14.jpg",
//   "/GalleryImages/Gallery15.jpg",
//   "/GalleryImages/Gallery16.jpg",
//   "/GalleryImages/Gallery17.jpg",
//   "/GalleryImages/Gallery18.jpg",
// ];

// const initialNumber = 6;

// export function GalleryPreview() {
//   const [step, setStep] = React.useState(initialNumber);

//   function handleButton() {
//     if (step < galleryImages.length) {
//       setStep((prev) => Math.min(prev + initialNumber, galleryImages.length));
//     } else {
//       setStep(initialNumber);
//     }
//   }
//   return (
//     <section id="gallery" className="px-5 py-10">
//       <div className="mx-auto max-w-6xl text-center">
//         <h2 className="text-3xl font-black text-blue-950">
//           Our Work in Photos
//         </h2>

//         <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
//           {galleryImages.slice(0, step).map((src, index) => (
//             <img
//               key={src}
//               src={src}
//               alt={`Ohiorenuan Foundation work photo ${index + 1}`}
//               className="h-48 w-full rounded-2xl border-4 border-white object-cover shadow-lg shadow-slate-300/60"
//             />
//           ))}
//         </div>

//         <div
//           onClick={handleButton}
//           className="mt-6 inline-flex rounded-xl bg-blue-950 px-8 py-3 font-bold text-white hover:bg-blue-900"
//         >
//           {step < galleryImages.length
//             ? "View More Photos"
//             : "View Less Photos"}
//         </div>
//       </div>
//     </section>
//   );
// }

const galleryImages = Array.from({ length: 18 }, (_, index) => ({
  src: `/GalleryImages/Gallery${index + 1}.jpg`,
  alt: `Ohiorenuan Foundation community photo ${index + 1}`,
}));

export function GalleryPreview() {
  return (
    <section id="gallery" className="bg-white px-5 py-14">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="font-serif text-3xl font-black text-[#06285f]">
            Our Work in Photos
          </h2>

          <div className="mx-auto mt-2 h-1 w-20 rounded-full bg-red-600" />

          <p className="mx-auto mt-4 max-w-2xl text-sm font-medium leading-6 text-slate-600 sm:text-base">
            A glimpse into our outreach, community support, health care efforts,
            and youth empowerment work.
          </p>

          {/* <p className="mt-3 text-xs font-bold uppercase tracking-wide text-red-600 md:hidden">
            Swipe to view photos
          </p> */}
        </div>

        <div
          className={`
            mt-8 grid auto-cols-[82%] grid-flow-col gap-4 overflow-x-auto
            scroll-smooth pb-4 snap-x snap-mandatory
            [scrollbar-width:none] [&::-webkit-scrollbar]:hidden

            sm:auto-cols-[48%]
            lg:auto-cols-[31%]
            xl:auto-cols-[24%]
            
          `}
        >
          {galleryImages.map((image, index) => (
            <div
              key={image.src}
              className={`
                snap-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5
                shadow-lg shadow-slate-200/70

                ${/*index % 7 === 0 ? "md:col-span-2 md:row-span-2" :*/ ""}
              `}
            >
              <div className="aspect-[4/3] overflow-hidden rounded-xl m">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover transition duration-300 hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
