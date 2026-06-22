"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ReviewModal from "@/components/ReviewModal";
import {
  FaChevronLeft,
  FaChevronRight,
  FaStar,
  FaCheckCircle,
} from "react-icons/fa";

interface Review {
  _id: string;
  name: string;
  review: string;
  rating: number;
  createdAt: string;
}

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState(0);

  const fetchReviews = async () => {
    try {
      const res = await fetch("/api/reviews");
      const data = await res.json();

      if (Array.isArray(data)) {
        setReviews(data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  useEffect(() => {
    if (reviews.length <= 3) return;

    const interval = setInterval(() => {
      setCurrent((prev) =>
        prev + 1 >= reviews.length ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [reviews]);

  const nextReview = () => {
    if (reviews.length <= 1) return;

    setCurrent((prev) =>
      prev + 1 >= reviews.length ? 0 : prev + 1
    );
  };

  const prevReview = () => {
    if (reviews.length <= 1) return;

    setCurrent((prev) =>
      prev - 1 < 0 ? reviews.length - 1 : prev - 1
    );
  };

  let visibleReviews = [];

  if (reviews.length <= 3) {
    visibleReviews = reviews;
  } else {
    visibleReviews = [
      reviews[current],
      reviews[(current + 1) % reviews.length],
      reviews[(current + 2) % reviews.length],
    ];
  }

  return (
    <section className="bg-[#23263A] py-12 lg:py-16 overflow-hidden">

      <div className="max-w-[1300px] mx-auto px-5 md:px-8">

        

        {/* Heading */}

        <div className="mb-12">

          <div className="flex flex-col xl:flex-row xl:justify-between xl:items-end gap-6">

            <div>

              <p className="uppercase tracking-[6px] text-yellow-400 text-sm mb-4">
                What People Say
              </p>

              <h2 className="font-black leading-none">
                <span className="block text-white text-5xl md:text-6xl xl:text-7xl">
                  TESTI
                </span>

                <span className="block text-gray-500 text-5xl md:text-6xl xl:text-7xl">
                  MONIALS
                </span>
              </h2>

            </div>

          </div>

          <div className="w-full h-px bg-white/10 mt-10" />

        </div>

        {/* Reviews */}

        <div className="relative">

          {/* Left Arrow */}

          <button
            onClick={prevReview}
            className="
              absolute
              left-0
              lg:-left-6
              top-1/2
              -translate-y-1/2
              z-20

              w-10
              h-10
              md:w-12
              md:h-12
              lg:w-14
              lg:h-14

              rounded-full
              bg-[#2B2E46]
              border
              border-white/10
              text-white

              hover:bg-yellow-400
              hover:text-black

              transition-all
            "
          >
            <FaChevronLeft className="mx-auto" />
          </button>

          {/* Right Arrow */}

          <button
            onClick={nextReview}
            className="
              absolute
              right-0
              lg:-right-6
              top-1/2
              -translate-y-1/2
              z-20

              w-10
              h-10
              md:w-12
              md:h-12
              lg:w-14
              lg:h-14

              rounded-full
              bg-[#2B2E46]
              border
              border-white/10
              text-white

              hover:bg-yellow-400
              hover:text-black

              transition-all
            "
          >
            <FaChevronRight className="mx-auto" />
          </button>

          {/* Cards */}

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-5">

            {visibleReviews.map(
              (review, index) =>
                review && (
                  <div
                    key={`${review._id}-${index}`}
                    className="
                      bg-[#2B2E46]
                      rounded-xl
                      p-5

                      border
                      border-white/10

                      hover:border-yellow-400/40
                      hover:-translate-y-2
                      hover:shadow-[0_0_30px_rgba(250,204,21,0.12)]

                      transition-all
                      duration-300
                    "
                  >

                    {/* Header */}

                    <div className="flex items-center justify-between mb-5">

                      <div className="flex items-center gap-3">

                        <div
                          className="
                            w-11 
                            h-11

                            rounded-full
                            bg-yellow-400

                            text-black
                            font-bold
                            text-lg
                            md:text-xl

                            flex
                            items-center
                            justify-center
                          "
                        >
                          {review.name.charAt(0).toUpperCase()}
                        </div>

                        <div>

                          <div className="flex items-center gap-2 flex-wrap">

                            <h4 className="text-white font-bold">
                              {review.name}
                            </h4>

                            <span
                              className="
                                flex
                                items-center
                                gap-1

                                text-green-400
                                text-xs
                                font-medium
                              "
                            >
                              <FaCheckCircle />
                              Verified
                            </span>

                          </div>

                          <p className="text-gray-400 text-sm">
                            {new Date(
                              review.createdAt
                            ).toLocaleDateString()}
                          </p>

                        </div>

                      </div>

                    </div>

                    {/* Rating */}

                    <div className="flex gap-1 mb-4">

                      {[1, 2, 3, 4, 5].map((star) => (
                        <FaStar
                          key={star}
                          className={
                            star <= review.rating
                              ? "text-yellow-400"
                              : "text-gray-600"
                          }
                        />
                      ))}

                    </div>

                    {/* Review */}

                    <p
                      className="
                        text-gray-300
                        leading-6
                        text-sm
                        italic
                        line-clamp-4
                      "
                    >
                      "{review.review}"
                    </p>

                  </div>
                )
            )}

          </div>

        </div>

        {/* Bottom */}

        <div className="flex flex-col items-center mt-10 gap-4">

          <Link
            href="/testimonials"
            className="
              text-yellow-400
              font-semibold
              text-lg
              hover:underline
            "
          >
            View All Reviews →
          </Link>

          <button
            onClick={() => setOpen(true)}
            className="
              bg-black
              text-white

              px-8
              py-3.5

              rounded-2xl
              font-semibold

              hover:bg-yellow-400
              hover:text-black

              transition-all
            "
          >
            Leave a Review
          </button>

        </div>

      </div>

      <ReviewModal
        isOpen={open}
        onClose={() => setOpen(false)}
        onSuccess={fetchReviews}
      />

    </section>
  );
}