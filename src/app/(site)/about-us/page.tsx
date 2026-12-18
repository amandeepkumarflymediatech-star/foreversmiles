import type { Metadata } from "next";
import { Carousel } from "@/components/Carousel";
import { FaqAccordion } from "@/components/FaqAccordion";
import { DEFAULT_ABOUT_CONTENT } from "@/data/corePagesDefaults";
import { getDynamicPageMetadata, getPageContent } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageMetadata("about-us");
}

const ABOUT_TECH_CARDS = [
  {
    title: "CBCT 3D Imaging",
    tag: "VATECH A9",
    image: "/assets/images/technologies/techonologies1.png",
    alt: "CBCT 3D Imaging",
  },
  {
    title: "Dental Lasers",
    tag: "DENTSPLY SIRONA",
    image: "/assets/images/technologies/techonologies2.png",
    alt: "Dental Lasers",
  },
  {
    title: "Osstem K3 Dental Chair",
    tag: "SOUTH KOREA",
    image: "/assets/images/technologies/techonologies3.png",
    alt: "Osstem K3 Dental Chair",
  },
  {
    title: "Nitrous Oxide (Laughing Gas)",
    tag: "SLIM MASTER CS/AT-SM",
    image: "/assets/images/technologies/techonologies4.png",
    alt: "Nitrous oxide sedation unit",
  },
  {
    title: "3 Shape TRIOS 3",
    tag: "INTRAORAL SCANNER",
    image: "/assets/images/technologies/techonologies5.png",
    alt: "3 Shape TRIOS 3 intraoral scanner",
  },
  {
    title: "Internationally Trusted Implant Solutions",
    tag: "W&H PHYSIODISPENSER",
    image: "/assets/images/technologies/techonologies6.png",
    alt: "Dental implant component",
  },
  {
    title: "Sterilisation (Melag Germany)",
    tag: null,
    image: "/assets/images/technologies/techonologies7.png",
    alt: "Sterilisation autoclave machine",
  },
];

const ABOUT_FAQS = [
  {
    question: "How often should I visit the dentist?",
    answerHtml:
      "<p>You should visit the dentist at least once every 6 months for a routine check and oral cleaning to keep your teeth and gums healthy.</p>",
  },
  {
    question: "Are dental treatments painful?",
    answerHtml:
      "<p>No. Most dental treatments are comfortable due to modern technology and anaesthesia. Our team also ensures your treatment remains as gentle and pain-free as possible.</p>",
  },
  {
    question: "How long does teeth whitening last?",
    answerHtml:
      "<p>Teeth whitening results can last from 6 months to 2 years, depending on your habits. Avoiding smoking, tea, and coffee, along with proper oral care, helps maintain whitening results for longer.</p>",
  },
  {
    question: "What is a root canal treatment?",
    answerHtml:
      "<p>A root canal is a procedure used to treat infection inside the tooth, saving it from removal. It relieves pain, removes infection, and restores the tooth's strength.</p>",
  },
  {
    question: "Are dental aligners better than braces?",
    answerHtml:
      "<p>Aligners are clear, removable, and more discreet compared to traditional braces. Ultimately, the ideal option depends on your dental condition when searching for the <strong>best Dental clinic near me.</strong></p>",
  },
  {
    question: "What dental services does Forever Smiles offer?",
    answerHtml:
      "<p>We provide comprehensive dental care, including check-ups, implants, root canals, aligners, and whitening.</p>",
  },
  {
    question: "Is treatment at Forever Smiles safe and hygienic?",
    answerHtml:
      "<p>Yes, we follow strict sterilisation and infection control protocols. All our instruments are properly sterilised, and patient safety always remains our top priority.</p>",
  },
  {
    question: "Do you offer painless and advanced dental treatments?",
    answerHtml:
      "<p>Yes, we use advanced technology and modern techniques to make your treatment comfortable and stress-free. At the <strong>best dental clinic in Jagraon</strong>, our goal is to ensure every patient receives safe, gentle, and minimally painful dental care.</p>",
  },
];

export default async function AboutUsPage() {
  const content = await getPageContent("about-us", DEFAULT_ABOUT_CONTENT);

  const techCards = ABOUT_TECH_CARDS.map((card, idx) => (
    <article key={idx} className="about-tech-card">
      <h3 className="about-tech-card-title">{card.title}</h3>
      {card.tag && <span className="about-tech-card-tag">{card.tag}</span>}
      <img
        src={card.image}
        alt={card.alt}
        className="about-tech-card-image"
        loading="lazy"
      />
    </article>
  ));

  return (
    <>
      <section className="about-banner">
        <img
          src={content.bannerImage}
          alt={content.bannerTitle}
          className="about-banner-img"
        />
        <div className="bannerContent">
          <h1 className="about-banner-title">{content.bannerTitle}</h1>
        </div>
      </section>

      <main className="about-main">
        <section className="about-results-section">
          <div className="container about-results-wrap">
            <h2 className="heading">Who We Are</h2>

            <div className="about-results-grid">
              <div className="about-results-col">
                <p className="about-results-text about-results-text-dropcap">
                  Relax. You’re in expert hands.
                </p>
                <p className="about-results-text">
                  Forget the typical clinical vibe—our waiting area is a peaceful
                  garden oasis. Inside the operatory, we mean business: our
                  dentists bring 15 years of mastery and equip themselves with the
                  most advanced technology available today. We prioritize your
                  comfort just as much as your dental health.
                </p>
                <p className="about-results-text">
                  At Forever Smiles Dental and Implant Center, we believe every
                  smile deserves expert care and personal attention. Our clinic is
                  dedicated to providing thorough, personalised, and
                  patient-focused dental treatments for kids and adults. Whether
                  it is a routine checkup, cavity care, or advanced procedures
                  such as dental implants and root canal treatments, we ensure
                  every dental treatment is carefully planned and executed,
                  following internationally recognized standards of dental care.
                  Recognized by many patients as the{" "}
                  <strong>Best Dental Clinic in Ludhiana</strong>, we provide
                  complete dental solutions under one roof with a focus on
                  comfort, precision, and long-term oral health.
                </p>
              </div>

              <div className="about-results-col about-results-col--treatments">
                <p className="about-results-text about-results-text-muted">
                  Our other treatments include:
                </p>
                <ul className="about-results-list">
                  <li>Painless Injection System</li>
                  <li>Single Visit R.C.T</li>
                  <li>Digital Crowns (Metal Free)</li>
                  <li>Implants</li>
                  <li>Fix Teeth in 72 Hours</li>
                  <li>Dentures</li>
                  <li>Teeth Whitening</li>
                  <li>Kids Treatment with N2O Inhalation</li>
                  <li>Surgical Procedures with Laser</li>
                  <li>Orthodontic Treatment (Dental Braces)</li>
                  <li>Invisalign Aligners</li>
                  <li>C.B.C.T. for Advanced Diagnosis</li>
                  <li>TMD and Headache Treatment Therapies</li>
                </ul>
                <p className="about-results-text about-results-note">
                  With highly experienced dentists, modern technology, and
                  meticulous attention to detail, we focus on making our
                  patients’ dental journey smooth and stress-free. At Forever
                  Smiles, your comfort, oral health, and confidence remain our
                  top-notch priority.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="about-numbers-section">
          <div className="container about-numbers-wrap">
            <h2
              className="heading white"
              dangerouslySetInnerHTML={{ __html: content.numbersHeadingHtml }}
            />

            <div className="about-numbers-grid">
              {content.stats.map((stat, idx) => (
                <article key={idx} className="about-number-card">
                  <img
                    src={stat.icon}
                    alt={stat.alt}
                    className="about-number-icon"
                  />
                  <h3 className="about-number-value">{stat.number}</h3>
                  <p className="about-number-label">{stat.label}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-excellence-section">
          <div className="container about-excellence-wrap">
            <h2 className="heading">What Sets Us Apart?</h2>

            <div className="about-excellence-grid">
              <article className="about-excellence-card">
                <div className="about-excellence-icon-wrap">
                  <img
                    src="/assets/images/ex1.png"
                    alt="Hi-Tech Dentistry"
                    className="about-excellence-icon"
                  />
                </div>
                <div className="about-excellence-content">
                  <h3 className="about-excellence-card-title">
                    Hi- Tech Dentistry
                  </h3>
                  <p className="about-excellence-card-text">
                    We use advanced 3D imaging and digital intraoral scanners to
                    ensure precise diagnosis and accurate treatment planning for
                    implants, root canals, and smile design. Our laser dentistry
                    and nitrous oxide sedation provide minimally invasive,
                    painless treatments with maximum comfort.
                  </p>
                </div>
              </article>

              <article className="about-excellence-card">
                <div className="about-excellence-icon-wrap">
                  <img
                    src="/assets/images/ex1.png"
                    alt="World-class Equipment"
                    className="about-excellence-icon"
                  />
                </div>
                <div className="about-excellence-content">
                  <h3 className="about-excellence-card-title">
                    World Class Equipment
                  </h3>
                  <p className="about-excellence-card-text">
                    Our clinic is equipped with the internationally designed
                    Osstem K3 Dental Chair for superior comfort and precision
                    during procedures. We also use Nobel Biocare Implants from
                    Sweden and the W&amp;H Physiodispenser system to ensure safe,
                    accurate, and long-lasting implant results with high success
                    rates.
                  </p>
                </div>
              </article>

              <article className="about-excellence-card">
                <div className="about-excellence-icon-wrap">
                  <img
                    src="/assets/images/ex1.png"
                    alt="Global Expertise"
                    className="about-excellence-icon"
                  />
                </div>
                <div className="about-excellence-content">
                  <h3 className="about-excellence-card-title">
                    Global Expertise
                  </h3>
                  <p className="about-excellence-card-text">
                    When it comes to{" "}
                    <strong>best Dental Clinic in Ludhiana</strong>, Forever
                    Smiles offers internationally trusted implant treatments
                    designed with precision, safety, and patient comfort in
                    mind. Using advanced implant motor technology and globally
                    recognized implant systems, we ensure accurate placement,
                    faster healing, strong stability, and long-lasting, reliable
                    results.
                  </p>
                </div>
              </article>

              <article className="about-excellence-card">
                <div className="about-excellence-icon-wrap">
                  <img
                    src="/assets/images/ex1.png"
                    alt="Safety and Sterilization"
                    className="about-excellence-icon"
                  />
                </div>
                <div className="about-excellence-content">
                  <h3 className="about-excellence-card-title">
                    Safety and Sterilization
                  </h3>
                  <p className="about-excellence-card-text">
                    At Forever Smiles, patient safety is our top priority, and we
                    strictly follow international sterilization and hygiene
                    protocols. All instruments are cleaned using advanced
                    ultrasonic technology and sterilized in medical-grade
                    autoclaves to ensure complete protection. Every cycle is
                    monitored for effectiveness, and sealed sterilization
                    pouches are opened in your presence for full transparency.
                    Patients searching for the{" "}
                    <strong>Best Dental Clinic in Mullanpur</strong> often choose
                    Forever Smiles for our strict hygiene standards, advanced
                    technology, and patient-focused dental care.
                  </p>
                </div>
              </article>

              <article className="about-excellence-card">
                <div className="about-excellence-icon-wrap">
                  <img
                    src="/assets/images/ex1.png"
                    alt="Customer Support"
                    className="about-excellence-icon"
                  />
                </div>
                <div className="about-excellence-content">
                  <h3 className="about-excellence-card-title">
                    Customer Support
                  </h3>
                  <p className="about-excellence-card-text">
                    Our dedicated customer support team is always ready to assist
                    you with appointments, treatment guidance, and Post-procedure
                    care. With a one-stop dental solution, we ensure clear
                    communication, personalized attention, and quick response to
                    all your queries. From your first consultation to the
                    follow-up visits, we are here to make your dental health
                    journey smooth and stress-free at the{" "}
                    <strong>best Dental Clinic in Mullanpur</strong>.
                  </p>
                </div>
              </article>

              <article className="about-excellence-card">
                <div className="about-excellence-icon-wrap">
                  <img
                    src="/assets/images/ex1.png"
                    alt="Long-term Warranties"
                    className="about-excellence-icon"
                  />
                </div>
                <div className="about-excellence-content">
                  <h3 className="about-excellence-card-title">
                    Long Term Warranties
                  </h3>
                  <p className="about-excellence-card-text">
                    With our advanced technology and top-quality materials used
                    in every procedure, we offer long-term warranties that go
                    beyond standard dental treatments. Our commitment to
                    precision, durability, and clinical excellence ensures results
                    you can rely on for years to come. Patients searching for a
                    trusted <strong>Dental Clinic Near Me</strong> can rely on
                    our experienced team for advanced, patient-focused dental
                    care.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="about-doctors-section">
          <div className="container about-doctors-wrap">
            <h2 className="heading">Meet Our Experts</h2>

            <div className="about-doctors-grid">
              <article className="about-doctor-card">
                <div className="about-doctor-image-wrap">
                  <img
                    src="/assets/images/doctor-1.png"
                    alt="Dr. Itanshu Goel"
                    className="about-doctor-image"
                  />
                </div>

                <div className="about-doctor-info">
                  <h3 className="about-doctor-name">Dr. Itanshu Goel</h3>
                  <p className="about-doctor-role">
                    BDS, MDS (Prosthodontics &amp; Implantology)
                    <br />
                    Advanced Oral Implantology (ILAPEO University, Brazil)
                    <br />
                    Advanced Basal Implant Training (IHDE Switzerland)
                  </p>
                  <p className="about-doctor-text">
                    Dr. Itanshu Goel is a highly experienced Prosthodontist and
                    Implantologist with expertise in oral implantology. He has
                    previously served as a Senior Consultant at Pancham
                    Hospital, Ludhiana, and Fortis Hospital, New Delhi. With
                    strong clinical expertise and a patient-focused approach, he
                    specializes in dental implants, full-mouth rehabilitation,
                    and advanced restorative treatments.
                  </p>
                  <ul className="about-doctor-points">
                    <li>
                      <span className="about-point-icon">
                        <i className="fas fa-check" />
                      </span>
                      Awarded Fellow of the Academy of Oral Implantology
                    </li>
                    <li>
                      <span className="about-point-icon">
                        <i className="fas fa-check" />
                      </span>
                      15+ years of experience specifically in dental implant
                      procedures
                    </li>
                    <li>
                      <span className="about-point-icon">
                        <i className="fas fa-check" />
                      </span>
                      Special expertise in immediate loading implants
                    </li>
                    <li>
                      <span className="about-point-icon">
                        <i className="fas fa-check" />
                      </span>
                      Advanced handling of complex implant cases
                    </li>
                  </ul>
                </div>
              </article>

              <article className="about-doctor-card">
                <div className="about-doctor-image-wrap">
                  <img
                    src="/assets/images/doctor-2.png"
                    alt="Dr. Shifali Goel"
                    className="about-doctor-image"
                  />
                </div>

                <div className="about-doctor-info">
                  <h3 className="about-doctor-name">Dr. Shifali Goel</h3>
                  <p className="about-doctor-role">
                    BDS, MDS (Endodontics)
                    <br />
                    Gold Medalist
                    <br />
                    Root Canal Specialist
                  </p>
                  <p className="about-doctor-text">
                    Dr. Shifali Goel is a skilled Endodontist known for her
                    precision and gentle care. She has worked as a Senior
                    Consultant at Pancham Hospital, Ludhiana. As a Root Canal
                    Specialist and Gold Medalist, she is dedicated to delivering
                    high-quality, pain-free endodontic treatments using modern
                    techniques and the latest technology.
                  </p>
                  <ul className="about-doctor-points">
                    <li>
                      <span className="about-point-icon">
                        <i className="fas fa-check" />
                      </span>
                      Specializes in endodontic retreatment (complex failed RCT
                      cases)
                    </li>
                    <li>
                      <span className="about-point-icon">
                        <i className="fas fa-check" />
                      </span>
                      Expertise in microscopic dentistry for high-detail
                      precision
                    </li>
                    <li>
                      <span className="about-point-icon">
                        <i className="fas fa-check" />
                      </span>
                      Uses advanced rotary endodontics for efficient and
                      comfortable procedures
                    </li>
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section>
          <svg
            className="service-curve"
            viewBox="0 0 1200 180"
            preserveAspectRatio="none"
          >
            <path d="M0,180 C300,0 900,0 1200,180 Z" fill="#003A30" />
          </svg>
        </section>

        <section
          className="about-tech-carousel-section"
          id="about-technologies"
        >
          <div className="container">
            <h2 className="about-tech-carousel-title">
              Cutting
              <br />
              Edge Dental Technology
            </h2>

            <Carousel
              className="about-tech-carousel"
              items={techCards}
              itemsDesktop={3.05}
              itemsTablet={2.05}
              itemsMobile={1.06}
              gap={24}
              autoplayMs={4500}
              showNav
              externalNavClassName="about-tech-carousel-nav"
              navIconStyle="chevron"
            />
          </div>
        </section>

        <section className="about-awards-section">
          <div className="container about-awards-wrap">
            <div className="about-awards-content">
              <div className="about-awards-block">
                <h2 className="heading nocenter">Awards and Recognition</h2>
                <p className="about-awards-text">
                  We are proud recipients of the International Healthcare Awards
                  2018, recognizing our commitment to excellence in dental care.
                  This prestigious achievement reflects our dedication to
                  patient safety and top-notch clinical standards. In a short
                  period of time, we have established our name on the global
                  platform. Patients from nearby areas looking for the{" "}
                  <strong>Best Dental Clinic in Jagraon</strong> trust Forever
                  Smiles for advanced dental treatments, experienced
                  specialists, and high standards of patient care.
                </p>
              </div>

              <div className="about-awards-divider" />

              <div className="about-awards-block">
                <h3 className="heading nocenter">
                  Get a Fully Digitized Smile
                  <br />
                  with Us!
                </h3>
                <p className="about-awards-text">
                  We use advanced 3D imaging and intraoral scanning technology
                  to design your smile with accuracy. The digital process allows
                  us to plan every detail before the treatment begins. This
                  ensures predictable results, a better fit, and a naturally
                  balanced smile.
                </p>
              </div>
            </div>

            <div className="about-awards-image-wrap">
              <img
                src="/assets/images/about-award.png"
                alt="Forever Smiles award ceremony"
                className="about-awards-image"
              />
            </div>
          </div>
        </section>

        <section className="about-why-gallery-section">
          <div className="container about-why-gallery-wrap">
            <h2 className="heading">
              Why Choose Forever Smiles
              <br />
              Dental Clinic
            </h2>

            <p className="about-why-gallery-text">
              When it comes to the{" "}
              <strong>best Dental Clinic in Ludhiana</strong>, Forever Smiles is
              trusted for its right combination of experience, modern
              technology, and advanced dental care. As one of Punjab’s leading
              dental centres, we provide a range of treatments under one roof,
              with accurate diagnoses and well-planned treatment plans for every
              patient.
            </p>

            <p className="about-why-gallery-text">
              When you visit our clinic, you will notice a clean, calm, and
              welcoming environment. Our waiting area is designed to help you
              feel relaxed, and our treatment rooms are fully equipped with
              advanced dental technology. Inside the operatory, our dentists
              focus on precision, safety, and patient comfort at every step.
            </p>
            <p className="about-why-gallery-text">
              With over 15 years of clinical experience, our team is committed
              to using the latest dental techniques and equipment to deliver
              effective, comfortable treatments. At Forever Smiles, we care not
              only about your dental health but also about making your entire
              experience smooth, comfortable, and stress-free.
            </p>
            <p className="about-why-gallery-text">
              If you are searching online for a trusted{" "}
              <strong>Dental Clinic Near Me</strong>, Forever Smiles offers
              advanced, compassionate, and patient-focused dental care for the
              entire family.
            </p>
            <div className="about-why-gallery-grid">
              <div className="about-why-gallery-item about-why-item-1">
                <img
                  src="/assets/images/why-1.png"
                  alt="Clinic chair and setup"
                />
              </div>
              <div className="about-why-gallery-item about-why-item-2">
                <img src="/assets/images/why-2.png" alt="Clinic hallway" />
              </div>
              <div className="about-why-gallery-item about-why-item-3">
                <img
                  src="/assets/images/why-3.png"
                  alt="Doctor performing dental procedure"
                />
              </div>
              <div className="about-why-gallery-item about-why-item-4">
                <img
                  src="/assets/images/why-4.png"
                  alt="Clinic reception area"
                />
              </div>
              <div className="about-why-gallery-item about-why-item-5">
                <img
                  src="/assets/images/why-5.png"
                  alt="Forever Smiles building exterior"
                />
              </div>
            </div>
          </div>
        </section>

        {content.faqs.length > 0 && (
          <section className="faq-section about" id="faq">
            <div className="container">
              <h2 className="heading">{content.faqTitle || "FAQ"}</h2>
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
    </>
  );
}
