import type { BeforeAfterCase, ClinicImage, TestimonialVideo } from "@/data/galleryData";
import { BEFORE_AFTER_CASES, CLINIC_IMAGES, TESTIMONIAL_VIDEOS } from "@/data/galleryData";
import type { HeroSlide } from "@/data/homeData";
import { HERO_SLIDES } from "@/data/homeData";

export interface FaqDataItem {
  question: string;
  answerHtml: string;
}

export interface StatItemData {
  icon: string;
  alt: string;
  number: string;
  label: string;
}

export interface HomePageContent {
  type: "home";
  heroSlides: HeroSlide[];
  heroRatingText: string;
  statsDescriptionHtml: string;
  stats: StatItemData[];
  consultationTitleHtml: string;
  consultationTextHtml: string;
  faqTitle?: string;
  faqSubtitle?: string;
  faqs: FaqDataItem[];
}

export interface AboutPageContent {
  type: "about";
  bannerTitle: string;
  bannerImage: string;
  numbersHeadingHtml: string;
  stats: StatItemData[];
  faqTitle?: string;
  faqSubtitle?: string;
  faqs: FaqDataItem[];
}

export interface OurServicesPageContent {
  type: "our-services";
  heroTitle: string;
  heroDescription: string;
  heroImage: string;
  faqTitle?: string;
  faqSubtitle?: string;
  faqs: FaqDataItem[];
}

export interface TechCardItem {
  title: string;
  badge: string;
  description: string;
  descriptionExtra?: string;
  badgeExtra?: string;
  image: string;
  alt: string;
}

export interface TechnologiesPageContent {
  type: "technologies";
  bannerTitle: string;
  bannerDescription: string;
  bannerImage: string;
  cards: TechCardItem[];
  faqTitle?: string;
  faqSubtitle?: string;
  faqs: FaqDataItem[];
}

export interface ContactPageContent {
  type: "contact";
  bannerTitle: string;
  bannerDescription: string;
  bannerImage: string;
  phones: string[];
  email: string;
  addressLines: string[];
  hoursLines?: string[];
  formHeading: string;
  formDescription: string;
  mapEmbedUrl: string;
  faqTitle?: string;
  faqSubtitle?: string;
  faqs?: FaqDataItem[];
}

export interface GalleryPageContent {
  type: "gallery";
  bannerTitle: string;
  bannerImage: string;
  beforeAfterCases: BeforeAfterCase[];
  clinicImages: ClinicImage[];
  faqTitle?: string;
  faqSubtitle?: string;
  faqs?: FaqDataItem[];
}

export interface TestimonialVideosPageContent {
  type: "testimonial-videos";
  bannerTitle: string;
  bannerDescription: string;
  bannerImage: string;
  videos: TestimonialVideo[];
  faqTitle?: string;
  faqSubtitle?: string;
  faqs?: FaqDataItem[];
}

export interface BlogIndexPageContent {
  type: "blog-index";
  bannerTitle: string;
  bannerImage: string;
  faqTitle?: string;
  faqSubtitle?: string;
  faqs?: FaqDataItem[];
}

export interface ThankYouPageContent {
  type: "thankyou";
  title: string;
  message: string;
  homeLabel: string;
  callLabel: string;
  callHref: string;
}

export interface PrivacyPageContent {
  type: "privacy-policy";
  bannerTitle: string;
  bannerDescription: string;
  bannerImage: string;
  lastUpdated: string;
  bodyHtml: string;
  faqTitle?: string;
  faqSubtitle?: string;
  faqs?: FaqDataItem[];
}

export interface CustomPageContent {
  type: "custom";
  bannerTitle: string;
  bannerDescription: string;
  bannerImage: string;
  bodyHtml: string;
  faqTitle?: string;
  faqSubtitle?: string;
  faqs: FaqDataItem[];
}

export const DEFAULT_HOME_CONTENT: HomePageContent = {
  type: "home",
  heroSlides: HERO_SLIDES,
  heroRatingText: "4.8 STAR | 671 REVIEWS",
  statsDescriptionHtml:
    "Forever Smiles is committed to providing advanced, patient-focused dental care for children and adults. Recognised by many patients as the <strong>best dental clinic in Ludhiana</strong>, we focus on providing safe, comfortable and personalised dental treatments using modern technology and expert care.",
  stats: [
    { icon: "/assets/images/stats1.png", alt: "Surgeries", number: "1,100+", label: "PERFORMED SURGERIES" },
    { icon: "/assets/images/stats2.png", alt: "Experience", number: "15+", label: "YEARS EXPERIENCE" },
    { icon: "/assets/images/stats3.png", alt: "Staff", number: "6+", label: "STAFF MEMBERS" },
    { icon: "/assets/images/stats4.png", alt: "Reviews", number: "671+", label: "POSITIVE REVIEWS" },
  ],
  consultationTitleHtml: "Book Your <br />Consultation!",
  consultationTextHtml:
    "Scheduling your visit to Forever Smiles is simple and convenient. Whether you need a routine check-up or specialized treatment, our easy booking system helps you choose a time that works best for you. Book your appointment today and take the first step toward a healthier, brighter smile at the <strong>best Dental Clinic in Ludhiana</strong>.",
  faqs: [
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
  ],
};

export const DEFAULT_ABOUT_CONTENT: AboutPageContent = {
  type: "about",
  bannerTitle: "About Forever Smiles Dental Clinic",
  bannerImage: "/assets/images/about-page-bg.webp",
  numbersHeadingHtml: "Our Excellence, <br />Measured in Numbers",
  stats: [
    { icon: "/assets/images/stats1.png", alt: "Years of experience", number: "15+", label: "Years of Experience" },
    { icon: "/assets/images/stats2.png", alt: "Performed surgeries", number: "1,100+", label: "Performed Surgeries" },
    { icon: "/assets/images/stats3.png", alt: "Staff members", number: "6+", label: "Staff Members" },
    { icon: "/assets/images/stats4.png", alt: "Positive reviews", number: "671+", label: "Positive Reviews" },
  ],
  faqs: [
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
  ],
};

export const DEFAULT_OUR_SERVICES_CONTENT: OurServicesPageContent = {
  type: "our-services",
  heroTitle: "Comprehensive Clinical Dental Services",
  heroDescription:
    "Providing trusted dental care with modern treatments and patient-focused service.",
  heroImage: "/assets/images/banners/our-services.jpg",
  faqs: [
    {
      question: "What dental services do you offer?",
      answerHtml:
        "<p>We provide a wide range of treatments, including aligners, implants, smile makeovers, root canals, and general dentistry. We focus on comprehensive dental care for a healthy, confident smile.</p>",
    },
    {
      question: "Are dental aligners better than traditional braces?",
      answerHtml:
        "<p>Dental aligners are clear, removable, and more comfortable than traditional metal braces. Their application makes eating, cleaning, and maintaining oral hygiene much easier.</p>",
    },
    {
      question: "What treatments are included in a smile makeover?",
      answerHtml:
        "<p>A smile makeover includes teeth whitening, veneers, or tooth jewellery to improve the overall look of your smile. This treatment is customized based on your dental needs.</p>",
    },
    {
      question: "Is laser dentistry safe and painless?",
      answerHtml:
        "<p>Yes, laser dentistry is a modern and minimally invasive treatment. It offers seamless procedures, less bleeding, and faster healing compared to traditional methods.</p>",
    },
    {
      question: "How do dental implants replace missing teeth?",
      answerHtml:
        "<p>Dental implants use a small titanium post placed in the jawbone to support a dental crown. They look and function like natural teeth and last for the long term.</p>",
    },
    {
      question: "When is a root canal treatment required?",
      answerHtml:
        "<p>It is performed when the inner pulp of the tooth becomes infected or damaged. The treatment removes infection, relieves pain, and helps save the natural tooth.</p>",
    },
    {
      question: "What is included in general dental care?",
      answerHtml:
        "<p>General dentistry includes treatments like fillings, crowns, gum care, wisdom tooth removal, and professional cleaning. These procedures help maintain overall oral health and prevent dental problems.</p>",
    },
    {
      question: "What is full mouth rehabilitation?",
      answerHtml:
        "<p>Full mouth rehabilitation combines multiple dental treatments to restore your teeth's appearance and function. It helps improve bite, chewing ability, and overall smile health.</p>",
    },
  ],
};

export const DEFAULT_TECHNOLOGIES_CONTENT: TechnologiesPageContent = {
  type: "technologies",
  bannerTitle: "Our Technologies",
  bannerDescription:
    "At Forever Smiles, we use modern dental technology and advanced equipment to make treatments more accurate, safe, and comfortable.",
  bannerImage: "/assets/images/techbanner.webp",
  cards: [
    {
      title: "CBCT 3D Imaging",
      badge: "VATECH A9",
      description:
        "Our clinic uses the advanced Vatech A9 CBCT 3D Imaging system to capture clear and detailed 3D images of your teeth, jaw, and nerves. This technology helps dentists accurately diagnose problems and plan treatments such as dental implants with precision. It also enables faster scanning at the clinic, making the treatment process safer, more convenient, and more comfortable for patients.",
      image: "/assets/images/technologies/techonologies1.webp",
      alt: "CBCT 3D Imaging machine",
    },
    {
      title: "Dental Lasers",
      badge: "DENTSPLY SIRONA",
      description:
        "At Forever Smiles, we use advanced Dentsply Sirona dental laser technology to perform minimally invasive dental procedures. This laser treatment helps reduce discomfort, swelling, and bleeding during many dental treatments. It also supports faster healing and provides a more comfortable experience compared to traditional dental methods.",
      image: "/assets/images/technologies/techonologies2.webp",
      alt: "Dental laser treatment unit",
    },
    {
      title: "Osstem K3 Dental Chair",
      badge: "South Korea",
      description:
        "Forever Smiles’ imported Osstem K3 Dental Chair from South Korea is designed to provide maximum comfort during dental treatments. Its advanced ergonomic design supports both the patient and the dentist, ensuring better positioning and smoother procedures. This modern dental chair helps make long treatments more relaxed and convenient for patients.",
      image: "/assets/images/technologies/techonologies3.webp",
      alt: "Osstem K3 dental chair",
    },
    {
      title: "Nitrous Oxide (Laughing Gas)",
      badge: "SLIM MASTER CS/AT-SM",
      description:
        "Our Clinic uses Nitrous Oxide Sedation with the Slim Master AT-SM system to keep patients calm and relaxed during dental procedures. It reduces fear, anxiety, and discomfort while keeping you awake and comfortable. The effect wears off quickly after the treatment, allowing for fast recovery.",
      image: "/assets/images/technologies/techonologies4.webp",
      alt: "Nitrous oxide sedation unit",
    },
    {
      title: "3 SHAPE TRIOS 3",
      badge: "INTRAORAL SCANNER",
      description:
        "We use the 3Shape TRIOS 3 Intraoral Scanner to capture highly accurate digital impressions of your teeth. This advanced scanner removes the need for messy traditional molds and provides a faster, more comfortable scanning experience. The detailed 3D images help dentists plan treatments more accurately and provide better-fitting restorations.",
      image: "/assets/images/technologies/techonologies5.webp",
      alt: "3 Shape TRIOS 3 intraoral scanner",
    },
    {
      title: "INTERNATIONALLY TRUSTED IMPLANT SOLUTIONS",
      badge: "W&H PHYSIODISPENSER",
      description:
        "Designed to provide precision, safety, and comfort during dental implant procedures. The advanced implant motor ensures precise control of speed and torque, enabling smooth, controlled implant placement for better treatment outcomes.",
      badgeExtra: "NOBEL BIOCARE IMPLANTS (SWEDEN)",
      descriptionExtra:
        "We import Nobel Biocare Implants (Sweden), a globally trusted implant system known for its strength, natural look, and long-lasting results. This scientifically proven technology supports faster healing and delivers excellent long-term success for dental implants.",
      image: "/assets/images/technologies/techonologies6.webp",
      alt: "Dental implant component",
    },
    {
      title: "STERILISATION (MELAG GERMANY)",
      badge: "",
      description:
        "We follow strict sterilisation protocols using advanced Melag (Germany) systems to maintain the highest standards of hygiene and patient safety. Dental instruments are thoroughly cleaned with ultrasonic methods and sterilised in medical-grade autoclaves. Each step is carefully monitored to ensure a safe, infection-free treatment environment.",
      image: "/assets/images/technologies/techonologies7.webp",
      alt: "Sterilisation autoclave machine",
    },
  ],
  faqs: [
    {
      question: "What is CBCT 3D imaging used for in dental treatment?",
      answerHtml:
        "<p>CBCT 3D imaging provides detailed images of your teeth, jaw, and nerves. It helps dentists to plan treatments like dental implants effectively.</p>",
    },
    {
      question: "Is dental laser treatment safe and comfortable?",
      answerHtml:
        "<p>Yes, dental lasers are safe and made for gentle dental procedures. They help reduce pain, bleeding, and healing time compared to traditional methods.</p>",
    },
    {
      question: "Why is the Osstem K3 dental chair used during treatment?",
      answerHtml:
        "<p>The Osstem K3 dental chair is designed to improve patient comfort during procedures. Its ergonomic design helps dentists work efficiently while keeping patients relaxed.</p>",
    },
    {
      question: "What is Nitrous Oxide (laughing gas) in dentistry?",
      answerHtml:
        "<p>Nitrous oxide is a mild sedative used to help patients feel calm and relaxed. It reduces anxiety during treatment and wears off quickly after the procedure.</p>",
    },
    {
      question: "What is a 3Shape TRIOS 3 intraoral scanner?",
      answerHtml:
        "<p>It is a digital scanner that captures accurate 3D images of your teeth. This technology replaces traditional moulds and takes less time.</p>",
    },
    {
      question: "What is the role of the W&H Physiodispenser in dental implants?",
      answerHtml:
        "<p>The W&amp;H Physiodispenser helps control speed and torque during implant placement. As a result, patients receive faster, safer dental implant procedures.</p>",
    },
    {
      question: "Why are Nobel Biocare implants considered reliable?",
      answerHtml:
        "<p>Nobel Biocare implants offer faster healing and are designed for long-lasting implant results. They are globally trusted for their strength and natural appearance.</p>",
    },
    {
      question: "How does the clinic ensure proper sterilisation and hygiene?",
      answerHtml:
        "<p>The clinic follows strict sterilisation protocols using Melag systems from Germany. Like cleaning and sterilizing all the instruments to maintain a safe treatment environment.</p>",
    },
  ],
};

export const DEFAULT_CONTACT_CONTENT: ContactPageContent = {
  type: "contact",
  bannerTitle: "Contact Forever Smiles",
  bannerDescription:
    "Have any questions or need assistance? Reach out to us, and we'll get back to you promptly.",
  bannerImage: "/assets/images/contactbanner.webp",
  phones: ["+91 9888855333", "+91 9996479555"],
  email: "dritanshu@gmail.com",
  addressLines: [
    "Forever Smiles",
    "College Road, Near Pandta Da Dhaba,",
    "VPO, Mullanpur Dakha, Punjab – 141101.",
  ],
  hoursLines: [
    "Monday – Saturday: 10:00 AM – 6:00 PM",
    "Sunday: Closed",
  ],
  formHeading: "Contact Us for Expert Dental Solutions",
  formDescription:
    "Have questions or are ready to schedule your visit? At Forever Smiles, we’re here to assist you with all your dental needs. Whether you want to book an appointment, discuss your treatment options, or need more information about our services, our friendly team is just a call or click away. Reach out to us today and let us help you take the next step toward a healthier, more radiant smile.",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3260.304339241349!2d75.68235539999999!3d30.8495303!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a7f97f2b5be83%3A0x36282941191abf14!2sForever%20smiles%20dental%20clinic!5e1!3m2!1sen!2sca!4v1796899528435!5m2!1sen!2sca",
  faqTitle: "FAQ",
  faqSubtitle: "",
  faqs: [],
};

export const DEFAULT_GALLERY_CONTENT: GalleryPageContent = {
  type: "gallery",
  bannerTitle: "Real Patient Smile Transformations",
  bannerImage: "/assets/images/blogbanner.webp",
  beforeAfterCases: BEFORE_AFTER_CASES,
  clinicImages: CLINIC_IMAGES,
  faqTitle: "FAQ",
  faqSubtitle: "",
  faqs: [],
};

export const DEFAULT_TESTIMONIAL_VIDEOS_CONTENT: TestimonialVideosPageContent = {
  type: "testimonial-videos",
  bannerTitle: "Testimonial Videos",
  bannerDescription:
    "Real patient experiences and smile transformation stories from Forever Smiles Dental Clinic.",
  bannerImage: "/assets/images/blogbanner.webp",
  videos: TESTIMONIAL_VIDEOS,
  faqTitle: "FAQ",
  faqSubtitle: "",
  faqs: [],
};

export const DEFAULT_BLOG_INDEX_CONTENT: BlogIndexPageContent = {
  type: "blog-index",
  bannerTitle: "Dental Health Insights & Clinical Guides",
  bannerImage: "/assets/images/blogbanner.webp",
  faqTitle: "FAQ",
  faqSubtitle: "",
  faqs: [],
};

export const DEFAULT_PRIVACY_CONTENT: PrivacyPageContent = {
  type: "privacy-policy",
  bannerTitle: "Privacy Policy",
  bannerDescription:
    "How Forever Smiles Dental Clinic & Implant Centre collects, uses, and protects your personal information.",
  bannerImage: "/assets/images/contactbanner.webp",
  lastUpdated: "December 2026",
  bodyHtml: `
    <h2>1. Information We Collect</h2>
    <p>When you submit an appointment request or consultation enquiry on <strong>foreversmiles.in</strong>, we collect only the details you provide directly through our forms:</p>
    <ul>
      <li>Full Name</li>
      <li>Email Address</li>
      <li>Mobile / Phone Number</li>
      <li>Selected Dental Treatment Interest</li>
      <li>Your Enquiry Message</li>
    </ul>
    <p>We also use Cloudflare Turnstile to verify that form submissions come from genuine visitors rather than automated bots, and store anonymous view counts on our educational blog articles.</p>

    <h2>2. How We Use Your Information</h2>
    <p>Your personal information is used strictly for the purpose for which you shared it:</p>
    <ul>
      <li>Scheduling dental appointments and clinical consultations</li>
      <li>Responding to your treatment questions by phone, WhatsApp, or email</li>
      <li>Providing clinic location details, timings, and follow-up assistance</li>
    </ul>
    <p>We do <strong>not</strong> sell, rent, or trade your personal information to third-party marketers or data brokers.</p>

    <h2>3. Consent &amp; Your Rights</h2>
    <p>In line with India’s Digital Personal Data Protection (DPDP) framework, you submit your enquiry with explicit consent via the notice on our forms. You may request access to, correction of, or deletion of your enquiry details, or withdraw consent for follow-up communication at any time by contacting our clinic.</p>

    <h2>4. Data Security &amp; Retention</h2>
    <p>Enquiry records are stored securely on access-restricted clinic systems and transmitted over encrypted HTTPS connections. We retain enquiry records only for as long as needed to coordinate your care and maintain legally required clinic records.</p>

    <h2>5. Third-Party Services</h2>
    <p>Our website may embed third-party services such as Google Maps (for clinic directions), Cloudflare Turnstile (for spam protection), and Google Tag Manager (for aggregated site analytics). These providers process technical metadata according to their respective privacy policies.</p>

    <h2>6. Contact Us Regarding Privacy</h2>
    <p>If you have questions about this Privacy Policy or wish to update or erase your contact details, please reach us at:</p>
    <ul>
      <li><strong>Clinic:</strong> Forever Smiles Dental Clinic &amp; Implant Centre</li>
      <li><strong>Address:</strong> College Road, Near Pandta Da Dhaba, VPO, Mullanpur Dakha, Ludhiana, Punjab – 141101</li>
      <li><strong>Phone:</strong> <a href="tel:+919888855333">+91 9888855333</a>, <a href="tel:+919996479555">+91 9996479555</a></li>
      <li><strong>Email:</strong> <a href="mailto:dritanshu@gmail.com">dritanshu@gmail.com</a></li>
    </ul>
  `,
  faqTitle: "FAQ",
  faqSubtitle: "",
  faqs: [],
};

export const DEFAULT_THANKYOU_CONTENT: ThankYouPageContent = {
  type: "thankyou",
  title: "Thank You!",
  message:
    "Your consultation request has been successfully submitted. We're excited to help you achieve your perfect smile!",
  homeLabel: "Back to Home",
  callLabel: "Call Us Now",
  callHref: "tel:+919888855333",
};
