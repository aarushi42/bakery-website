import React from "react";
import {
  FaArrowRight,
  FaLock,
  FaPlus,
  FaShoppingBag,
  FaStar,
  FaTrash,
  FaTruck,
} from "react-icons/fa";

const cartItems = [
  {
    title: "Midnight Velvet Ganache",
    price: "$84.00",
    quantity: 1,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBjoPqQLSOXvOa6N7MVY4eRZSHUJKe130bFioUM439pbQeg-RINj1O5xK0teotzPglkyYoQIk9tJdOOLgrEGaaJ7TWthfLw8pGNozFIQ-dRJTQRmQvxNOIFQ4wr4q3YTEnymnP_e1lB-TkgTyOhAM7AFaf0wg3JaTiKO8TRaWiWbM-brcvvEH2m_cto0NpfKR3Ch-OMHQvWUqyNpzCEwbDjngVuNfiFIe2Z0bCTtPIeJcov58-df09oT3iR0Y0aiBWEOCZpU69PJVs",
    tags: ["Dark Chocolate", "Signature"],
    description:
      "6-inch artisan cake layered with 70% dark cocoa and smoked sea salt caramel.",
  },
  {
    title: "Rosewater & Lycée Box",
    price: "$42.00",
    quantity: 2,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC57pAx5l-q3ICJ36sFCZKjOYyex45Po6bzT4WIMjGchQprtdiVyV-ghqiVwnE2-3XK4FdjOgXx17xdrOy2XLvqQIuSk3ZlmaIiJbEUAXqrnVTFL-Dzs02VxBM2TZpWGNh6P9WVSGx4paFMCjr2WLRe11ef57NHjl91SClaovBJFtoo5Rp-fXjBURUoBOSBiF5s5IhBRQA4yPuu9uisdqT_SUWxqgqRW_GHzaAe89E6k6dUdEusvvjxZy__s9G8YN-9tVhO-rU749U",
    tags: ["Botanical"],
    description:
      "Assorted dozen of hand-painted macarons infused with organic Persian rosewater.",
  },
];

export default function CartPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b0b10] to-[#16161f] text-[#f4e4e6]">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-36">
        <section className="mb-12">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#f4e4e6] mb-2">
            Your Selection
          </h1>
          <p className="text-sm sm:text-lg text-[#ceb2b9] font-light">
            Curating your nocturnal indulgences.
          </p>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8 space-y-6 sm:space-y-8">
            {cartItems.map((item) => (
              <article
                key={item.title}
                className="group relative bg-[#111119] border border-[#ceb2b9]/10 rounded-2xl overflow-hidden flex flex-col md:flex-row items-center p-5 sm:p-6 gap-6 sm:gap-8 hover:bg-[#16161f] transition-colors duration-300 shadow-xl shadow-black/20"
              >
                <div className="w-full md:w-48 h-48 rounded-2xl overflow-hidden flex-shrink-0 bg-[#0b0b10]">
                  <img
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={item.image}
                  />
                </div>

                <div className="flex-grow flex flex-col md:flex-row justify-between gap-6 w-full">
                  <div>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {item.tags.map((tag, index) => (
                        <span
                          key={tag}
                          className={`px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-full ${
                            index === 0
                              ? "bg-[#5b403c] text-[#d1ada7]"
                              : "bg-[#cba72f] text-[#241a00]"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h2 className="text-2xl font-bold text-[#f4e4e6] mb-2 leading-tight">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[#ceb2b9] max-w-xl leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-col items-start md:items-end justify-between gap-4">
                    <span className="text-xl font-bold text-[#f3d353] tracking-tight">
                      {item.price}
                    </span>
                    <div className="flex items-center bg-[#0b0b10] rounded-full p-1 border border-[#564241]/20">
                      <button className="w-10 h-10 flex items-center justify-center text-[#ceb2b9] hover:text-[#f3a9b4] transition-colors">
                        <FaPlus className="rotate-45" />
                      </button>
                      <span className="w-8 text-center font-bold text-[#f4e4e6]">
                        {item.quantity}
                      </span>
                      <button className="w-10 h-10 flex items-center justify-center text-[#ceb2b9] hover:text-[#f3a9b4] transition-colors">
                        <FaPlus />
                      </button>
                    </div>
                  </div>
                </div>

                <button className="absolute top-4 right-4 md:static md:self-start text-[#ceb2b9] hover:text-[#ffb4ab] transition-colors p-2">
                  <FaTrash />
                </button>
              </article>
            ))}

            <div className="bg-[#0b0b10] border border-[#564241]/20 rounded-2xl p-6 sm:p-8">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-[#f3d353] mb-4">
                Add a personal touch
              </h3>
              <textarea
                className="w-full min-h-[110px] bg-[#1c1b1b] border border-[#564241]/30 rounded-lg p-4 text-[#f4e4e6] placeholder:text-[#ceb2b9]/40 focus:outline-none focus:border-[#f3a9b4] transition-colors"
                placeholder="Write a message for the recipient..."
              />
            </div>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="relative overflow-hidden rounded-2xl bg-[#111119] border border-[#ceb2b9]/10 p-6 sm:p-8 shadow-2xl shadow-black/40">
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#f3a9b4]/10 blur-[60px] rounded-full"></div>

              <h3 className="text-xl font-bold text-[#f4e4e6] mb-8">
                Order Summary
              </h3>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-[#ceb2b9]">
                  <span className="font-light">Subtotal</span>
                  <span className="font-medium">$168.00</span>
                </div>
                <div className="flex justify-between text-[#ceb2b9]">
                  <span className="font-light">Artisanal Packaging</span>
                  <span className="font-medium">$12.00</span>
                </div>
                <div className="flex justify-between text-[#ceb2b9]">
                  <span className="font-light">Standard Courier</span>
                  <span className="font-medium">Calculated at checkout</span>
                </div>
              </div>

              <div className="pt-6 border-t border-[#564241]/20 flex justify-between items-end mb-8">
                <div>
                  <span className="block text-xs font-bold uppercase tracking-widest text-[#ceb2b9]">
                    Estimated Total
                  </span>
                  <p className="text-3xl font-extrabold text-[#f4e4e6] tracking-tight">
                    $180.00
                  </p>
                </div>
              </div>

              <button className="w-full h-16 rounded-xl bg-[#f3a9b4] text-[#0b0b10] font-bold uppercase tracking-widest hover:bg-[#f3d353] active:scale-95 transition-all duration-300 shadow-lg shadow-[#e57373]/20 flex items-center justify-center gap-3">
                Proceed to Checkout
                <FaArrowRight />
              </button>

              <div className="mt-8 flex flex-col gap-4">
                <div className="flex items-center gap-3 text-[#ceb2b9]/70 text-xs">
                  <FaLock className="text-sm" />
                  Secure encrypted checkout
                </div>
                <div className="flex items-center gap-3 text-[#ceb2b9]/70 text-xs">
                  <FaShoppingBag className="text-sm" />
                  Chilled delivery guaranteed
                </div>
              </div>
            </div>

            <div className="mt-6 bg-[#111119] border border-[#cba72f]/10 rounded-2xl p-6 flex items-center gap-4">
              <FaStar className="text-[#f3d353] shrink-0" />
              <p className="text-sm text-[#ceb2b9] leading-relaxed">
                Spend <span className="text-[#f3d353] font-bold">$20.00</span>{" "}
                more to unlock
                <span className="text-[#f4e4e6] font-bold italic">
                  {" "}
                  Midnight Membership
                </span>
                rewards.
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
