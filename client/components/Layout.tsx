import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ChevronDown } from "lucide-react";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-white font-['Roboto']">
      {/* Top Bar */}
      <div className="bg-theatre-red text-white py-4 px-4 overflow-hidden">
        <div className="container mx-auto">
          <p className="text-base md:text-lg lg:text-xl font-semibold text-center whitespace-nowrap">
            Hurry Up: Use Coupon 'THRILLS100' to get 250 off from Nov 1st to Nov
            15th
          </p>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="bg-theatre-pink text-white py-3 px-4">
          <div className="container mx-auto flex flex-wrap items-center justify-center md:justify-between gap-3 md:gap-4 text-xs md:text-sm">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 flex-shrink-0" />
              <span className="font-bold">info@thetheatrethrills.in</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 flex-shrink-0" />
              <span className="font-bold">+91 8363802949</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              <span className="font-bold">Hyderabad, India</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold">@thetheatrethrills</span>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/c0374bf529ec750f67eadcf9ceccfe46d6bcd894?width=221"
              alt="The Theatre Thrills"
              className="h-14 md:h-16 lg:h-20 w-auto"
            />
          </Link>
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-base lg:text-lg xl:text-xl">
            <Link
              to="/"
              className="text-theatre-pink font-bold hover:text-theatre-blue transition-colors"
            >
              Home
            </Link>
            <Link
              to="/about"
              className="text-black font-medium hover:text-theatre-pink transition-colors"
            >
              About Us
            </Link>
            <Link
              to="/addons"
              className="text-black font-medium hover:text-theatre-pink transition-colors"
            >
              Add-Ons
            </Link>
            <Link
              to="/bookings"
              className="text-black font-medium hover:text-theatre-pink transition-colors"
            >
              My Bookings
            </Link>
            <Link
              to="/gallery"
              className="text-black font-medium hover:text-theatre-pink transition-colors"
            >
              Gallery
            </Link>
            <Link
              to="/contact"
              className="text-black font-medium hover:text-theatre-pink transition-colors"
            >
              Contact Us
            </Link>
            <Link
              to="/refund"
              className="text-black font-medium hover:text-theatre-pink transition-colors"
            >
              Refund Policy
            </Link>
            <Link
              to="/blogs"
              className="text-black font-medium hover:text-theatre-pink transition-colors"
            >
              Blogs
            </Link>
          </nav>
          <button className="bg-theatre-blue text-white px-4 md:px-6 lg:px-8 py-2 md:py-3 rounded-md font-['Rubik'] font-semibold text-base md:text-lg lg:text-xl hover:bg-theatre-blue/90 transition-all shadow-[4px_4px_0_#F30278]">
            Book Now
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-theatre-blue to-theatre-blue-dark text-white py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12">
            <div>
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/f5f1799eda94419c9fb51346a703679b6dcbef58?width=272"
                alt="The Theatre Thrills"
                className="h-24 md:h-32 w-auto mb-4 md:mb-6"
              />
              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4">
                The Theatre Thrills
              </h3>
              <p className="text-base md:text-lg leading-relaxed">
                At The Theatre Thrills, we provide private theatre spaces for a
                personalized entertainment experience. Whether you're hosting a
                movie time, birthday, or party, we make it unforgettable with
                our state-of-the-art theatres and event customization.
              </p>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">
                Quick Links
              </h3>
              <ul className="space-y-3 md:space-y-4">
                <li className="flex items-center gap-2">
                  <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
                  <Link
                    to="/"
                    className="text-base md:text-lg hover:text-theatre-yellow transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
                  <Link
                    to="/about"
                    className="text-base md:text-lg hover:text-theatre-yellow transition-colors"
                  >
                    About Us
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
                  <Link
                    to="/addons"
                    className="text-base md:text-lg hover:text-theatre-yellow transition-colors"
                  >
                    Add-Ons
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
                  <Link
                    to="/bookings"
                    className="text-base md:text-lg hover:text-theatre-yellow transition-colors"
                  >
                    My Bookings
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
                  <Link
                    to="/gallery"
                    className="text-base md:text-lg hover:text-theatre-yellow transition-colors"
                  >
                    Gallery
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">
                Legal
              </h3>
              <ul className="space-y-3 md:space-y-4">
                <li className="flex items-center gap-2">
                  <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
                  <Link
                    to="/refund"
                    className="text-base md:text-lg hover:text-theatre-yellow transition-colors"
                  >
                    Refund Policy
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
                  <Link
                    to="/terms"
                    className="text-base md:text-lg hover:text-theatre-yellow transition-colors"
                  >
                    Terms & Condition
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
                  <Link
                    to="/privacy"
                    className="text-base md:text-lg hover:text-theatre-yellow transition-colors"
                  >
                    Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">
                Get Started
              </h3>
              <p className="text-base md:text-lg mb-4 md:mb-6">
                Let's make your event the best!
              </p>
              <button className="bg-theatre-pink text-white px-6 md:px-8 py-2 md:py-3 rounded-md font-['Rubik'] font-semibold text-base md:text-lg hover:bg-theatre-pink/90 transition-all shadow-[4px_4px_0_rgba(255,204,229,1)] w-full md:w-auto">
                Book Now
              </button>
            </div>
          </div>
        </div>
        <div className="bg-theatre-pink py-4 md:py-6">
          <div className="container mx-auto px-4 text-center">
            <p className="text-base md:text-xl font-semibold">
              © Copyright 2024 The Theatre Thrills. All Rights Reserved.
            </p>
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
