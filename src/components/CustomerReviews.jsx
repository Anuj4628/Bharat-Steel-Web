const demoReviews = [
  {
    id: 1,
    name: 'Rahul Sharma',
    initials: 'RS',
    quote:
      'Clean stainless steel fabrication and reliable finishing. The team coordinated well on dimensions and delivered the order smoothly.',
  },
  {
    id: 2,
    name: 'Amit Patel',
    initials: 'AP',
    quote:
      'Consistent workmanship across railings and custom steel furniture. Everything arrived well-packaged and matched our project requirements.',
  },
  {
    id: 3,
    name: 'Rajesh Mehta',
    initials: 'RM',
    quote:
      'Dependable communication and practical engineering support from start to finish. A trustworthy partner for stainless steel solutions.',
  },
];

export default function CustomerReviews() {
  return (
    <section
      aria-label="Customer Reviews"
      className="bg-white py-14 font-['Manrope',sans-serif] sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[3px] w-8 bg-[#E66400]" />
            <span className="text-[12px] font-bold tracking-[0.16em] text-[#163828] uppercase sm:text-[13px]">
              Client Feedback
            </span>
            <span className="h-[3px] w-8 bg-[#E66400]" />
          </div>

          <h2 className="font-['Oswald',sans-serif] text-[clamp(2.4rem,4.6vw,3.75rem)] leading-[1.02] font-bold tracking-[0.01em] text-[#163828] uppercase">
            CUSTOMER REVIEWS
          </h2>

          <p className="mt-3 text-[16px] font-semibold text-[#4A5562] sm:text-[18px]">
            Trusted Relationships, Quality Work &amp; Customer Satisfaction.
          </p>
        </div>

        {/* 3 Testimonial Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {demoReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-[6px] border border-stone-200 bg-[#F4F2EC]/60 p-6 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#163828]/40 hover:shadow-md sm:p-7"
            >
              <div>
                {/* Quotation Mark */}
                <span
                  aria-hidden="true"
                  className="font-['Oswald',sans-serif] text-[42px] leading-none font-bold text-[#E66400]"
                >
                  &ldquo;
                </span>
                <p className="mt-2 text-[15px] leading-[1.7] text-[#3D4852]">
                  {review.quote}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-stone-200/80 pt-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#163828] font-['Oswald',sans-serif] text-[15px] font-bold tracking-[0.04em] text-[#F4F2EC]">
                    {review.initials}
                  </div>
                  <span className="font-['Oswald',sans-serif] text-[18px] font-bold tracking-[0.02em] text-[#1A232C] uppercase">
                    {review.name}
                  </span>
                </div>
                <span className="text-[11px] font-semibold tracking-[0.06em] text-stone-500 uppercase">

                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
