const serviceAreas = [
  'Mumbai',
  'Aaizwal',
  'Agartala',
  'Ahmedabad',
  'Ambala',
  'Anand',
  'Bangalore',
  'Bareilly',
  'Bhopal',
  'Bhubaneshwar',
  'Bikaner',
  'Chandigarh',
  'Chennai',
  'Cochin',
  'Daman',
  'Dehradun',
  'Delhi',
  'Dispur',
  'Faridabad',
  'Ghandinagar',
  'Ghaziabad',
  'Gurgaon',
  'Hyderabad',
  'Impahal',
  'Indore',
  'Itanagar',
  'Jaipur',
  'Kannur',
  'Kolhapur',
  'Kolkata',
  'Lucknow',
  'Mangaluru',
  'Mysore',
  'Nagda',
  'Nagpur',
  'Navi Mumbai',
  'Noida',
  'Palakkad',
  'Panji',
  'Patna',
  'Pondicherry',
  'Pune',
  'Raipur',
  'Rajkot',
  'Ratlam',
  'Satara',
  'Shimla',
  'Silvassa',
  'Srinagar',
  'Surat',
  'Thane',
  'Thiruchirappalli',
  'Thiruvananthapuram',
  'Trissur',
  'Udaipur',
  'Vapi',
  'Vasai',
  'Vashi',
  'Visakhapatnam',
  'Wadi',
];

export default function ServiceAreas() {
  return (
    <section
      aria-label="Our Service Areas"
      className="border-t border-[#123D2D]/10 bg-[#E8F1E8] py-14 font-['Manrope',sans-serif] sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-[3px] w-8 bg-[#E88A32]" />
            <span className="text-[12px] font-bold tracking-[0.16em] text-[#123D2D] uppercase sm:text-[13px]">
              Pan-India Presence
            </span>
            <span className="h-[3px] w-8 bg-[#E88A32]" />
          </div>

          <h2 className="font-['Oswald',sans-serif] text-[clamp(2.4rem,4.6vw,3.75rem)] leading-[1.02] font-bold tracking-[0.01em] text-[#123D2D] uppercase">
            OUR SERVICE AREAS
          </h2>

          <p className="mt-3 text-[16px] font-semibold text-[#123D2D]/90 sm:text-[18px]">
            Delivering Reliable Stainless Steel Solutions Across Multiple Cities in India.
          </p>

          <p className="mt-2.5 text-[14px] leading-[1.7] text-[#123D2D]/75 sm:text-[16px]">
            From major metropolitan hubs to emerging industrial corridors, we support residential,
            commercial, and infrastructure projects across cities and regions nationwide.
          </p>
        </div>

        {/* Location Cards Grid */}
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {serviceAreas.map((city) => (
            <div
              key={city}
              className="group flex items-center gap-3 rounded-[6px] border border-[#123D2D]/15 bg-white px-4 py-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#123D2D]/50 hover:shadow-sm sm:px-5"
            >
              <svg
                className="h-5 w-5 shrink-0 text-[#E88A32] transition-transform duration-200 group-hover:scale-110"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span className="truncate text-[15px] font-semibold text-[#123D2D] sm:text-[16px]">
                {city}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
