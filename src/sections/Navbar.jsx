import { NavLink } from "react-router-dom";
import logo from "../assets/Logo.png";
import { useState, useEffect } from "react";
import ScrollToTop from "../components/ScrollToTop";

export default function Navbar() {
  const links = [
    { name: "Pulse", path: "/pulse" },
    { name: "Progress", path: "/Progress" },
    { name: "Patient-Impact", path: "/Patient-Impact" },
    { name: "Partnerships", path: "/Partnerships" },
    { name: "Perspectives", path: "/Perspectives" },
    { name: "People-First", path: "/People-First" },
    { name: "Presence", path: "/Presence" },
    { name: "Portfolio", path: "/Portfolio" },
  ];

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  return (
    <>
      {/* ─── TOPBAR ─── */}
      <div className="hidden bg-text-dark font-jakarta text-white/60 text-[0.78rem] px-4 sm:px-20 py-2 lg:flex justify-between items-center tracking-wide gap-2">
        <div>
          📞 (+91) 022 41626666 | ✉ info@prismile.com | 🕐 Mon–Sat, 9AM–6PM IST
        </div>

        <div className="flex gap-6 ">
          <a href="#" className="hover:text-white  transition">
            Doctor's Login
          </a>
          <a href="#" className="hover:text-white transition">
            Prism Intranet
          </a>
          <a href="#" className="hover:text-white transition">
            Patient Assistance
          </a>
        </div>
      </div>

      {/* ─── NAVBAR ─── */}
      <nav className="  sticky top-0 z-80 bg-white backdrop-filter backdrop-blur-3xl shadow-sm xl:px-10">
        <div className="flex items-center justify-between h-[64px] px-4 sm:px-6 lg:px-5 xl:px-12">
          {/* LOGO */}
          <NavLink
            to="/"
            onClick={() => ScrollToTop()}
            className="flex items-center shrink-0 xl:mr-12"
          >
            <img
              src={logo}
              alt="priSm Life Sciences"
              className="xl:h-10 h-8 w-auto"
              onClick={() => setIsOpen(false)}
            />
          </NavLink>

          {/* DESKTOP LINKS */}
          <ul className="hidden lg:flex h-[64px]   justify-center">
            {links.map((link) => (
              <li key={link.name} className="h-full flex items-center">
                <NavLink
                  to={link.path}
                  end={link.path === "/"}
                  className={({ isActive }) =>
                    `group relative flex items-center h-full 
             2xl:px-3.5 xl:p-2  px-2
             font-jakarta
             text-[0.80rem] xl:text-[1rem]
             font-semibold whitespace-nowrap transition
             ${
               isActive
                 ? "text-prism-purple"
                 : "text-text-dark hover:text-prism-purple"
             }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.name}
                      <span
                        className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-1 w-full rounded-t-md 
                bg-prism-purple transform origin-center transition-transform duration-300
                ${
                  isActive ? "scale-x-90" : "scale-x-0 group-hover:scale-x-90"
                }`}
                      />
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* DESKTOP BUTTONS */}
          <div className="hidden lg:flex gap-2 font-jakarta 2xl:gap-3 items-center shrink-0">
            <NavLink
              to="/find-doctor"
              className="px-3 xl:px-4 py-1.5 xl:py-2 rounded-md text-xs xl:text-sm font-semibold border-2 border-prism-purple text-prism-purple hover:bg-prism-purple-pale transition"
            >
              Find a Doctor
            </NavLink>

            <NavLink
              to="/contact"
              className="px-4 xl:px-5 py-1.5 xl:py-2 rounded-md text-xs xl:text-sm font-semibold bg-prism-purple text-white border-2 border-prism-purple hover:bg-prism-purple-light hover:border-prism-purple-light transition"
            >
              Contact Us
            </NavLink>
          </div>

          {/* HAMBURGER */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden flex flex-col gap-1.5 justify-center items-center h-8 w-8"
          >
            <span
              className={`block h-0.5 w-6 bg-text-dark transition-transform ${
                isOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-text-dark transition-opacity ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-text-dark transition-transform ${
                isOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>

        {/* MOBILE MENU */}
        {isOpen && (
          <div className=" top-[64px]  border-t backdrop-blur-2xl border-border border-b  flex flex-col md:items-center gap-3 px-4 py-2 inset-x-0 bottom-0 z-40">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `py-2 text-md font-bold transition border-border border-b  ${
                    isActive ? "text-text-mid" : "text-text-dark "
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <div className="flex flex-col gap-4 mt-4 md:items-center">
              <NavLink
                to="/find-doctor"
                className="px-4 py-2 w-fit rounded-md text-sm  font-bold border-2 border-prism-purple text-prism-purple hover:bg-prism-purple-pale transition"
              >
                Find a Doctor
              </NavLink>

              <NavLink
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="px-6 py-2 w-fit rounded-md text-sm font-bold bg-prism-purple text-white border-2 border-prism-purple hover:bg-prism-purple-light transition"
              >
                Contact Us
              </NavLink>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
