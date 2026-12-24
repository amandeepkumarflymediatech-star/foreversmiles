import type { Metadata } from "next";

export interface PageSeoEntry {
  route: string;
  slug: string;
  inSitemap: boolean;
  title: string;
  description: string;
  canonical: string;
  robots: string | null;
  openGraph: Record<string, string | null>;
  twitter: Record<string, string | null>;
  jsonLd: unknown[];
}

export const SEO_DATA: Record<string, PageSeoEntry> = {
  "2026-dental-technology-trends-patients-should-know-about": {
    "route": "/2026-dental-technology-trends-patients-should-know-about",
    "slug": "2026-dental-technology-trends-patients-should-know-about",
    "inSitemap": true,
    "title": "2026 Dental Technology Trends Patients Should Know About - Forever Smiles",
    "description": "Discover 2026 dental technology trends: 3D printing, CAD/CAM restorations, guided implant surgery, AI diagnostics, intraoral scanners, lasers & teledentistry.",
    "canonical": "https://foreversmiles.in/2026-dental-technology-trends-patients-should-know-about",
    "robots": null,
    "openGraph": {
      "og:type": "article",
      "og:title": "2026 Dental Technology Trends Patients Should Know About - Forever Smiles",
      "og:description": "Discover 2026 dental technology trends: 3D printing, CAD/CAM restorations, guided implant surgery, AI diagnostics, intraoral scanners, lasers & teledentistry.",
      "og:image": "https://foreversmiles.in/assets/images/blogs/2026-dental-technology.jpg"
    },
    "twitter": {},
    "jsonLd": []
  },
  "5-reasons-to-undergo-single-sitting-root-canal-treatment": {
    "route": "/5-reasons-to-undergo-single-sitting-root-canal-treatment",
    "slug": "5-reasons-to-undergo-single-sitting-root-canal-treatment",
    "inSitemap": true,
    "title": "5 Benefits of Single Sitting Root Canal Treatment - Forever Smiles",
    "description": "Discover the top 5 benefits of single sitting root canal treatment, including reduced pain, faster recovery, and improved dental health. Learn more today!",
    "canonical": "https://foreversmiles.in/5-reasons-to-undergo-single-sitting-root-canal-treatment",
    "robots": null,
    "openGraph": {
      "og:type": "article",
      "og:title": "5 Benefits of Single Sitting Root Canal Treatment - Forever Smiles",
      "og:description": "Discover the top 5 benefits of single sitting root canal treatment, including reduced pain, faster recovery, and improved dental health. Learn more today!",
      "og:image": "https://foreversmiles.in/assets/images/blogs/5-reasons-to-undergo-single-sitting-root-canal-treatment.jpg"
    },
    "twitter": {},
    "jsonLd": []
  },
  "5-signs-of-gum-disease-most-people-ignore": {
    "route": "/5-signs-of-gum-disease-most-people-ignore",
    "slug": "5-signs-of-gum-disease-most-people-ignore",
    "inSitemap": true,
    "title": "5 Signs of Gum Disease Most People Ignore (Until It's Too Late) - Forever Smiles",
    "description": "Bleeding gums, bad breath, swollen gums, receding gums, loose teeth — these are the 5 gum disease symptoms people dismiss every single day. Here's what each one actually means.",
    "canonical": "https://foreversmiles.in/5-signs-of-gum-disease-most-people-ignore",
    "robots": null,
    "openGraph": {
      "og:type": "article",
      "og:title": "5 Signs of Gum Disease Most People Ignore (Until It's Too Late) - Forever Smiles",
      "og:description": "Bleeding gums, bad breath, swollen gums, receding gums, loose teeth — these are the 5 gum disease symptoms people dismiss every single day. Here's what each one actually means.",
      "og:image": "https://foreversmiles.in/assets/images/blogs/5-signs-of-gum-disease-most-people-ignore.jpg"
    },
    "twitter": {},
    "jsonLd": []
  },
  "8-ways-to-maintain-dentures": {
    "route": "/8-ways-to-maintain-dentures",
    "slug": "8-ways-to-maintain-dentures",
    "inSitemap": true,
    "title": "Mastering Denture Care: 8 Key Maintenance Tips - Forever Smiles",
    "description": "Discover essential tips for maintaining your dentures. Our guide covers 8 key practices to ensure your denture care is effective and long-lasting.",
    "canonical": "https://foreversmiles.in/8-ways-to-maintain-dentures",
    "robots": null,
    "openGraph": {
      "og:type": "article",
      "og:title": "Mastering Denture Care: 8 Key Maintenance Tips - Forever Smiles",
      "og:description": "Discover essential tips for maintaining your dentures. Our guide covers 8 key practices to ensure your denture care is effective and long-lasting.",
      "og:image": "https://foreversmiles.in/assets/images/blogs/8-ways-to-maintain-dentures.webp"
    },
    "twitter": {},
    "jsonLd": []
  },
  "about-us": {
    "route": "/about-us",
    "slug": "about-us",
    "inSitemap": true,
    "title": "About Forever Smiles Dental Clinic | Best Dentist Clinic in Punjab",
    "description": "Looking for the best dental clinic in Ludhiana? Meet experienced dentist doctors at Forever Smiles, a trusted dental clinic in Punjab offering best dental care.",
    "canonical": "https://foreversmiles.in/about-us",
    "robots": "index, follow",
    "openGraph": {
      "og:title": "About Forever Smiles Dental Clinic | Dr. Itanshu Goel & Dr. Shifali Goel",
      "og:description": "Learn about Forever Smiles Dental Clinic & Implant Centre in Mullanpur Dakha, Ludhiana led by MDS specialists Dr. Itanshu Goel and Dr. Shifali Goel.",
      "og:image": "https://foreversmiles.in/assets/images/about-bg.webp"
    },
    "twitter": {},
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How often should I visit the dentist?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You should visit the dentist at least once every 6 months for a routine check and oral cleaning to keep your teeth and gums healthy."
            }
          },
          {
            "@type": "Question",
            "name": "Are dental treatments painful?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. Most dental treatments are comfortable due to modern technology and anaesthesia. Our team also ensures your treatment remains as gentle and pain-free as possible."
            }
          },
          {
            "@type": "Question",
            "name": "How long does teeth whitening last?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Teeth whitening results can last from 6 months to 2 years, depending on your habits. Avoiding smoking, tea, and coffee, along with proper oral care, helps maintain whitening results for longer."
            }
          },
          {
            "@type": "Question",
            "name": "What is a root canal treatment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A root canal is a procedure used to treat infection inside the tooth, saving it from removal. It relieves pain, removes infection, and restores the tooth's strength."
            }
          },
          {
            "@type": "Question",
            "name": "Are dental aligners better than braces?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Aligners are clear, removable, and more discreet compared to traditional braces. However, the ideal option depends on your dental condition."
            }
          },
          {
            "@type": "Question",
            "name": "What dental services does Forever Smiles offer?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We provide comprehensive dental care, including check-ups, implants, root canals, aligners, and whitening."
            }
          },
          {
            "@type": "Question",
            "name": "Is treatment at Forever Smiles safe and hygienic?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, we follow strict sterilisation and infection control protocols. All our instruments are properly sterilised, and patient safety always remains our top priority."
            }
          },
          {
            "@type": "Question",
            "name": "Do you offer painless and advanced dental treatments?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, we use advanced technology and modern techniques to make your treatment comfortable and stress-free. Our goal is to ensure every patient receives safe, gentle, and minimally painful dental care."
            }
          }
        ]
      }
    ]
  },
  "are-you-troubled-by-the-problem-of-bleeding-and-pain-in-gums-know-the-ways-to-get-rid-of-it-from-the-doctor": {
    "route": "/are-you-troubled-by-the-problem-of-bleeding-and-pain-in-gums-know-the-ways-to-get-rid-of-it-from-the-doctor",
    "slug": "are-you-troubled-by-the-problem-of-bleeding-and-pain-in-gums-know-the-ways-to-get-rid-of-it-from-the-doctor",
    "inSitemap": true,
    "title": "मसूड़ों से खून और दर्द का इलाज – जानें विशेषज्ञ से उपाय - Forever Smiles",
    "description": "क्या आप मसूड़ों से खून और दर्द की समस्या से परेशान हैं? जानें इसके पीछे के कारण और विशेषज्ञ डॉक्टर से प्रभावी घरेलू व चिकित्सीय उपचार के तरीके।",
    "canonical": "https://foreversmiles.in/are-you-troubled-by-the-problem-of-bleeding-and-pain-in-gums-know-the-ways-to-get-rid-of-it-from-the-doctor",
    "robots": null,
    "openGraph": {
      "og:type": "article",
      "og:title": "मसूड़ों से खून और दर्द का इलाज – जानें विशेषज्ञ से उपाय - Forever Smiles",
      "og:description": "क्या आप मसूड़ों से खून और दर्द की समस्या से परेशान हैं? जानें इसके पीछे के कारण और विशेषज्ञ डॉक्टर से प्रभावी घरेलू व चिकित्सीय उपचार के तरीके।",
      "og:image": "https://foreversmiles.in/assets/images/blogs/are-you-troubled-by-the-problem-of-bleeding-and-pain-in-gums-know-the-ways-to-get-rid-of-it-from-the-doctor.jpg"
    },
    "twitter": {},
    "jsonLd": []
  },
  "blog": {
    "route": "/blog",
    "slug": "blog",
    "inSitemap": true,
    "title": "Dental Health Blog | Forever Smiles Dental Clinic Ludhiana",
    "description": "Expert articles on dental implants, root canal care, aligners, and oral hygiene by Dr. Itanshu Goel and Dr. Shifali Goel.",
    "canonical": "https://foreversmiles.in/blog",
    "robots": null,
    "openGraph": {
      "og:title": "Dental Health Blog | Forever Smiles Dental Clinic Ludhiana",
      "og:description": "Expert articles on dental implants, root canal care, aligners, and oral hygiene by Dr. Itanshu Goel and Dr. Shifali Goel.",
      "og:image": "https://foreversmiles.in/assets/images/blogbanner.webp"
    },
    "twitter": {},
    "jsonLd": []
  },
  "contact-us": {
    "route": "/contact-us",
    "slug": "contact-us",
    "inSitemap": true,
    "title": "Contact Best Dentist in Ludhiana | Forever Smiles Mullanpur",
    "description": "Contact Forever Smiles Dental Clinic in Mullanpur, Ludhiana. Book appointments with Dr. Itanshu Goel and Dr. Shifali Goel. Consult with our expert dentists.",
    "canonical": "https://foreversmiles.in/contact-us",
    "robots": null,
    "openGraph": {
      "og:title": "Contact Forever Smiles Dental Clinic & Implant Centre | Ludhiana",
      "og:description": "Contact Forever Smiles Dental Clinic in Mullanpur Dakha, Ludhiana. Book appointments with Dr. Itanshu Goel and Dr. Shifali Goel.",
      "og:image": "https://foreversmiles.in/assets/images/contactbanner.webp"
    },
    "twitter": {},
    "jsonLd": []
  },
  "dental-aligners-invisalign": {
    "route": "/dental-aligners-invisalign",
    "slug": "dental-aligners-invisalign",
    "inSitemap": false,
    "title": "Clear Dental Aligners & Invisalign | Forever Smiles Ludhiana",
    "description": "Virtually invisible, removable clear aligners to fix gaps, crowding, and bite alignment without metal braces.",
    "canonical": "https://foreversmiles.in/dental-aligners-invisalign",
    "robots": "index, follow",
    "openGraph": {
      "og:title": "Clear Dental Aligners & Invisalign | Forever Smiles Ludhiana",
      "og:description": "Virtually invisible, removable clear aligners to fix gaps, crowding, and bite alignment without metal braces.",
      "og:image": "https://foreversmiles.in/assets/images/banners/dental-aligners-invisalign.jpg"
    },
    "twitter": {},
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How do dental aligners work to improve a bright smile?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Clear dental aligners are customised and can help to close the gap between teeth and treat crooked or crowded teeth."
            }
          },
          {
            "@type": "Question",
            "name": "Can aligners be effective for adults?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, aligners can be effective for both adults and children."
            }
          },
          {
            "@type": "Question",
            "name": "For how many hours are dental aligners recommended to be worn?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Wearing dental aligners is recommended for at least 20 to 22 hours."
            }
          },
          {
            "@type": "Question",
            "name": "Do I also have to remove the aligners while eating or having beverages?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You have to remove the aligners while eating and having beverages, except water."
            }
          }
        ]
      }
    ]
  },
  "dental-implants": {
    "route": "/dental-implants",
    "slug": "dental-implants",
    "inSitemap": false,
    "title": "Dental Implants & Fixed Teeth in 72 Hours | Forever Smiles Ludhiana",
    "description": "Permanent fixed teeth in 72 hours using Swiss basal and computer-guided dental implants by Dr. Itanshu Goel in Ludhiana.",
    "canonical": "https://foreversmiles.in/dental-implants",
    "robots": "index, follow",
    "openGraph": {
      "og:title": "Dental Implants & Fixed Teeth in 72 Hours | Forever Smiles Ludhiana",
      "og:description": "Permanent fixed teeth in 72 hours using Swiss basal and computer-guided dental implants by Dr. Itanshu Goel in Ludhiana.",
      "og:image": "https://foreversmiles.in/assets/images/banners/dental-implants.jpg"
    },
    "twitter": {},
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Is dental implant surgery painful?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The procedure is performed under effective local anaesthesia, making it comfortable. Mild post-procedure soreness is easily managed with prescribed medication."
            }
          },
          {
            "@type": "Question",
            "name": "How long do dental implants last?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "With good oral hygiene and regular dental check-ups, the titanium implant fixture can last a lifetime, while crowns last 15+ years."
            }
          },
          {
            "@type": "Question",
            "name": "Am I a candidate for dental implants?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Most healthy adults with missing teeth are candidates. Our 3D CBCT scan assesses your jawbone to plan the safest approach."
            }
          },
          {
            "@type": "Question",
            "name": "What are fixed teeth in 72 hours?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "For eligible full-arch cases using basal or immediate-loading implants, fixed prosthetic teeth can be placed within 72 hours of implant placement."
            }
          }
        ]
      }
    ]
  },
  "dentures-rpds": {
    "route": "/dentures-rpds",
    "slug": "dentures-rpds",
    "inSitemap": false,
    "title": "Dentures & RPDs in Ludhiana | Forever Smiles Dental Clinic",
    "description": "Custom-engineered complete and removable partial dentures with natural aesthetics and comfortable chewing.",
    "canonical": "https://foreversmiles.in/dentures-rpds",
    "robots": "index, follow",
    "openGraph": {
      "og:title": "Dentures & RPDs in Ludhiana | Forever Smiles Dental Clinic",
      "og:description": "Custom-engineered complete and removable partial dentures with natural aesthetics and comfortable chewing.",
      "og:image": "https://foreversmiles.in/assets/images/banners/dentures-rpds.jpg"
    },
    "twitter": {},
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What’s included in different types of dentures?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The different types of dentures include partial, immediate, and implant-supported dentures."
            }
          },
          {
            "@type": "Question",
            "name": "How did I come to know whether I need which type of denture?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "With the help of a complete evaluation done by the dentist, you can know which denture is required according to your requirements."
            }
          },
          {
            "@type": "Question",
            "name": "How is the process of getting dentures done?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The process of getting dentures starts with a consultation a few weeks or months before."
            }
          },
          {
            "@type": "Question",
            "name": "Why do dentures feel sore, loose or awkward at first?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "New dental appliances may feel unfamiliar, and mild pressure or slight spots may happen during tissue settlement."
            }
          }
        ]
      }
    ]
  },
  "fluoride-application": {
    "route": "/fluoride-application",
    "slug": "fluoride-application",
    "inSitemap": false,
    "title": "Fluoride Application for Kids | Forever Smiles Dental Clinic Ludhiana",
    "description": "Safe, painless topical fluoride varnish application for children in Ludhiana. Strengthens tooth enamel and reduces childhood cavities.",
    "canonical": "https://foreversmiles.in/fluoride-application",
    "robots": "index, follow",
    "openGraph": {
      "og:title": "Fluoride Application for Kids | Forever Smiles Dental Clinic Ludhiana",
      "og:description": "Safe, painless topical fluoride varnish application for children in Ludhiana. Strengthens tooth enamel and reduces childhood cavities.",
      "og:image": "https://foreversmiles.in/assets/images/banners/fluoride-application.jpg"
    },
    "twitter": {},
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What are the guidelines that should be followed when giving fluoride to kids?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "As soon as they get their first tooth, you need to start giving them fluoride and mix it with fluoride water to prevent cavities."
            }
          },
          {
            "@type": "Question",
            "name": "What is the most comfortable way to apply fluoride without scarring kids or making them cry?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You have to let the child watch a favorite cartoon, listen to music, or hold a comfort toy during the application. Counting down out loud from ten while painting each side helps kids know the process will be over very quickly."
            }
          },
          {
            "@type": "Question",
            "name": "What are the things that should be avoided after fluoride treatment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "They should not eat food that is difficult to bite or play with dangerous toys that could hurt their teeth while playing."
            }
          },
          {
            "@type": "Question",
            "name": "How long does it take to complete the fluoride treatment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The process does take time because there are no surgeries involved and no use of anesthesia."
            }
          },
          {
            "@type": "Question",
            "name": "How many times per year should I take my child for fluoride treatment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Normally, parents take their kids for this treatment twice a year, and those who have frequent cavities can have it after 3-4 months, especially with braces and dry mouth."
            }
          },
          {
            "@type": "Question",
            "name": "How to tell if your child has consumed too much fluoride?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Your child will experience stomach problems because large portions of fluoride irritate the digestive tract, which can cause your child to vomit and feel a burning sensation in the mouth."
            }
          }
        ]
      }
    ]
  },
  "full-mouth-rehabilitation": {
    "route": "/full-mouth-rehabilitation",
    "slug": "full-mouth-rehabilitation",
    "inSitemap": false,
    "title": "Full Mouth Rehabilitation | Forever Smiles Ludhiana",
    "description": "Complete functional and aesthetic restoration of worn, damaged, or missing teeth using implants and ceramics.",
    "canonical": "https://foreversmiles.in/full-mouth-rehabilitation",
    "robots": "index, follow",
    "openGraph": {
      "og:title": "Full Mouth Rehabilitation | Forever Smiles Ludhiana",
      "og:description": "Complete functional and aesthetic restoration of worn, damaged, or missing teeth using implants and ceramics.",
      "og:image": "https://foreversmiles.in/assets/images/banners/full-mouth-rehabilitation.jpg"
    },
    "twitter": {},
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What are the signs that you might need full mouth rehabilitation?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "When you have missing teeth, bite problems, gum problems and bad mouth odor, these are signs that tell you to go for full mouth rehabilitation."
            }
          },
          {
            "@type": "Question",
            "name": "What are the effects that you might face after full mouth rehabilitation?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You have to experience some swelling, discomfort when biting food and temporary changes in speech, and these are part of the recovery process."
            }
          },
          {
            "@type": "Question",
            "name": "Which food should be eaten after full mouth rehabilitation treatment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You have to eat soft foods that are warm and smoothies that are easy to swallow. If you eat hard and crunchy foods, it affects the healing process."
            }
          },
          {
            "@type": "Question",
            "name": "How long does it take to recover from full mouth rehabilitation treatment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Recovering from this treatment takes a few days to weeks to return to normal activities, and you have to support your recovery process by following all the guidelines and proper dental visits."
            }
          },
          {
            "@type": "Question",
            "name": "What does it mean full mouth rehabilitation affects speech for a moment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Your tongue and lips rely on muscle memory based on the old shape, size, and position of your teeth. When you have new restorations, it changes how your tongue rolls to pronounce words."
            }
          },
          {
            "@type": "Question",
            "name": "Is it true that after the treatment you will not be able to talk or yawn?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No, it's not true that you permanently lose the ability to talk; you can talk or yawn, but they only feel some pain. Because of swelling and changes in the shape of the teeth."
            }
          }
        ]
      }
    ]
  },
  "gallery": {
    "route": "/gallery",
    "slug": "gallery",
    "inSitemap": true,
    "title": "Smile Transformations Gallery | Forever Smiles Ludhiana",
    "description": "View real before-and-after dental implant, veneer, and smile makeover cases treated at Forever Smiles.",
    "canonical": "https://foreversmiles.in/gallery",
    "robots": null,
    "openGraph": {
      "og:title": "Smile Transformations Gallery | Forever Smiles Ludhiana",
      "og:description": "View real before-and-after dental implant, veneer, and smile makeover cases treated at Forever Smiles.",
      "og:image": "https://foreversmiles.in/assets/images/blogbanner.webp"
    },
    "twitter": {},
    "jsonLd": []
  },
  "general-dentistry": {
    "route": "/general-dentistry",
    "slug": "general-dentistry",
    "inSitemap": false,
    "title": "General & Preventive Dentistry | Forever Smiles Ludhiana",
    "description": "Routine checkups, ultrasonic scaling, tooth-colored fillings, and preventive dental care for the whole family.",
    "canonical": "https://foreversmiles.in/general-dentistry",
    "robots": "index, follow",
    "openGraph": {
      "og:title": "General & Preventive Dentistry | Forever Smiles Ludhiana",
      "og:description": "Routine checkups, ultrasonic scaling, tooth-colored fillings, and preventive dental care for the whole family.",
      "og:image": "https://foreversmiles.in/assets/images/banners/general-dentistry.jpg"
    },
    "twitter": {},
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "After how much time is it recommended to visit the dentist?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "For routine checkups, it’s recommended to visit the dentist every six months"
            }
          },
          {
            "@type": "Question",
            "name": "Which types of procedures are performed in general dental treatment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "In general dental treatment, various dental procedures are performed, such as cleaning, gum care, fillings, and steps for general oral hygiene."
            }
          },
          {
            "@type": "Question",
            "name": "What happens during the regular dental checkup?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "During the regular dental checkup, there is a detailed examination of gums, teeth and existing crowns, with professional cleaning."
            }
          },
          {
            "@type": "Question",
            "name": "Why is a dental checkup required even if the tooth doesn’t hurt?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A dental checkup is required even if the tooth doesn’t hurt because of early detection of gum inflammation and decay, which may cause minimal or no pain."
            }
          },
          {
            "@type": "Question",
            "name": "Which techniques can prevent gum diseases and cavities at home?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "To prevent gum diseases and cavities at home, brush your teeth twice a day with fluoride toothpaste. Also, eliminate sugary and sticky foods to protect gums and teeth."
            }
          }
        ]
      }
    ]
  },
  "index": {
    "route": "/",
    "slug": "index",
    "inSitemap": true,
    "title": "Forever Smiles Dental Clinic | Mullanpur Dakha, Ludhiana",
    "description": "Forever Smiles Dental Clinic in Mullanpur Dakha, Ludhiana. Implants, root canals, clear aligners, and gentle family care by MDS specialists.",
    "canonical": "https://foreversmiles.in/",
    "robots": "index, follow",
    "openGraph": {
      "og:title": "Forever Smiles Dental Clinic | Mullanpur Dakha, Ludhiana",
      "og:description": "Forever Smiles Dental Clinic in Mullanpur Dakha, Ludhiana. Implants, root canals, clear aligners, and gentle family care by MDS specialists.",
      "og:image": "https://foreversmiles.in/assets/images/homeslider/hero-bg.webp"
    },
    "twitter": {},
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "MedicalOrganization",
        "name": "Forever Smiles Dental Clinic & Implant Centre",
        "alternateName": "Forever Smiles",
        "url": "https://foreversmiles.in/",
        "logo": "https://foreversmiles.in/assets/images/logo.png",
        "contactPoint": [
          {
            "@type": "ContactPoint",
            "telephone": "9888855333",
            "contactType": "customer service",
            "areaServed": "IN",
            "availableLanguage": [
              "en",
              "Hindi",
              "Panjabi"
            ]
          },
          {
            "@type": "ContactPoint",
            "telephone": "9996479555",
            "contactType": "customer service",
            "areaServed": "IN",
            "availableLanguage": [
              "en",
              "Hindi",
              "Panjabi"
            ]
          }
        ],
        "sameAs": [
          "https://www.facebook.com/itanshugoel/",
          "https://www.instagram.com/dr.itanshugoel",
          "https://www.instagram.com/drshifali",
          "https://www.youtube.com/@ForeverSmilesDentalClinicLdh"
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "Dentist",
        "name": "Forever Smiles Dental Clinic & Implant Centre",
        "image": "https://foreversmiles.in/assets/images/logo.png",
        "@id": "https://foreversmiles.in/",
        "url": "https://foreversmiles.in/",
        "telephone": "+919888855333",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "College Road, Near Pandta Da Dhaba, VPO",
          "addressLocality": "Mullanpur Dakha, Ludhiana, Punjab",
          "postalCode": "141101",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 30.8495303,
          "longitude": 75.6823554
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday"
          ],
          "opens": "10:00",
          "closes": "18:00"
        },
        "sameAs": [
          "https://www.facebook.com/itanshugoel/",
          "https://www.youtube.com/@ForeverSmilesDentalClinicLdh",
          "https://www.instagram.com/dr.itanshugoel",
          "https://www.instagram.com/drshifali"
        ],
        "department": {
          "@type": "LocalBusiness",
          "name": "Forever Smiles Dental Clinic & Implant Centre",
          "image": "https://foreversmiles.in/assets/images/logo.png",
          "telephone": "+919888855333"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How often should I visit the dentist?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "It is recommended to visit the dentist every 6 months for a check-up and cleaning. Regular visits help detect problems early and maintain healthy teeth."
            }
          },
          {
            "@type": "Question",
            "name": "Are dental treatments painful?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Most modern dental treatments are comfortable and performed with proper anesthesia. Our focus is to ensure minimal discomfort during procedures."
            }
          },
          {
            "@type": "Question",
            "name": "How long does teeth whitening last?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Teeth whitening results can last from several months to a few years. Good oral hygiene and avoiding staining foods help maintain the results."
            }
          },
          {
            "@type": "Question",
            "name": "What is a root canal treatment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A root canal removes infection from inside the tooth to relieve pain. It helps save your natural tooth and prevents extraction."
            }
          },
          {
            "@type": "Question",
            "name": "Are dental aligners better than braces?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Aligners are clear and removable, making them more discreet and convenient. The right option depends on your dental condition and treatment needs."
            }
          },
          {
            "@type": "Question",
            "name": "What dental services does Forever Smiles offer?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We provide complete dental care for kids and adults, including preventive dentistry, root canals, aligners, implants, smile makeovers, and general treatments. All services are available under one roof for your convenience."
            }
          },
          {
            "@type": "Question",
            "name": "Is treatment at Forever Smiles safe and hygienic?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, we follow strict international standard sterilization protocols aligned with ADA and OSHA guidelines. Your safety, comfort, and hygiene are our top priorities at every stage of treatment."
            }
          },
          {
            "@type": "Question",
            "name": "Do you offer painless and advanced dental treatments?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We use modern technology like laser dentistry and advanced clinical tools to ensure precise, minimally invasive, and comfortable treatments for every patient."
            }
          }
        ]
      }
    ]
  },
  "kids-dental-aligners": {
    "route": "/kids-dental-aligners",
    "slug": "kids-dental-aligners",
    "inSitemap": false,
    "title": "Kids Dental Aligners & Early Orthodontics | Forever Smiles Ludhiana",
    "description": "Gentle, removable clear dental aligners for kids and teens in Ludhiana without metal braces.",
    "canonical": "https://foreversmiles.in/kids-dental-aligners",
    "robots": "index, follow",
    "openGraph": {
      "og:title": "Kids Dental Aligners & Early Orthodontics | Forever Smiles Ludhiana",
      "og:description": "Gentle, removable clear dental aligners for kids and teens in Ludhiana without metal braces.",
      "og:image": "https://foreversmiles.in/assets/images/banners/kids-dental-aligners.jpg"
    },
    "twitter": {},
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Do I need to do something else before getting clear aligner treatment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You can visit your dentist for a cleaning and checkup before getting clear aligners because any dental procedure needs to be completed before getting scanned for clear aligner treatment."
            }
          },
          {
            "@type": "Question",
            "name": "How much time does a clear aligner procedure take to complete?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Clear aligner treatment can take between 6 and 18 months to complete; however, it depends on the individual's needs and oral health."
            }
          },
          {
            "@type": "Question",
            "name": "How will I feel after getting a clear aligner?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Normally, with anything new, you need to wait at least a week for adjustment until you get used to it. Same with aligners; however, mild discomfort is normal for the first few days, and it is temporary."
            }
          },
          {
            "@type": "Question",
            "name": "Can I fix my overbite issue with a dental aligner, or can it fix just crooked teeth?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, with the help of dental aligners, you can fix your overbite issue; moreover, many issues such as underbites, overbites and gaps can also be solved with aligners."
            }
          }
        ]
      }
    ]
  },
  "kids-root-canal-treatment": {
    "route": "/kids-root-canal-treatment",
    "slug": "kids-root-canal-treatment",
    "inSitemap": false,
    "title": "Kids Root Canal Treatment (Pulpectomy) | Forever Smiles Ludhiana",
    "description": "Painless single-sitting root canal treatment (pulpectomy) for baby teeth in Ludhiana by Gold Medalist Endodontist Dr. Shifali Goel.",
    "canonical": "https://foreversmiles.in/kids-root-canal-treatment",
    "robots": "index, follow",
    "openGraph": {
      "og:title": "Kids Root Canal Treatment (Pulpectomy) | Forever Smiles Ludhiana",
      "og:description": "Painless single-sitting root canal treatment (pulpectomy) for baby teeth in Ludhiana by Gold Medalist Endodontist Dr. Shifali Goel.",
      "og:image": "https://foreversmiles.in/assets/images/banners/kids-root-canal-treatment.jpg"
    },
    "twitter": {},
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How many weeks does root canal treatment recovery take?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Most patients recover properly within a week, and you may feel some lingering sensitivity. However, you should not have pain after one week. If you feel pain, call your dentist."
            }
          },
          {
            "@type": "Question",
            "name": "How many times will I visit the dentist after the root canal procedure?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "You may need two more appointments with your dentist. One is to prepare the crown and then to place it."
            }
          },
          {
            "@type": "Question",
            "name": "Is root canal treatment too painful?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No, due to modern anesthesia, you don't feel pain during the root canal; however, you may feel pressure during the procedure and mild soreness after treatment."
            }
          },
          {
            "@type": "Question",
            "name": "How do I know that I need root canal treatment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "There are some symptoms that indicate root canal treatment, including a swollen jaw and darkened tooth colour, along with pain when chewing."
            }
          }
        ]
      }
    ]
  },
  "laser-dentistry": {
    "route": "/laser-dentistry",
    "slug": "laser-dentistry",
    "inSitemap": false,
    "title": "Laser Dentistry in Ludhiana | Forever Smiles Dental Clinic",
    "description": "Modern, painless soft-tissue laser treatments for gum sculpting, ulcer relief, and rapid healing with zero bleeding.",
    "canonical": "https://foreversmiles.in/laser-dentistry",
    "robots": "index, follow",
    "openGraph": {
      "og:title": "Laser Dentistry in Ludhiana | Forever Smiles Dental Clinic",
      "og:description": "Modern, painless soft-tissue laser treatments for gum sculpting, ulcer relief, and rapid healing with zero bleeding.",
      "og:image": "https://foreversmiles.in/assets/images/banners/laser-dentistry.jpg"
    },
    "twitter": {},
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Does the beam of light have effects on the patients during the treatment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, a beam of light can affect a patient during treatment. How it affects them depends on the type of light, its strength, and what the doctor is trying to treat."
            }
          },
          {
            "@type": "Question",
            "name": "Is there any dress code for patients when they have to undergo laser dentistry treatment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "There is no strict dress code for patients undergoing laser dentistry; clinics recommend comfortable, loose-fitting clothing and avoiding items that can affect equipment or laser safety."
            }
          },
          {
            "@type": "Question",
            "name": "What are the disadvantages of laser dentistry?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Not all laser procedures can handle large holes, severe tooth decay, or difficult restorations like preparing teeth for crowns."
            }
          },
          {
            "@type": "Question",
            "name": "Is it possible for gums to grow back after laser treatment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Normally, trimmed excess does not grow back, but if there is poor oral hygiene, there is a higher chance for it to come back."
            }
          },
          {
            "@type": "Question",
            "name": "Which type of people can benefit from laser dentistry?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "People with gum disease, dental anxiety, anyone looking for a quick recovery and individuals who want gum reshaping or soft tissue treatments."
            }
          },
          {
            "@type": "Question",
            "name": "What do people benefit from laser dentistry?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "They benefit from laser dentistry through less pain, low levels of bleeding, a fast recovery time frame and less trauma to the surrounding areas."
            }
          }
        ]
      }
    ]
  },
  "our-services": {
    "route": "/our-services",
    "slug": "our-services",
    "inSitemap": true,
    "title": "Dental Treatments & Services | Forever Smiles Ludhiana",
    "description": "Explore advanced dental implants, microscopic root canal, clear aligners, smile makeover, laser dentistry, and pediatric care in Ludhiana.",
    "canonical": "https://foreversmiles.in/our-services",
    "robots": null,
    "openGraph": {
      "og:title": "Dental Treatments & Services | Forever Smiles Ludhiana",
      "og:description": "Explore advanced dental implants, microscopic root canal, clear aligners, smile makeover, laser dentistry, and pediatric care in Ludhiana.",
      "og:image": "https://foreversmiles.in/assets/images/banners/our-services.jpg"
    },
    "twitter": {},
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What dental services do you offer?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "We provide a wide range of treatments, including aligners, implants, smile makeovers, root canals, and general dentistry. We focus on comprehensive dental care for a healthy, confident smile."
            }
          },
          {
            "@type": "Question",
            "name": "Are dental aligners better than traditional braces?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Dental aligners are clear, removable, and more comfortable than traditional metal braces. Their application makes eating, cleaning, and maintaining oral hygiene much easier."
            }
          },
          {
            "@type": "Question",
            "name": "What treatments are included in a smile makeover?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A smile makeover includes teeth whitening, veneers, or tooth jewellery to improve the overall look of your smile. This treatment is customized based on your dental needs."
            }
          },
          {
            "@type": "Question",
            "name": "Is laser dentistry safe and painless?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, laser dentistry is a modern and minimally invasive treatment. It offers seamless procedures, less bleeding, and faster healing compared to traditional methods."
            }
          },
          {
            "@type": "Question",
            "name": "How do dental implants replace missing teeth?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Dental implants use a small titanium post placed in the jawbone to support a dental crown. They look and function like natural teeth and last for the long term."
            }
          },
          {
            "@type": "Question",
            "name": "When is a root canal treatment required?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "It is performed when the inner pulp of the tooth becomes infected or damaged. The treatment removes infection, relieves pain, and helps save the natural tooth."
            }
          },
          {
            "@type": "Question",
            "name": "What is included in general dental care?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "General dentistry includes treatments like fillings, crowns, gum care, wisdom tooth removal, and professional cleaning. These procedures help maintain overall oral health and prevent dental problems."
            }
          },
          {
            "@type": "Question",
            "name": "What is full mouth rehabilitation?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Full mouth rehabilitation combines multiple dental treatments to restore your teeth's appearance and function. It helps improve bite, chewing ability, and overall smile health."
            }
          }
        ]
      }
    ]
  },
  "pit-and-fissure-sealants": {
    "route": "/pit-and-fissure-sealants",
    "slug": "pit-and-fissure-sealants",
    "inSitemap": false,
    "title": "Pit & Fissure Sealants for Kids | Forever Smiles Dental Clinic Ludhiana",
    "description": "Painless pit and fissure dental sealants for children in Ludhiana. Seals deep grooves of back molars to block cavities without drilling.",
    "canonical": "https://foreversmiles.in/pit-and-fissure-sealants",
    "robots": "index, follow",
    "openGraph": {
      "og:title": "Pit & Fissure Sealants for Kids | Forever Smiles Dental Clinic Ludhiana",
      "og:description": "Painless pit and fissure dental sealants for children in Ludhiana. Seals deep grooves of back molars to block cavities without drilling.",
      "og:image": "https://foreversmiles.in/assets/images/banners/pit-and-fissure-sealants.jpg"
    },
    "twitter": {},
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What are the things that I should do to prepare my kid for Pit and fissure sealants?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "There is nothing to prepare for dental sealants; the dentists will perform all the procedures to ensure they are protected from decay."
            }
          },
          {
            "@type": "Question",
            "name": "Why is it important for kids to have pit and fissure sealants?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Dental treatments can be frustrating and stressful for kids, so avoiding cavities early helps prevent food from entering grooves that can cause tooth decay."
            }
          },
          {
            "@type": "Question",
            "name": "Is the process of placing pit and fissure sealants painful?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No, placing pit and fissure sealants is painless and stress-free because it does not involve drilling, needles, or numbing injections, which usually scare kids."
            }
          },
          {
            "@type": "Question",
            "name": "When should I take my kid for a checkup after the treatment of pit and fissure sealants?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "After 6 months, the dentist checks overall oral health and adds or removes medications to ensure everything is functioning well."
            }
          },
          {
            "@type": "Question",
            "name": "What is the difference between tooth filling and fissure sealants?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Fissure sealants are a protective coating that is applied to the back of chewing teeth to stop cavities before they start, whereas tooth fillings are restorative treatments that are used to repair teeth that have been decayed or damaged."
            }
          },
          {
            "@type": "Question",
            "name": "What are the tools that are used to perform Pit and fissure sealant treatments?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Dentists use diagnostic instruments, cleaning tools, moisture-control supplies, and lights to ensure dental sealants are properly positioned so they can protect back teeth from food debris and the accumulation of bacteria that cause tooth decay."
            }
          }
        ]
      }
    ]
  },
  "preventive-dentistry": {
    "route": "/preventive-dentistry",
    "slug": "preventive-dentistry",
    "inSitemap": false,
    "title": "Kids Dentist in Ludhiana | Preventive Dentistry for Children",
    "description": "Looking for a kids dentist in Mullanpur, Ludhiana? Forever Smiles Clinic offers preventive dental care for children, dental cleaning, fluoride treatment and more.",
    "canonical": "https://foreversmiles.in/preventive-dentistry",
    "robots": "index, follow",
    "openGraph": {
      "og:title": "Preventive Dentistry for Kids | Forever Smiles Dental Clinic Ludhiana",
      "og:description": "Gentle preventive dentistry for children in Mullanpur Dakha, Ludhiana. Routine dental checkups, cleanings, and cavity prevention.",
      "og:image": "https://foreversmiles.in/assets/images/banners/preventive-dentistry.jpg"
    },
    "twitter": {},
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Should I visit a dental clinic for regular dental cleaning?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, regular cleaning is important because it helps prevent oral issues by removing plaque and tartar."
            }
          },
          {
            "@type": "Question",
            "name": "How many times in a year should I get my teeth professionally cleaned?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "It is recommended to clean your teeth every 6 months, but some people may require more frequent dental cleaning visits based on their oral health."
            }
          },
          {
            "@type": "Question",
            "name": "Is it possible to prevent cavities only by following the cleaning process at home?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "It is not possible without dental help, but brushing twice a day, flossing once daily and eating a healthy diet can help protect overall dental health."
            }
          },
          {
            "@type": "Question",
            "name": "Do I floss my teeth daily?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, you should floss at least once a day because it removes debris and plaque between teeth, which may not be removed with a brush alone."
            }
          }
        ]
      }
    ]
  },
  "privacy-policy": {
    "route": "/privacy-policy",
    "slug": "privacy-policy",
    "inSitemap": true,
    "title": "Privacy Policy | Forever Smiles Dental Clinic Ludhiana",
    "description": "Read how Forever Smiles Dental Clinic & Implant Centre collects, uses, protects, and handles your personal and appointment enquiry data.",
    "canonical": "https://foreversmiles.in/privacy-policy",
    "robots": "index, follow",
    "openGraph": {
      "og:title": "Privacy Policy | Forever Smiles Dental Clinic Ludhiana",
      "og:description": "Read how Forever Smiles Dental Clinic & Implant Centre collects, uses, protects, and handles your personal and appointment enquiry data.",
      "og:image": "https://foreversmiles.in/assets/images/homeslider/hero-bg.webp"
    },
    "twitter": {},
    "jsonLd": []
  },
  "root-canal-treatment": {
    "route": "/root-canal-treatment",
    "slug": "root-canal-treatment",
    "inSitemap": false,
    "title": "Painless Single-Sitting Root Canal Treatment | Forever Smiles Ludhiana",
    "description": "Single-sitting painless root canal therapy under high-powered surgical microscopes by Gold Medalist Endodontist Dr. Shifali Goel.",
    "canonical": "https://foreversmiles.in/root-canal-treatment",
    "robots": "index, follow",
    "openGraph": {
      "og:title": "Painless Single-Sitting Root Canal Treatment | Forever Smiles Ludhiana",
      "og:description": "Single-sitting painless root canal therapy under high-powered surgical microscopes by Gold Medalist Endodontist Dr. Shifali Goel.",
      "og:image": "https://foreversmiles.in/assets/images/banners/root-canal-treatment.jpg"
    },
    "twitter": {},
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "In simple words, what is root canal treatment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "A root canal treatment is a dental procedure used to treat damaged or infected pulp inside the tooth."
            }
          },
          {
            "@type": "Question",
            "name": "How did I come to know that I need root canal treatment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The common signs that you need a root canal include severe or persistent toothache, sensitivity to cold or hot temperatures, tooth cracking, discoloration and a deep cavity."
            }
          },
          {
            "@type": "Question",
            "name": "Is the root canal treatment painful?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "During the root canal, the area gets numb before the procedure, and the procedure itself is comfortable, similar to getting a filling."
            }
          },
          {
            "@type": "Question",
            "name": "How long is the root canal treatment?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The root canal treatment is done in 2 to 3 appointments, and each appointment takes 60 to 90 minutes."
            }
          }
        ]
      }
    ]
  },
  "smile-makeover": {
    "route": "/smile-makeover",
    "slug": "smile-makeover",
    "inSitemap": false,
    "title": "Smile Makeover & Veneers | Forever Smiles Ludhiana",
    "description": "Artistic aesthetic smile transformations with ultra-thin E-Max porcelain veneers and Digital Smile Designing.",
    "canonical": "https://foreversmiles.in/smile-makeover",
    "robots": "index, follow",
    "openGraph": {
      "og:title": "Smile Makeover & Veneers | Forever Smiles Ludhiana",
      "og:description": "Artistic aesthetic smile transformations with ultra-thin E-Max porcelain veneers and Digital Smile Designing.",
      "og:image": "https://foreversmiles.in/assets/images/banners/smile-makeover.jpg"
    },
    "twitter": {},
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "How would I know that I have gum disease?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "When you feel swollen and tender gums, along with bleeding when brushing or flossing, other symptoms such as bad breath and loose teeth may also occur due to gum disease."
            }
          },
          {
            "@type": "Question",
            "name": "Can I whiten my teeth with home remedies and cleaning care?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, you can follow various teeth whitening options that are available at home, such as whitening toothpaste and whitening trays. However, calculus is not removed at home with whitening toothpaste, and you have to visit a dental clinic to prevent future gum issues."
            }
          },
          {
            "@type": "Question",
            "name": "What is the best treatment option for cavities?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The best treatment method for cavities is removing the decayed part of the tooth and filling it with a dental filling, such as composite resin or amalgam."
            }
          },
          {
            "@type": "Question",
            "name": "How can I know that I am the right candidate for a smile makeover?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Smile makeover treatment is a flexible treatment, and anyone can be an ideal candidate for this. However, you should have healthy teeth and gums, along with a clear aesthetic goal."
            }
          }
        ]
      }
    ]
  },
  "technologies": {
    "route": "/technologies",
    "slug": "technologies",
    "inSitemap": true,
    "title": "Advanced Dental Technologies | Forever Smiles Ludhiana",
    "description": "Explore advanced dental technology at Forever Smiles Ludhiana: CBCT 3D imaging, dental lasers, 3Shape TRIOS 3 scanner, sedation & Melag sterilization.",
    "canonical": "https://foreversmiles.in/technologies",
    "robots": null,
    "openGraph": {
      "og:title": "Advanced Dental Technologies | Forever Smiles Ludhiana",
      "og:description": "Explore advanced dental technology at Forever Smiles Ludhiana: CBCT 3D imaging, dental lasers, 3Shape TRIOS 3 scanner, sedation & Melag sterilization.",
      "og:image": "https://foreversmiles.in/assets/images/techbanner.webp"
    },
    "twitter": {},
    "jsonLd": []
  },
  "testimonial-videos": {
    "route": "/testimonial-videos",
    "slug": "testimonial-videos",
    "inSitemap": false,
    "title": "Testimonial Videos | Forever Smiles Dental Clinic",
    "description": "Watch real patient testimonial videos and smile transformation stories at Forever Smiles Dental Clinic, Mullanpur Dakha, Ludhiana.",
    "canonical": "https://foreversmiles.in/testimonial-videos",
    "robots": null,
    "openGraph": {
      "og:title": "Testimonial Videos | Forever Smiles Dental Clinic",
      "og:description": "Watch real patient testimonial videos and smile transformation stories at Forever Smiles Dental Clinic, Mullanpur Dakha, Ludhiana.",
      "og:image": "https://foreversmiles.in/assets/images/blogbanner.webp"
    },
    "twitter": {},
    "jsonLd": []
  },
  "thank-you": {
    "route": "/thank-you",
    "slug": "thank-you",
    "inSitemap": false,
    "title": "Thank You - Forever Smiles",
    "description": "",
    "canonical": "https://foreversmiles.in/thankyou",
    "robots": null,
    "openGraph": {},
    "twitter": {},
    "jsonLd": []
  },
  "thankyou": {
    "route": "/thankyou",
    "slug": "thankyou",
    "inSitemap": false,
    "title": "Thank You - Forever Smiles",
    "description": "",
    "canonical": "https://foreversmiles.in/thankyou",
    "robots": null,
    "openGraph": {},
    "twitter": {},
    "jsonLd": []
  },
  "tmj-and-headache-treatment": {
    "route": "/tmj-and-headache-treatment",
    "slug": "tmj-and-headache-treatment",
    "inSitemap": false,
    "title": "TMJ & Headache Treatment | Forever Smiles Ludhiana",
    "description": "Specialized diagnosis and relief for TMJ disorders, jaw clicking, bruxism, and chronic dental headaches.",
    "canonical": "https://foreversmiles.in/tmj-and-headache-treatment",
    "robots": "index, follow",
    "openGraph": {
      "og:title": "TMJ & Headache Treatment | Forever Smiles Ludhiana",
      "og:description": "Specialized diagnosis and relief for TMJ disorders, jaw clicking, bruxism, and chronic dental headaches.",
      "og:image": "https://foreversmiles.in/assets/images/banners/tmj-and-headache-treatment.jpg"
    },
    "twitter": {},
    "jsonLd": [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Can TMJ disorder also cause headaches?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes, TMJ disorder can also cause headaches."
            }
          },
          {
            "@type": "Question",
            "name": "What are the major symptoms of TMJ disorder?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "The symptoms of TMJ disorder include pain in the face, joint or around the ears; popping or clicking sounds when opening or closing the mouth; and pain when yawning, eating, or speaking."
            }
          },
          {
            "@type": "Question",
            "name": "How long does a TMJ headache last?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "TMJ headache can last for a few hours or a few days, depending on the severity of the muscle or joint strain and triggers like clenching and stress."
            }
          },
          {
            "@type": "Question",
            "name": "Is it possible that TMJ symptoms go away on their own?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "It mainly depends on the severity of the symptoms. Mild or minimal pain can go away within a few days with home care, but if you experience persistent pain, then without delay, consult a dentist for effective care."
            }
          }
        ]
      }
    ]
  },
  "tooth-decay-signs-in-young-children": {
    "route": "/tooth-decay-signs-in-young-children",
    "slug": "tooth-decay-signs-in-young-children",
    "inSitemap": true,
    "title": "How to Identify Tooth Decay Signs in Young Children- Forever Smiles",
    "description": "Discover essential signs of tooth decay in young children. Learn how to spot early symptoms and ensure your child's dental health is prioritized.",
    "canonical": "https://foreversmiles.in/tooth-decay-signs-in-young-children",
    "robots": null,
    "openGraph": {
      "og:type": "article",
      "og:title": "How to Identify Tooth Decay Signs in Young Children - Forever Smiles",
      "og:description": "Discover essential signs of tooth decay in young children. Learn how to spot early symptoms and ensure your child's dental health is prioritized.",
      "og:image": "https://foreversmiles.in/assets/images/blogs/tooth-decay-signs-in-young-children.jpg"
    },
    "twitter": {},
    "jsonLd": []
  },
  "understanding-the-difference-between-crowns-vs-veneers": {
    "route": "/understanding-the-difference-between-crowns-vs-veneers",
    "slug": "understanding-the-difference-between-crowns-vs-veneers",
    "inSitemap": true,
    "title": "Crowns vs. Veneers: Key Differences, Benefits & Best Use Cases - Forever Smiles",
    "description": "Wondering whether you need a crown or a veneer? Learn how these two popular dental treatments differ in purpose, material, durability, and aesthetic results and which option is right for your smile.",
    "canonical": "https://foreversmiles.in/understanding-the-difference-between-crowns-vs-veneers",
    "robots": null,
    "openGraph": {
      "og:type": "article",
      "og:title": "Crowns vs. Veneers: Key Differences, Benefits & Best Use Cases - Forever Smiles",
      "og:description": "Wondering whether you need a crown or a veneer? Learn how these two popular dental treatments differ in purpose, material, durability, and aesthetic results and which option is right for your smile.",
      "og:image": "https://foreversmiles.in/assets/images/blogs/understanding-the-difference-between-crowns-vs-veneers.jpg"
    },
    "twitter": {},
    "jsonLd": []
  },
  "why-do-dentists-recommend-wisdom-tooth-removal": {
    "route": "/why-do-dentists-recommend-wisdom-tooth-removal",
    "slug": "why-do-dentists-recommend-wisdom-tooth-removal",
    "inSitemap": true,
    "title": "Why Should You Consider Wisdom Tooth Removal? - Forever Smiles",
    "description": "Discover the benefits of wisdom tooth removal. Learn how it can prevent pain, overcrowding, and future dental issues for a healthier smile.",
    "canonical": "https://foreversmiles.in/why-do-dentists-recommend-wisdom-tooth-removal",
    "robots": null,
    "openGraph": {
      "og:type": "article",
      "og:title": "Why Should You Consider Wisdom Tooth Removal? - Forever Smiles",
      "og:description": "Discover the benefits of wisdom tooth removal. Learn how it can prevent pain, overcrowding, and future dental issues for a healthier smile.",
      "og:image": "https://foreversmiles.in/assets/images/blogs/why-do-dentists-recommend-wisdom-tooth-removal.jpg"
    },
    "twitter": {},
    "jsonLd": []
  }
};

export function getPageMetadata(slug: string): Metadata {
  const entry = SEO_DATA[slug];
  if (!entry) {
    return { title: "Forever Smiles Dental Clinic" };
  }

  const ogTitle = entry.openGraph["og:title"] || entry.title;
  const ogDescription = entry.openGraph["og:description"] || entry.description;
  const ogUrl = entry.openGraph["og:url"] || entry.canonical;
  const ogImage = entry.openGraph["og:image"];
  const ogType = entry.openGraph["og:type"];

  return {
    title: entry.title,
    description: entry.description || undefined,
    alternates: {
      canonical: entry.canonical,
    },
    robots: entry.robots || undefined,
    openGraph: {
      title: ogTitle,
      description: ogDescription || undefined,
      url: ogUrl,
      type: ogType === "article" ? "article" : "website",
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
    ...(Object.keys(entry.twitter).length > 0
      ? {
          twitter: {
            title: entry.twitter["twitter:title"] || ogTitle,
            description: entry.twitter["twitter:description"] || ogDescription || undefined,
          },
        }
      : {}),
  };
}
