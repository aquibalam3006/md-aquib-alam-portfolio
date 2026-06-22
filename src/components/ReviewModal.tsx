"use client";

import { useState } from "react";
import { FaStar } from "react-icons/fa";
import toast from "react-hot-toast";

interface ReviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess?: () => void;
}

export default function ReviewModal({
    isOpen,
    onClose,
    onSuccess,
}: ReviewModalProps) {
    const [name, setName] = useState("");
    const [review, setReview] = useState("");
    const [rating, setRating] = useState(0);
    const [accepted, setAccepted] = useState(false);
    const [loading, setLoading] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async () => {
        if (!name.trim()) {
            toast.error("Please enter your name");
            return;
        }

        if (!review.trim()) {
            toast.error("Please write a review");
            return;
        }

        if (rating === 0) {
            toast.error("Please select a rating");
            return;
        }

        if (!accepted) {
            toast.error("Please accept Terms & Conditions");
            return;
        }

        try {
            setLoading(true);

            const res = await fetch("/api/reviews", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    name,
                    review,
                    rating,
                }),
            });

            if (!res.ok) {
                throw new Error("Failed");
            }

            toast.success("Review submitted successfully");

            setName("");
            setReview("");
            setRating(0);
            setAccepted(false);

            onClose();

            if (onSuccess) {
                onSuccess();
            }
        } catch (error) {
            toast.error("Failed to submit review");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">

            <div
                className="
                    relative
                    w-full
                    max-w-[560px]
                    rounded-[28px]
                    bg-[#2B2E46]
                    border
                    border-yellow-400/20
                    p-6
                    shadow-[0_20px_80px_rgba(0,0,0,0.45)]
                "
            >

                {/* Close */}

                <button
                    onClick={onClose}
                    className="
                            absolute
                            top-5
                            right-5

                            w-10
                            h-10

                            rounded-full
                            bg-white/5

                            flex
                            items-center
                            justify-center

                            text-white
                            text-xl

                            hover:bg-yellow-400
                            hover:text-black

                            transition-all
                        "
                >
                    ×
                </button>

                {/* Heading */}

                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                    Write a Review
                </h2>

                {/* Name */}

                <div className="mb-6">

                    <input
                        type="text"
                        maxLength={60}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your Name"
                        className="
                        w-full
                        bg-[#23263A]
                        border
                        border-white/10
                        rounded-xl
                        py-3 px-4
                        text-white
                        outline-none
                        focus:border-yellow-400
                        "
                    />

                    <p className="text-right text-gray-400 text-sm mt-2">
                        {name.length}/60
                    </p>

                </div>

                {/* Review */}

                <div className="mb-6">

                    <textarea
                        rows={4}
                        maxLength={800}
                        value={review}
                        onChange={(e) => setReview(e.target.value)}
                        placeholder="Your review..."
                        className="
                        w-full
                        bg-[#23263A]
                        border
                        border-white/10
                        rounded-xl
                        p-4
                        text-white
                        outline-none
                        resize-none
                        focus:border-yellow-400
                        "
                    />

                    <p className="text-right text-gray-400 text-sm mt-2">
                        {review.length}/800
                    </p>

                </div>

                {/* Stars */}

                <div className="flex gap-3 mb-8">

                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            onClick={() => setRating(star)}
                        >
                            <FaStar
                                size={24}
                                className={`transition-all duration-200 hover:scale-125 ${star <= rating
                                    ? "text-yellow-400"
                                    : "text-gray-500"
                                    }`}
                            />
                        </button>
                    ))}

                </div>

                {/* Terms */}

                <div className="flex items-start gap-3 mb-6">

                    <input
                        type="checkbox"
                        checked={accepted}
                        onChange={(e) => setAccepted(e.target.checked)}
                        className="mt-1"
                    />

                    <p className="text-gray-300 text-sm leading-7">
                        I agree to the{" "}
                        <span className="underline cursor-pointer">
                            Privacy Policy
                        </span>{" "}
                        and{" "}
                        <span className="underline cursor-pointer">
                            Terms & Conditions
                        </span>
                        . My review may be publicly displayed.
                    </p>

                </div>

                {/* Submit */}

                <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="
                    w-full
                    py-3.5
                    rounded-xl
                    bg-yellow-400
                    text-black
                    font-bold
                    text-base
                    hover:scale-[1.03]
                    hover:shadow-[0_0_30px_rgba(250,204,21,0.35)]
                    transition-all
                    duration-300
                    disabled:opacity-50
                    "
                >
                    {loading ? "Submitting..." : "Submit Review"}
                </button>

            </div>

        </div>
    );
}