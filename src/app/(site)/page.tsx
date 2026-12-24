import type { Metadata } from "next";
import Link from "next/link";
import { preload } from "react-dom";
import { BeforeAfterCompare } from "@/components/BeforeAfterCompare";
import { Carousel } from "@/components/Carousel";
import { ClickableCard } from "@/components/ClickableCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HeroSlider } from "@/components/HeroSlider";
import { ArrowRightIcon, StarIcon } from "@/components/Icons";
import { InquiryForm } from "@/components/InquiryForm";
import { RevealSection } from "@/components/RevealSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { DEFAULT_HOME_CONTENT } from "@/data/corePagesDefaults";
import { getDynamicPageMetadata, getPageContent } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageMetadata("index");
}

const HOME_TECH_CARDS = [
  {
    image: "/assets/images/technologies/techonologies1.webp",
    alt: "CBCT 3D Imaging Vatech A9",
    badge: "Vatech A9",
    name: "CBCT 3D Imaging",
    desc: "Captures high-resolution 3D scans of teeth, jawbone, and nerves for safer, faster, and more accurate implant planning.",
  },
  {
    image: "/assets/images/technologies/techonologies2.webp",
    alt: "Dental Lasers Dentsply Sirona",
    badge: "Dentsply Sirona",
    name: "Dental Lasers",
    desc: "Minimally invasive laser procedures that reduce pain, swelling, and bleeding while promoting faster healing.",
  },
  {
    image: "/assets/images/technologies/techonologies3.webp",
    alt: "Osstem K3 Dental Chair",
    badge: "South Korea",
    name: "Osstem K3 Dental Chair",
    desc: "Imported ergonomic dental chair engineered for maximum patient comfort and smooth positioning during treatments.",
  },
  {
    image: "/assets/images/technologies/techonologies4.webp",
    alt: "Nitrous Oxide Laughing Gas Sedation",
    badge: "Slim Master CS/AT-SM",
    name: "Nitrous Oxide (Laughing Gas)",
    desc: "Gentle conscious sedation that keeps anxious patients calm and relaxed while wearing off quickly after treatment.",
  },
  {
    image: "/assets/images/technologies/techonologies5.webp",
    alt: "3Shape TRIOS 3 Intraoral Scanner",
    badge: "Intraoral Scanner",
    name: "3Shape TRIOS 3",
    desc: "Captures precise 3D digital tooth impressions without messy molds for faster, better-fitting crowns and aligners.",
  },
  {
    image: "/assets/images/technologies/techonologies6.webp",
    alt: "W&H Physiodispenser and Nobel Biocare Implants",
    badge: "W&H + Nobel Biocare",
    name: "Trusted Implant Solutions",
    desc: "Precision W&H physiodispenser paired with globally proven Nobel Biocare (Sweden) implants for lasting results.",
  },
  {
    image: "/assets/images/technologies/techonologies7.webp",
    alt: "Melag Germany Sterilisation Autoclave",
    badge: "Melag Germany",
    name: "Medical-Grade Sterilisation",
    desc: "Strict ultrasonic cleaning and German Melag autoclave protocols ensuring a safe, infection-free environment.",
  },
];

const HOME_FAQS = [
  {
    question: "How often should I visit the dentist?",
    answerHtml:
      "<p>It is recommended to visit the dentist every 6 months for a check-up and cleaning. Regular visits help detect problems early and maintain healthy teeth.</p>",
  },
  {
    question: "Are dental treatments painful?",
    answerHtml:
      "<p>At <strong>Forever Smiles in Mullanpur Dakha, Ludhiana</strong>, most modern dental treatments are comfortable and performed with proper anaesthesia. Our focus is to ensure minimal discomfort during procedures.</p>",
  },
  {
    question: "How long does teeth whitening last?",
    answerHtml:
      "<p>Teeth whitening results can last from several months to a few years. Good oral hygiene and avoiding staining foods help maintain the results.</p>",
  },
  {
    question: "What is a root canal treatment?",
    answerHtml:
      "<p>A root canal removes infection from inside the tooth to relieve pain. It helps save your natural tooth and prevents extraction.</p>",
  },
  {
    question: "Are dental aligners better than braces?",
    answerHtml:
      "<p>Aligners are clear and removable, making them more discreet and convenient. The right option depends on your dental condition and treatment needs.</p>",
  },
  {
    question: "What dental services does Forever Smiles offer?",
    answerHtml:
      "<p>Our <strong>Best Dentist in Mullanpur</strong> provides complete dental care for kids and adults, including preventive dentistry, root canals, aligners, implants, smile makeovers, and general treatments. All services are available under one roof for your convenience.</p>",
  },
  {
    question: "Is treatment at Forever Smiles safe and hygienic?",
    answerHtml:
      "<p>Yes, we follow strict international sterilization protocols aligned with ADA and OSHA guidelines. Your safety, comfort, and hygiene are our top priorities at <strong>Best Clinic in Punjab</strong> at every stage of treatment.</p>",
  },
  {
    question: "Do you offer painless and advanced dental treatments?",
    answerHtml:
      "<p>We use modern technology like laser dentistry and advanced clinical tools to ensure precise, minimally invasive, and comfortable treatments for every patient.</p>",
  },
];

export default async function HomePage() {
  const content = await getPageContent("index", DEFAULT_HOME_CONTENT);
  const firstHeroSlide = content.heroSlides?.[0];
  if (firstHeroSlide) {
    preload(firstHeroSlide.mobile, {
      as: "image",
      media: "(max-width: 768px)",
      fetchPriority: "high",
    });
    preload(firstHeroSlide.desktop, {
      as: "image",
      media: "(min-width: 769px)",
      fetchPriority: "high",
    });
  }

  const adultCards = [
    <ClickableCard
      key="aligners"
      as="article"
      href="/dental-aligners-invisalign"
      className="adult-card"
    >
      <div className="adult-card-image-wrap">
        <img
          src="/assets/images/adult1.webp"
          alt="Dental Aligners (Invisalign)"
          width={312}
          height={350}
          className="adult-card-image"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="adult-card-content">
        <h3 className="adult-card-title">Dental Aligners (Invisalign)</h3>
        <p className="adult-card-desc">
          Custom-made, removable, clear plastic aligners are used that gently
          straighten your teeth. They are discreet alternatives to the
          traditional metal braces and are ideal for crowding, spacing, and bite
          issues (mild to moderate).
        </p>
      </div>
    </ClickableCard>,

    <ClickableCard
      key="smile"
      as="article"
      href="/smile-makeover"
      className="adult-card"
    >
      <div className="adult-card-image-wrap">
        <img
          src="/assets/images/adult2.webp"
          alt="Smile Makeover"
          width={312}
          height={350}
          className="adult-card-image"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="adult-card-content">
        <h3 className="adult-card-title">Smile Makeover</h3>
        <p className="adult-card-desc">
          Enhance your smile with customized cosmetic treatments tailored to your
          requirements.
        </p>
        <div className="adult-card-links">
          <Link href="/smile-makeover" className="adult-card-link">
            Teeth Whitening <ArrowRightIcon />
          </Link>
          <Link href="/smile-makeover" className="adult-card-link">
            Veneers <ArrowRightIcon />
          </Link>
          <Link href="/smile-makeover" className="adult-card-link">
            Tooth Jewellery <ArrowRightIcon />
          </Link>
          <Link href="/smile-makeover" className="adult-card-link">
            Gum Contouring <ArrowRightIcon />
          </Link>
          <Link href="/smile-makeover" className="adult-card-link">
            Cosmetic Bonding <ArrowRightIcon />
          </Link>
          <p className="adult-card-desc">
            We combine aesthetics and precision to create a naturally beautiful,
            confident smile.
          </p>
        </div>
      </div>
    </ClickableCard>,

    <ClickableCard
      key="laser"
      as="article"
      href="/laser-dentistry"
      className="adult-card"
    >
      <div className="adult-card-image-wrap">
        <img
          src="/assets/images/adult3.webp"
          alt="Laser Dentistry"
          width={312}
          height={350}
          className="adult-card-image"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="adult-card-content">
        <h3 className="adult-card-title">Laser Dentistry</h3>
        <p className="adult-card-desc">
          Advanced laser technology is used for precise and minimally invasive
          dental procedures. It helps reduce bleeding, supports faster healing,
          and improves comfort during gum treatments, cavity care, and other
          dental procedures.
        </p>
      </div>
    </ClickableCard>,

    <ClickableCard
      key="implants"
      as="article"
      href="/dental-implants"
      className="adult-card"
    >
      <div className="adult-card-image-wrap">
        <img
          src="/assets/images/adult4.webp"
          alt="Dental Implants"
          width={312}
          height={350}
          className="adult-card-image"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="adult-card-content">
        <h3 className="adult-card-title">Dental Implants</h3>
        <p className="adult-card-desc">
          Permanent tooth replacement solution that restores function and
          natural appearance.
        </p>
      </div>
    </ClickableCard>,

    <ClickableCard
      key="rct"
      as="article"
      href="/root-canal-treatment"
      className="adult-card"
    >
      <div className="adult-card-image-wrap">
        <img
          src="/assets/images/adult5.webp"
          alt="Root Canal Treatment"
          width={312}
          height={350}
          className="adult-card-image"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="adult-card-content">
        <h3 className="adult-card-title">Root Canal Treatment</h3>
        <p className="adult-card-desc">
          Removes infection from inside the tooth and preserves your natural
          tooth structure for normal chewing and function.
        </p>
      </div>
    </ClickableCard>,

    <ClickableCard
      key="dentures"
      as="article"
      href="/dentures-rpds"
      className="adult-card"
    >
      <div className="adult-card-image-wrap">
        <img
          src="/assets/images/adult6.webp"
          alt="Dentures / RPDs"
          width={312}
          height={350}
          className="adult-card-image"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="adult-card-content">
        <h3 className="adult-card-title">Dentures / RPDs</h3>
        <p className="adult-card-desc">
          Removable prosthetic solutions to replace missing teeth and improve
          speech, chewing, and facial appearance.
        </p>
      </div>
    </ClickableCard>,

    <ClickableCard
      key="general"
      as="article"
      href="/general-dentistry"
      className="adult-card"
    >
      <div className="adult-card-image-wrap">
        <img
          src="/assets/images/adult7.webp"
          alt="General Dentistry"
          width={312}
          height={350}
          className="adult-card-image"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="adult-card-content">
        <h3 className="adult-card-title">General Dentistry</h3>
        <p className="adult-card-desc">
          Routine check-ups, cleanings, and preventive care to maintain oral
          health. Perform treatments like crowns &amp; bridges, dental fillings,
          scaling and polishing, gum treatment, and wisdom tooth removal.
        </p>
      </div>
    </ClickableCard>,

    <ClickableCard
      key="fmr"
      as="article"
      href="/full-mouth-rehabilitation"
      className="adult-card"
    >
      <div className="adult-card-image-wrap">
        <img
          src="/assets/images/adult8.webp"
          alt="Full Mouth Rehabilitation"
          width={312}
          height={350}
          className="adult-card-image"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="adult-card-content">
        <h3 className="adult-card-title">Full Mouth Rehabilitation</h3>
        <p className="adult-card-desc">
          Comprehensive treatment plan to restore function, comfort, and overall
          dental health.
        </p>
      </div>
    </ClickableCard>,
  ];

  const techCards = HOME_TECH_CARDS.map((card, idx) => (
    <article key={idx} className="home-tech-card">
      <div className="home-tech-img-wrap">
        <img
          src={card.image}
          alt={card.alt}
          width={388}
          height={320}
          className="home-tech-img"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="home-tech-body">
        <span className="home-tech-badge">{card.badge}</span>
        <h3 className="home-tech-name">{card.name}</h3>
        <p className="home-tech-desc">{card.desc}</p>
      </div>
    </article>
  ));

  return (
    <main id="main-content">
      <HeroSlider
        slides={content.heroSlides}
        ratingText={content.heroRatingText}
      />

      <section className="stats">
        <div className="container">
          <h2 className="sr-only">Clinic Statistics</h2>
          <p
            className="stats-description"
            dangerouslySetInnerHTML={{ __html: content.statsDescriptionHtml }}
          />
          <div className="stats-grid">
            {content.stats.map((stat, idx) => (
              <div key={idx} className="stat-item">
                <div className="stat-icon">
                  <img
                    src={stat.icon}
                    alt={stat.alt}
                    width={50}
                    height={50}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="stat-content">
                  <p className="stat-number">{stat.number}</p>
                  <p className="stat-label">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <svg
          className="service-curve"
          viewBox="0 0 1200 180"
          preserveAspectRatio="none"
        >
          <path d="M0,180 C300,0 900,0 1200,180 Z" fill="#EDEDED" />
        </svg>
      </section>

      <section className="services">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Dental Care for Kids</h2>
          </div>

          <div className="services-list">
            <ClickableCard href="/preventive-dentistry" className="service-card">
              <div className="service-content">
                <div className="service-icon">
                  <img
                    src="/assets/images/careicon1.png"
                    alt="Preventive Dentistry Icon"
                    width={53}
                    height={50}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="service-text">
                  <h3 className="service-title">Preventive Dentistry</h3>
                  <p className="service-description">
                    Maintain strong, healthy, cavity-free teeth with regular
                    dental checkups and preventive treatments that protect
                    against gum disease, enamel wear, and tooth decay. Our
                    preventive dental care includes professional fluoride
                    applications and properly fitted dental sealants for
                    long-lasting protection.
                  </p>
                  <div className="service-links">
                    <Link href="/fluoride-application" className="service-link">
                      Fluoride Application <ArrowRightIcon />
                    </Link>
                    <Link
                      href="/pit-and-fissure-sealants"
                      className="service-link"
                    >
                      Pit &amp; Fissure Sealants <ArrowRightIcon />
                    </Link>
                  </div>
                </div>
              </div>
              <div className="service-image">
                <img
                  src="/assets/images/care1.webp"
                  alt="Preventive Dentistry"
                  width={640}
                  height={420}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </ClickableCard>

            <ClickableCard
              href="/kids-root-canal-treatment"
              className="service-card"
            >
              <div className="service-content">
                <div className="service-icon">
                  <img
                    src="/assets/images/careicon2.png"
                    alt="Root Canal Icon"
                    width={61}
                    height={40}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="service-text">
                  <h3 className="service-title">Root Canal Treatment</h3>
                  <p className="service-description">
                    Treats bacteria from the infected root canal, prevents the
                    tooth&apos;s reinfection, and saves the natural tooth to
                    smile and chew with no complications.
                  </p>
                </div>
              </div>
              <div className="service-image">
                <img
                  src="/assets/images/care2.webp"
                  alt="Root Canal Treatment"
                  width={640}
                  height={420}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </ClickableCard>

            <ClickableCard href="/kids-dental-aligners" className="service-card">
              <div className="service-content">
                <div className="service-icon">
                  <img
                    src="/assets/images/careicon3.png"
                    alt="Dental Aligners Icon"
                    width={49}
                    height={60}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="service-text">
                  <h3 className="service-title">Dental Aligners</h3>
                  <p className="service-description">
                    Transparent, removable medical-grade plastic aligners will
                    be used to straighten teeth in kids and adults, without
                    replacing traditional braces.
                  </p>
                </div>
              </div>
              <div className="service-image">
                <img
                  src="/assets/images/care3.webp"
                  alt="Dental Aligners"
                  width={640}
                  height={420}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </ClickableCard>
          </div>
        </div>
      </section>

      <section className="adult-care" id="adult-care">
        <div className="container">
          <div className="adult-care-header">
            <h2 className="adult-care-title">Dental Care for Adults</h2>
            <p className="adult-care-text">
              From routine checkups to advanced treatments, we help you address
              all your dental concerns with confidence. At Forever Smiles, we
              focus on building a strong, healthy oral care routine tailored to
              your needs. Patients searching for the{" "}
              <strong>Best Dental Clinic in Punjab</strong> and the{" "}
              <strong>Best Dental Clinic in Mullanpur</strong> trust us for
              complete dental care under one roof.
            </p>
          </div>

          <Carousel
            className="adult-care-carousel"
            items={adultCards}
            itemsDesktop={3.5}
            itemsTablet={2}
            itemsMobile={1}
            gap={0}
            autoplayMs={4000}
          />
        </div>
      </section>

      <section className="experts" id="experts">
        <div className="container">
          <div className="experts-header">
            <h2 className="experts-title">Meet Our Experts</h2>
          </div>

          <div className="experts-grid">
            <article className="expert-card">
              <img
                src="/assets/images/dritanshu.webp"
                alt="Dr. Itanshu Goel"
                width={640}
                height={420}
                className="expert-image"
                loading="lazy"
                decoding="async"
              />
              <div className="expert-overlay">
                <h3 className="expert-name">Dr. Itanshu Goel</h3>
                <p className="expert-role">
                  BDS, MDS (Prosthodontics &amp; Implantology) Advanced Oral
                  Implantology (ILAPEO University, Brazil) Advanced Basal
                  Implant | Training (IHDE Switzerland)
                </p>
                <Link href="/about-us" className="expert-btn">
                  View Details
                </Link>
              </div>
            </article>

            <article className="expert-card">
              <img
                src="/assets/images/drshifali.webp"
                alt="Dr. Shifali Goel"
                width={640}
                height={420}
                className="expert-image"
                loading="lazy"
                decoding="async"
              />
              <div className="expert-overlay">
                <h3 className="expert-name">Dr. Shifali Goel</h3>
                <p className="expert-role">
                  BDS, MDS (Endodontics) Gold Medalist Root Canal Specialist
                </p>
                <Link href="/about-us" className="expert-btn">
                  View Details
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section>
        <img
          className="about-bg"
          src="/assets/images/about-bg.webp"
          alt=""
          width={1440}
          height={711}
          loading="lazy"
          decoding="async"
        />
      </section>

      <section className="about-section" id="about">
        <div className="container">
          <div className="about-visual">
            <article className="about-tooth-card">
              <img
                className="teeth-img"
                src="/assets/images/teeth-bg.webp"
                alt=""
                width={1600}
                height={1407}
                loading="lazy"
                decoding="async"
              />
              <h2 className="about-title">About Forever Smiles</h2>
              <p className="about-text">
                At Forever Smiles, we understand that every smile is different
                and requires personalized care. Our approach focuses on creating
                treatment plans that match your individual needs, dental
                condition, and aesthetic goals. From preventive check-ups and
                hygiene care to advanced restorative and cosmetic procedures, we
                provide all dental treatments under one roof. Our team
                prioritizes precision, comfort, and long-term oral health at
                every step. Recognized by many families as the{" "}
                <strong>Best Dental Clinic in Jagraon</strong>, we are committed
                to helping you achieve a healthy, confident, and naturally
                beautiful smile through thoughtful planning and modern dental
                techniques.{" "}
                <Link href="/about-us" className="about-read-more">
                  Read more about Forever Smiles
                </Link>
              </p>
              <div className="about-google-badge" aria-label="Google Rating">
                <img
                  src="/assets/images/google.png"
                  alt="Google"
                  width={103}
                  height={35}
                  loading="lazy"
                  decoding="async"
                />
                <div className="about-google-stars" role="img" aria-label="5 out of 5 stars">
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                  <StarIcon />
                </div>
                <p>4.8 STAR</p>
                <p>671 REVIEWS</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="sterilization" id="sterilization">
        <div className="container">
          <div className="sterilization-header">
            <h2 className="sterilization-title">
              International Standard Sterilization
            </h2>
            <p className="sterilization-text">
              We follow a strict four-step sterilization protocol for all
              non-disposable instruments to maintain the highest levels of
              hygiene and patient safety. Our clinic follows internationally
              recommended sterilization guidelines and monitoring procedures.
              All processes align with standards set by the American Dental
              Association (ADA) and the Occupational Safety and Health
              Administration (OSHA), ensuring a safe and controlled clinical
              environment at every stage of treatment.
            </p>
          </div>

          <div className="sterilization-grid">
            <article className="sterile-card">
              <img
                src="/assets/images/standard1.webp"
                alt="Tier 1"
                width={290}
                height={184}
                className="sterile-card-image"
                loading="lazy"
                decoding="async"
              />
              <h3 className="sterile-card-title">TIER 1</h3>
              <p className="sterile-card-desc">
                Scrubbing The Instruments Thoroughly In Warm Running Water
              </p>
            </article>

            <article className="sterile-card">
              <img
                src="/assets/images/standard2.webp"
                alt="Tier 2"
                width={290}
                height={184}
                className="sterile-card-image"
                loading="lazy"
                decoding="async"
              />
              <h3 className="sterile-card-title">TIER 2</h3>
              <p className="sterile-card-desc">
                Biosonic- Ultra Sonic Cleaning Aid For Chemical &amp; Ultrasonic
                Sterilization
              </p>
            </article>

            <article className="sterile-card">
              <img
                src="/assets/images/standard3.webp"
                alt="Tier 3"
                width={290}
                height={184}
                className="sterile-card-image"
                loading="lazy"
                decoding="async"
              />
              <h3 className="sterile-card-title">TIER 3</h3>
              <p className="sterile-card-desc">
                Packaging Of Ultrasonically Cleaned Instruments in Self Sealing
                Pouches
              </p>
            </article>

            <article className="sterile-card">
              <img
                src="/assets/images/standard4.webp"
                alt="Tier 4"
                width={290}
                height={184}
                className="sterile-card-image"
                loading="lazy"
                decoding="async"
              />
              <h3 className="sterile-card-title">TIER 4</h3>
              <p className="sterile-card-desc">
                Autoclaving The Packed Instruments In Faro Class B Autoclave –
                The Gold Standard In Autoclaving.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="consultation" id="consultation">
        <img
          className="formPattern1"
          src="/assets/images/hero-pattern2.png"
          alt=""
          width={150}
          height={153}
          loading="lazy"
          decoding="async"
        />
        <img
          className="formPattern2"
          src="/assets/images/hero-pattern1.png"
          alt=""
          width={117}
          height={125}
          loading="lazy"
          decoding="async"
        />

        <div className="container consultation-layout">
          <div className="consultation-content">
            <h2
              className="consultation-title"
              dangerouslySetInnerHTML={{ __html: content.consultationTitleHtml }}
            />
            <p
              className="consultation-text"
              dangerouslySetInnerHTML={{ __html: content.consultationTextHtml }}
            />
          </div>

          <div className="consultation-form-wrap">
            <InquiryForm variant="home" formId="consultation-form" />
            <button
              type="submit"
              form="consultation-form"
              className="consultation-submit"
            >
              Submit
            </button>
          </div>
        </div>
      </section>

      <RevealSection
        className="technologies"
        visibleClass="technologies-visible"
        id="technologies-list"
      >
        <div className="container">
          <div className="technologies-header">
            <h2 className="technologies-title">Latest Technologies with us</h2>
          </div>

          <Carousel
            className="home-tech-carousel"
            items={techCards}
            itemsDesktop={4}
            itemsTablet={2}
            itemsMobile={1}
            gap={24}
            autoplayMs={4000}
            showNav
            showDots
          />

          <div className="technologies-actions">
            <Link href="/technologies" className="technologies-btn">
              Explore All Technologies
            </Link>
          </div>
        </div>
      </RevealSection>

      <RevealSection
        className="awards"
        visibleClass="awards-visible"
        id="awards"
      >
        <div className="container">
          <div className="awards-header">
            <h2 className="awards-title">Awards &amp; Achievements</h2>
          </div>

          <div className="awards-grid">
            <article className="award-card award-card-featured">
              <img
                src="/assets/images/award1.webp"
                alt="Award Ceremony"
                width={620}
                height={480}
                className="award-image"
                loading="lazy"
                decoding="async"
              />
            </article>
            <article className="award-card">
              <img
                src="/assets/images/award2.webp"
                alt="Certificate 1"
                width={320}
                height={230}
                className="award-image"
                loading="lazy"
                decoding="async"
              />
            </article>
            <article className="award-card">
              <img
                src="/assets/images/award3.webp"
                alt="Certificate 2"
                width={320}
                height={230}
                className="award-image"
                loading="lazy"
                decoding="async"
              />
            </article>
            <article className="award-card">
              <img
                src="/assets/images/award4.webp"
                alt="Certificate 3"
                width={320}
                height={230}
                className="award-image"
                loading="lazy"
                decoding="async"
              />
            </article>
            <article className="award-card">
              <img
                src="/assets/images/award5.webp"
                alt="Certificate 4"
                width={320}
                height={230}
                className="award-image"
                loading="lazy"
                decoding="async"
              />
            </article>
          </div>
        </div>
      </RevealSection>

      <section className="why-choose" id="why-choose">
        <img
          className="why-bg-img"
          src="/assets/images/why-choose-bg.webp"
          alt=""
          width={1440}
          height={931}
          loading="lazy"
          decoding="async"
        />
        <div className="container">
          <div className="why-choose-overlay">
            <div className="why-choose-content">
              <h2 className="why-choose-title">Why Choose Forever Smiles?</h2>
              <p className="why-choose-text">
                Evidence-Based Treatment: All treatment procedures are planned
                using clinically proven methods and modern dental protocols to
                ensure safe, reliable outcomes.
              </p>

              <div className="why-choose-grid">
                <article className="why-choose-card">
                  <img
                    src="/assets/images/why-icon.png"
                    alt="Why Choose Icon"
                    width={53}
                    height={50}
                    className="why-choose-icon"
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <h3 className="why-choose-card-title">
                      Advanced Clinical Infrastructure
                    </h3>
                    <p className="why-choose-card-text">
                      Equipped with the latest technology to support accurate
                      diagnosis, precise treatment, and consistent clinical
                      results.
                    </p>
                  </div>
                </article>

                <article className="why-choose-card">
                  <img
                    src="/assets/images/why-icon.png"
                    alt="Why Choose Icon"
                    width={53}
                    height={50}
                    className="why-choose-icon"
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <h3 className="why-choose-card-title">
                      Personalized Treatment Plans
                    </h3>
                    <p className="why-choose-card-text">
                      Customized dental treatments are recommended after careful
                      evaluation of your oral condition, concerns, and long-term
                      goals.
                    </p>
                  </div>
                </article>

                <article className="why-choose-card">
                  <img
                    src="/assets/images/why-icon.png"
                    alt="Why Choose Icon"
                    width={53}
                    height={50}
                    className="why-choose-icon"
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <h3 className="why-choose-card-title">
                      Strict Sterilization Standards
                    </h3>
                    <p className="why-choose-card-text">
                      Adherence to international standard sterilization and
                      infection-control guidelines to maintain a safe and
                      hygienic clinical environment.
                    </p>
                  </div>
                </article>

                <article className="why-choose-card">
                  <img
                    src="/assets/images/why-icon.png"
                    alt="Why Choose Icon"
                    width={53}
                    height={50}
                    className="why-choose-icon"
                    loading="lazy"
                    decoding="async"
                  />
                  <div>
                    <h3 className="why-choose-card-title">
                      Comprehensive Dental Solutions
                    </h3>
                    <p className="why-choose-card-text">
                      Preventive, restorative, cosmetic, and surgical care
                      delivered through structured and systematic treatment
                      planning.
                    </p>
                  </div>
                </article>
              </div>

              <Link href="/contact-us" className="why-choose-btn">
                Book An Appointment
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="smile-compare" id="smile-compare">
        <div className="container smile-compare-layout">
          <div className="smile-compare-content">
            <span
              style={{
                display: "inline-block",
                fontSize: "13px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1.4px",
                color: "#003A30",
                background: "#C7E738",
                padding: "6px 14px",
                borderRadius: "999px",
                marginBottom: "14px",
              }}
            >
              Case Studies
            </span>
            <h2 className="smile-compare-title">
              Explore Cosmetic Procedures to Enhance Your Smile
            </h2>
            <p className="smile-compare-text">
              Enhance the appearance of your smile with advanced cosmetic dental
              treatments at Forever Smiles. From whitening and veneers to
              complete smile makeovers, we provide customized dental treatments
              to improve brightness, symmetry, and overall aesthetics for a
              confident and radiant smile
            </p>
          </div>

          <BeforeAfterCompare />
        </div>
      </section>

      <section>
        <svg
          className="service-curve"
          viewBox="0 0 1200 180"
          preserveAspectRatio="none"
        >
          <path d="M0,180 C300,0 900,0 1200,180 Z" fill="#F5F5F5" />
        </svg>
      </section>

      <TestimonialsSection />

      {content.faqs.length > 0 && (
        <section className="faq-section" id="faq">
          <div className="container">
            <h2 className="faq-title">{content.faqTitle || "FAQ"}</h2>
            {content.faqSubtitle && (
              <p className="faq-subtitle" style={{ textAlign: "center", marginBottom: "24px" }}>
                {content.faqSubtitle}
              </p>
            )}
            <FaqAccordion items={content.faqs} />
          </div>
        </section>
      )}
    </main>
  );
}
