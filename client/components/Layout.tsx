import { Mail, MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Show navbar when scrolling up or at top
      if (currentScrollY < lastScrollY || currentScrollY < 10) {
        setIsScrolled(false);
      }
      // Hide navbar when scrolling down
      else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsScrolled(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <div className="min-h-screen bg-white font-['Roboto']">
      {/* Header - Pink Top Bar and White Middle Section */}
      <header
        className={`bg-white sticky top-0 z-50 shadow-md transition-transform duration-300 ease-in-out ${
          isScrolled ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        {/* Top Pink Bar - Contact Info & Social Media - Starts from 281px with rounded left corners */}
        <div className="relative">
          {/* Logo positioned before pink area (before 281px) */}
          <Link
            to="/"
            className="absolute left-[80px] top-[0] z-10 flex items-center"
            style={{
              width: "90px",
              height: "110px",
            }}
          >
            <img
              src="/asset 3.png"
              alt="The Theatre Thrills"
              className="w-full h-full object-contain"
              style={{
                width: "110.5px",
                height: "141.3px",
              }}
              onError={(e) => {
                e.currentTarget.src =
                  "https://api.builder.io/api/v1/image/assets/TEMP/c0374bf529ec750f67eadcf9ceccfe46d6bcd894?width=221";
              }}
            />
          </Link>

          {/* Pink Bar - Starts from 281px with rounded left corners */}
          <div
            className="bg-theatre-pink text-white py-2 md:py-3 relative"
            style={{
              marginLeft: "281px",
              borderTopLeftRadius: "29px",
              borderBottomLeftRadius: "29px",
            }}
          >
            <div className="container mx-auto px-4">
              <div className="flex flex-wrap items-center justify-center gap-12 text-xs md:text-sm">
                {/* Mail */}
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <span className="font-bold whitespace-nowrap">
                    info@thetheatrethrills.in
                  </span>
                </div>

                {/* Phone */}
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <span className="font-bold whitespace-nowrap">
                    +91 8363802949
                  </span>
                </div>

                {/* Location */}
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                  <span className="font-bold whitespace-nowrap">
                    Hyderabad, India
                  </span>
                </div>

                {/* Vertical Separator Line */}
                <div className="h-4 md:h-5 w-px bg-white/50"></div>

                {/* Social Media Handle */}
                <span className="font-bold whitespace-nowrap">
                  @thetheatrethrills
                </span>

                {/* Social Media Icons */}
                <div className="flex items-center gap-5">
                  <a
                    href="https://instagram.com/thetheatrethrills"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-80 transition-opacity"
                    aria-label="Instagram"
                  >
                    <img
                      src="/asset 0.png"
                      alt="Instagram"
                      className="w-5 h-5 md:w-6 md:h-6 object-contain"
                    />
                  </a>
                  <a
                    href="https://facebook.com/thetheatrethrills"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-80 transition-opacity"
                    aria-label="Facebook"
                  >
                    <img
                      src="/asset 1.png"
                      alt="Facebook"
                      className="w-5 h-5 md:w-6 md:h-6 object-contain"
                    />
                  </a>
                  <a
                    href="https://youtube.com/@thetheatrethrills"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-80 transition-opacity"
                    aria-label="YouTube"
                  >
                    <img
                      src="/asset 2.png"
                      alt="YouTube"
                      className="w-5 h-5 md:w-6 md:h-6 object-contain"
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Middle White Section - Logo and Navigation */}
        <div className="bg-white py-3 md:py-4">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-9">
              {/* Left: Logo Space (already positioned above) */}
              <div style={{ width: "281px", flexShrink: 0 }}></div>

              {/* Navigation Links - Moved to Left */}
              <nav className="hidden lg:flex items-center gap-7 xl:gap-9 text-[18px] md:text-[15px] font-medium flex-nowrap">
                <Link
                  to="/"
                  className="text-black hover:text-theatre-pink transition-colors font-bold whitespace-nowrap"
                >
                  Home
                </Link>
                <Link
                  to="/about"
                  className="text-black hover:text-theatre-pink transition-colors whitespace-nowrap"
                >
                  About Us
                </Link>
                <Link
                  to="/addons"
                  className="text-black hover:text-theatre-pink transition-colors whitespace-nowrap"
                >
                  Add-Ons
                </Link>
                <Link
                  to="/bookings"
                  className="text-black hover:text-theatre-pink transition-colors whitespace-nowrap"
                >
                  My Bookings
                </Link>
                <Link
                  to="/gallery"
                  className="text-black hover:text-theatre-pink transition-colors whitespace-nowrap"
                >
                  Gallery
                </Link>
                <Link
                  to="/contact"
                  className="text-black hover:text-theatre-pink transition-colors whitespace-nowrap"
                >
                  Contact Us
                </Link>
                <Link
                  to="/refund"
                  className="text-black hover:text-theatre-pink transition-colors whitespace-nowrap"
                >
                  Refund Policy
                </Link>
                <Link
                  to="/blogs"
                  className="text-black hover:text-theatre-pink transition-colors whitespace-nowrap"
                >
                  Blogs
                </Link>
              </nav>

              {/* Book Now Button - Right Side */}
              <div className="flex-1 flex justify-end">
                <button
                  className="bg-theatre-blue text-white px-4 md:px-6 lg:px-8 py-2 md:py-3 rounded-md font-['Rubik'] font-semibold text-sm md:text-base lg:text-lg hover:bg-theatre-blue/90 transition-all shadow-[3px_3px_0_#F30278] whitespace-nowrap"
                  style={{ width: "200px", height: "50px" }}
                >
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="text-white">
        {/* Contact bar */}
        <div className="relative bg-theatre-pink overflow-hidden">
          <div
            className="absolute left-30 top-0 h-full w-72
             bg-white hidden md:block"
            style={{ clipPath: "polygon(0 0, 100% 0%,80% 100%, 0% 100%)" }}
          />
          <div className="container mx-auto px-4 py-6 relative z-10 flex flex-col lg:flex-row items-start lg:items-center gap-6 lg:gap-12">
            <div
              className="flex items-center gap-3 lg:pr-10"
              style={{ width: "290px" }}
            >
              <img
              
                src="/asset 3.png"
                alt="The Theatre Thrills"
                className="h-28 w-auto "
              />
            </div>
            <div className="flex flex-wrap justify-center lg:justify-between gap-6 text-sm md:text-base font-semibold flex-1">
              <div className="flex items-center gap-3">
                <div className="bg-white text-theatre-pink rounded-full w-10 h-10 flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </div>
                <span>info@thetheatrethrills.in</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-white text-theatre-pink rounded-full w-10 h-10 flex items-center justify-center">
                  <Phone className="w-4 h-4" />
                </div>
                <span>+91 8363802949</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-white text-theatre-pink rounded-full w-10 h-10 flex items-center justify-center">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="max-w-xs">
                  3rd Floor, Sai Sadan Enclave,
                  <br />
                  Near Jyothi Theatre, Lingampally, Hyderabad Telangana - 502032
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Main footer */}
        <div className="bg-gradient-to-b from-[#0d3fa6] via-[#0b2e78] to-[#071646] pt-12 pb-10">
          <div className="container mx-auto px-4">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-sm md:text-base">
              <div className="space-y-4">
                <h3 className="text-xl font-bold">The Theatre Thrills</h3>
                <p className="leading-relaxed text-white/80">
                  We provide private theatre spaces for an unforgettable
                  entertainment experience. Whether it's a movie time, birthday,
                  or party, we make it extraordinary.
                </p>
                <div className="flex gap-3 pt-2">
                  <a
                    href="https://instagram.com/thetheatrethrills"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/10 w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/20 transition"
                  >
                    <img
                      src="/asset 0.png"
                      alt="Instagram"
                      className="w-4 h-4"
                    />
                  </a>
                  <a
                    href="https://facebook.com/thetheatrethrills"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/10 w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/20 transition"
                  >
                    <img
                      src="/asset 1.png"
                      alt="Facebook"
                      className="w-4 h-4"
                    />
                  </a>
                  <a
                    href="https://youtube.com/@thetheatrethrills"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white/10 w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/20 transition"
                  >
                    <img src="/asset 2.png" alt="YouTube" className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Quick Links</h3>
                <ul className="space-y-3 text-white/85">
                  {[
                    { label: "Home", href: "/" },
                    { label: "About Us", href: "/about" },
                    { label: "My Bookings", href: "/bookings" },
                    { label: "Add-Ons", href: "/addons" },
                    { label: "Contact Us", href: "/contact" },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link
                        to={item.href}
                        className="hover:text-theatre-yellow transition-colors flex items-center gap-2"
                      >
                        <span className="w-2 h-2 rounded-full bg-white inline-block" />
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Legal</h3>
                <ul className="space-y-3 text-white/85">
                  {[
                    { label: "Refund Policy", href: "/refund" },
                    { label: "Terms & Conditions", href: "/terms" },
                    { label: "Privacy Policy", href: "/privacy" },
                  ].map((item) => (
                    <li key={item.href}>
                      <Link
                        to={item.href}
                        className="hover:text-theatre-yellow transition-colors flex items-center gap-2"
                      >
                        <span className="w-2 h-2 rounded-full bg-white inline-block" />
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-bold mb-4">Get Started</h3>
                <p className="text-white/80 mb-5">
                  Let’s make your event the best!
                </p>
                <button className="bg-theatre-pink text-white px-6 py-3 rounded-lg font-semibold shadow-[0_8px_20px_rgba(243,2,120,0.35)] hover:translate-y-[-2px] transition">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="bg-theatre-pink py-4">
          <div className="container mx-auto px-4 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-3 text-sm font-medium">
            <p>© Copyright 2024 The Theatre Thrills. All rights reserved.</p>
            <a
              href="https://www.angadiworldtech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white/80"
            >
              Developed by Angadi World Technologies Pvt Ltd
            </a>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float Button */}
      <a
        href="https://wa.me/918363802949"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 md:bottom-8 right-6 md:right-8 bg-green-500 text-white p-3 md:p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all z-50 hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <svg
          className="w-6 h-6 md:w-8 md:h-8"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </div>
  );
}
