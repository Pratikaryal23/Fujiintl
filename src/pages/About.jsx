import React, { useEffect } from "react";
import Button from "../components/Button";
import TestimonialSection from "../components/Testimonial";

const values = [
  {
    icon: "◈",
    title: "Integrity",
    desc: "We build relationships on transparency, honesty, and unwavering ethical standards in every engagement.",
  },
  {
    icon: "◉",
    title: "Commitment",
    desc: "We are dedicated to supporting our clients from the beginning until they achieve their goals. Our team ensures continuous guidance, timely updates, and reliable assistance throughout the entire visa process.",
  },
  {
    icon: "◇",
    title: "Excellence",
    desc: "We strive for the highest quality in our services. From documentation to counseling, we focus on accuracy, professionalism, and attention to detail to deliver the best possible outcomes.",
  },
  {
    icon: "◈",
    title: "Client-Centered Approach",
    desc: "Our clients are at the heart of everything we do. We listen, understand individual needs, and provide personalized solutions to help each person achieve their dreams of studying or working abroad.",
  },
];

const team = [
  { name: "Pradip Gharti", photo: "/pradeep.jpg" },
  { name: "Binod B.C.", photo: "/binod.jpg" },
  { name: "Anjila Karki", photo: "/Anjila Karki.png" },
  { name: "Sanjana Sunar", photo: "/sanjana.jpg" },
  { name: "Alina Gurung", photo: "/Alina Gurung.png" },
  { name: "Prajita Parajuli", photo: "/Parajita Parajuli.jpg" },
  { name: "Tej Bahadur Tamata", photo: "/Tej Bahadur Tamata.png" },
  { name: "Aarav Pandey", photo: "/Aarav Pandey.png" },
  { name: "Sadhana Kandel", photo: "/Sadhana Kandel.png" },
  { name: "Ajay G.C.", photo: "/Ajay G.C..png" },
  {
    name: "Chintan Manan Pokhrel",
    photo: "/Chintan Manan Pokhrel.jpg",
  },
  {
    name: "Sita Chaudhary",
    photo: "/Sita Kumari Chaudhary Tharu.jpg",
  },
];

const leadership = [
  { name: "Pradip Gharti", role: "CEO & Founder" },
  { name: "Binod B.C.", role: "Managing Director & Founder" },
];

const management = [
  { name: "Anjila Karki", role: "Documentation Officer" },
  { name: "Sanjana Sunar", role: "Admission Manager" },
  {
    name: "Alina Gurung",
    role: "Digital Marketing & Social Media Executive",
  },
  {
    name: "Prajita Parajuli",
    role: "Front Desk & Reception Executive",
  },
];

const instructors = [
  { name: "Aarav Pandey", role: "Japanese Language Instructor" },
  { name: "Sadhana Kandel", role: "Japanese Language Instructor" },
  { name: "Ajay G.C.", role: "Japanese Language Instructor" },
  {
    name: "Chintan Manan Pokhrel",
    role: "Japanese Language Instructor",
  },
];

const getPhoto = (name) =>
  team.find((member) => member.name === name)?.photo;

/* LEADERSHIP CARD */
function LeadershipCard({ name, role }) {
  const photo = getPhoto(name);

  return (
    <article className="group overflow-hidden rounded-2xl border border-[#E8E8E8] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="grid grid-cols-1 sm:grid-cols-[42%_58%]">
        {/* IMAGE */}
        <div className="relative h-[280px] overflow-hidden bg-gray-100 sm:h-full sm:min-h-[300px] md:min-h-[320px]">
          <img
            src={photo}
            alt={name}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* DETAILS */}
        <div className="flex flex-col justify-center p-5 sm:p-6 md:p-8">
          <span className="mb-3 block h-1 w-10 rounded-full bg-[#C8102E]" />

          <h3 className="text-xl font-bold text-[#1A1F2B] sm:text-2xl">
            {name}
          </h3>

          <p className="mt-2 text-sm font-medium text-[#C8102E] sm:text-base">
            {role}
          </p>

          <p className="mt-4 hidden text-sm leading-6 text-[#5F6368] sm:block">
            FUJI International Consultancy
          </p>
        </div>
      </div>
    </article>
  );
}

/* STANDARD TEAM CARD */
function TeamCard({ name, role }) {
  const photo = getPhoto(name);

  return (
    <article className="group overflow-hidden rounded-xl border border-[#E8E8E8] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="flex h-[230px] items-center justify-center overflow-hidden bg-white sm:h-[260px] md:h-[280px]">
        <img
          src={photo}
          alt={name}
          loading="lazy"
          className="h-full w-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>

      <div className="min-h-[95px] p-3 sm:p-4">
        <h3 className="text-sm font-bold leading-snug text-[#1A1F2B] sm:text-base">
          {name}
        </h3>

        <p className="mt-1.5 text-xs leading-relaxed text-[#C8102E] sm:text-sm">
          {role}
        </p>
      </div>
    </article>
  );
}

/* FEATURED TEAM CARD */
function FeaturedTeamCard({ name, role }) {
  const photo = getPhoto(name);

  return (
    <article className="group mx-auto w-full max-w-[270px] overflow-hidden rounded-xl border border-[#E8E8E8] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
      <div className="flex h-[240px] items-center justify-center overflow-hidden bg-white sm:h-[280px]">
        <img
          src={photo}
          alt={name}
          loading="lazy"
          className="h-full w-full object-contain object-center transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>

      <div className="min-h-[90px] p-3 text-center sm:p-4">
        <h3 className="text-sm font-bold leading-snug text-[#1A1F2B] sm:text-base">
          {name}
        </h3>

        <p className="mt-1.5 text-xs leading-relaxed text-[#C8102E] sm:text-sm">
          {role}
        </p>
      </div>
    </article>
  );
}

export default function About() {
  useEffect(() => {
    document.title = "About — FUJI International Consultancy";
  }, []);

  return (
    <>
      {/* HERO SECTION */}
      <section className="page-hero relative overflow-hidden bg-[#131313] py-28 text-white">
        <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-red-800/20 blur-[140px]" />

        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(230,0,19,0.12),transparent_35%)]" />

        <div className="container relative mx-auto px-6">
          <span className="eyebrow animate-fadeUp text-sm font-semibold uppercase tracking-widest text-red-500">
            Who We Are
          </span>

          <h1 className="animate-fadeUp delay-1 mb-6 mt-4 text-5xl font-bold leading-tight md:text-7xl">
            Built on Trust.
            <br />
            Driven by Results.
          </h1>

          <p className="animate-fadeUp delay-2 max-w-3xl text-lg leading-8 text-white/70">
            For over two decades, FUJI International Consultancy has been the
            partner of choice for organizations navigating the complexities of
            global business.
          </p>
        </div>
      </section>

      {/* OUR STORY */}
      <section className="section bg-white py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
            <div>
              <span className="eyebrow text-sm font-semibold uppercase tracking-widest text-red-600">
                Our Story
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight text-black md:text-4xl lg:text-5xl">
                From Tokyo to the World
              </h2>

              <div className="my-6 h-1 w-16 rounded-full bg-red-600" />

              <p className="mb-5 leading-relaxed text-gray-700">
                Welcome to FUJI International Consultancy, your trusted partner
                for student and working visa services. We are dedicated to
                guiding individuals who aspire to build their future abroad,
                especially in countries like Japan. With expert knowledge and
                personalized support, we ensure a smooth and reliable process
                from consultation to visa approval. Our goal is to make your
                international journey simple, transparent, and successful.
              </p>

              <p className="leading-relaxed text-gray-700">
                Our name — FUJI — reflects our philosophy: like Mount Fuji, we
                stand for permanence, clarity, and the ability to see farther
                than others. Every engagement is guided by a commitment to
                long-term value over short-term gain.
              </p>

              <div className="mt-9">
                <Button href="/contact" size="md" arrow>
                  Talk to Our Team
                </Button>
              </div>
            </div>

            <div className="w-full">
              <div className="flex flex-col gap-5">
                <div className="overflow-hidden rounded-[28px] shadow-xl">
                  <img
                    src="/image.png"
                    alt="FUJI International"
                    className="h-72 w-full object-cover transition duration-500 hover:scale-105 md:h-80 lg:h-[360px]"
                  />
                </div>

                <div className="flex gap-5">
                  <div className="h-44 w-1/2 overflow-hidden rounded-[28px] shadow-lg md:h-52">
                    <img
                      src="/fujiimage1.jpg"
                      alt="FUJI office"
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  </div>

                  <div className="h-44 w-1/2 overflow-hidden rounded-[28px] shadow-lg md:h-52">
                    <img
                      src="/fujiimage2.jpg"
                      alt="FUJI office"
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="overflow-hidden bg-gradient-to-b from-[#fff7f7] to-[#f8f9fc] py-24">
        <div className="container mx-auto px-6">
          <div className="mb-14 text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-red-600">
              Our Purpose
            </span>

            <h2 className="mt-4 text-3xl font-bold text-black md:text-4xl lg:text-5xl">
              Mission &amp; Vision
            </h2>

            <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-red-600" />
          </div>

          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-[28px] border border-red-100 bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl md:p-10">
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-red-500/5 blur-3xl" />

              <div className="relative z-10">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/10">
                  <span className="text-3xl text-red-600">◎</span>
                </div>

                <h3 className="mb-4 text-2xl font-bold text-black md:text-3xl">
                  Our Mission
                </h3>

                <div className="mb-5 h-1 w-14 rounded-full bg-red-600" />

                <p className="text-base leading-8 text-gray-600">
                  Our mission is to empower students and professionals by
                  providing accurate guidance, ethical services, and complete
                  support throughout their visa journey. We bridge the gap
                  between dreams and opportunities through trusted counseling
                  and expert assistance.
                </p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[28px] bg-[#111827] p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl md:p-10">
              <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-red-500/10 blur-3xl" />

              <div className="relative z-10">
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-500/15">
                  <span className="text-3xl text-red-500">◈</span>
                </div>

                <h3 className="mb-4 text-2xl font-bold text-white md:text-3xl">
                  Our Vision
                </h3>

                <div className="mb-5 h-1 w-14 rounded-full bg-red-600" />

                <p className="text-base leading-8 text-gray-300">
                  Our vision is to become a leading and trusted consultancy in
                  international education and employment, creating a future
                  where individuals can confidently access global opportunities
                  with the right guidance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="bg-gradient-to-b from-white to-gray-50 py-20">
        <div className="container mx-auto px-6">
          <div className="mb-14 text-center">
            <span className="text-sm font-semibold uppercase tracking-widest text-red-600">
              What We Stand For
            </span>

            <h2 className="mt-4 text-3xl font-bold text-black md:text-4xl lg:text-5xl">
              Our Core Values
            </h2>

            <div className="mx-auto mt-6 h-1 w-16 rounded-full bg-red-600" />
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
            {values.map(({ icon, title, desc }, index) => (
              <div
                key={title}
                className="group flex min-h-[240px] flex-col justify-start rounded-2xl border border-gray-100 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
                style={{ animationDelay: `${(index + 1) * 0.1}s` }}
              >
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/10 transition-transform duration-300 group-hover:scale-110">
                  <span className="text-2xl text-red-600">{icon}</span>
                </div>

                <h4 className="mb-3 text-lg font-bold leading-snug text-black md:text-xl">
                  {title}
                </h4>

                <p className="text-sm leading-7 text-gray-600 md:text-base">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section>
        <TestimonialSection />
      </section>

      {/* TEAM SECTION */}
      <section className="bg-[#F8F9FA] py-16 sm:py-20">
        <div className="container mx-auto px-6">
          {/* TEAM HEADING */}
          <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-red-600">
              The People Behind FUJI
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl md:text-5xl">
              Meet Our Team
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
              Meet the dedicated professionals who guide our students toward
              their academic and career goals in Japan.
            </p>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-red-600" />
          </div>

          {/* LEADERSHIP */}
          <div className="mb-12 sm:mb-16">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-7 w-1 rounded-full bg-red-600" />

              <h3 className="text-xl font-bold text-black sm:text-2xl">
                Leadership
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6">
              {leadership.map((member) => (
                <LeadershipCard key={member.name} {...member} />
              ))}
            </div>
          </div>

          {/* MANAGEMENT & OPERATIONS */}
          <div className="mb-12 sm:mb-16">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-7 w-1 rounded-full bg-red-600" />

              <h3 className="text-xl font-bold text-black sm:text-2xl">
                Management &amp; Operations
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {management.map((member) => (
                <TeamCard key={member.name} {...member} />
              ))}
            </div>
          </div>

          {/* ACADEMIC TEAM */}
          <div className="mb-12 sm:mb-16">
            <div className="mb-3 flex items-center gap-3">
              <span className="h-7 w-1 rounded-full bg-red-600" />

              <h3 className="text-xl font-bold text-black sm:text-2xl">
                Academic Team
              </h3>
            </div>

            <p className="mb-7 max-w-3xl text-sm leading-7 text-gray-600 sm:text-base">
              Our instructors and academic team are dedicated to building the
              language skills, knowledge and confidence our students need for
              their journey to Japan.
            </p>

            {/* ACADEMIC COORDINATOR */}
            <div className="mb-8">
              <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
                Academic Coordinator
              </p>

              <FeaturedTeamCard
                name="Tej Bahadur Tamata"
                role="Academic Coordinator"
              />
            </div>

            {/* JAPANESE LANGUAGE INSTRUCTORS */}
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
                Japanese Language Instructors
              </p>

              <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                {instructors.map((member) => (
                  <TeamCard key={member.name} {...member} />
                ))}
              </div>
            </div>
          </div>

          {/* OFFICE SUPPORT */}
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="h-7 w-1 rounded-full bg-red-600" />

              <h3 className="text-xl font-bold text-black sm:text-2xl">
                Office Support
              </h3>
            </div>

            <FeaturedTeamCard
              name="Sita Chaudhary"
              role="Office Support Staff"
            />
          </div>

          {/* CLOSING MESSAGE */}
          <div className="mt-12 rounded-2xl bg-[#111827] px-5 py-8 text-center sm:mt-16 sm:px-10">
            <h3 className="text-xl font-bold text-white sm:text-2xl">
              Together, We Build Your Future
            </h3>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
              At FUJI International Consultancy, our team is committed to
              supporting every step of your journey toward Japan.
            </p>

            <div className="mx-auto mt-5 h-1 w-12 rounded-full bg-red-600" />
          </div>
        </div>
      </section>
    </>
  );
}