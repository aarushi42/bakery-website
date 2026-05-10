import React, { useState } from "react";
import {
  FaCamera,
  FaChevronLeft,
  FaChevronRight,
  FaClock,
  FaEnvelope,
  FaLeaf,
  FaPaintBrush,
  FaShareAlt,
  FaStar,
} from "react-icons/fa";

const featuredCards = [
  {
    title: "Salted Embers",
    tag: "New Release",
    tagClass: "bg-[#2a2328] text-[#f3a9b4]",
    price: "$12.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDigiGdX35hDSRZlrfD9cYHLv10AeDJwTejz2gG56qTbfJAEnrz_XciN85RW94vxS44IjvHd2iR7tJ9cF-edGxtPtbPLD2rTXKI237mMRwcr6aEew9TrLrriwYFdwGctWPOutX9lBq4leJCyr01GT3BAkiK1VTV5qC4BIhf6v4pFT3ogg-dFIQnjzTLsJSgponu30NLc1ZfvoGFs3kmXwKA__3itb-lZiM-_t54NXxaIs_QmtDNrt-i59W_K-JEjSyfB3RZ_VcOK2E",
  },
  {
    title: "Ganache Moon",
    tag: "Limited Edition",
    tagClass: "bg-[#f3a9b4]/20 text-[#f3a9b4]",
    price: "$18.00",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDks-e_tKCAqeNDial2azdX6oHXFuO1v-6nDY3tyCOsKILNkqYgBhM55uJUWiNuldfCbYIMvWKryevnLc-pS1rbmuumo4iksJBwGzTXGOI4kp3gbhiR9BJm72nYk1q3PpheROmGK_Pa7qjSO6J6YIjxUFRu2KWVBsQIDUIXSJgVi0kdjjzFNIjOK5IRFoRXF5aDqK7mFuv6hniZH2zeKfmYoXWD3AcSkmcRX30fkEVyOiN_FINQ57lsbibrTKqtMPhZH53nLdOz5SQ",
  },
];

const testimonials = [
  {
    quote:
      "The dark chocolate and sea salt tart is a revelation. I've never tasted anything so decadent and sophisticated.",
    initials: "EJ",
    name: "Eleanor James",
    role: "Food Critic",
  },
  {
    quote:
      "Perfect for late-night gatherings. Their Obsidian cake was the centerpiece of our gala and everyone is still talking about it.",
    initials: "MS",
    name: "Marcus Sterling",
    role: "Events Director",
  },
  {
    quote:
      "Unrivaled textures and flavors. It is not just a bakery, it is a sensory experience that feels incredibly exclusive.",
    initials: "LW",
    name: "Lydia Wong",
    role: "Pastry Enthusiast",
  },
];

function StarRow() {
  return (
    <div className="mb-6 flex items-center gap-1 text-[#f3d353]">
      {Array.from({ length: 5 }).map((_, i) => (
        <FaStar key={i} className="h-5 w-5" aria-hidden="true" />
      ))}
    </div>
  );
}

function CircleIcon({ type }) {
  if (type === "timer")
    return <FaClock className="h-5 w-5" aria-hidden="true" />;
  if (type === "leaf") return <FaLeaf className="h-5 w-5" aria-hidden="true" />;
  return <FaPaintBrush className="h-5 w-5" aria-hidden="true" />;
}

export default function HomePage() {
  const [reviewIndex, setReviewIndex] = useState(0);
  const activeReview = testimonials[reviewIndex];

  const showPreviousReview = () => {
    setReviewIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const showNextReview = () => {
    setReviewIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="min-h-screen bg-[#0b0b10] text-[#f4e4e6]">
      <main>
        <section
          id="home"
          className="relative flex min-h-screen items-center overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA22Ya7PKjdul4L91staot7DGrvIP4f83mblSwu0uYY-R7SLwhFtnkonB-vNofg5PboowIJamnfj9AYVULy1NWbzGIqwwlbMI9gfhbMB2mUcEPgmM56JIyVOD5r_1fjriz5yuUUaDzxZ0enoA628SCyaC15cZj3TadyCelDTnBla2i76nDTBQQtyxrHmTZXMfXsmAszdxjqYAvQGLhsWdVyZz6RXBWxoQN1UMvBE-F8nQX4i74hT0xiFFxZlvlGWeJTQcaSnegbl4A"
              alt="Dramatic close-up of a multi-tiered dark chocolate cake"
              className="h-full w-full object-cover brightness-[0.3]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0b0b10] via-[#0b0b10]/70 to-transparent" />
          </div>

          <div className="relative z-10 w-full max-w-7xl px-6 pb-16 pt-8 sm:px-10 sm:pt-10 lg:pl-20 lg:pr-16 xl:pl-24">
            <span className="mb-6 inline-block rounded-full bg-[#2a2328] px-4 py-1 text-xs uppercase tracking-[0.2em] text-[#ceb2b9]">
              Nocturnal Indulgence
            </span>

            <h1 className="mb-8 max-w-4xl text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-6xl lg:text-8xl">
              Where the <span className="text-[#f3a9b4]">Midnight</span>
              <br />
              Met the <span className="text-[#f3d353]">Baker</span>
            </h1>

            <p className="mb-10 max-w-2xl text-base leading-relaxed text-[#ceb2b9] sm:text-lg lg:text-xl">
              Artisanal confectionery crafted for the quiet hours. Experience
              the deep, velvety textures of our signature midnight collection.
            </p>

            <div className="flex flex-wrap gap-4 sm:gap-6">
              <button className="rounded-xl bg-[#f3a9b4] px-7 py-3 text-sm font-semibold text-[#2a1419] transition hover:shadow-[0_0_20px_rgba(243,169,180,0.35)] sm:px-10 sm:py-5 sm:text-lg">
                Explore the Gallery
              </button>
              <button className="rounded-xl bg-white/10 px-7 py-3 text-sm font-semibold text-[#f4e4e6] transition hover:bg-white/15 sm:px-10 sm:py-5 sm:text-lg">
                Our Secret Process
              </button>
            </div>
          </div>
        </section>

        <section
          id="products"
          className="bg-[#0b0b10] px-6 py-20 sm:px-10 lg:px-16 lg:py-28"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                  The Midnight Gallery
                </h2>
                <p className="text-[#ceb2b9] sm:text-lg">
                  Curated selections from our Master Patissier
                </p>
              </div>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#f3d353] sm:text-sm"
              >
                View All Collections
                <span aria-hidden="true">&gt;</span>
              </a>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
              <article className="group relative h-[420px] overflow-hidden rounded-3xl bg-[#16161f] md:col-span-2 md:row-span-2 md:h-[600px]">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCsguMNiTHyN0eUcInyyk6jtPP5JmA52vBnO5PPjUfpSxKPWdkczkseILm5tmbQIBdKf2xuPRYgSJYKOQr-x07TElecouZMrP2qjsB5d-Ibaf7t_qk-49zwp_DNTsRHHhVyqlokoYpLyPqRLDhS2heBcUpK5eYfVite_xtwIGV_L5zpdvjkPaxpwNGfMYNE1F7w40yy65-98XG2ZzSpUhoMEEBFTLUq2Y4--3sMh7WwUWjhCkU9cvNhwIznc_PWEjQChoiigo0RLos"
                  alt="Artisanal chocolate cupcakes"
                  className="h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b10] to-transparent opacity-85" />
                <div className="absolute bottom-0 left-0 p-6 sm:p-10 lg:p-12">
                  <span className="mb-4 inline-block rounded-full bg-[#f3d353] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#3e3000]">
                    Signature Selection
                  </span>
                  <h3 className="mb-3 text-3xl font-bold sm:text-4xl">
                    The Obsidian Velvet
                  </h3>
                  <p className="mb-6 max-w-md text-[#ceb2b9]">
                    70% dark cocoa infused with sea salt and Madagascar vanilla.
                  </p>
                  <button className="border-b border-[#f3a9b4]/30 pb-1 font-semibold text-[#f3a9b4]">
                    Order Piece
                  </button>
                </div>
              </article>

              {featuredCards.map((card) => (
                <article
                  key={card.title}
                  className="group relative h-[284px] overflow-hidden rounded-3xl bg-[#16161f]"
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover opacity-60 transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b10]/90 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                    <h3 className="mb-3 text-2xl font-bold">{card.title}</h3>
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${card.tagClass}`}
                      >
                        {card.tag}
                      </span>
                      <span className="font-bold text-[#f3d353]">
                        {card.price}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="about"
          className="overflow-hidden bg-[#111119] px-6 py-20 sm:px-10 lg:px-16 lg:py-28"
        >
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-14 lg:flex-row lg:gap-20">
            <div className="relative w-full lg:w-1/2">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-3xl">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbbuJP8qylM5Y5HUGMR83rYc852ZOF1nIZ6TRrFpIt5nuesIZ_0dfevaSyx4bvsMNAtDXubY3J59oYrKFF_Ygus-9siRcCaRafCM9aQTEILtEOiumwylNdmP9HlXwtjgwLRXReuZ6fB8HzTx5424cY1xdnI_4hdmPj6E-OkGbvK29MCXhF39PHsLcs4JLa9r5sfPRGka4o8zAV-cbWKmWS9BM5aN0Xe8lqO9ZxVZTYaJJxfCuY6QnQVU98aT9r9o_39wdfEPS4Wg8"
                  alt="Baker dusting flour"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="absolute -bottom-8 -right-8 hidden h-48 w-48 overflow-hidden rounded-3xl border-8 border-[#111119] lg:block">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYfEpXsgN9VV07mQ9FbhJ-VC0aBSFQFIC9xALs9MVBgITJbCSSJfW392q0ZiPxsRsTaFXm-TB5NgELZ-86BZ8Cbrh-WCaAJsKmsykclerCX-MRtQfkiZ5-aZoYEjJQPQ8aT-rxti5H2Z7JqUm97RIz8hXRWjxRVEtabg2qKc9WetRWY2R_MhT50tNi1N9LkVUTWR95pYJ6CZnRWz267mQIg1e3cMCkI9bxuxtlgCjYsFhuWYAFRtJ8hEzGDA_qcCs5FpaSOzRsaIg"
                  alt="Chocolate being tempered"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="w-full lg:w-1/2">
              <h2 className="mb-8 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                The Art of
                <br />
                <span className="text-[#f3a9b4]">Slow Baking</span>
              </h2>

              <div className="space-y-8 sm:space-y-10">
                <div className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f3d353]/20 text-[#f3d353]">
                    <CircleIcon type="timer" />
                  </div>
                  <div>
                    <h4 className="mb-2 text-xl font-bold">24-Hour Proofing</h4>
                    <p className="leading-relaxed text-[#ceb2b9]">
                      Our dough rests through the night to develop a complexity
                      of flavor that cannot be rushed.
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f3a9b4]/20 text-[#f3a9b4]">
                    <CircleIcon type="leaf" />
                  </div>
                  <div>
                    <h4 className="mb-2 text-xl font-bold">
                      Single-Origin Cacao
                    </h4>
                    <p className="leading-relaxed text-[#ceb2b9]">
                      We source exclusively from sustainable farms in the
                      Peruvian highlands for a distinct floral profile.
                    </p>
                  </div>
                </div>

                <div className="flex gap-5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#2a2328] text-[#f4e4e6]">
                    <CircleIcon type="brush" />
                  </div>
                  <div>
                    <h4 className="mb-2 text-xl font-bold">
                      Hand-Painted Details
                    </h4>
                    <p className="leading-relaxed text-[#ceb2b9]">
                      Every piece is finished with edible gold dust and
                      botanical pigments applied by hand.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="review"
          className="bg-[#0b0b10] px-6 py-20 sm:px-10 lg:px-16 lg:py-28"
        >
          <div className="mx-auto mb-14 max-w-4xl text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Whispers of Delight
            </h2>
            <p className="text-[#ceb2b9]">
              What our fellow nocturnal indulgents have to say.
            </p>
          </div>

          <div className="mx-auto max-w-3xl">
            <article className="rounded-3xl bg-[#181821] p-8 lg:p-10">
              <StarRow />
              <p className="mb-8 text-lg italic leading-relaxed text-[#ceb2b9]">
                "{activeReview.quote}"
              </p>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 font-bold text-[#f3a9b4]">
                  {activeReview.initials}
                </div>
                <div>
                  <p className="font-bold">{activeReview.name}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#ceb2b9]">
                    {activeReview.role}
                  </p>
                </div>
              </div>
            </article>

            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                onClick={showPreviousReview}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#f4e4e6] transition hover:border-[#f3a9b4] hover:text-[#f3a9b4]"
                aria-label="Previous review"
              >
                <FaChevronLeft className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-2">
                {testimonials.map((item, index) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setReviewIndex(index)}
                    className={`h-2.5 rounded-full transition-all ${
                      index === reviewIndex
                        ? "w-7 bg-[#f3a9b4]"
                        : "w-2.5 bg-white/30"
                    }`}
                    aria-label={`Show review ${index + 1}`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={showNextReview}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#f4e4e6] transition hover:border-[#f3a9b4] hover:text-[#f3a9b4]"
                aria-label="Next review"
              >
                <FaChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="relative overflow-hidden px-6 py-16 sm:px-10 lg:px-16 lg:py-24"
        >
          <div className="absolute inset-0 bg-[#f3a9b4]/10" />

          <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-10 overflow-hidden rounded-3xl bg-[#14141c] p-8 md:flex-row md:p-14 lg:p-20">
            <div className="absolute right-0 top-0 hidden h-full w-1/2 opacity-10 md:block">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfixraYlKyOXYPSiWxUEIyV18_4uNF8zkwvOuidbBjY7Ujb6ABzq7jM-XN1E5LSHgk904iOAcFSeKhcZJyBM35H6yjE37-8ynBcdoLQENEdnt2HM12pxKhg8nFPdWSxWqP7JbA0-ooRQjfUcoEKxNJlwug9fkg6oxFa-5iLtbSctEDdeg_tpEJKUVAjpC65BfezZq1TWymC3p7-TaKKkCGJDb51vP2Sk9ay8STuiyE0qEmn_9GzEvxDUlfynYullfr-9W-bdRLZxM"
                alt="Abstract swirl background"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="relative max-w-xl">
              <h2 className="mb-5 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Join the Midnight
                <br />
                Confection Circle
              </h2>
              <p className="mb-7 text-base text-[#ceb2b9] sm:text-lg">
                Receive early access to limited seasonal releases and secret
                menu items reserved for our exclusive subscribers.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
                <input
                  type="email"
                  placeholder="Your nocturnal email"
                  className="w-full rounded-md border border-white/10 bg-[#0b0b10] px-5 py-3 text-[#f4e4e6] placeholder:text-[#8f7479] focus:border-[#f3d353]/40 focus:outline-none"
                />
                <button className="rounded-md bg-[#f3d353] px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-[#3e3000] transition hover:bg-[#e5c44f]">
                  Subscribe
                </button>
              </div>
            </div>

            <div className="relative text-center md:text-right">
              <div className="text-6xl font-black leading-none text-[#f3a9b4]/20 sm:text-7xl lg:text-8xl">
                20%
              </div>
              <p className="-mt-2 text-xs font-bold uppercase tracking-[0.35em] text-[#f3a9b4] sm:text-sm">
                Initial Indulgence
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
