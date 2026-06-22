"use client";

import { useEffect, useState } from "react";
import { FaStar } from "react-icons/fa";

interface Review {
  _id: string;
  name: string;
  review: string;
  rating: number;
  createdAt: string;
}

export default function TestimonialsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch("/api/reviews");
        const data = await res.json();

        if (Array.isArray(data)) {
          setReviews(data);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchReviews();
  }, []);

  return (
    <section className="min-h-screen bg-[#23263A] pt-24 pb-16">

      <div className="max-w-[1300px] mx-auto px-5 md:px-8">

        {/* Heading */}

        <div className="text-center mb-8">

          <p className="uppercase tracking-[6px] text-yellow-400 text-sm mb-3">
            Client Feedback
          </p>

          <h1 className="font-black text-4xl md:text-5xl lg:text-6xl">
            <span className="text-white">ALL </span>
            <span className="text-gray-500">REVIEWS</span>
          </h1>

        </div>

        {/* Stats */}

        <div className="mb-10 flex justify-center items-center gap-8">

          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-yellow-400">
              {reviews.length}+
            </h2>

            <p className="text-gray-400 mt-2">
              Reviews Received
            </p>
          </div>

          <div className="h-16 w-px bg-white/10" />

          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-yellow-400">
              {reviews.length > 0
                ? (
                  reviews.reduce(
                    (acc, item) => acc + item.rating,
                    0
                  ) / reviews.length
                ).toFixed(1)
                : "0"}
            </h2>

            <p className="text-gray-400 mt-2">
              Average Rating
            </p>
          </div>

        </div>

        {/* Loading */}

        {loading && (
          <div className="text-center text-gray-400 text-xl py-20">
            Loading reviews...
          </div>
        )}

        {/* Empty */}

        {!loading && reviews.length === 0 && (
          <div
            className="
              bg-[#2B2E46]
              rounded-3xl
              p-12
              text-center
              border
              border-white/10
            "
          >
            <h3 className="text-white text-3xl font-bold mb-4">
              No Reviews Yet
            </h3>

            <p className="text-gray-400">
              Be the first person to leave a review.
            </p>
          </div>
        )}

        <div className="w-full h-[1px] bg-white/10 mb-8" />

        {/* Reviews Grid */}

        {!loading && reviews.length > 0 && (

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">

            {reviews.map((review) => (

              <div
                key={review._id}
                className="
                  bg-[#2B2E46]
                  rounded-2xl
                  p-6
                  border
                  border-white/10
                  hover:border-yellow-400/40
                  hover:-translate-y-2
                  transition-all
                  duration-300
                "
              >

                {/* Rating */}

                <div className="flex justify-between items-center mb-6">

                  <div className="flex gap-1">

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

                  <span className="text-gray-500 text-sm">
                    {new Date(
                      review.createdAt
                    ).toLocaleDateString()}
                  </span>

                </div>

                

                {/* Review */}

                <p className="text-gray-300 text-sm md:text-base leading-7 italic mb-6">
                  "{review.review}"
                </p>

                {/* Name */}

                <h4 className="text-white font-semibold">
                  — {review.name}
                </h4>

              </div>

            ))}

          </div>

        )}

      </div>

    </section>
  );
}