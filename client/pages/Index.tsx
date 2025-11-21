import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ChevronDown, Star } from "lucide-react";

export default function Index() {
  return (
    <div className="min-h-screen bg-white font-['Roboto']">
      {/* Top Bar */}
      <div className="bg-theatre-red text-white py-4 px-4 overflow-hidden">
        <div className="container mx-auto">
          <p className="text-lg md:text-xl font-semibold text-center whitespace-nowrap animate-marquee">
            Hurry Up: Use Coupon 'THRILLS100' to get 250 off from Nov 1st to Nov 15th
          </p>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="bg-theatre-pink text-white py-3 px-4">
          <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 text-sm">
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
          <div className="flex items-center gap-2">
            <img 
              src="https://api.builder.io/api/v1/image/assets/TEMP/c0374bf529ec750f67eadcf9ceccfe46d6bcd894?width=221" 
              alt="The Theatre Thrills"
              className="h-16 md:h-20 w-auto"
            />
          </div>
          <nav className="flex flex-wrap items-center gap-4 md:gap-8 text-base md:text-lg">
            <Link to="/" className="text-theatre-pink font-bold hover:text-theatre-blue transition-colors">Home</Link>
            <Link to="/about" className="text-black font-medium hover:text-theatre-pink transition-colors">About Us</Link>
            <Link to="/addons" className="text-black font-medium hover:text-theatre-pink transition-colors">Add-Ons</Link>
            <Link to="/bookings" className="text-black font-medium hover:text-theatre-pink transition-colors">My Bookings</Link>
            <Link to="/gallery" className="text-black font-medium hover:text-theatre-pink transition-colors">Gallery</Link>
            <Link to="/contact" className="text-black font-medium hover:text-theatre-pink transition-colors">Contact Us</Link>
            <Link to="/refund" className="text-black font-medium hover:text-theatre-pink transition-colors">Refund Policy</Link>
            <Link to="/blogs" className="text-black font-medium hover:text-theatre-pink transition-colors">Blogs</Link>
          </nav>
          <button className="bg-theatre-blue text-white px-6 py-3 rounded-md font-['Rubik'] font-semibold text-lg hover:bg-theatre-blue/90 transition-all shadow-[4px_4px_0_#F30278]">
            Book Now
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[800px] lg:h-[954px] overflow-hidden">
        <img 
          src="https://api.builder.io/api/v1/image/assets/TEMP/9cb883f5a3b075d83d8b87fdf253f3168c86c121?width=3456"
          alt="Theatre background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <div className="max-w-4xl">
            <h1 className="text-white text-4xl md:text-6xl lg:text-[79px] font-extrabold leading-tight mb-6">
              Private Theatre Spaces for
            </h1>
            <div className="space-y-4 mb-8">
              <h2 className="text-4xl md:text-6xl lg:text-[79px] font-extrabold bg-gradient-to-r from-theatre-pink to-theatre-yellow bg-clip-text text-transparent">
                Birthday Party!
              </h2>
            </div>
            <p className="text-white text-xl md:text-2xl lg:text-[30px] mb-8 max-w-3xl leading-relaxed">
              Experience a private theatre, perfect for your next movie night or celebration. Book Now!
            </p>
            <button className="bg-theatre-blue text-white px-8 py-4 rounded-md font-['Rubik'] font-semibold text-xl hover:bg-theatre-blue/90 transition-all shadow-[4px_4px_0_#F30278]">
              Book Now
            </button>
          </div>
        </div>
      </section>

      {/* Blockbuster Section */}
      <section className="bg-theatre-gray py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative rounded-xl overflow-hidden shadow-2xl">
                <img 
                  src="https://api.builder.io/api/v1/image/assets/TEMP/193dd53cbddefe47fe3bfdf2d7e8b34d74fd3f6d?width=1510"
                  alt="Theatre Interior"
                  className="w-full h-auto"
                />
                <div className="absolute top-10 left-10 right-10">
                  <svg className="w-full h-auto" viewBox="0 0 518 184" fill="none">
                    <path d="M0 0H517.5L446.426 184H71.0744L0 0Z" fill="url(#paint0_linear)" fillOpacity="0.9"/>
                    <defs>
                      <linearGradient id="paint0_linear" x1="88" y1="89" x2="430" y2="89" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#D7CBB1"/>
                        <stop offset="0.304" stopColor="#E5D8BD"/>
                        <stop offset="0.649" stopColor="#E6DAC0"/>
                        <stop offset="1" stopColor="#D7CBB1"/>
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <h3 className="text-[#5C4E11] text-center font-['Bebas_Neue'] text-3xl md:text-5xl tracking-wider font-normal px-8" style={{WebkitTextStroke: '1px #5C4E11'}}>
                      Bringing You Cinematic Celebrations
                    </h3>
                  </div>
                </div>
                <div className="absolute inset-y-0 left-0 w-1/2 bg-theatre-blue border-r-4 border-white">
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="relative">
                      <div className="w-40 h-40 rounded-full bg-white flex items-center justify-center shadow-xl">
                        <svg className="w-20 h-20 text-theatre-blue" viewBox="0 0 93 93" fill="currentColor">
                          <path d="M80.7547 8.44727L65.526 11.4698L76.1435 25.1873L83.7772 23.6373L80.7547 8.44727ZM54.1335 13.7173L46.4997 15.2285L57.156 28.9073L64.751 27.396L54.1335 13.7173ZM35.146 17.4373L27.5122 19.026L38.1685 32.7048L45.7635 31.1935L35.146 17.4373ZM16.1197 21.3123L12.3222 22.0485C10.3087 22.4508 8.53715 23.6357 7.3965 25.3431C6.25585 27.0504 5.83937 29.1406 6.23849 31.1548L7.74974 38.7498L26.7372 34.991L16.1197 21.3123ZM7.74974 38.7498V77.4998C7.74974 79.5552 8.56626 81.5264 10.0197 82.9798C11.4731 84.4332 13.4443 85.2498 15.4997 85.2498H77.4997C81.801 85.2498 85.2497 81.801 85.2497 77.4998V38.7498H7.74974Z"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-[54px] font-black leading-tight mb-6">
                <span className="text-black">We make your celebration </span>
                <span className="bg-gradient-to-r from-theatre-blue via-theatre-pink to-theatre-yellow-dark bg-clip-text text-transparent">a Blockbuster!</span>
              </h2>
              <p className="text-theatre-text-gray text-xl md:text-2xl lg:text-[25px] leading-relaxed mb-8 text-justify">
                At The Theatre Thrills, we provide private theatre space for a personalized entertainment experience. Whether you're hosting a movie night, birthday, or party, we make it unforgettable with our state-of-the-art theatres and event customization.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="w-14 h-14 rounded-full bg-theatre-pink flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg md:text-[23px] leading-tight">4K Cinematic Experience</h3>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-14 h-14 rounded-full bg-theatre-blue flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg md:text-[23px] leading-tight">Flexible Booking Options</h3>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-14 h-14 rounded-full bg-theatre-light-blue flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg md:text-[23px] leading-tight">Custom Event Packages</h3>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-14 h-14 rounded-full bg-theatre-yellow flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-lg md:text-[23px] leading-tight">Exclusive Private Space</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Private Theatre Experience */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mb-12">
            <h2 className="text-4xl md:text-5xl lg:text-[54px] font-black leading-tight mb-6">
              <span className="text-black">Choose us for your ultimate </span>
              <span className="bg-gradient-to-r from-[#1A43A8] via-theatre-pink to-theatre-yellow-dark bg-clip-text text-transparent">Private Theatre Experience!</span>
            </h2>
            <div className="h-1 w-full max-w-2xl bg-gray-300 my-8" />
            <h3 className="text-3xl md:text-4xl font-bold mb-6">Exclusive Event Space</h3>
            <p className="text-theatre-text-gray text-xl md:text-[25px] leading-relaxed text-justify">
              Whether it's a movie night with friends or a family gathering, enjoy the privacy of your own theatre room. We provide a fully customized setup to ensure an intimate and unforgettable time.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img src="https://api.builder.io/api/v1/image/assets/TEMP/bb49676e231f0c0460ba61cdc419b123416619b4?width=264" alt="Theatre" className="rounded-xl w-full h-48 object-cover" />
            <img src="https://api.builder.io/api/v1/image/assets/TEMP/4f2cb04d376d165d0b2e8a5bf3acd88fc572c2ca?width=262" alt="Theatre" className="rounded-xl w-full h-48 object-cover" />
            <img src="https://api.builder.io/api/v1/image/assets/TEMP/5903693489892dbc613070036b3fff318057527d?width=1210" alt="Theatre" className="rounded-xl col-span-2 w-full h-48 md:h-auto object-cover" />
          </div>
        </div>
      </section>

      {/* Custom Services */}
      <section className="bg-theatre-gray py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl lg:text-[54px] font-black mb-6">
            <span className="bg-gradient-to-r from-theatre-blue via-theatre-pink to-theatre-yellow-dark bg-clip-text text-transparent">Custom Services </span>
            <span className="text-black">for an Unforgettable Experience!</span>
          </h2>
          <p className="text-theatre-text-gray text-xl md:text-[25px] leading-relaxed max-w-5xl mx-auto mb-16">
            At The Theatre Thrills, we offer customized services to enhance your experience. From private screenings to unique decorations, we ensure every celebration is special and memorable.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12">
            <div className="flex flex-col items-center">
              <div className="w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden mb-4">
                <img src="https://api.builder.io/api/v1/image/assets/TEMP/13e90587b855d1eb66382c0d1f7c5ebe4fe4574f?width=400" alt="Private Movie Screening" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3">Private Movie Screening</h3>
              <p className="text-gray-500 text-sm md:text-base">Enjoy your favorite films in an intimate setting, surrounded by friends and family.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden mb-4">
                <img src="https://api.builder.io/api/v1/image/assets/TEMP/9bc1a55bd6f6314a406f0360825c44268738e51e?width=400" alt="Event Decorations" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3">Event Decorations</h3>
              <p className="text-gray-500 text-sm md:text-base">Create the perfect atmosphere with decorations tailored to your event theme.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden mb-4">
                <img src="https://api.builder.io/api/v1/image/assets/TEMP/423fc4dd1a58a29eb3dd97c2f8cbe39e50ee492b?width=400" alt="Tasty Snacks" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3">Tasty Snacks & Refreshments</h3>
              <p className="text-gray-500 text-sm md:text-base">Delight in a variety of delicious snacks & beverages to complement your movie experience.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden mb-4">
                <img src="https://api.builder.io/api/v1/image/assets/TEMP/4d417ff8b088cc6f8424cd85ec408db8d2e83891?width=400" alt="Celebration Cakes" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3">Delicious Celebration Cakes</h3>
              <p className="text-gray-500 text-sm md:text-base">Celebrate with specially ordered cakes that fit the occasion and satisfy your sweet tooth.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <div className="flex flex-col items-center">
              <div className="w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden mb-4">
                <img src="https://api.builder.io/api/v1/image/assets/TEMP/96bc7f7933e18dada6c5cd1e45df7bdc921a1471?width=400" alt="Bouquets" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3">Charming Bouquets and Gifts</h3>
              <p className="text-gray-500 text-sm md:text-base">Surprise your guests with beautiful bouquets and thoughtful gifts for special moments.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden mb-4">
                <img src="https://api.builder.io/api/v1/image/assets/TEMP/02408e393e452e814b12f4b01b597f2fc98688e7?width=400" alt="Fog Entry" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3">Enchanting Fog Entry Effects</h3>
              <p className="text-gray-500 text-sm md:text-base">Add a magical touch to your event with a captivating fog entry for a grand experience.</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden mb-4">
                <img src="https://api.builder.io/api/v1/image/assets/TEMP/d1a230c853ce0c6778271019e83d02b8651bae76?width=400" alt="Photoshoot" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold mb-3">Memorable Photoshoot Sessions</h3>
              <p className="text-gray-500 text-sm md:text-base">Capture lasting memories with a photoshoot, ensuring your special day is remembered.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-5xl lg:text-[54px] font-black leading-tight mb-6">
              <span className="bg-gradient-to-r from-theatre-blue via-theatre-pink to-theatre-yellow-dark bg-clip-text text-transparent">Wonderful Feedbacks </span>
              <span className="text-black">from our customers!</span>
            </h2>
            <p className="text-theatre-text-gray text-xl md:text-[25px] leading-relaxed mb-12 text-justify">
              We take pride in delivering exceptional experiences tailored to your needs. Here's what some of our satisfied clients have to say about their time at The Theatre Thrills
            </p>
          </div>
          <div className="space-y-6">
            <div className="bg-white border-l-8 border-theatre-blue shadow-lg p-6 md:p-8 flex items-start gap-6">
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/1b0fa47c1320849c216a8bdfce607acc0849551b?width=250" alt="Mark J" className="w-20 h-20 md:w-32 md:h-32 rounded-full flex-shrink-0 object-cover" />
              <div className="flex-1">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 md:w-7 md:h-7 fill-theatre-star text-theatre-star" />
                  ))}
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-3">Mark J</h3>
                <p className="text-theatre-text-gray text-lg md:text-xl leading-relaxed">
                  The decorations were stunning, and the team went above and beyond to make my birthday celebration perfect!
                </p>
              </div>
            </div>
            <div className="bg-white border-l-8 border-gray-400 shadow-lg p-6 md:p-8 flex items-start gap-6">
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/a9515fa35a2d67729baf39c8eb4a690a82359130?width=250" alt="Emily R" className="w-20 h-20 md:w-32 md:h-32 rounded-full flex-shrink-0 object-cover" />
              <div className="flex-1">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 md:w-7 md:h-7 fill-theatre-star text-theatre-star" />
                  ))}
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-3">Emily R</h3>
                <p className="text-theatre-text-gray text-lg md:text-xl leading-relaxed">
                  An unforgettable experience! The private screening felt so special, and the service was impeccable.
                </p>
              </div>
            </div>
            <div className="bg-white border-l-8 border-gray-400 shadow-lg p-6 md:p-8 flex items-start gap-6">
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/c1a5972e6997fece94312ae90c78707ca1e7031b?width=250" alt="Sarah T" className="w-20 h-20 md:w-32 md:h-32 rounded-full flex-shrink-0 object-cover" />
              <div className="flex-1">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 md:w-7 md:h-7 fill-theatre-star text-theatre-star" />
                  ))}
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-3">Sarah T</h3>
                <p className="text-theatre-text-gray text-lg md:text-xl leading-relaxed">
                  A fantastic venue for our corporate event. The fog entry was a hit, and everyone loved the snacks!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-theatre-blue to-theatre-blue-dark text-white py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <img 
                src="https://api.builder.io/api/v1/image/assets/TEMP/f5f1799eda94419c9fb51346a703679b6dcbef58?width=272" 
                alt="The Theatre Thrills"
                className="h-32 w-auto mb-6"
              />
              <h3 className="text-2xl font-bold mb-4">The Theatre Thrills</h3>
              <p className="text-lg leading-relaxed">
                At The Theatre Thrills, we provide private theatre spaces for a personalized entertainment experience. Whether you're hosting a movie time, birthday, or party, we make it unforgettable with our state-of-the-art theatres and event customization.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-6">Quick Links</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-2">
                  <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
                  <Link to="/" className="text-lg hover:text-theatre-yellow transition-colors">Home</Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
                  <Link to="/about" className="text-lg hover:text-theatre-yellow transition-colors">About Us</Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
                  <Link to="/addons" className="text-lg hover:text-theatre-yellow transition-colors">Add-Ons</Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
                  <Link to="/bookings" className="text-lg hover:text-theatre-yellow transition-colors">My Bookings</Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
                  <Link to="/gallery" className="text-lg hover:text-theatre-yellow transition-colors">Gallery</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-6">Legal</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-2">
                  <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
                  <Link to="/refund" className="text-lg hover:text-theatre-yellow transition-colors">Refund Policy</Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
                  <Link to="/terms" className="text-lg hover:text-theatre-yellow transition-colors">Terms & Condition</Link>
                </li>
                <li className="flex items-center gap-2">
                  <ChevronDown className="w-5 h-5 rotate-[-90deg]" />
                  <Link to="/privacy" className="text-lg hover:text-theatre-yellow transition-colors">Privacy Policy</Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-2xl font-bold mb-6">Get Started</h3>
              <p className="text-lg mb-6">Let's make your event the best!</p>
              <button className="bg-theatre-pink text-white px-8 py-3 rounded-md font-['Rubik'] font-semibold text-lg hover:bg-theatre-pink/90 transition-all shadow-[4px_4px_0_rgba(255,204,229,1)] w-full md:w-auto">
                Book Now
              </button>
            </div>
          </div>
        </div>
        <div className="bg-theatre-pink py-6">
          <div className="container mx-auto px-4 text-center">
            <p className="text-xl font-semibold">© Copyright 2024 The Theatre Thrills. All Rights Reserved.</p>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float Button */}
      <a 
        href="https://wa.me/918363802949"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:bg-green-600 transition-all z-50 hover:scale-110"
        aria-label="Chat on WhatsApp"
      >
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}
