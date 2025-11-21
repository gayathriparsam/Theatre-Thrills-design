import Layout from "@/components/Layout";
import { Star } from "lucide-react";
import { useEffect, useState } from "react";

export default function Index() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const carouselData = [
    {
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/9cb883f5a3b075d83d8b87fdf253f3168c86c121?width=3456",
      event: "Birthday Party!",
    },
    {
      image: "/asset 4.png",
      event: "Farewell!",
    },
    {
      image: "/asset 5.png",
      event: "Business Party!",
    },
  ];

  const experienceHighlights = [
    {
      image: "/asset 15.png",
      title: "Exclusive Event Space",
      description:
        "Whether it's a movie night with friends or a family gathering, enjoy the privacy of your own theatre room. We provide a fully customized setup to ensure an intimate and unforgettable time.",
    },
    {
      image: "/asset 16.png",
      title: "Perfect for All Occasions",
      description:
        "From themed birthday parties to corporate events, we offer personalized packages. With options for decorations, snacks, and entertainment, every detail is customized to fit your vision.",
    },
    {
      image: "/asset 17.png",
      title: "Best Customer Service",
      description:
        "Our team takes care of every detail, ensuring everything runs smoothly for a seamless experience. We focus on delivering a stress-free, enjoyable event tailored to your needs.",
    },
    {
      image: "/asset 18.png",
      title: "Easy Booking Process",
      description:
        "Our online booking system offers a simple and flexible way to schedule your event. Select your preferred date and time, then customize your experience with add-ons like snacks or decorations.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselData.length);
    }, 3500); // Change every 3.5 seconds

    return () => clearInterval(interval);
  }, []);

  const [highlightIndex, setHighlightIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setHighlightIndex((prev) => (prev + 1) % experienceHighlights.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [experienceHighlights.length]);

  const testimonials = [
    {
      name: "Mark J",
      text: "The decorations were stunning, and the team went above and beyond to make my birthday celebration perfect!",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/1b0fa47c1320849c216a8bdfce607acc0849551b?width=250",
      accent: "border-theatre-blue",
    },
    {
      name: "Emily R",
      text: "An unforgettable experience! The private screening felt so special, and the service was impeccable.",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/a9515fa35a2d67729baf39c8eb4a690a82359130?width=250",
      accent: "border-theatre-yellow",
    },
    {
      name: "Sarah T",
      text: "A fantastic venue for our corporate event. The fog entry was a hit, and everyone loved the snacks!",
      image:
        "https://api.builder.io/api/v1/image/assets/TEMP/c1a5972e6997fece94312ae90c78707ca1e7031b?width=250",
      accent: "border-theatre-pink",
    },
  ];

  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

  const activeHighlight = experienceHighlights[highlightIndex];

  return (
    <Layout>
      {/* Hero Section with Carousel */}
      <section className="relative h-[500px] md:h-[700px] lg:h-[954px] overflow-hidden">
        {/* Carousel Images */}
        {carouselData.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <img
              src={slide.image}
              alt={`Theatre background - ${slide.event}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        <div className="absolute inset-0 bg-black/40 z-20" />

        {/* Text Content - Positioned to Left/Bottom Left */}
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-end pb-8 md:pb-12 lg:pb-16 z-30">
          <div className="max-w-4xl">
            <h1 className="text-white text-2xl md:text-4xl lg:text-5xl xl:text-[60px] font-extrabold leading-tight mb-2 md:mb-3">
              Private Theatre
            </h1>
            <div className="mb-4 md:mb-5">
              <h2 className="text-white text-2xl md:text-4xl lg:text-5xl xl:text-[60px] font-extrabold leading-tight flex items-end gap-3 flex-wrap">
                <span className="whitespace-nowrap leading-tight">
                  Spaces for
                </span>
                <span className="relative inline-flex items-end h-[40px] md:h-[55px] lg:h-[65px] xl:h-[80px] overflow-hidden">
                  <span
                    key={currentSlide}
                    className="inline-block animate-slide-up whitespace-nowrap leading-tight"
                  >
                    <span className="bg-gradient-to-r from-theatre-pink to-theatre-yellow bg-clip-text text-transparent">
                      {carouselData[currentSlide].event}
                    </span>
                  </span>
                </span>
              </h2>
            </div>
            <p className="text-white text-base md:text-lg lg:text-xl xl:text-[24px] mb-4 md:mb-6 max-w-3xl leading-relaxed">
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
          <div className="grid lg:grid-cols-2 gap-8 xl:gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div
                className="group relative overflow-hidden shadow-3xl mx-auto w-full max-w-[755px]"
                style={{ aspectRatio: "755 / 601" }}
              >
                <img
                  src="/asset 6.png"
                  alt="Private theatre experience"
                  className="w-full h-full object-cover"
                />
                {/* Sliding panels */}
                <div className="absolute inset-y-0 left-0 w-1/2 overflow-hidden pointer-events-none">
                  <div
                    className="relative h-full w-full bg-no-repeat bg-cover bg-center transition-transform duration-700 ease-out group-hover:-translate-x-full"
                    style={{ backgroundImage: "url('/asset 7.png')" }}
                  />
                </div>
                <div className="absolute inset-y-0 right-0 w-1/2 overflow-hidden pointer-events-none">
                  <div
                    className="h-full w-full bg-no-repeat bg-cover bg-center transition-transform duration-700 ease-out group-hover:translate-x-full"
                    style={{ backgroundImage: "url('/asset 10.png')" }}
                  />
                </div>
                {/* Central circle */}
                <div className="reveal-circle absolute left-1/2 top-1/2 pointer-events-none z-20">
                  <div className="relative w-24 h-24 md:w-32 md:h-32 lg:w-36 lg:h-36 flex items-center justify-center">
                    <img
                      src="/asset 8.png"
                      alt="Circle frame"
                      className="w-full h-full object-contain"
                    />
                    <img
                      src="/asset 9.png"
                      alt="Cinematic celebrations icon"
                      className="absolute inset-0 m-auto w-14 h-14 md:w-20 md:h-20 object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="flex flex-col items-center text-center gap-[11px] mb-4 md:mb-5">
                <span className="text-black text-2xl md:text-3xl lg:text-4xl xl:text-[44px] font-black leading-tight">
                  We make your celebration a
                </span>
                <span className="bg-gradient-to-r from-theatre-blue via-theatre-pink to-theatre-yellow-dark bg-clip-text text-transparent text-2xl md:text-3xl lg:text-4xl xl:text-[44px] font-black leading-tight">
                  Blockbuster!
                </span>
              </div>
              <p className="text-theatre-text-gray text-base md:text-lg lg:text-xl xl:text-[21px] leading-relaxed mb-5 md:mb-6 text-center">
                At The Theatre Thrills, we provide private theatre space for a
                personalized entertainment experience. Whether you're hosting a
                movie night, birthday, or party, we make it unforgettable with
                our state-of-the-art theatres and event customization.
              </p>
              <div className="grid grid-cols-2 gap-5 md:gap-6">
                <div className="flex items-center gap-3">
                  <img
                    src="/asset 11.png"
                    alt="4K cinematic experience"
                    className="w-12 h-12 md:w-14 md:h-14 object-contain flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm md:text-base lg:text-lg leading-snug text-center">
                      4K Cinematic Experience
                    </h3>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <img
                    src="/asset 12.png"
                    alt="Flexible booking options"
                    className="w-12 h-12 md:w-14 md:h-14 object-contain flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm md:text-base lg:text-lg leading-snug text-center">
                      Flexible Booking Options
                    </h3>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <img
                    src="/asset 13.png"
                    alt="Celebrations tailored to you"
                    className="w-12 h-12 md:w-14 md:h-14 object-contain flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm md:text-base lg:text-lg leading-snug text-center">
                      Celebrations Tailored to You
                    </h3>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <img
                    src="/asset 14.png"
                    alt="Exclusive private space"
                    className="w-12 h-12 md:w-14 md:h-14 object-contain flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm md:text-base lg:text-lg leading-snug text-center">
                      Exclusive Private Space
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Highlights */}
      <section className="bg-white py-5 md:py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start justify-center">
            <div className="order-2 lg:order-1 w-full lg:max-w-[653px] lg:min-h-[385px]">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight text-left mb-4">
                <span className="text-black">Choose us for your ultimate </span>
                <span className="bg-gradient-to-r from-[#1A43A8] via-theatre-pink to-theatre-yellow-dark bg-clip-text text-transparent">
                  Private Theatre Experience!
                </span>
              </h2>
              <div className="h-1 w-24 bg-theatre-blue mb-6" />
              <p className="uppercase tracking-[0.3em] text-xs md:text-sm text-theatre-text-gray mb-3">
                WHY GUESTS LOVE US
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-theatre-blue mb-3 transition-all duration-300">
                {activeHighlight.title}
              </h3>
              <p className="text-theatre-text-gray text-base md:text-lg leading-relaxed">
                {activeHighlight.description}
              </p>
            </div>
            <div className="order-1 lg:order-2 w-full lg:max-w-[653px] lg:min-h-[685px]">
              <div className="grid grid-cols-2 gap-3 md:gap-4 lg:gap-5 h-full">
                {experienceHighlights.map((item, index) => {
                  const isActive = index === highlightIndex;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setHighlightIndex(index)}
                      className={`relative rounded-xl overflow-hidden border ${
                        isActive
                          ? "border-theatre-pink scale-[1.02]"
                          : "border-transparent opacity-70"
                      } transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-theatre-pink`}
                      style={{ aspectRatio: "322 / 186" }}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className={`w-full h-full object-cover transition-all duration-500 ${
                          isActive ? "grayscale-0" : "grayscale"
                        }`}
                      />
                      <div
                        className={`absolute inset-0 bg-black/50 transition-opacity duration-500 ${
                          isActive ? "opacity-0" : "opacity-60"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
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
          <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-16 items-start">
            <div className="max-w-[520px]">
              <p className="uppercase tracking-[0.4em] text-xs md:text-sm text-theatre-text-gray mb-3">
                CUSTOMER LOVE
              </p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight mb-4 md:mb-6">
                <span className="bg-gradient-to-r from-theatre-blue via-theatre-pink to-theatre-yellow-dark bg-clip-text text-transparent">
                  Wonderful Feedbacks{" "}
                </span>
                <span className="text-black">from our customers!</span>
              </h2>
              <p className="text-theatre-text-gray text-base md:text-lg lg:text-xl leading-relaxed">
                We take pride in delivering exceptional experiences tailored to
                your needs. Here's what some of our satisfied clients have to
                say about their time at The Theatre Thrills.
              </p>
            </div>
            <div className="relative h-[480px] md:h-[520px] overflow-hidden">
              {Array.from({ length: 3 }).map((_, idx) => {
                const item =
                  testimonials[(testimonialIndex + idx) % testimonials.length];
                const topPositions = [0, 160, 320];
                const translate = [-10, 0, 10];
                const opacities = [0.4, 1, 0.4];
                const widths = ["85%", "100%", "85%"];
                return (
                  <div
                    key={`${item.name}-${idx}`}
                    className={`absolute flex flex-col md:flex-row items-center gap-4 md:gap-6 p-4 md:p-6 transition-all duration-1000 border ${
                      idx === 1
                        ? "bg-white border-2 border-theatre-blue"
                        : "bg-gray-50 border border-gray-300"
                    }`}
                    style={{
                      top: `${topPositions[idx]}px`,
                      width: widths[idx],
                      left: "50%",
                      transform: `translate(-50%, ${translate[idx]}px)`,
                      opacity: opacities[idx],
                      zIndex: 30 - idx * 5,
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover"
                    />
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="text-lg md:text-xl font-semibold">
                          {item.name}
                        </h3>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className="w-4 h-4 fill-theatre-star text-theatre-star"
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-theatre-text-gray text-sm md:text-base leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
