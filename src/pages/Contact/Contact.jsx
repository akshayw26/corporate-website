import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaUser,
  FaTag,
  FaCommentDots,
} from "react-icons/fa";
import { motion } from "framer-motion";
import { FaXTwitter } from "react-icons/fa6";
import { NavLink } from "react-router-dom";

export default function Contact() {
  // {social media links}
  const socialLinks = [
    { icon: <FaLinkedinIn />, href: "" },
    { icon: <FaXTwitter />, href: "https://x.com/lifeatprism" },
    { icon: <FaInstagram />, href: "https://www.instagram.com/lifeatprism/" },
    { icon: <FaFacebookF />, href: "" },

    // { icon: <FaYoutube />, href: "#" },
  ];

  const itemVariants = {
    hidden: { opacity: 0, y: 80, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <div className="relative bg-bg-light text-text-dark overflow-hidden">
      <motion.div
        variants={itemVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        id="perspectives"
        className="
        bg-bg-light
         px-2 sm:px-10 lg:px-10 xl:px-20 py-12 sm:py-16 lg:py-20
      "
      >
        {/* BACKGROUND GLOW */}
        <div className="absolute top-[-200px] left-[-200px] w-[500px] h-[500px] bg-prism-purple-light/10 blur-[150px] rounded-full"></div>
        <div className="absolute bottom-[-200px] right-[-200px] w-[500px] h-[500px] bg-prism-purple-light/20 blur-[150px] rounded-full"></div>

        {/* HEADER */}
        <section className="relative z-10 max-w-7xl mx-auto px-6 pt-10 text-center">
          <h1 className="text-4xl md:text-5xl font-inter font-bold text-text-dark">
            Contact Our Team
          </h1>
          <p className="text-text-dark/80 mt-4 font-jakarta max-w-xl mx-auto">
            We'd love to hear from you. Send us a message or reach out through
            any of the channels below.
          </p>
        </section>

        {/* CONTACT CARDS */}
        <section className="relative z-10 max-w-6xl mx-auto px-4 mt-16 grid md:grid-cols-3 gap-6">
          <div className="bg-white/5 backdrop-blur-xl border border-border p-8 rounded-2xl text-center hover:border-prism-purple transition hover:scale-105 duration-300">
            <FaPhoneAlt className="text-prism-purple text-2xl mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Phone</h3>
            <p className="text-text-mid/80 text-sm">
              <a
                href="tel:+912241626666"
                className="hover:text-prism-purple transition"
              >
                (+91)22-41626666
              </a>
              <br />
              <a
                href="tel:+9102220871945"
                className="hover:text-prism-purple transition"
              >
                (+91)022-20871945
              </a>
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-border p-8 rounded-2xl text-center hover:border-prism-purple transition hover:scale-105 duration-300">
            <FaEnvelope className="text-prism-purple text-2xl mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Email</h3>
            <p className="text-text-mid text-sm">
              <a
                href="mailto:connect@prismile.com"
                className="hover:text-prism-purple transition"
              >
                connect@prismile.com
              </a>
            </p>
          </div>

          <div className="bg-white/5 backdrop-blur-xl border border-border p-8 rounded-2xl text-center hover:border-prism-purple transition hover:scale-105 duration-300">
            <FaMapMarkerAlt className="text-prism-purple text-2xl mx-auto mb-4" />
            <h3 className="font-semibold mb-2">Office</h3>
            <p className="text-text-mid text-sm">
              MIDC Rabale, Ghansoli <br />
              Navi Mumbai – 400701
            </p>
          </div>
        </section>

        {/* FORM + MAP */}
        <section className="relative z-10 max-w-7xl mx-auto px-4 py-20 grid lg:grid-cols-2 gap-14">
          {/* CONTACT FORM */}
          <div className="bg-white/5 backdrop-blur-xl border border-border p-4 md:p-8 rounded-3xl shadow-xl">
            <h2 className="flex text-2xl md:text-3xl justify-center font-bold font-inter mb-8 text-text-dark">
              Send us a message
            </h2>

            <form className="space-y-6">
              {/* NAME */}
              <div className="grid md:grid-cols-2 gap-5">
                <div className="relative">
                  <FaUser className="absolute left-4 top-4 text-text-mid" />
                  <input
                    type="text"
                    placeholder="First Name"
                    className="w-full pl-11 pr-4 py-3 rounded-lg border border-border bg-bg-light focus:border-prism-teal outline-none transition"
                  />
                </div>

                <div className="relative">
                  <FaUser className="absolute left-4 top-4 text-text-mid" />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="w-full pl-11 pr-4 py-3 rounded-lg border border-border bg-bg-light focus:border-prism-teal outline-none transition"
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-4 text-text-mid" />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full pl-11 pr-4 py-3 rounded-lg border border-border bg-bg-light focus:border-prism-teal outline-none transition"
                />
              </div>

              {/* SUBJECT */}
              <div className="relative">
                <FaTag className="absolute left-4 top-4 text-text-mid" />
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full pl-11 pr-4 py-3 rounded-lg border border-border bg-bg-light focus:border-prism-teal outline-none transition"
                />
              </div>

              {/* MESSAGE */}
              <div className="relative">
                <FaCommentDots className="absolute left-4 top-4 text-text-mid" />
                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full pl-11 pr-4 py-3 rounded-lg border border-border bg-bg-light focus:border-prism-teal outline-none transition resize-none"
                ></textarea>
              </div>

              {/* BUTTON */}
              <button className="w-full py-3 font-jakarta rounded-lg font-semibold text-white bg-prism-orange hover:bg-prism-purple transition duration-300 shadow-md">
                Send Message
              </button>
            </form>
          </div>

          {/* MAP */}
          <div className="rounded-3xl overflow-hidden border border-border shadow-xl">
            <iframe
              title="Prism"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1884.6798850345376!2d73.01956857445968!3d19.135722801258105!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c11a56e29455%3A0xc5575b976a57a85!2sPrism%20Life%20Sciences%20Ltd.!5e0!3m2!1sen!2sin!4v1646390786909!5m2!1sen!2sin"
              className="w-full h-[420px] lg:h-full"
              loading="lazy"
            />
          </div>
        </section>

        <section className="relative z-10 text-center pb-10">
          <h3 className="text-xl font-semibold mb-6 font-raleway  text-text-dark/90">
            Follow Us
          </h3>
          <div className="flex justify-center gap-5">
            {socialLinks.map((item, index) => (
              <NavLink
                key={index}
                to={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className=" w-9 h-9 xl:w-9 xl:h-9 lg:w-9 lg:h-7 flex items-center justify-center rounded-full bg-white/10 hover:bg-text-mid/10 hover:text-text-dark transition"
                aria-label="Social Link"
              >
                {item.icon}
              </NavLink>
            ))}
          </div>
        </section>
      </motion.div>
    </div>
  );
}
