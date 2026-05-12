import React from "react";
import { FaStar } from "react-icons/fa";

const reviews = [
  {
    title: "A Symphony of Salted Caramel",
    quote:
      "I ordered the Midnight Bloom for my anniversary. The balance of the sea salt and the dark, rich chocolate was perfectly calibrated. It’s rare to find a bakery that treats frosting like a fine art form. Truly an indulgence worth every calorie.",
    name: "Julian Thorne",
    date: "October 24, 2023",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAonowo1GKpukAHJwnFKG-5A5Jv0JG5LZtRucV4GUuPVXLYRjk6KSp5HMSnshPyPjjSrDZdaRAnOhxsJHrvjttGbFr1n1kjbIvf3N5T-agyBeD_1A8B2jEXZHeYqLXrk3LJf3rIrEdb-Er5X05LPKqeGFo3OBIXpz_2yv_y2l8J7cy7HVzUFp4GPALXe8jMIfC85nnUjCmjwSgGL98dDKwfkhQm3kGYpQM_Zt9xqB4gSnymd75PMdt55dxrfEt2FFfiArr-sFptvjg",
    role: "Connoisseur of Cacao",
  },
  {
    title: "Luxury Unboxed",
    quote:
      "Beyond the cake, the packaging felt like unboxing a luxury timepiece. The aesthetic matches the flavor.",
    name: "Sienna Graves",
    date: "Curated Review",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDYleeTmk2p0ZoPVkqISqnQMBwbItCVQlR1d27-X0AxjtANoK-JBypf961ELNUl1dUr9DDpaCJjffDKM5DBCjdtfvGK7O8pQJRzXpOXnZqA0pNQLvvq7Q5TTHql92qjpt-MY26nvFmlF_Yke3-uB3kMIa32IufQDoLi4C-3hpFjrlRzh5sbekpLEzg9-fXT3BI7ncHAk_X8S-oqIE4ccjwkGlC9PWIe8mcJ8bBeU4aDib5M-y17dgfNQomjK_-KUsnTD1z8_07x0Sc",
    role: "Design Enthusiast",
  },
  {
    title: "Floral and Perfect",
    quote:
      "The Velvet Rose tart was almost too beautiful to eat. Almost. The floral notes were subtle and perfect.",
    name: "Marcus Chen",
    date: "Curated Review",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAnh6lPYeUvERgQHoBh2vbtaj1hFVc9eejAhbxYU2yqolNkuKYCrXJfCAnwa3nQTXWpWVZvkd93HcyeFQDUAPqoQC8C49siTkqj0gNUVH_a5eDJvWoKKRBHrMzv0a0DY29H8d2W8crZ8_ODxzoQL0qeehNIXgw-fATcwtWWO0ZxKLOtVU08Q2f8JUuZLUYkOAbrhRb7iHSuHu0pAfF0wVHg71YpaOX2uM-IOZu6LhLSdfn2q024WNM9nmn7teqvBAsDpGCotcNZtCc",
    role: "Pastry Collector",
  },
  {
    title: "A Nocturnal Experience",
    quote:
      "Unparalleled craftsmanship. This is not just dessert; it is a nocturnal experience.",
    name: "Isabella Ross",
    date: "Curated Review",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBTuwl-UZ-PL_vz9ocNXFKKVqJkCfHlwGeXmuX3C1rMoudI5zrggGhKLz_iKkYrb9uVKqC7IfN4OVOJVLDSfy8GPIB50SaotGZYdmIgrj8hWfiH-OF7Hb_zUCdTBP_dLK0KeFjUCvn8Oiahr1DJY-wjvJBThONmGxJTqFtzDSZH-zCraG3LENoub9ga5tcET0GnaJka275a4I_K2Xxbu4jDV8FbO4b5NIe71xPrbIZigSb3cUU9TeYD51MmJDtYfKi_CNm9Yt0HXi0",
    role: "Evening Host",
  },
];

function StarRow() {
  return (
    <div className="flex gap-1 text-[#f3d353]">
      {Array.from({ length: 5 }).map((_, index) => (
        <FaStar key={index} />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b0b10] to-[#16161f] text-[#f4e4e6]">
      <main className="pt-24 sm:pt-28 pb-20 sm:pb-28 px-4 sm:px-6 lg:px-8">
        <section className="max-w-7xl mx-auto px-0 sm:px-0 text-center flex flex-col items-center">
          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-bold tracking-tight text-[#f3a9b4] uppercase mb-5">
            Artisanal Whispers
          </h1>
          <p className="max-w-2xl text-base sm:text-lg lg:text-xl text-[#ceb2b9] font-light leading-relaxed">
            A collection of culinary love letters from those who have tasted the
            midnight magic of our pâtisserie.
          </p>
        </section>

        <section className="max-w-7xl mx-auto mt-14 sm:mt-20 mb-16 sm:mb-24 px-0 sm:px-0">
          <div className="relative overflow-hidden rounded-2xl bg-[#111119] border border-[#ceb2b9]/10 p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#f3a9b4]/10 rounded-full blur-3xl"></div>
            <div className="relative z-10">
              <img
                alt="Luxury dark chocolate cake"
                className="w-full h-[360px] sm:h-[500px] object-cover rounded-2xl shadow-2xl"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAonowo1GKpukAHJwnFKG-5A5Jv0JG5LZtRucV4GUuPVXLYRjk6KSp5HMSnshPyPjjSrDZdaRAnOhxsJHrvjttGbFr1n1kjbIvf3N5T-agyBeD_1A8B2jEXZHeYqLXrk3LJf3rIrEdb-Er5X05LPKqeGFo3OBIXpz_2yv_y2l8J7cy7HVzUFp4GPALXe8jMIfC85nnUjCmjwSgGL98dDKwfkhQm3kGYpQM_Zt9xqB4gSnymd75PMdt55dxrfEt2FFfiArr-sFptvjg"
              />
            </div>

            <div className="relative z-10 text-left">
              <div className="text-[#f3d353] text-4xl sm:text-6xl opacity-40 mb-4">
                &ldquo;
              </div>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#f4e4e6] italic mb-8">
                "The texture is like velvet, and the flavor feels like a dream
                you don't want to wake up from."
              </h2>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden bg-[#111119] shrink-0">
                  <img
                    alt="Customer Avatar"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHMF65WcFCY1V6wnUo0LhNlwq9LX_mtL__dpQvK90EW7NnVXuDtRf4aR1XfLYGJcBSFKsi4SbwjMh_Btm9WGkI1YVjq8XZw5pvj_P3H9IN49R2pk_ldTPAgFulgEcj8d3wan0agZM2Ft5_4B5LwAUVLRr9YgU5TSpIpZndkk41yGGRND7WLquprfihRaaiKh0RMksG1WX-j8JANWOc_7km1nrFpwiJ6QhBPmeYDCi4f3Q0QaaiqrfQ9toKYoU0mT7kIYBIKqdtUTI"
                  />
                </div>
                <div>
                  <p className="font-bold text-lg text-[#f3a9b4]">
                    Eleanor Vance
                  </p>
                  <p className="text-xs sm:text-sm text-[#ceb2b9] uppercase tracking-widest">
                    Connoisseur of Cacao
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-0 sm:px-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <article className="md:col-span-2 bg-[#111119] border border-[#ceb2b9]/10 rounded-2xl p-6 sm:p-8 hover:bg-[#16161f] transition-colors duration-300">
              <div className="flex justify-between items-start gap-4 mb-6">
                <StarRow />
                <span className="text-[#ceb2b9] text-xs tracking-widest uppercase whitespace-nowrap">
                  {reviews[0].date}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#f4e4e6] mb-4">
                {reviews[0].title}
              </h3>
              <p className="text-[#ceb2b9] leading-relaxed mb-8">
                {reviews[0].quote}
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-[#181821] shrink-0">
                  <img
                    alt="Customer Avatar"
                    className="w-full h-full object-cover"
                    src={reviews[0].image}
                  />
                </div>
                <div>
                  <p className="font-medium text-[#f3a9b4]">
                    {reviews[0].name}
                  </p>
                  <p className="text-sm text-[#ceb2b9]">{reviews[0].role}</p>
                </div>
              </div>
            </article>

            <div className="bg-[#111119] border border-[#ceb2b9]/10 rounded-2xl overflow-hidden group min-h-[320px]">
              <img
                alt="Close up of a cupcake"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                src={reviews[1].image}
              />
            </div>

            {reviews.slice(1).map((review, index) => (
              <article
                key={review.name}
                className="bg-[#111119] border border-[#ceb2b9]/10 rounded-2xl p-6 sm:p-8 hover:bg-[#16161f] transition-colors duration-300"
              >
                <div className="flex gap-1 text-[#f3d353] mb-6">
                  {index === 1 ? (
                    <>
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar />
                      <FaStar className="text-[#ceb2b9]/40" />
                    </>
                  ) : (
                    <StarRow />
                  )}
                </div>
                <p className="text-[#ceb2b9] italic leading-relaxed mb-6">
                  &ldquo;{review.quote}&rdquo;
                </p>
                <p className="font-medium text-[#f3a9b4]">{review.name}</p>
                <p className="text-sm text-[#ceb2b9] mt-1">{review.role}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="max-w-4xl mx-auto mt-16 sm:mt-24 px-0 sm:px-0 text-center">
          <div className="relative overflow-hidden rounded-2xl bg-[#2a2a2a] border border-[#ceb2b9]/10 p-8 sm:p-12 lg:p-16">
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-[#f4e4e6] mb-4">
                Share Your Experience
              </h2>
              <p className="text-[#ceb2b9] max-w-xl mx-auto mb-8 leading-relaxed">
                Did our creations leave a lasting impression? We would be
                honored to hear your story of indulgence.
              </p>
              <button className="bg-[#f3a9b4] text-[#0b0b10] px-8 sm:px-12 py-4 sm:py-5 rounded-xl font-bold uppercase tracking-widest text-xs sm:text-sm hover:bg-[#f3d353] transition-colors">
                Leave a Review
              </button>
            </div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-[#f3d353]/10 rounded-full blur-3xl"></div>
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-[#f3a9b4]/10 rounded-full blur-3xl"></div>
          </div>
        </section>
      </main>
    </div>
  );
}
