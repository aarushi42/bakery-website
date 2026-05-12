import React from "react";
import {
  FaFilter,
  FaHeart,
  FaInstagram,
  FaSearch,
  FaShoppingBag,
  FaTwitter,
  FaUser,
} from "react-icons/fa";

const filters = [
  "All Collections",
  "Midnight Dark",
  "Velvet Roses",
  "Golden Hour",
  "Signature Ganache",
];

const products = [
  {
    title: "Nocturnal Noir",
    price: "$120",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCHvz6z7_5DvVyBdka_Q0LP4v0S-vaA7jUMTyuFtjbHfkPcePVCkP5oi_GTLwkfZS40n2SI2rpwGoRUvbeXoQYWmgVJOqV8eBVlmh_k5CrLsfBDkdTTkGUwMBesI_oebsQ1UXYIClNyMCfoYoR0YXZ3CH1BgQIsS2hT_a09FsGSAo7jvNZp9xJjfpfuBcSRZ6RJQjfoZw5FDc8pM6_PZWpE-uNkh4bkESOTVWy8A0rvfLGbu5GIdkBEu-ukqfPZefm54cd90WEquQg",
    description:
      "70% dark Belgian cocoa with sea salt and edible gold leaf ornamentation.",
    tags: ["Dark Chocolate", "Gold Leaf"],
  },
  {
    title: "Muted Rose Velvet",
    price: "$95",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBHfu1QOZyutuIi7RINm2ENFe0iTuzVL1ukEDfRrx_MDSaguBa7ySRH--7N-8XH7adIUDpRaDhkYRCRAoIPvqPUtJYTptMCuZpquAHpD4zaeQ_USJM_rYZCRJ9tnDcJ2wVtIE4LkczOtR6xPLAxNaAbsnITvn8v0sB_7xWk0Uaw8KjzYnWVJyk9n1L7CAVwiIPbmMZscPafGz283GHQb6EjzconZgnPftqtQDEuIiYP6lUUJ9fnV62COd1LXpaunUHUBZYg3U9f5sA",
    description:
      "Subtle rosewater infused sponge with a cloud-like mascarpone frosting.",
    tags: ["Velvet Sponge", "Mascarpone"],
  },
  {
    title: "Amber Ganache",
    price: "$110",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBzhPbrRuGzejEBgYTDpWu8MCvtpXLF6JTlfnZ0FRaEtnYihTBJRjfL76g2tDjI0aWrQsxm7c8J0P87w77antSxHheUsOT1s86MfemymaXycE1fMyghmQxW1vL1ti2v7MvyjRtqbtOUXBFKERMCnO25pRtOait_aOGWohOFjDbyn956pNiqplljtXHwQStgFPZRArvbgRTsiwod2o2pXyotmOtpFhjhJ81GnalRqy84P8gKFQs6D5sFn0Gt2IRb1p7OsKYlrzP-VSk",
    description:
      "Burnt honey and amber salted caramel layered with roasted Piedmont hazelnuts.",
    tags: ["Salted Caramel", "Nutty"],
  },
  {
    title: "Violet Dusk",
    price: "$105",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAnh6lPYeUvERgQHoBh2vbtaj1hFVc9eejAhbxYU2yqolNkuKYCrXJfCAnwa3nQTXWpWVZvkd93HcyeFQDUAPqoQC8C49siTkqj0gNUVH_a5eDJvWoKKRBHrMzv0a0DY29H8d2W8crZ8_ODxzoQL0qeehNIXgw-fATcwtWWO0ZxKLOtVU08Q2f8JUuZLUYkOAbrhRb7iHSuHu0pAfF0wVHg71YpaOX2uM-IOZu6LhLSdfn2q024WNM9nmn7teqvBAsDpGCotcNZtCc",
    description:
      "Wild mountain blackberries paired with edible violets and lemon curd.",
    tags: ["Berry", "Floral"],
  },
  {
    title: "White Nocturne",
    price: "$140",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBTuwl-UZ-PL_vz9ocNXFKKVqJkCfHlwGeXmuX3C1rMoudI5zrggGhKLz_iKkYrb9uVKqC7IfN4OVOJVLDSfy8GPIB50SaotGZYdmIgrj8hWfiH-OF7Hb_zUCdTBP_dLK0KeFjUCvn8Oiahr1DJY-wjvJBThONmGxJTqFtzDSZH-zCraG3LENoub9ga5tcET0GnaJka275a4I_K2Xxbu4jDV8FbO4b5NIe71xPrbIZigSb3cUU9TeYD51MmJDtYfKi_CNm9Yt0HXi0",
    description:
      "Rare white chocolate truffles blended with Tahitian vanilla beans and silver flakes.",
    tags: ["White Truffle", "Premium"],
  },
  {
    title: "Midnight Brew",
    price: "$115",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDLbsPe9SjLlgh4PA2IfmMbqgbgflrG99iLH4fqbNtQNfh3LrQ2aHQThjVmL9WhJJb1mx5oZ5xbmCnWhkrTUekEuT-I7SBpaaKXNOq-k7XBvFrDtolvpzTgd-PAnz7vfd8pqY2mqUP942dIZDgFkz3gd-5jeFqy7cGP-zJevuVgmhGBIv_TZsPDtoQQenwr1nybYuhjkQv6WX4eBwCobMupTvlNoOWxzMxiCrn7ouKjzXVRg6mXjBJCieTw-CQd0shFBqBQ07H0RiI",
    description:
      "Triple-shot espresso soaked sponge with a dark mocha buttercream swirl.",
    tags: ["Espresso", "Mocha"],
  },
];

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b0b10] to-[#16161f] text-[#f4e4e6]">
      <main className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <header className="max-w-4xl mb-12 sm:mb-16">
            <span className="inline-block text-[#f3d353] uppercase tracking-[0.3em] text-xs font-bold mb-4">
              The Artisanal Gallery
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-5 leading-tight text-[#f4e4e6]">
              Midnight{" "}
              <span className="text-[#f3a9b4] italic">Confections</span>
            </h1>
            <p className="max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-[#ceb2b9]">
              A curated selection of our most exquisite nocturnal indulgences.
              Every cake is a sculptural masterpiece, crafted for those who find
              beauty in the quiet hours.
            </p>
          </header>

          <section className="mb-10 sm:mb-12 flex flex-col lg:flex-row gap-4 lg:items-center lg:justify-between">
            <div className="flex gap-3 overflow-x-auto pb-2 hide-scrollbar">
              {filters.map((filter, index) => (
                <button
                  key={filter}
                  className={`px-5 sm:px-6 py-3 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${
                    index === 0
                      ? "bg-[#f3a9b4] text-[#0b0b10]"
                      : "bg-[#111119] text-[#ceb2b9] hover:bg-[#16161f] hover:text-[#f4e4e6]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 w-full lg:w-auto">
              <div className="flex-1 lg:w-72 bg-[#0b0b10] border border-[#ceb2b9]/15 rounded-lg px-4 py-3 flex items-center gap-3">
                <FaSearch className="text-[#a48b8a] shrink-0" />
                <input
                  type="text"
                  placeholder="Search a flavor..."
                  className="w-full bg-transparent outline-none text-sm text-[#f4e4e6] placeholder:text-[#a48b8a]"
                />
              </div>
              <button className="p-3 rounded-lg bg-[#111119] border border-[#ceb2b9]/15 text-[#f3a9b4] hover:bg-[#16161f] transition-colors">
                <FaFilter />
              </button>
            </div>
          </section>

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12 sm:gap-x-8 sm:gap-y-16">
            {products.map((product, index) => (
              <article
                key={product.title}
                className={`group cursor-pointer ${index === 1 || index === 4 ? "lg:mt-12" : ""}`}
              >
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#111119] relative mb-6 transition-transform duration-500 group-hover:scale-[1.02]">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0b10]/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6 sm:p-8">
                    <button className="w-full py-4 bg-[#f3a9b4] text-[#0b0b10] rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-[#f3d353] transition-colors">
                      Indulge Now
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between items-start gap-4">
                    <h3 className="text-2xl font-bold text-[#f4e4e6] leading-tight">
                      {product.title}
                    </h3>
                    <span className="text-[#f3d353] font-bold shrink-0">
                      {product.price}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#ceb2b9]">
                    {product.description}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {product.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full bg-[#5b403c] text-[#d1ada7] text-[10px] uppercase font-bold tracking-[0.2em]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </section>

          <div className="mt-16 sm:mt-24 flex justify-center">
            <button className="px-8 sm:px-12 py-4 sm:py-5 rounded-full border border-[#f3a9b4]/25 text-[#f3a9b4] uppercase font-semibold tracking-[0.2em] text-xs sm:text-sm hover:bg-[#f3a9b4] hover:text-[#0b0b10] transition-all duration-300">
              Reveal More Creations
            </button>
          </div>
        </div>
      </main>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
