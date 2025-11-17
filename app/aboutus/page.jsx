"use client";
import React, { useEffect, useRef } from 'react';
import { FaAward, FaUsers, FaBox, FaChartLine, FaShieldAlt, FaClock, FaTools, FaDollarSign, FaIndustry, FaLeaf } from 'react-icons/fa';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BackToTop from '@/Components/BackToTop';

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const heroRef = useRef(null);
  const heroTitleRef = useRef(null);
  const heroDecorRef = useRef(null);
  const heroDescRef = useRef(null);
  const journeyRef = useRef(null);
  const journeyTextRef = useRef(null);
  const journeyImageRef = useRef(null);
  const profileRef = useRef(null);
  const profileTableRef = useRef(null);
  const whyUsRef = useRef(null);
  const strengthCardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero Section Animation
      gsap.set([heroTitleRef.current, heroDecorRef.current, heroDescRef.current], { y: 50, opacity: 0 });

      const heroTl = gsap.timeline();
      heroTl.to(heroTitleRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      })
        .to(heroDecorRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "back.out(1.7)",
        }, "-=0.4")
        .to(heroDescRef.current, {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power2.out",
        }, "-=0.3");

      // Journey Section - Heading
      const journeyHeading = journeyRef.current?.querySelector('h2');
      const journeyDecor = journeyRef.current?.querySelector('.flex.items-center');

      if (journeyHeading && journeyDecor) {
        gsap.set(journeyHeading, { y: -50, opacity: 0 });
        gsap.set(journeyDecor, { scale: 0, opacity: 0 });
      }

      // Journey Section - Content
      gsap.set(journeyTextRef.current, { x: -100, opacity: 0 });
      gsap.set(journeyImageRef.current, { x: 100, opacity: 0 });

      const journeyTl = gsap.timeline({
        scrollTrigger: {
          trigger: journeyRef.current,
          start: "top 75%",
          end: "bottom 25%",
          toggleActions: "play none none reset",
        }
      });

      if (journeyHeading && journeyDecor) {
        journeyTl.to(journeyHeading, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
        })
          .to(journeyDecor, {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: "back.out(1.7)",
          }, "-=0.4");
      }

      journeyTl.to(journeyTextRef.current, {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      }, "-=0.4")
        .to(journeyImageRef.current, {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
        }, "-=0.6");

      // Profile Section - Heading
      const profileHeading = profileRef.current?.querySelector('h2');
      const profileDecor = profileRef.current?.querySelectorAll('.flex.items-center')[0];

      if (profileHeading && profileDecor) {
        gsap.set(profileHeading, { y: -50, opacity: 0 });
        gsap.set(profileDecor, { scale: 0, opacity: 0 });
      }

      gsap.set(profileTableRef.current, { y: 80, opacity: 0 });

      const profileTl = gsap.timeline({
        scrollTrigger: {
          trigger: profileRef.current,
          start: "top 75%",
          end: "bottom 25%",
          toggleActions: "play none none reset",
        }
      });

      if (profileHeading && profileDecor) {
        profileTl.to(profileHeading, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
        })
          .to(profileDecor, {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: "back.out(1.7)",
          }, "-=0.4");
      }

      profileTl.to(profileTableRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: "power3.out",
      }, "-=0.3");

      // Why Us Section - Heading
      const whyUsHeading = whyUsRef.current?.querySelector('h2');
      const whyUsDecor = whyUsRef.current?.querySelector('.flex.items-center');

      if (whyUsHeading && whyUsDecor) {
        gsap.set(whyUsHeading, { y: -50, opacity: 0 });
        gsap.set(whyUsDecor, { scale: 0, opacity: 0 });
      }

      gsap.set(strengthCardsRef.current, { y: 80, opacity: 0 });

      const whyUsTl = gsap.timeline({
        scrollTrigger: {
          trigger: whyUsRef.current,
          start: "top 75%",
          end: "bottom 25%",
          toggleActions: "play none none reset",
        }
      });

      if (whyUsHeading && whyUsDecor) {
        whyUsTl.to(whyUsHeading, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
        })
          .to(whyUsDecor, {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: "back.out(1.7)",
          }, "-=0.4");
      }

      whyUsTl.to(strengthCardsRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
      }, "-=0.3");

    }, heroRef);

    return () => ctx.revert();
  }, []);

  const strengths = [
    {
      title: "Wide Product Range",
      desc: "High-quality chemical solutions available in diverse categories.",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
        />
      ),
    },
    {
      title: "Expert Professionals",
      desc: "A skilled and dedicated team ensuring reliable performance.",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
        />
      ),
    },
    {
      title: "Proven Track Record",
      desc: "Strong reputation for timely delivery and consistent quality.",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      ),
    },
    {
      title: "Transparent Dealings",
      desc: "Honest communication and clear transactions with clients.",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      ),
    },
    {
      title: "Prompt Delivery",
      desc: "Efficient logistics network ensuring on-time dispatch every time.",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      ),
    },
    {
      title: "Modern Infrastructure",
      desc: "Well-equipped warehouse and facilities for safe material storage.",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
        />
      ),
    },
    {
      title: "Customized Solutions",
      desc: "Tailor-made formulations to meet unique industrial needs.",
      icon: (
        <>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </>
      ),
    },
    {
      title: "Competitive Pricing",
      desc: "Affordable rates with no compromise on product quality.",
      icon: (
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      ),
    },
  ];



  return (
    <div className="min-h-screen bg-[var(--color-background)] pt-20">

      {/* Hero Section */}
      <section ref={heroRef} className="relative bg-[var(--color-slate-900)] text-white py-20 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto text-center">
          <h1 ref={heroTitleRef} className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">About G-Noxa Group</h1>
          <div ref={heroDecorRef} className="flex items-center justify-center gap-1 mt-4">
            <div className="w-2 h-2 bg-[var(--color-gold)] rounded-full"></div>
            <div className="w-20 h-1 bg-[var(--color-gold)] rounded-full"></div>
            <div className="w-3 h-3 bg-[var(--color-gold)] rounded-full"></div>
            <div className="w-20 h-1 bg-[var(--color-gold)] rounded-full"></div>
            <div className="w-2 h-2 bg-[var(--color-gold)] rounded-full"></div>
          </div>
          <p ref={heroDescRef} className="text-lg md:text-xl text-gray-300 mt-6 max-w-3xl mx-auto">
            Leading manufacturer of premium biochemical products since 2017
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section ref={journeyRef} className='bg-[var(--color-background)] py-8 md:py-12 px-4 md:px-8'>
        <div className="max-w-7xl mx-auto">
          {/* Section Heading */}
          <div className="text-center mb-6 md:mb-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--color-slate-900)] mb-3">
              Our Journey
            </h2>
            <div className="flex items-center justify-center gap-1 mt-2">
              <div className="w-2 h-2 bg-[var(--color-slate-900)] rounded-full"></div>
              <div className="w-20 h-1 bg-[var(--color-slate-900)] rounded-full"></div>
              <div className="w-3 h-3 bg-[var(--color-slate-900)] rounded-full"></div>
              <div className="w-20 h-1 bg-[var(--color-slate-900)] rounded-full"></div>
              <div className="w-2 h-2 bg-[var(--color-slate-900)] rounded-full"></div>
            </div>
          </div>
          <div className="grid md:grid-cols-5 gap-6 md:gap-10 px-4 md:px-0">
            <div ref={journeyTextRef} className="md:col-span-3 space-y-4 md:space-y-6 text-center md:text-left">
              <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
                Founded in 2017, G-Noxa Group has established itself as a prominent manufacturer and service provider in the biochemical industry, operating from Ahmedabad, Gujarat, India. We specialize in the production and distribution of high-quality biochemical products including Bromelain Powder, Pepsin Powder, Herbal Manjistha Extract, and various specialized biochemical solutions.
              </p>
              <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
                Under the strategic leadership of <span className="font-semibold text-[var(--color-slate-900)]">Mr. Girishbhai Mafatlal Patel</span>, our proprietorship firm has built a strong foundation based on quality excellence, customer trust, and reliable service delivery. We serve diverse industries with precision-engineered biochemical solutions that meet the highest standards of purity and effectiveness.
              </p>
              <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
                As both a service provider and wholesale supplier, we focus on delivering customized solutions tailored to our clients&apos; specific requirements. Our commitment to transparent business practices and consistent quality has earned us the trust of customers across various sectors of the biochemical industry.
              </p>
            </div>
            <div ref={journeyImageRef} className="hidden md:flex md:col-span-2 rounded-lg flex-col justify-center items-center">
              {/* Chemical Manufacturing Unit Image */}
              <div className="w-full h-96 mb-6 rounded-lg overflow-hidden shadow-xl">
                <img
                  src="/images/about/about.jpg"
                  alt="Chemical Manufacturing Unit"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Profile */}
      <section ref={profileRef} className="bg-white py-8 md:py-12 px-4 md:px-8">
        <div className="max-w-7xl mx-auto text-center mb-6 md:mb-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--color-slate-900)] mb-3">
            Our Corporate Profile
          </h2>
          <div className="flex items-center justify-center gap-1 mt-2">
            <div className="w-2 h-2 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-20 h-1 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-3 h-3 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-20 h-1 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-2 h-2 bg-[var(--color-slate-900)] rounded-full"></div>
          </div>
        </div>

        <div ref={profileTableRef} className="rounded-lg shadow-lg max-w-5xl mx-auto">
          <div className="overflow-x-auto shadow-lg rounded-lg">
            <table className="min-w-full bg-white border-2 border-gray-200">
              <tbody className="divide-y divide-gray-200">

                {/* Row 1 */}
                <tr className="hover:bg-[var(--color-background)] transition-colors duration-200">
                  <td className="py-4 px-6 text-sm font-bold text-[var(--color-slate-900)] uppercase tracking-wide border-r-2 border-gray-300 w-1/3">
                    Nature of Business
                  </td>
                  <td className="py-4 px-6 text-base text-[var(--color-text-secondary)] font-medium">
                    Service Provider & Wholesale Business
                  </td>
                </tr>

                {/* Row 2 */}
                <tr className="hover:bg-[var(--color-background)] transition-colors duration-200">
                  <td className="py-4 px-6 text-sm font-bold text-[var(--color-slate-900)] uppercase tracking-wide border-r-2 border-gray-300">
                    Year of Establishment
                  </td>
                  <td className="py-4 px-6 text-base text-[var(--color-text-secondary)] font-medium">2017</td>
                </tr>

                {/* Row 3 */}
                <tr className="hover:bg-[var(--color-background)] transition-colors duration-200">
                  <td className="py-4 px-6 text-sm font-bold text-[var(--color-slate-900)] uppercase tracking-wide border-r-2 border-gray-300">
                    Legal Status
                  </td>
                  <td className="py-4 px-6 text-base text-[var(--color-text-secondary)] font-medium">
                    Proprietorship Firm
                  </td>
                </tr>

                {/* Row 4 */}
                <tr className="hover:bg-[var(--color-background)] transition-colors duration-200">
                  <td className="py-4 px-6 text-sm font-bold text-[var(--color-slate-900)] uppercase tracking-wide border-r-2 border-gray-300">
                    Team Size
                  </td>
                  <td className="py-4 px-6 text-base text-[var(--color-text-secondary)] font-medium">
                    Up to 10 Professionals
                  </td>
                </tr>

                {/* Row 5 */}
                <tr className="hover:bg-[var(--color-background)] transition-colors duration-200">
                  <td className="py-4 px-6 text-sm font-bold text-[var(--color-slate-900)] uppercase tracking-wide border-r-2 border-gray-300">
                    Annual Turnover
                  </td>
                  <td className="py-4 px-6 text-base text-[var(--color-text-secondary)] font-medium">₹40 Lakh</td>
                </tr>

                {/* Row 6 */}
                <tr className="hover:bg-[var(--color-background)] transition-colors duration-200">
                  <td className="py-4 px-6 text-sm font-bold text-[var(--color-slate-900)] uppercase tracking-wide border-r-2 border-gray-300">
                    Registered Office
                  </td>
                  <td className="py-4 px-6 text-base text-[var(--color-text-secondary)] font-medium">
                    FF/105, Coral Complex, Sola Science City Road, Sola, Ahmedabad – 380060, Gujarat, India
                  </td>
                </tr>

                {/* Row 7 */}
                <tr className="hover:bg-[var(--color-background)] transition-colors duration-200">
                  <td className="py-4 px-6 text-sm font-bold text-[var(--color-slate-900)] uppercase tracking-wide border-r-2 border-gray-300">
                    GST Number
                  </td>
                  <td className="py-4 px-6 text-base text-[var(--color-text-secondary)] font-medium">24AMOPP2076P1ZC</td>
                </tr>

                {/* Row 8 */}
                <tr className="hover:bg-[var(--color-background)] transition-colors duration-200">
                  <td className="py-4 px-6 text-sm font-bold text-[var(--color-slate-900)] uppercase tracking-wide border-r-2 border-gray-300">
                    IEC Code
                  </td>
                  <td className="py-4 px-6 text-base text-[var(--color-text-secondary)] font-medium">AMOPP2076P</td>
                </tr>

                {/* Row 9 */}
                <tr className="hover:bg-[var(--color-background)] transition-colors duration-200">
                  <td className="py-4 px-6 text-sm font-bold text-[var(--color-slate-900)] uppercase tracking-wide border-r-2 border-gray-300">
                    Banking Partner
                  </td>
                  <td className="py-4 px-6 text-base text-[var(--color-text-secondary)] font-medium">Union Bank of India</td>
                </tr>

                {/* Row 10 */}
                <tr className="hover:bg-[var(--color-background)] transition-colors duration-200">
                  <td className="py-4 px-6 text-sm font-bold text-[var(--color-slate-900)] uppercase tracking-wide border-r-2 border-gray-300">
                    Payment Options
                  </td>
                  <td className="py-4 px-6 text-base text-[var(--color-text-secondary)] font-medium">
                    Credit Card, Cash, Cheque, DD
                  </td>
                </tr>

              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Why G-Noxa Chemical */}
      <section ref={whyUsRef} className="max-w-7xl mx-auto bg-[var(--color-background)] py-12">
        {/* Section Heading */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--color-slate-900)] mb-3">
            Why G-Noxa Group
          </h2>
          <div className="flex items-center justify-center gap-1 mt-2">
            <div className="w-2 h-2 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-20 h-1 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-3 h-3 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-20 h-1 bg-[var(--color-slate-900)] rounded-full"></div>
            <div className="w-2 h-2 bg-[var(--color-slate-900)] rounded-full"></div>
          </div>
        </div>

        <div className="overflow-hidden max-w-7xl mx-auto">
          <div className="p-8 md:p-12">

            {/* Strength Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {strengths.map((item, index) => (
                <div
                  key={index}
                  ref={(el) => (strengthCardsRef.current[index] = el)}
                  className="group bg-white border-2 border-gray-200 rounded-xl shadow-lg p-6 
            hover:border-[var(--color-gold)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1 
            flex flex-col items-center justify-between text-center 
            h-55 w-full"
                >
                  <div
                    className="w-14 h-14 bg-[var(--color-gold)]/20 rounded-full flex items-center justify-center mb-4 
            group-hover:bg-[var(--color-slate-900)] transition-colors duration-300"
                  >
                    <svg
                      className="w-10 h-10 text-[var(--color-slate-900)] group-hover:text-white transition-colors"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      {item.icon}
                    </svg>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-[var(--color-slate-900)] mb-2 leading-tight">
                      {item.title}
                    </h3>
                    <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      <section className="bg-[var(--color-slate-900)] text-gray-300 py-6">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <p className="text-sm text-gray-400 text-center">
            <span className="text-[var(--color-gold)] font-semibold">DISCLAIMER:</span> No drug is sold without a valid prescription.
          </p>

        </div>
      </section>

      <BackToTop />

    </div>
  );
}