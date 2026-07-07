"use client";
// import React from "react";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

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
  const scrollRef = useRef<HTMLDivElement>(null);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const selectedImage =
    selectedIndex !== null ? galleryImages[selectedIndex] : null;

  function scrollGallery(direction: "left" | "right") {
    const container = scrollRef.current;
    if (!container) return;

    const scrollAmount = container.clientWidth * 0.8;

    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  }

  function openModal(index: number) {
    setSelectedIndex(index);
  }

  function closeModal() {
    setSelectedIndex(null);
  }

  function showPreviousImage() {
    setSelectedIndex((current) => {
      if (current === null) return current;
      return current === 0 ? galleryImages.length - 1 : current - 1;
    });
  }

  function showNextImage() {
    setSelectedIndex((current) => {
      if (current === null) return current;
      return current === galleryImages.length - 1 ? 0 : current + 1;
    });
  }

  useEffect(() => {
    if (selectedIndex === null) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeModal();
      if (event.key === "ArrowLeft") showPreviousImage();
      if (event.key === "ArrowRight") showNextImage();
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);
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

        <div className="relative mt-8">
          <button
            type="button"
            onClick={() => scrollGallery("left")}
            aria-label="Scroll gallery left"
            className="absolute left-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#06285f] shadow-lg ring-1 ring-slate-200 transition hover:bg-blue-50 md:flex"
          >
            <ChevronLeft className="h-6 w-6" strokeWidth={3} />
          </button>
          <div
            ref={scrollRef}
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
              <button
                key={image.src}
                onClick={() => openModal(index)}
                //     className={`
                //     snap-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-1.5
                //     shadow-lg shadow-slate-200/70

                //     ${/*index % 7 === 0 ? "md:col-span-2 md:row-span-2" :*/ ""}
                //   `}
                className="
                  snap-center overflow-hidden rounded-2xl border border-slate-200
                  bg-white p-2 text-left shadow-lg shadow-slate-200/70
                  transition hover:-translate-y-1 hover:shadow-xl
                  focus:outline-none focus:ring-4 focus:ring-red-600/20
                "
              >
                <div className="aspect-[4/3] overflow-hidden rounded-xl m">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-full w-full object-cover transition duration-300 hover:scale-105"
                  />
                </div>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => scrollGallery("right")}
            aria-label="Scroll gallery right"
            className="absolute right-3 top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#06285f] shadow-lg ring-1 ring-slate-200 transition hover:bg-blue-50 md:flex"
          >
            <ChevronRight className="h-6 w-6" strokeWidth={3} />
          </button>
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 px-4 py-6"
          role="dialog"
          aria-modal="true"
          aria-label="Photo preview"
          onClick={closeModal}
        >
          <div
            className="relative flex max-h-full w-full max-w-6xl items-center justify-center"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close photo preview"
              className="absolute right-0 top-0 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#06285f] shadow-lg transition hover:bg-red-50 hover:text-red-600 sm:-right-4 sm:-top-4"
            >
              <X className="h-6 w-6" strokeWidth={3} />
            </button>

            <button
              type="button"
              onClick={showPreviousImage}
              aria-label="Show previous photo"
              className="absolute left-2 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#06285f] shadow-lg transition hover:bg-blue-50 sm:left-4"
            >
              <ChevronLeft className="h-6 w-6" strokeWidth={3} />
            </button>

            <img
              src={selectedImage.src}
              alt={selectedImage.alt}
              className="max-h-[82vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />

            <button
              type="button"
              onClick={showNextImage}
              aria-label="Show next photo"
              className="absolute right-2 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-[#06285f] shadow-lg transition hover:bg-blue-50 sm:right-4"
            >
              <ChevronRight className="h-6 w-6" strokeWidth={3} />
            </button>

            {/* <div className="absolute bottom-4 rounded-full bg-slate-950/70 px-4 py-2 text-sm font-bold text-white">
              {selectedIndex! + 1} / {galleryImages.length}
            </div> */}
          </div>
        </div>
      )}
    </section>
  );
}
