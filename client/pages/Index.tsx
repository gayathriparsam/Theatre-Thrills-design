import Layout from "@/components/Layout";
import { Star } from "lucide-react";

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[700px] lg:h-[954px] overflow-hidden">
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/9cb883f5a3b075d83d8b87fdf253f3168c86c121?width=3456"
          alt="Theatre background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center">
          <div className="max-w-4xl">
            <h1 className="text-white text-3xl md:text-5xl lg:text-6xl xl:text-[79px] font-extrabold leading-tight mb-4 md:mb-6">
              Private Theatre Spaces for
            </h1>
            <div className="space-y-2 md:space-y-4 mb-6 md:mb-8">
              <h2 className="text-3xl md:text-5xl lg:text-6xl xl:text-[79px] font-extrabold bg-gradient-to-r from-theatre-pink to-theatre-yellow bg-clip-text text-transparent">
                Birthday Party!
              </h2>
            </div>
            <p className="text-white text-lg md:text-xl lg:text-2xl xl:text-[30px] mb-6 md:mb-8 max-w-3xl leading-relaxed">
              Experience a private theatre, perfect for your next movie night or
              celebration. Book Now!
            </p>
            <button className="bg-theatre-blue text-white px-6 md:px-8 py-3 md:py-4 rounded-md font-['Rubik'] font-semibold text-lg md:text-xl hover:bg-theatre-blue/90 transition-all shadow-[4px_4px_0_#F30278]">
              Book Now
            </button>
          </div>
        </div>
      </section>

      {/* Blockbuster Section */}
      <section className="bg-theatre-gray py-12 md:py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="relative rounded-xl overflow-hidden shadow-2xl">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/193dd53cbddefe47fe3bfdf2d7e8b34d74fd3f6d?width=1510"
                  alt="Theatre Interior"
                  className="w-full h-auto"
                />
                <div className="absolute top-4 md:top-10 left-4 md:left-10 right-4 md:right-10">
                  <svg
                    className="w-full h-auto"
                    viewBox="0 0 518 184"
                    fill="none"
                  >
                    <path
                      d="M0 0H517.5L446.426 184H71.0744L0 0Z"
                      fill="url(#paint0_linear)"
                      fillOpacity="0.9"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear"
                        x1="88"
                        y1="89"
                        x2="430"
                        y2="89"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#D7CBB1" />
                        <stop offset="0.304" stopColor="#E5D8BD" />
                        <stop offset="0.649" stopColor="#E6DAC0" />
                        <stop offset="1" stopColor="#D7CBB1" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center px-4">
                    <h3
                      className="text-[#5C4E11] text-center font-['Bebas_Neue'] text-2xl md:text-3xl lg:text-4xl xl:text-5xl tracking-wider font-normal"
                      style={{ WebkitTextStroke: "1px #5C4E11" }}
                    >
                      Bringing You Cinematic Celebrations
                    </h3>
                  </div>
                </div>
                <div className="absolute inset-y-0 left-0 w-1/2 bg-theatre-blue border-r-4 border-white">
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                    <div className="relative">
                      <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-white flex items-center justify-center shadow-xl">
                        <svg
                          className="w-16 h-16 md:w-20 md:h-20 text-theatre-blue"
                          viewBox="0 0 93 93"
                          fill="currentColor"
                        >
                          <path d="M80.7547 8.44727L65.526 11.4698L76.1435 25.1873L83.7772 23.6373L80.7547 8.44727ZM54.1335 13.7173L46.4997 15.2285L57.156 28.9073L64.751 27.396L54.1335 13.7173ZM35.146 17.4373L27.5122 19.026L38.1685 32.7048L45.7635 31.1935L35.146 17.4373ZM16.1197 21.3123L12.3222 22.0485C10.3087 22.4508 8.53715 23.6357 7.3965 25.3431C6.25585 27.0504 5.83937 29.1406 6.23849 31.1548L7.74974 38.7498L26.7372 34.991L16.1197 21.3123ZM7.74974 38.7498V77.4998C7.74974 79.5552 8.56626 81.5264 10.0197 82.9798C11.4731 84.4332 13.4443 85.2498 15.4997 85.2498H77.4997C81.801 85.2498 85.2497 81.801 85.2497 77.4998V38.7498H7.74974Z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-[54px] font-black leading-tight mb-4 md:mb-6">
                <span className="text-black">We make your celebration </span>
                <span className="bg-gradient-to-r from-theatre-blue via-theatre-pink to-theatre-yellow-dark bg-clip-text text-transparent">
                  a Blockbuster!
                </span>
              </h2>
              <p className="text-theatre-text-gray text-lg md:text-xl lg:text-2xl xl:text-[25px] leading-relaxed mb-6 md:mb-8 text-justify">
                At The Theatre Thrills, we provide private theatre space for a
                personalized entertainment experience. Whether you're hosting a
                movie night, birthday, or party, we make it unforgettable with
                our state-of-the-art theatres and event customization.
              </p>
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-theatre-pink flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-base md:text-lg lg:text-[23px] leading-tight">
                      4K Cinematic Experience
                    </h3>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-theatre-blue flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-base md:text-lg lg:text-[23px] leading-tight">
                      Flexible Booking Options
                    </h3>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-theatre-light-blue flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-base md:text-lg lg:text-[23px] leading-tight">
                      Custom Event Packages
                    </h3>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-theatre-yellow flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-base md:text-lg lg:text-[23px] leading-tight">
                      Exclusive Private Space
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Private Theatre Experience */}
      <section className="bg-white py-12 md:py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-[54px] font-black leading-tight mb-4 md:mb-6">
              <span className="text-black">Choose us for your ultimate </span>
              <span className="bg-gradient-to-r from-[#1A43A8] via-theatre-pink to-theatre-yellow-dark bg-clip-text text-transparent">
                Private Theatre Experience!
              </span>
            </h2>
            <div className="h-1 w-full max-w-2xl bg-gray-300 my-6 md:my-8" />
            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4 md:mb-6">
              Exclusive Event Space
            </h3>
            <p className="text-theatre-text-gray text-lg md:text-xl lg:text-[25px] leading-relaxed text-justify">
              Whether it's a movie night with friends or a family gathering,
              enjoy the privacy of your own theatre room. We provide a fully
              customized setup to ensure an intimate and unforgettable time.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/bb49676e231f0c0460ba61cdc419b123416619b4?width=264"
              alt="Theatre"
              className="rounded-xl w-full h-40 md:h-48 object-cover"
            />
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/4f2cb04d376d165d0b2e8a5bf3acd88fc572c2ca?width=262"
              alt="Theatre"
              className="rounded-xl w-full h-40 md:h-48 object-cover"
            />
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/5903693489892dbc613070036b3fff318057527d?width=1210"
              alt="Theatre"
              className="rounded-xl col-span-2 w-full h-40 md:h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* Custom Services */}
      <section className="bg-theatre-gray py-12 md:py-16 lg:py-24">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-[54px] font-black mb-4 md:mb-6">
            <span className="bg-gradient-to-r from-theatre-blue via-theatre-pink to-theatre-yellow-dark bg-clip-text text-transparent">
              Custom Services{" "}
            </span>
            <span className="text-black">for an Unforgettable Experience!</span>
          </h2>
          <p className="text-theatre-text-gray text-lg md:text-xl lg:text-[25px] leading-relaxed max-w-5xl mx-auto mb-12 md:mb-16">
            At The Theatre Thrills, we offer customized services to enhance your
            experience. From private screenings to unique decorations, we ensure
            every celebration is special and memorable.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 lg:gap-12 mb-8 md:mb-12">
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 md:w-40 md:h-40 lg:w-52 lg:h-52 rounded-full overflow-hidden mb-3 md:mb-4">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/13e90587b855d1eb66382c0d1f7c5ebe4fe4574f?width=400"
                  alt="Private Movie Screening"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-2 md:mb-3">
                Private Movie Screening
              </h3>
              <p className="text-gray-500 text-xs md:text-sm lg:text-base">
                Enjoy your favorite films in an intimate setting, surrounded by
                friends and family.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 md:w-40 md:h-40 lg:w-52 lg:h-52 rounded-full overflow-hidden mb-3 md:mb-4">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/9bc1a55bd6f6314a406f0360825c44268738e51e?width=400"
                  alt="Event Decorations"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-2 md:mb-3">
                Event Decorations
              </h3>
              <p className="text-gray-500 text-xs md:text-sm lg:text-base">
                Create the perfect atmosphere with decorations tailored to your
                event theme.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 md:w-40 md:h-40 lg:w-52 lg:h-52 rounded-full overflow-hidden mb-3 md:mb-4">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/423fc4dd1a58a29eb3dd97c2f8cbe39e50ee492b?width=400"
                  alt="Tasty Snacks"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-2 md:mb-3">
                Tasty Snacks & Refreshments
              </h3>
              <p className="text-gray-500 text-xs md:text-sm lg:text-base">
                Delight in a variety of delicious snacks & beverages to
                complement your movie experience.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 md:w-40 md:h-40 lg:w-52 lg:h-52 rounded-full overflow-hidden mb-3 md:mb-4">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/4d417ff8b088cc6f8424cd85ec408db8d2e83891?width=400"
                  alt="Celebration Cakes"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-2 md:mb-3">
                Delicious Celebration Cakes
              </h3>
              <p className="text-gray-500 text-xs md:text-sm lg:text-base">
                Celebrate with specially ordered cakes that fit the occasion and
                satisfy your sweet tooth.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 lg:gap-12 max-w-5xl mx-auto">
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 md:w-40 md:h-40 lg:w-52 lg:h-52 rounded-full overflow-hidden mb-3 md:mb-4">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/96bc7f7933e18dada6c5cd1e45df7bdc921a1471?width=400"
                  alt="Bouquets"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-2 md:mb-3">
                Charming Bouquets and Gifts
              </h3>
              <p className="text-gray-500 text-xs md:text-sm lg:text-base">
                Surprise your guests with beautiful bouquets and thoughtful
                gifts for special moments.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 md:w-40 md:h-40 lg:w-52 lg:h-52 rounded-full overflow-hidden mb-3 md:mb-4">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/02408e393e452e814b12f4b01b597f2fc98688e7?width=400"
                  alt="Fog Entry"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-2 md:mb-3">
                Enchanting Fog Entry Effects
              </h3>
              <p className="text-gray-500 text-xs md:text-sm lg:text-base">
                Add a magical touch to your event with a captivating fog entry
                for a grand experience.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 md:w-40 md:h-40 lg:w-52 lg:h-52 rounded-full overflow-hidden mb-3 md:mb-4">
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/d1a230c853ce0c6778271019e83d02b8651bae76?width=400"
                  alt="Photoshoot"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-2 md:mb-3">
                Memorable Photoshoot Sessions
              </h3>
              <p className="text-gray-500 text-xs md:text-sm lg:text-base">
                Capture lasting memories with a photoshoot, ensuring your
                special day is remembered.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-white py-12 md:py-16 lg:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-8 md:mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-[54px] font-black leading-tight mb-4 md:mb-6">
              <span className="bg-gradient-to-r from-theatre-blue via-theatre-pink to-theatre-yellow-dark bg-clip-text text-transparent">
                Wonderful Feedbacks{" "}
              </span>
              <span className="text-black">from our customers!</span>
            </h2>
            <p className="text-theatre-text-gray text-lg md:text-xl lg:text-[25px] leading-relaxed text-justify">
              We take pride in delivering exceptional experiences tailored to
              your needs. Here's what some of our satisfied clients have to say
              about their time at The Theatre Thrills
            </p>
          </div>
          <div className="space-y-4 md:space-y-6">
            <div className="bg-white border-l-4 md:border-l-8 border-theatre-blue shadow-lg p-4 md:p-6 lg:p-8 flex flex-col sm:flex-row items-start gap-4 md:gap-6">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/1b0fa47c1320849c216a8bdfce607acc0849551b?width=250"
                alt="Mark J"
                className="w-16 h-16 md:w-24 md:h-24 lg:w-32 lg:h-32 rounded-full flex-shrink-0 object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center gap-1 mb-2 md:mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 md:w-5 md:h-5 lg:w-7 lg:h-7 fill-theatre-star text-theatre-star"
                    />
                  ))}
                </div>
                <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-2 md:mb-3">
                  Mark J
                </h3>
                <p className="text-theatre-text-gray text-base md:text-lg lg:text-xl leading-relaxed">
                  The decorations were stunning, and the team went above and
                  beyond to make my birthday celebration perfect!
                </p>
              </div>
            </div>
            <div className="bg-white border-l-4 md:border-l-8 border-gray-400 shadow-lg p-4 md:p-6 lg:p-8 flex flex-col sm:flex-row items-start gap-4 md:gap-6">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/a9515fa35a2d67729baf39c8eb4a690a82359130?width=250"
                alt="Emily R"
                className="w-16 h-16 md:w-24 md:h-24 lg:w-32 lg:h-32 rounded-full flex-shrink-0 object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center gap-1 mb-2 md:mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 md:w-5 md:h-5 lg:w-7 lg:h-7 fill-theatre-star text-theatre-star"
                    />
                  ))}
                </div>
                <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-2 md:mb-3">
                  Emily R
                </h3>
                <p className="text-theatre-text-gray text-base md:text-lg lg:text-xl leading-relaxed">
                  An unforgettable experience! The private screening felt so
                  special, and the service was impeccable.
                </p>
              </div>
            </div>
            <div className="bg-white border-l-4 md:border-l-8 border-gray-400 shadow-lg p-4 md:p-6 lg:p-8 flex flex-col sm:flex-row items-start gap-4 md:gap-6">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/c1a5972e6997fece94312ae90c78707ca1e7031b?width=250"
                alt="Sarah T"
                className="w-16 h-16 md:w-24 md:h-24 lg:w-32 lg:h-32 rounded-full flex-shrink-0 object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center gap-1 mb-2 md:mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 md:w-5 md:h-5 lg:w-7 lg:h-7 fill-theatre-star text-theatre-star"
                    />
                  ))}
                </div>
                <h3 className="text-lg md:text-xl lg:text-2xl font-bold mb-2 md:mb-3">
                  Sarah T
                </h3>
                <p className="text-theatre-text-gray text-base md:text-lg lg:text-xl leading-relaxed">
                  A fantastic venue for our corporate event. The fog entry was a
                  hit, and everyone loved the snacks!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
