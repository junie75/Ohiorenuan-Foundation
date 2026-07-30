import { siteConfig } from "@/data/siteConfig";
import { LucideIcon } from "./FoundationIcons";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
// export function Footer() {
//   return (
//     <footer className="bg-slate-950 px-6 py-8 text-center text-sm text-slate-400">
//       <p>
//         © {new Date().getFullYear()} {siteConfig.businessName}. All rights
//         reserved.
//       </p>
//     </footer>
//   );
// }

export function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-4">
        <div>
          <img
            src="/images/FullLogo_v2.png"
            alt="Ohiorenuan Foundation Logo"
            className="h-16 w-auto"
          />
          <p className="mt-4 text-sm text-slate-600">
            Youth Empowerment, Free Health Care and Poverty Alleviation
          </p>
        </div>

        <div>
          <h3 className="font-black text-blue-950">Quick Links</h3>
          <div className="mt-4 grid gap-2 text-sm text-slate-700">
            <a href="#home">Home</a>
            <a href="#about">About Us</a>
            <a href="#focus">Our Focus</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact Us</a>
          </div>
        </div>

        <div>
          <h3 className="font-black text-blue-950">Contact Us</h3>

          <div className="mt-4 space-y-2 text-sm text-slate-700">
            <div className="flex flex-row gap-2 ">
              {/* <LucideIcon iconName="location" /> */}
              <LocationOnIcon />
              <p>
                3, Ezobi Street, Avbiosi New Iuleha, Owan West L.G.A., Edo State
              </p>
            </div>
            <div className="flex flex-row gap-2 items-center">
              <EmailIcon />
              <p>ohiorenuan.fdn@gmail.com</p>
            </div>

            <div className="flex flex-row gap-2 items-start">
              <PhoneIcon />
              <div>
                <p>Gabriel Aideloje: +234 08062539248, +234 09039515383</p>
                <p>Leonard Aideloje: +44 07872907028</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-black text-blue-950">Leadership</h3>
          <div className="mt-4 text-sm text-slate-700">
            <p>Leonard Aideloje</p>
            <p>Founder / CEO</p>
          </div>
        </div>
      </div>
      <div className="bg-blue-950 px-5 py-4 text-center text-sm text-white">
        © {new Date().getFullYear()} {siteConfig.businessName}. All rights //
        reserved.
      </div>
    </footer>
  );
}
