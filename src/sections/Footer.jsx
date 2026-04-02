import React from "react";
import { FaLinkedinIn, FaInstagram, FaFacebookF } from "react-icons/fa";
import { IoIosArrowDropup } from "react-icons/io";
import { FaXTwitter } from "react-icons/fa6";
import { Link, NavLink } from "react-router-dom";
import Logo from "../assets/Logo.png";
import About from "./Pulse";
import ScrollToTop from "../components/ScrollToTop";

export default function Footer() {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // {social media links}
  const socialLinks = [
    { icon: <FaLinkedinIn />, href: "" },
    { icon: <FaXTwitter />, href: "https://x.com/lifeatprism" },
    { icon: <FaInstagram />, href: "https://www.instagram.com/lifeatprism/" },
    { icon: <FaFacebookF />, href: "" },

    // { icon: <FaYoutube />, href: "#" },
  ];

  return (
    <footer className="bg-[#1A1A2E] relative text-white font-sans ">
      {/* Background Watermark */}

      {/* Main Footer */}
      <div className="px-6 md:px-20 py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12">
        {/* Brand Column */}
        <div>
          <div className="mb-6">
            {/* Replace with your real logo */}
            <div className="w-[120px] cursor-pointer  font-bold tracking-tight">
              <NavLink to="/" onClick={() => ScrollToTop()}>
                <img src={Logo} alt="logo" className=""></img>
              </NavLink>
            </div>
          </div>

          <p className="text-text-light font-jakarta text-sm leading-relaxed mb-6">
            Redefining the science of living. Every molecule, every composition
            — served to add life to living.
          </p>

          {/* Social */}
          <div className="flex gap-3 lg:gap-2 xl:gap-3 mb-6">
            {socialLinks.map((item, index) => (
              <NavLink
                key={index}
                to={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className=" w-9 h-9 xl:w-9 xl:h-9 lg:w-9 lg:h-7 flex items-center justify-center rounded-full border border-text-mid hover:bg-prism-orange hover:text-text-dark transition"
                aria-label="Social Link"
              >
                {item.icon}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Company */}
        <div>
          <div className="text-sm font-bold font-jakarta uppercase tracking-wider mb-5 text-white/80">
            Company
          </div>
          <ul className="space-y-3 text-sm font-jakarta text-text-light tracking-tight">
            <li>
              <a href="/pulse" className="hover:text-white transition">
                Pulse — About Us
              </a>
            </li>
            <li>
              <a href="/progress" className="hover:text-white transition">
                Progress — Vision 2026
              </a>
            </li>
            <li>
              <a href="presence" className="hover:text-white  transition">
                Presence — Locations
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                CSR — TTSS School
              </a>
            </li>
          </ul>
        </div>

        {/* Medical */}
        <div>
          <div className="text-sm font-bold uppercase tracking-wider mb-5 text-white/80">
            Medical
          </div>
          <ul className="space-y-3 text-sm text-text-light">
            <li>
              <a href="/Portfolio" className="hover:text-white transition">
                Portfolio
              </a>
            </li>
            <li>
              <a href="/Patient-Impact" className="hover:text-white transition">
                Patient Impact
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Patient Assistance
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Find a Doctor
              </a>
            </li>
          </ul>
        </div>

        {/* Insights */}
        <div>
          <div className="text-sm font-bold uppercase tracking-wider mb-5 text-white/80">
            Insights
          </div>
          <ul className="space-y-3 text-sm text-text-light">
            <li>
              <a href="/Perspectives" className="hover:text-white transition">
                Perspectives
              </a>
            </li>
            <li>
              <a
                href="/Voices-Magazine"
                className="hover:text-white transition"
              >
                Voices Magazine
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Events & Congresses
              </a>
            </li>
            <li>
              <a href="/Partnerships" className="hover:text-white transition">
                Partnerships
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <div className="text-sm font-bold uppercase tracking-wider mb-5 text-white/80">
            Contact
          </div>
          <ul className="space-y-3 text-sm text-text-light">
            <li>
              <a href="/People-First" className="hover:text-white transition">
                People-First Careers
              </a>
            </li>
            <li>
              <a
                href="mailto:info@prismile.com"
                className="hover:text-white transition"
              >
                info@prismile.com
              </a>
            </li>
            <li>
              <a
                href="tel:+912241626666"
                className="hover:text-white transition"
              >
                (+91) 022 41626666
              </a>
            </li>
            <li>
              <a href="tel:1800220706" className="hover:text-white transition">
                1800 220 706 (Toll Free)
              </a>
            </li>
            <div className=" flex mt-5   ">
              <button
                onClick={() => handleBackToTop()}
                className="cursor-pointer ml-1 animate-bounce active:scale-96 font-semibold bg-linear-to-r from-orange/80 to-light/80  text-transparent bg-clip-text inline-block  items-center hover:animate-none uppercase text-[0.80rem] font-jakarta tracking-wider  "
              >
                Back To Top ↑{" "}
              </button>
            </div>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/15 px-4 md:px-10 lg:px-20 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[0.72rem] md:text-[0.80rem] lg:text-sm  text-white/60">
        <div>© {year} Prism Life Sciences Limited. All Rights Reserved.</div>

        <div className="flex flex-wrap gap-4 ">
          <a href="#" className="hover:text-white transition">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white transition">
            Terms of Use
          </a>
          <a href="#" className="hover:text-white transition">
            Cookie Settings
          </a>
          <a href="#" className="hover:text-white transition">
            Accessibility
          </a>
        </div>
      </div>
    </footer>
  );
}
