import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Review from "@/models/Review";

export async function GET() {
  try {
    await connectDB();

    const reviews = await Review.find({})
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json(reviews);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch reviews",
      },
      {
        status: 500,
      }
    );
  }
}

export async function POST(req: Request) {
  try {
    await connectDB();

    const body = await req.json();

    const name = body.name?.trim();
    const review = body.review?.trim();
    const rating = Number(body.rating);

    // Validation

    if (!name) {
      return NextResponse.json(
        {
          success: false,
          message: "Name is required",
        },
        {
          status: 400,
        }
      );
    }

    if (name.length > 60) {
      return NextResponse.json(
        {
          success: false,
          message: "Name is too long",
        },
        {
          status: 400,
        }
      );
    }

    if (!review) {
      return NextResponse.json(
        {
          success: false,
          message: "Review is required",
        },
        {
          status: 400,
        }
      );
    }

    if (review.length > 800) {
      return NextResponse.json(
        {
          success: false,
          message: "Review is too long",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !rating ||
      rating < 1 ||
      rating > 5
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid rating",
        },
        {
          status: 400,
        }
      );
    }

    const newReview = await Review.create({
      name,
      review,
      rating,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Review submitted successfully",
        review: newReview,
      },
      {
        status: 201,
      }
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to submit review",
      },
      {
        status: 500,
      }
    );
  }
}