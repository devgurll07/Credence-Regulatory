import { supabase } from "../lib/supabase";
import { testimonials } from "../data/testimonials";
import ReviewsSlider from "./ReviewsSlider";

async function getApproved() {
  try {
    const { data } = await supabase
      .from("reviews")
      .select("name, country, rating, message")
      .eq("approved", true)
      .order("created_at", { ascending: false })
      .limit(20);
    return (data || []).map((r) => ({
      quote: r.message,
      name: r.name,
      country: r.country,
      rating: r.rating,
    }));
  } catch {
    return [];
  }
}

export default async function Testimonials() {
  const fromDb = await getApproved();
  const reviews = [...testimonials, ...fromDb];

  if (reviews.length === 0) return null;

  return (
    <section className="cr-dark">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24">
        <ReviewsSlider reviews={reviews} />
      </div>
    </section>
  );
}
