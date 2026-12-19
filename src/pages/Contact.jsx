import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import contactHeroImg from '../assets/contact-hero-support.jpg';

const OFFICE_ADDRESS =
  'Bharat Steel Furniture, Gala No. 9, Ground Floor, 13-C, New Dawood Baug, 98, Sukhla ji Street, Mumbai - 400 008, Maharashtra, India';

const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(
  OFFICE_ADDRESS
)}&output=embed`;

const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  OFFICE_ADDRESS
)}`;

const WHY_CONNECT_CARDS = [
  {
    title: 'CUSTOMER-FOCUSED SUPPORT',
    description:
      'Our team is available to understand your requirements and assist you.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
      />
    ),
  },
  {
    title: 'PRODUCT GUIDANCE',
    description:
      'Get assistance in exploring suitable products and solutions.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
      />
    ),
  },
  {
    title: 'BUSINESS ENQUIRIES',
    description:
      'Connect with our team for project requirements and business opportunities.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
      />
    ),
  },
  {
    title: 'DIRECT COMMUNICATION',
    description: 'Reach our team through phone, email or WhatsApp.',
    icon: (
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.8}
        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
      />
    ),
  },
];

const FAQS = [
  {
    question: 'How can I enquire about your products?',
    answer:
      'You can submit your details using the enquiry form on this page and choose to continue via WhatsApp or Gmail, or reach us directly by phone or email.',
  },
  {
    question: 'How can I contact your sales team?',
    answer:
      'You can call Mr. Shankar Patel on +91 99672 19895 or +91 98193 81223, or email sales@bharatsteelfurniture.com and bharatsteelin2013@gmail.com.',
  },
  {
    question: 'Can I discuss a bulk or project requirement?',
    answer:
      'Yes. Share your project details, product interest, and requirements through our enquiry form or contact our team directly to discuss custom and project-based solutions.',
  },
  {
    question: 'Where is your registered office located?',
    answer:
      'Our registered office is located at Gala No. 9, Ground Floor, 13-C, New Dawood Baug, 98, Sukhla ji Street, Mumbai - 400 008, Maharashtra, India.',
  },
];

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialProduct = searchParams.get('product') || '';

  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    subject: initialProduct ? `Enquiry for ${initialProduct}` : '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Full Name is required.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Email Address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone Number is required.';
    } else if (!/^[+]?[\d\s()-]{8,18}$/.test(formData.phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.subject.trim()) {
      nextErrors.subject = 'Subject / Product Interest is required.';
    }
    if (!formData.message.trim()) {
      nextErrors.message = 'Your Message is required.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitted(true);
    }
  };

  const buildWhatsAppUrl = () => {
    const text = [
      'Hello Bharat Steel Furniture Team,',
      '',
      'I would like to submit an enquiry:',
      `Name: ${formData.fullName}`,
      `Company: ${formData.companyName || 'N/A'}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone}`,
      `Subject: ${formData.subject}`,
      `Message: ${formData.message}`,
    ].join('\n');
    return `https://wa.me/919967219895?text=${encodeURIComponent(text)}`;
  };

  const buildMailtoUrl = () => {
    const subject = 'New Website Enquiry – Bharat Steel Furniture';
    const body = [
      'Dear Bharat Steel Furniture Team,',
      '',
      'I would like to enquire about your products and services.',
      '',
      `Name: ${formData.fullName}`,
      `Company: ${formData.companyName || 'N/A'}`,
      `Email: ${formData.email}`,
      `Phone: ${formData.phone}`,
      `Subject: ${formData.subject}`,
      `Message: ${formData.message}`,
      '',
      'Regards,',
      formData.fullName,
    ].join('\n');
    return `mailto:bharatsteelin2013@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="bg-[#F8F8F5] font-['Manrope',sans-serif] text-[#20272B]">
      {/* SECTION 1 – FULL-SCREEN CONTACT HERO (100VH) */}
      <section className="relative flex min-h-[calc(100vh-92px)] items-center overflow-hidden bg-[#0C2B20] lg:min-h-[calc(100vh-112px)] xl:min-h-[calc(100vh-120px)]">
        <img
          src={contactHeroImg}
          alt="Bharat Steel Furniture corporate customer support executive"
          className="absolute inset-0 h-full w-full object-cover object-[75%_center] sm:object-right"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C2B20]/95 via-[#123D2D]/85 to-[#123D2D]/35 sm:via-[#123D2D]/75 sm:to-transparent"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1380px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#E87500]" />
              <span className="font-['Oswald',sans-serif] text-[13px] font-semibold tracking-[0.2em] text-[#E87500] uppercase">
                We Are Here To Help
              </span>
            </div>

            <h1 className="font-['Oswald',sans-serif] text-[clamp(2.75rem,5.5vw,4.75rem)] leading-[1.02] font-bold tracking-[0.02em] text-white uppercase">
              Let&apos;s Start A
              <span className="block text-[#E87500]">Conversation.</span>
            </h1>

            <p className="mt-5 text-[16px] leading-[1.75] text-white/85 sm:text-[17.5px]">
              Have a question, project requirement or need assistance? Our team is here to help you find the right solutions for your business.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('enquiry-form')}
                className="inline-flex items-center gap-2 rounded-[4px] bg-[#E87500] px-6 py-3.5 font-['Oswald',sans-serif] text-[15px] font-bold tracking-[0.08em] text-white uppercase shadow-md transition-colors hover:bg-[#cf6800]"
              >
                Get In Touch &rarr;
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('office-map')}
                className="inline-flex items-center gap-2 rounded-[4px] border border-white/40 bg-white/10 px-6 py-3.5 font-['Oswald',sans-serif] text-[15px] font-semibold tracking-[0.08em] text-white uppercase backdrop-blur-xs transition-colors hover:border-white hover:bg-white/20"
              >
                Explore Our Location
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 – COMPANY CONTACT INFORMATION */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E87500]/30 bg-[#E87500]/10 px-4 py-1 text-[11.5px] font-bold tracking-[0.14em] text-[#E87500] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E87500]" />
              Company Contact Directory
            </span>
            <h2 className="mt-4 font-['Oswald',sans-serif] text-[clamp(2rem,3.6vw,2.85rem)] font-bold tracking-[0.02em] text-[#20272B] uppercase">
              Connect With Our Team
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.7] text-[#626B68]">
              Reach out to us for product information, project enquiries, business opportunities and assistance.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* Registered Office */}
            <div className="flex flex-col items-center rounded-[12px] bg-[#123D2D] p-7 text-center text-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:bg-[#0C2B20] hover:shadow-xl">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#E87500] text-white shadow-md">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <h3 className="font-['Oswald',sans-serif] text-[19px] font-bold tracking-[0.04em] text-white uppercase">
                Registered Office
              </h3>
              <p className="mt-3 text-[13.5px] leading-[1.7] text-white/80">
                <strong className="font-semibold text-white">Bharat Steel Furniture</strong>
                <br />
                Gala No. 9, Ground Floor, 13-C, New Dawood Baug, 98, Sukhla ji Street, Mumbai - 400 008, Maharashtra, India.
              </p>
            </div>

            {/* Contact Person */}
            <div className="flex flex-col items-center rounded-[12px] bg-[#123D2D] p-7 text-center text-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:bg-[#0C2B20] hover:shadow-xl">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#E87500] text-white shadow-md">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <h3 className="font-['Oswald',sans-serif] text-[19px] font-bold tracking-[0.04em] text-white uppercase">
                Contact Person
              </h3>
              <p className="mt-3 text-[16px] font-semibold text-[#E87500]">
                Mr. Shankar Patel
              </p>
              <p className="mt-2 text-[13.5px] leading-[1.65] text-white/80">
                Available for product enquiries, custom fabrication discussions, and project coordination.
              </p>
            </div>

            {/* Call Us */}
            <div className="flex flex-col items-center rounded-[12px] bg-[#123D2D] p-7 text-center text-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:bg-[#0C2B20] hover:shadow-xl">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#E87500] text-white shadow-md">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <h3 className="font-['Oswald',sans-serif] text-[19px] font-bold tracking-[0.04em] text-white uppercase">
                Call Us
              </h3>
              <div className="mt-3 flex flex-col gap-2">
                <a
                  href="tel:+919967219895"
                  className="text-[15.5px] font-semibold text-white/90 transition-colors hover:text-[#E87500]"
                >
                  +91 99672 19895
                </a>
                <a
                  href="tel:+919819381223"
                  className="text-[15.5px] font-semibold text-white/90 transition-colors hover:text-[#E87500]"
                >
                  +91 98193 81223
                </a>
              </div>
            </div>

            {/* Email Us */}
            <div className="flex flex-col items-center rounded-[12px] bg-[#123D2D] p-7 text-center text-white shadow-md transition-all duration-300 hover:-translate-y-1.5 hover:bg-[#0C2B20] hover:shadow-xl">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#E87500] text-white shadow-md">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="font-['Oswald',sans-serif] text-[19px] font-bold tracking-[0.04em] text-white uppercase">
                Email Us
              </h3>
              <div className="mt-3 flex flex-col gap-1.5 text-[13.5px]">
                <a
                  href="mailto:bharatsteelin2013@gmail.com"
                  className="break-all font-medium text-white/90 transition-colors hover:text-[#E87500]"
                >
                  bharatsteelin2013@gmail.com
                </a>
                <a
                  href="mailto:info@bharatsteelfurniture.com"
                  className="break-all font-medium text-white/90 transition-colors hover:text-[#E87500]"
                >
                  info@bharatsteelfurniture.com
                </a>
                <a
                  href="mailto:sales@bharatsteelfurniture.com"
                  className="break-all font-medium text-white/90 transition-colors hover:text-[#E87500]"
                >
                  sales@bharatsteelfurniture.com
                </a>
                <a
                  href="mailto:stpatel201@gmail.com"
                  className="break-all font-medium text-white/90 transition-colors hover:text-[#E87500]"
                >
                  stpatel201@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3 – GOOGLE MAP + ENQUIRY FORM */}
      <section className="bg-[#F0F1ED] py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* LEFT SIDE – GOOGLE MAP */}
            <div
              id="office-map"
              className="flex flex-col overflow-hidden rounded-[8px] border border-stone-200 bg-white shadow-xs lg:col-span-5"
            >
              <div className="border-b border-stone-200 bg-[#123D2D] px-6 py-4 text-white">
                <h2 className="font-['Oswald',sans-serif] text-[20px] font-bold tracking-[0.05em] uppercase">
                  Our Registered Office
                </h2>
                <p className="mt-1 text-[13px] text-white/80">
                  Sukhla ji Street, Mumbai - 400 008, Maharashtra
                </p>
              </div>

              <div className="relative min-h-[340px] flex-1 bg-stone-200">
                <iframe
                  title="Bharat Steel Furniture Registered Office Location"
                  src={MAPS_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-full min-h-[340px] w-full border-0"
                />
              </div>

              <div className="flex flex-col gap-3 border-t border-stone-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[13px] leading-[1.5] text-[#626B68]">
                  Gala No. 9, Ground Floor, 13-C, New Dawood Baug, 98, Sukhla ji Street, Mumbai - 400 008
                </p>
                <a
                  href={MAPS_DIRECTIONS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-[4px] bg-[#E87500] px-4 py-2.5 font-['Oswald',sans-serif] text-[13px] font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-[#cf6800]"
                >
                  Get Directions &rarr;
                </a>
              </div>
            </div>

            {/* RIGHT SIDE – PREMIUM ENQUIRY FORM */}
            <div
              id="enquiry-form"
              className="rounded-[8px] border border-stone-200 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7 lg:p-10"
            >
              <div className="mb-6 border-b border-stone-200 pb-5">
                <div className="mb-2 h-[3px] w-12 bg-[#E87500]" />
                <h2 className="font-['Oswald',sans-serif] text-[clamp(1.75rem,3vw,2.35rem)] font-bold tracking-[0.02em] text-[#20272B] uppercase">
                  Send Us An Enquiry
                </h2>
                <p className="mt-1.5 text-[14.5px] text-[#626B68]">
                  Tell us about your requirements and our team will be happy to assist you.
                </p>
              </div>

              {!isSubmitted ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="mb-1.5 block text-[13px] font-semibold text-[#20272B]"
                      >
                        Full Name <span className="text-[#E87500]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="w-full rounded-[5px] border border-stone-300 bg-white px-4 py-2.5 text-[14.5px] text-[#20272B] transition-colors focus:border-[#E87500] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-[12px] font-medium text-red-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="companyName"
                        className="mb-1.5 block text-[13px] font-semibold text-[#20272B]"
                      >
                        Company Name
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        value={formData.companyName}
                        onChange={handleChange}
                        placeholder="Enter your company name"
                        className="w-full rounded-[5px] border border-stone-300 bg-white px-4 py-2.5 text-[14.5px] text-[#20272B] transition-colors focus:border-[#E87500] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-[13px] font-semibold text-[#20272B]"
                      >
                        Email Address <span className="text-[#E87500]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className="w-full rounded-[5px] border border-stone-300 bg-white px-4 py-2.5 text-[14.5px] text-[#20272B] transition-colors focus:border-[#E87500] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-[12px] font-medium text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-1.5 block text-[13px] font-semibold text-[#20272B]"
                      >
                        Phone Number <span className="text-[#E87500]">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        className="w-full rounded-[5px] border border-stone-300 bg-white px-4 py-2.5 text-[14.5px] text-[#20272B] transition-colors focus:border-[#E87500] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-[12px] font-medium text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-1.5 block text-[13px] font-semibold text-[#20272B]"
                    >
                      Subject / Product Interest <span className="text-[#E87500]">*</span>
                    </label>
                    <input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. SS Benches, Facades, Custom Fabrication"
                      className="w-full rounded-[5px] border border-stone-300 bg-white px-4 py-2.5 text-[14.5px] text-[#20272B] transition-colors focus:border-[#E87500] focus:outline-none"
                    />
                    {errors.subject && (
                      <p className="mt-1 text-[12px] font-medium text-red-600">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-1.5 block text-[13px] font-semibold text-[#20272B]"
                    >
                      Your Message <span className="text-[#E87500]">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Share your project requirements, quantities, or questions..."
                      className="w-full rounded-[5px] border border-stone-300 bg-white px-4 py-2.5 text-[14.5px] text-[#20272B] transition-colors focus:border-[#E87500] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-[12px] font-medium text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-[5px] bg-[#E87500] px-6 py-3.5 font-['Oswald',sans-serif] text-[15px] font-bold tracking-[0.08em] text-white uppercase shadow-xs transition-colors hover:bg-[#cf6800] sm:w-auto"
                  >
                    Submit Enquiry &rarr;
                  </button>
                </form>
              ) : (
                <div className="rounded-[8px] border border-[#123D2D]/20 bg-[#F8F8F5] p-6 sm:p-8">
                  <h3 className="font-['Oswald',sans-serif] text-[22px] font-bold tracking-[0.03em] text-[#123D2D] uppercase">
                    Choose How You&apos;d Like To Contact Us
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-[#626B68]">
                    Your enquiry details are ready. Select your preferred application below—it will open with your message prepared, and you will only need to press <strong className="text-[#20272B]">SEND</strong>.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 rounded-[5px] bg-[#123D2D] px-5 py-3.5 font-['Oswald',sans-serif] text-[15px] font-bold tracking-[0.06em] text-white uppercase shadow-xs transition-colors hover:bg-[#0C2B20]"
                    >
                      Continue With WhatsApp
                    </a>

                    <a
                      href={buildMailtoUrl()}
                      className="inline-flex items-center justify-center gap-2.5 rounded-[5px] bg-[#E87500] px-5 py-3.5 font-['Oswald',sans-serif] text-[15px] font-bold tracking-[0.06em] text-white uppercase shadow-xs transition-colors hover:bg-[#cf6800]"
                    >
                      Continue With Gmail
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsSubmitted(false)}
                    className="mt-5 text-[13px] font-semibold text-[#123D2D] underline transition-colors hover:text-[#E87500]"
                  >
                    &larr; Edit Enquiry Details
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4 – WHY CONNECT WITH US / FAQ */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#123D2D]/20 bg-[#123D2D]/5 px-4 py-1 text-[11.5px] font-bold tracking-[0.14em] text-[#123D2D] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E87500]" />
              Customer Support &amp; Guidance
            </span>
            <h2 className="mt-4 font-['Oswald',sans-serif] text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold tracking-[0.02em] text-[#20272B] uppercase">
              Why Connect With Bharat Steel Furniture?
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CONNECT_CARDS.map((card, index) => (
              <div
                key={card.title}
                className="group relative overflow-hidden rounded-[10px] border border-stone-200 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-[#123D2D]/40 hover:shadow-lg"
              >
                <div className="mb-5 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-[8px] bg-[#123D2D] text-[#E87500] transition-colors duration-300 group-hover:bg-[#E87500] group-hover:text-white">
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      {card.icon}
                    </svg>
                  </div>
                  <span className="font-['Oswald',sans-serif] text-[26px] font-bold text-stone-200 transition-colors group-hover:text-[#E87500]/30">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="font-['Oswald',sans-serif] text-[18px] font-bold tracking-[0.04em] text-[#123D2D] uppercase">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.7] text-[#626B68]">
                  {card.description}
                </p>
                <div className="mt-5 h-[2px] w-10 bg-[#E87500]/60 transition-all duration-300 group-hover:w-16 group-hover:bg-[#E87500]" />
              </div>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="mx-auto mt-16 max-w-3xl">
            <div className="mb-7 text-center">
              <h3 className="font-['Oswald',sans-serif] text-[24px] font-bold tracking-[0.04em] text-[#20272B] uppercase">
                Frequently Asked Questions
              </h3>
              <div className="mx-auto mt-2 h-[3px] w-12 bg-[#E87500]" />
            </div>
            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.question}
                    className={`overflow-hidden rounded-[8px] border transition-colors ${
                      isOpen
                        ? 'border-[#123D2D]/40 bg-white shadow-sm'
                        : 'border-stone-200 bg-white hover:border-stone-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between px-6 py-4.5 text-left transition-colors"
                    >
                      <span className="font-['Oswald',sans-serif] text-[17px] font-semibold tracking-[0.02em] text-[#123D2D]">
                        {faq.question}
                      </span>
                      <span
                        className={`ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[16px] font-bold transition-colors ${
                          isOpen
                            ? 'bg-[#E87500] text-white'
                            : 'bg-[#F0F1ED] text-[#123D2D]'
                        }`}
                      >
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="border-t border-stone-100 bg-[#F8F8F5] px-6 py-4 text-[14.5px] leading-[1.75] text-[#626B68]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5 – PREMIUM CTA */}
      <section className="bg-[#123D2D] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1380px] px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto mb-4 h-[3px] w-14 bg-[#E87500]" />
          <h2 className="font-['Oswald',sans-serif] text-[clamp(2rem,4vw,3rem)] font-bold tracking-[0.02em] uppercase">
            Have A Project In Mind?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[15.5px] leading-[1.7] text-white/85">
            Let&apos;s discuss your requirements and explore how Bharat Steel Furniture can assist you.
          </p>
          <button
            type="button"
            onClick={() => scrollToSection('enquiry-form')}
            className="mt-7 inline-flex items-center gap-2 rounded-[4px] bg-[#E87500] px-7 py-3.5 font-['Oswald',sans-serif] text-[15px] font-bold tracking-[0.08em] text-white uppercase shadow-md transition-colors hover:bg-[#cf6800]"
          >
            Get In Touch &rarr;
          </button>
        </div>
      </section>
    </div>
  );
}
