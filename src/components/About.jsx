import React from "react";
import { FaStar, FaHeart, FaHandPointer } from "react-icons/fa";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b0b10] to-[#16161f]">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-start pt-24 pb-24 px-6 sm:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhqyFiF-oMr2pKUC_oTnd9SNuOwFntcMtOfnc7ERiT4Bz4CDpWPiZCTwDx3Qz86Zwc2GAnuVmZSPP8irY90o4A0Ls8m3XMq33WgP9QVBqegWZ0s001yq-BiEOxPcR_v4CdHCv8pA3aTtaZs6dnHqY8B8Qckxos_g0u_pSdadXTP33K5nRSVstHzeg9TCrxWgMP-zEKUuhArc3Y9x9E-2NBjAumBVCAH3aWA0KqhV8MudUPIpkDsG0djfEU4Bz_JqoX9AYBWMaLrNk"
            alt="Tiered chocolate cake"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b10] via-[#0b0b10]/40 to-transparent"></div>
        </div>
        <div className="relative z-10 w-full sm:ml-12 md:ml-16 lg:ml-24">
          <div className="max-w-3xl">
            <span className="inline-block text-[#f3d353] uppercase tracking-[0.3em] text-xs mb-6 font-bold">
              Established in Darkness
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[#f3a9b4] tracking-tight mb-8 leading-tight">
              Crafting Sweet <br />
              Legacies
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-[#ceb2b9] font-light leading-relaxed max-w-2xl">
              Born from the quiet focus of a 2:00 AM kitchen, we transform flour
              and moonlight into confectionery masterpieces for the nocturnal
              soul.
            </p>
          </div>
        </div>
      </section>

      {/* The Alchemy Section */}
      <section className="py-24 sm:py-40 px-6 sm:px-8 bg-[#111119]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div className="relative group order-2 md:order-1">
            <div className="aspect-[4/5] rounded-lg overflow-hidden">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaQxTB80DF7UCsAHyznmd7dR1Bibpv_PGeq9BOX3n6gIxacrvLiKv-67YTvvm9JlqhOKkJ2N2GuVVKw8EjzEg9uSmHQj3QaEVZweqdaZb_NkkKSL6EPyGk9qIlGrqvfRmiapJytOWgmFxE8Etg4Bq1ID0Olhmi_4ubSwyJaCcpf9lKdXuilVAz3uegABIGBxalQ4s2gcDYDbm5d4uPlQJowJTVIm9iUwuE5qtGgC3IfVVEmw-IxFtQ8uSEBhslwS3lpvmIK9-J0Fg"
                alt="Pastry chef hands dusting flour"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-2/3 aspect-square rounded-lg overflow-hidden hidden md:block border-8 border-[#111119] group-hover:shadow-lg transition-all">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCb29HtgAZPER2yMF_0ooEIdIfD_JDp6E7zS85EE2nlylWU_-_C3TBdv9CWnkvL1BFLhdCqO_jMEiyOZaASrizrNvRoTyzRGeEn0c-iTuqdyZHAFY0k3H5WlOEB7vkTpWf6U-TrmoPFgTyrtqob-T-aUyzbU5p3S_jdflMKq5YjuZ5mSK8FoYRj1gYKx4NMfG_0EBmJ9-RfvBOu_7F6bZ79vmHrh28bXP41NbI0BL4Rf1W1JtnkLs4lQ-0gJEnwsk3Ts8dElHh3ZfU"
                alt="Butter and chocolate"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="flex flex-col gap-6 sm:gap-8 order-1 md:order-2">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#f4e4e6] tracking-tight">
              The Alchemy of
              <span className="text-[#f3d353] italic font-medium">
                {" "}
                Midnight
              </span>
            </h2>
            <p className="text-base sm:text-lg text-[#ceb2b9] leading-relaxed">
              True indulgence requires more than just ingredients; it requires
              an obsession with the tactile. Every batch begins when the city
              sleeps, allowing our master pâtissiers to hear the subtle changes
              in the fold of a cream or the snap of a glaze.
            </p>
            <p className="text-base sm:text-lg text-[#ceb2b9] leading-relaxed">
              We source our butter from local valleys where the morning dew
              still clings to the clover, and our cocoa from small-batch
              roasters who share our vision of uncompromising depth. This isn't
              just baking—it's an intentional ceremony.
            </p>
            <div className="pt-4">
              <button className="bg-[#f3a9b4] text-[#0b0b10] px-8 sm:px-10 py-4 sm:py-5 rounded-xl font-bold text-xs sm:text-sm uppercase tracking-widest hover:bg-[#f3d353] transition-all duration-300 active:scale-95 shadow-lg hover:shadow-xl">
                Discover Our Process
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Philosophy Section */}
      <section className="py-24 sm:py-40 px-6 sm:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 sm:mb-24">
            <h2 className="text-4xl sm:text-5xl font-bold text-[#f4e4e6] tracking-tight mb-6">
              Our Sacred Intent
            </h2>
            <div className="h-1 w-16 sm:w-20 bg-[#f3d353] mx-auto rounded-full opacity-70"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12">
            {/* Card 1 */}
            <div className="group p-8 sm:p-12 bg-[#111119] border border-[#ceb2b9]/10 rounded-lg flex flex-col items-center text-center transition-all duration-500 hover:border-[#f3a9b4]/40 hover:bg-[#16161f]">
              <div className="w-16 h-16 bg-[#0b0b10] rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform text-[#f3d353]">
                <FaStar size={28} />
              </div>
              <h3 className="text-2xl font-bold text-[#f3a9b4] mb-6">
                Uncompromising Quality
              </h3>
              <p className="text-[#ceb2b9] leading-relaxed">
                We discard perfection if it lacks soul. Every ingredient is
                scrutinized under the light of our exacting standards.
              </p>
            </div>
            {/* Card 2 */}
            <div className="group p-8 sm:p-12 bg-[#111119] border border-[#ceb2b9]/10 rounded-lg flex flex-col items-center text-center transition-all duration-500 hover:border-[#f3a9b4]/40 hover:bg-[#16161f]">
              <div className="w-16 h-16 bg-[#0b0b10] rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform text-[#f3d353]">
                <FaHandPointer size={28} />
              </div>
              <h3 className="text-2xl font-bold text-[#f3a9b4] mb-6">
                Tactile Experience
              </h3>
              <p className="text-[#ceb2b9] leading-relaxed">
                A cake should be felt as much as tasted. From the velvet of the
                frosting to the crunch of the crust, we design for the senses.
              </p>
            </div>
            {/* Card 3 */}
            <div className="group p-8 sm:p-12 bg-[#111119] border border-[#ceb2b9]/10 rounded-lg flex flex-col items-center text-center transition-all duration-500 hover:border-[#f3a9b4]/40 hover:bg-[#16161f]">
              <div className="w-16 h-16 bg-[#0b0b10] rounded-full flex items-center justify-center mb-8 group-hover:scale-110 transition-transform text-[#f3d353]">
                <FaHeart size={28} />
              </div>
              <h3 className="text-2xl font-bold text-[#f3a9b4] mb-6">
                Local Heart
              </h3>
              <p className="text-[#ceb2b9] leading-relaxed">
                Though our inspiration is global, our roots are deeply planted
                in the community that first believed in our midnight whisk.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Evolution (Timeline) */}
      <section className="py-24 sm:py-40 px-6 sm:px-8 bg-[#0b0b10] overflow-hidden">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-[#f4e4e6] text-center mb-16 sm:mb-24 tracking-tight">
            The Evolution
          </h2>
          <div className="relative">
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-[1px] bg-gradient-to-b from-transparent via-[#f3d353]/20 to-transparent"></div>

            <div className="space-y-16 sm:space-y-32">
              {/* Milestone 1 */}
              <div className="relative flex items-center justify-between group">
                <div className="w-full md:w-5/12 pr-6 md:pr-12 md:text-left">
                  <p className="text-[#ceb2b9] mt-4 font-light md:hidden">
                    In a studio apartment with a single vintage oven, our
                    founder perfected the 'Midnight Ganache'.
                  </p>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#f3d353] rounded-full shadow-[0_0_15px_rgba(243,211,83,0.4)] z-10"></div>
                <div className="w-5/12 hidden md:flex md:flex-col md:items-start pl-12 text-left">
                  <span className="text-[#f3d353] font-bold tracking-widest text-sm">
                    2018
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold text-[#f4e4e6] mt-2 uppercase tracking-tight">
                    The First Whisk
                  </h4>
                  <p className="text-[#ceb2b9] mt-4 font-light">
                    In a studio apartment with a single vintage oven, our
                    founder perfected the 'Midnight Ganache'.
                  </p>
                </div>
              </div>

              {/* Milestone 2 */}
              <div className="relative flex items-center justify-between group">
                <div className="w-full md:w-5/12 text-left pr-6 md:pr-12 md:order-1">
                  <span className="text-[#f3d353] font-bold tracking-widest text-sm">
                    2020
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold text-[#f4e4e6] mt-2 uppercase tracking-tight">
                    Flagship Opening
                  </h4>
                  <p className="text-[#ceb2b9] mt-4 font-light">
                    The doors of our first boutique gallery opened in the heart
                    of the city's design district.
                  </p>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#f3d353] rounded-full shadow-[0_0_15px_rgba(243,211,83,0.4)] z-10"></div>
                <div className="w-5/12 hidden md:block md:order-2"></div>
              </div>

              {/* Milestone 3 */}
              <div className="relative flex items-center justify-between group">
                <div className="w-5/12 hidden md:block text-right pr-12"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#f3d353] rounded-full shadow-[0_0_15px_rgba(243,211,83,0.4)] z-10"></div>
                <div className="w-full md:w-5/12 pl-6 md:pl-12">
                  <span className="text-[#f3d353] font-bold tracking-widest text-sm">
                    2023
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold text-[#f4e4e6] mt-2 uppercase tracking-tight">
                    Nationwide Curation
                  </h4>
                  <p className="text-[#ceb2b9] mt-4 font-light">
                    Launching our boutique delivery service, bringing nocturnal
                    indulgence to connoisseurs across the coast.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-40 px-6 sm:px-8">
        <div className="max-w-5xl mx-auto rounded-xl bg-[#111119] overflow-hidden relative border border-[#f3a9b4]/20">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#f3a9b4] blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#f3d353] blur-[120px] rounded-full -translate-x-1/2 translate-y-1/2"></div>
          </div>
          <div className="relative z-10 p-8 sm:p-12 md:p-20 text-center flex flex-col items-center">
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-[#f3a9b4] tracking-tight mb-6">
              Join the Affair
            </h2>
            <p className="text-lg sm:text-xl text-[#ceb2b9] font-light mb-8 sm:mb-12 max-w-xl">
              Subscribe to receive exclusive invitations to private tastings and
              seasonal couture releases.
            </p>
            <form
              className="w-full max-w-md flex flex-col sm:flex-row gap-4"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Your nocturnal email"
                className="flex-grow bg-[#0b0b10] text-[#f4e4e6] px-6 py-4 sm:py-5 rounded-lg border border-[#ceb2b9]/20 focus:border-[#f3d353] focus:outline-none transition-colors placeholder:text-[#ceb2b9]/40"
              />
              <button
                type="submit"
                className="bg-[#f3a9b4] text-[#0b0b10] px-8 py-4 sm:py-5 rounded-lg font-bold text-sm uppercase tracking-widest transition-all hover:bg-[#f3d353] whitespace-nowrap active:scale-95"
              >
                Invite Me
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
