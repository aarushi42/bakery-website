import React from "react";
import {
  FaCar,
  FaClock,
  FaEdit,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b0b10] to-[#16161f] text-[#f4e4e6] overflow-x-hidden">
      <main className="pt-24 pb-28 sm:pb-32">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16 sm:mb-20 text-center md:text-left">
          <div className="inline-block mb-4 px-4 py-1 rounded-full bg-[#5b403c]/30 border border-[#564241]/30">
            <span className="text-[#f3d353] text-xs uppercase tracking-[0.2em]">
              Crafting Connections
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight leading-tight mb-6">
            Let&apos;s bake something
            <br />
            <span className="text-[#f3a9b4] italic font-light">
              extraordinary
            </span>
          </h1>

          <p className="text-[#ceb2b9] max-w-2xl text-base sm:text-lg font-light leading-relaxed">
            Whether it&apos;s a midnight craving or a grand celebration, our
            studio is ready to bring your sweetest visions to life. Reach out to
            the artisans.
          </p>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-7 bg-[#111119] p-6 sm:p-8 lg:p-12 rounded-2xl shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#f3a9b4]/10 rounded-full -mr-32 -mt-32 blur-3xl" />

            <h2 className="text-2xl font-semibold mb-8 flex items-center gap-3">
              <FaEdit className="text-[#f3d353]" />
              Inquiry Form
            </h2>

            <form
              className="space-y-6 relative z-10"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.1em] text-[#ceb2b9] ml-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Julianne Vane"
                    className="w-full bg-[#0b0b10] rounded-lg px-4 py-4 text-[#f4e4e6] placeholder:text-[#393939] border border-[#564241]/20 focus:border-[#f3d353]/40 focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-[0.1em] text-[#ceb2b9] ml-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="julianne@example.com"
                    className="w-full bg-[#0b0b10] rounded-lg px-4 py-4 text-[#f4e4e6] placeholder:text-[#393939] border border-[#564241]/20 focus:border-[#f3d353]/40 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.1em] text-[#ceb2b9] ml-2">
                  Subject
                </label>
                <select className="w-full bg-[#0b0b10] rounded-lg px-4 py-4 text-[#f4e4e6] border border-[#564241]/20 focus:border-[#f3d353]/40 focus:outline-none transition-colors">
                  <option>Custom Celebration Cake</option>
                  <option>Midnight Delivery Inquiry</option>
                  <option>Corporate Gifting</option>
                  <option>Studio Visit Request</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-[0.1em] text-[#ceb2b9] ml-2">
                  Your Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Describe the masterpiece you envision..."
                  className="w-full bg-[#0b0b10] rounded-lg px-4 py-4 text-[#f4e4e6] placeholder:text-[#393939] border border-[#564241]/20 focus:border-[#f3d353]/40 focus:outline-none transition-colors resize-none"
                />
              </div>

              <button className="w-full md:w-auto px-12 py-4 bg-[#f3a9b4] text-[#0b0b10] font-bold rounded-xl uppercase tracking-widest hover:bg-[#f3d353] transition-colors active:scale-95">
                Send Message
              </button>
            </form>
          </div>

          <div className="md:col-span-5 space-y-8">
            <div className="rounded-2xl overflow-hidden h-64 shadow-xl">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhaSsRKBTXHOekxBzCck4i8dpK1rm0t23gsyn95ZxQo0ZoAAH0wgrbbumbmUiTn-h0N9gaCNiH6D6Q5JF_1peGstuchFoN3ep36J4wurnCZtMas7RZ08FzlSseV_3EXCmHJ4H1WU_qCQC-zp-9l8zFp0Sy3-nmp2J8jDWt8pS3LJ751e8Dx_Lp0BCCHxvATedD0fn85NqILAxM6Ru-KB5rCKu2TAAQ1Hz-she6XMXKAF7Ovq0zE9SUpXKcZxr_W5ZZL-hZhrzEodk"
                alt="Studio cake"
                className="w-full h-full object-cover grayscale-[0.2] hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="bg-[#20201f] p-6 sm:p-8 rounded-2xl space-y-8 border border-[#564241]/20">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#5b403c] rounded-full text-[#e3beb8]">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#f3d353] mb-1">
                    The Studio
                  </h3>
                  <p className="text-lg font-medium">124 Artisanal Way</p>
                  <p className="text-[#ceb2b9] text-sm">
                    Confectionery District, NY 10012
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#5b403c] rounded-full text-[#e3beb8]">
                  <FaEnvelope />
                </div>
                <div>
                  <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#f3d353] mb-1">
                    Direct Line
                  </h3>
                  <p className="text-lg font-medium">
                    hello@frostingaffair.com
                  </p>
                  <p className="text-[#ceb2b9] text-sm">
                    Typical response within 4 hours
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-[#5b403c] rounded-full text-[#e3beb8]">
                  <FaClock />
                </div>
                <div>
                  <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#f3d353] mb-1">
                    Studio Hours
                  </h3>
                  <div className="grid grid-cols-2 gap-x-4 text-sm mt-1">
                    <span className="text-[#ceb2b9]">Mon - Fri</span>
                    <span className="text-[#f4e4e6] font-semibold">
                      10:00 - 22:00
                    </span>
                    <span className="text-[#ceb2b9]">Sat - Sun</span>
                    <span className="text-[#f4e4e6] font-semibold">
                      14:00 - 02:00
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#cba72f]/10 border border-[#cba72f]/20 p-6 rounded-2xl flex items-center gap-5">
              <div className="text-[#f3d353] text-2xl">
                <FaCar />
              </div>
              <div>
                <h3 className="font-bold text-[#f4e4e6]">
                  Complimentary Valet
                </h3>
                <p className="text-xs text-[#ceb2b9]/80">
                  Premium curbside service for all collection orders and studio
                  consultations.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20">
          <div className="relative h-[360px] sm:h-[400px] rounded-2xl overflow-hidden bg-[#0b0b10] border border-[#564241]/20">
            <div className="absolute inset-0 grayscale opacity-40 mix-blend-luminosity">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGxl7BSQqR-g4YntUSHoyddc2c8B4S9Aqbr0nwZLUON4cx_2aOz-j8cjr1kCsb29o0TDRb4WEeGzoYK10obEaMfEjvJ9Ya-AiKq8zdn04vAiyVs--VkE9RhP7Gc_CA3soh3IO0LpZvXFDcUj5XvZZIqgd-Vy4fWwswW6Rv3_EK7_IN7cXUbVafUldSMz08Vq8d-ST0ZXdto8zrIzwNCr5QtPROuYou4PBpCO6Vh-dZGK3vkV8yH_iEeXZSjoXinNPlwRNwVoTvO2k"
                alt="Map"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b10] to-transparent" />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative">
                <div className="absolute -inset-8 bg-[#f3a9b4]/20 rounded-full blur-2xl animate-pulse" />
                <div className="relative bg-[#f3a9b4] p-4 rounded-full text-[#0b0b10] shadow-2xl">
                  <FaMapMarkerAlt />
                </div>
              </div>
            </div>

            <div className="absolute bottom-6 sm:bottom-8 left-4 sm:left-8 bg-[#2a2a2a]/90 backdrop-blur-md p-4 sm:p-6 rounded-2xl max-w-xs shadow-2xl border border-[#564241]/20">
              <p className="text-xs uppercase tracking-widest text-[#f3d353] mb-2">
                Find Us
              </p>
              <p className="text-sm font-light leading-relaxed text-[#f4e4e6]">
                Located in the heart of the historic Patisserie Row, just steps
                away from the Grand Plaza.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
