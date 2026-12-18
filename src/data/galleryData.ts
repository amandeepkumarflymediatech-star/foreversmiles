export interface BeforeAfterCase {
  title: string;
  before: string;
  after: string;
}

export interface ClinicImage {
  src: string;
  alt: string;
}

export interface TestimonialVideo {
  id: number;
  src: string;
  poster: string;
  type: string;
}

export const BEFORE_AFTER_CASES: BeforeAfterCase[] = [
  {
    "title": "Full Mouth Smile Makeover",
    "before": "/assets/images/gallery/before-after/case-smile-makeover-before.jpg",
    "after": "/assets/images/gallery/before-after/case-smile-makeover-after.jpg"
  },
  {
    "title": "Midline Diastema Closure",
    "before": "/assets/images/gallery/before-after/case-diastema-before.jpg",
    "after": "/assets/images/gallery/before-after/case-diastema-after.jpg"
  },
  {
    "title": "Lower Arch Rehabilitation",
    "before": "/assets/images/gallery/before-after/case-lower-arch-before.jpg",
    "after": "/assets/images/gallery/before-after/case-lower-arch-after.jpg"
  },
  {
    "title": "Full Arch Crown Restoration",
    "before": "/assets/images/gallery/before-after/case-full-arch-before.jpg",
    "after": "/assets/images/gallery/before-after/case-full-arch-after.jpg"
  },
  {
    "title": "Cleaning & Anterior Composite Restoration",
    "before": "/assets/images/gallery/before-after/case-cleaning-before.jpg",
    "after": "/assets/images/gallery/before-after/case-cleaning-after.jpg"
  },
  {
    "title": "Immediate Implant with Restoration",
    "before": "/assets/images/gallery/before-after/case-immediate-implant-before.jpg",
    "after": "/assets/images/gallery/before-after/case-immediate-implant-after.jpg"
  },
  {
    "title": "Full Mouth Zirconia Crowns",
    "before": "/assets/images/gallery/before-after/case-zirconia-crowns-before.jpg",
    "after": "/assets/images/gallery/before-after/case-zirconia-crowns-after.jpg"
  },
  {
    "title": "Complete Denture Rehabilitation",
    "before": "/assets/images/gallery/before-after/case-complete-denture-before.jpg",
    "after": "/assets/images/gallery/before-after/case-complete-denture-after.jpg"
  },
  {
    "title": "Anterior Smile Designing",
    "before": "/assets/images/gallery/before-after/case-anterior-design-before.jpg",
    "after": "/assets/images/gallery/before-after/case-anterior-design-after.jpg"
  },
  {
    "title": "Posterior Dental Implant Restoration",
    "before": "/assets/images/gallery/before-after/case-posterior-implant-before.jpg",
    "after": "/assets/images/gallery/before-after/case-posterior-implant-after.jpg"
  },
  {
    "title": "Digital Implant Restoration",
    "before": "/assets/images/gallery/before-after/case-digital-implant-before.jpg",
    "after": "/assets/images/gallery/before-after/case-digital-implant-after.jpg"
  },
  {
    "title": "Upper Arch Smile Makeover",
    "before": "/assets/images/gallery/before-after/case-upper-makeover-before.jpg",
    "after": "/assets/images/gallery/before-after/case-upper-makeover-after.jpg"
  }
];

export const CLINIC_IMAGES: ClinicImage[] = [
  {
    "src": "/assets/images/gallery/clinic/clinic-exterior.jpg",
    "alt": "Forever Smiles Dental Clinic Exterior"
  },
  {
    "src": "/assets/images/gallery/clinic/clinic-reception.jpg",
    "alt": "Clinic Reception Area"
  },
  {
    "src": "/assets/images/gallery/clinic/clinic-team.jpg",
    "alt": "Forever Smiles Doctors and Team"
  },
  {
    "src": "/assets/images/gallery/clinic/clinic-lounge.jpg",
    "alt": "Patient Waiting Lounge"
  },
  {
    "src": "/assets/images/gallery/clinic/clinic-operatory-1.jpg",
    "alt": "Modern Dental Operatory"
  },
  {
    "src": "/assets/images/gallery/clinic/clinic-operatory-2.jpg",
    "alt": "CBCT and Digital Dental Operatory"
  },
  {
    "src": "/assets/images/gallery/clinic/clinic-consultation.jpg",
    "alt": "Digital Consultation & Treatment"
  },
  {
    "src": "/assets/images/gallery/clinic/clinic-staff.jpg",
    "alt": "Clinical Support Team"
  },
  {
    "src": "/assets/images/gallery/clinic/clinic-waiting.jpg",
    "alt": "Clinic Interior"
  },
  {
    "src": "/assets/images/gallery/clinic/clinic-interior-1.jpg",
    "alt": "Forever Smiles Facility"
  },
  {
    "src": "/assets/images/gallery/clinic/clinic-interior-2.jpg",
    "alt": "Dental Treatment Room"
  },
  {
    "src": "/assets/images/gallery/clinic/clinic-interior-3.jpg",
    "alt": "Sterilization & Care Zone"
  }
];

export const TESTIMONIAL_VIDEOS: TestimonialVideo[] = [
  {
    "id": 1,
    "src": "/assets/videos/testimonial-videos/video-01.mp4",
    "poster": "/assets/videos/testimonial-videos/video-01.jpg",
    "type": "video/mp4"
  },
  {
    "id": 2,
    "src": "/assets/videos/testimonial-videos/video-02.mp4",
    "poster": "/assets/videos/testimonial-videos/video-02.jpg",
    "type": "video/mp4"
  },
  {
    "id": 3,
    "src": "/assets/videos/testimonial-videos/video-03.mp4",
    "poster": "/assets/videos/testimonial-videos/video-03.jpg",
    "type": "video/mp4"
  },
  {
    "id": 4,
    "src": "/assets/videos/testimonial-videos/video-04.mp4",
    "poster": "/assets/videos/testimonial-videos/video-04.jpg",
    "type": "video/mp4"
  },
  {
    "id": 5,
    "src": "/assets/videos/testimonial-videos/video-05.mp4",
    "poster": "/assets/videos/testimonial-videos/video-05.jpg",
    "type": "video/mp4"
  },
  {
    "id": 6,
    "src": "/assets/videos/testimonial-videos/video-06.mp4",
    "poster": "/assets/videos/testimonial-videos/video-06.jpg",
    "type": "video/mp4"
  },
  {
    "id": 7,
    "src": "/assets/videos/testimonial-videos/video-07.mp4",
    "poster": "/assets/videos/testimonial-videos/video-07.jpg",
    "type": "video/mp4"
  },
  {
    "id": 8,
    "src": "/assets/videos/testimonial-videos/video-08.mp4",
    "poster": "/assets/videos/testimonial-videos/video-08.jpg",
    "type": "video/mp4"
  },
  {
    "id": 9,
    "src": "/assets/videos/testimonial-videos/video-09.mp4",
    "poster": "/assets/videos/testimonial-videos/video-09.jpg",
    "type": "video/mp4"
  },
  {
    "id": 10,
    "src": "/assets/videos/testimonial-videos/video-10.mp4",
    "poster": "/assets/videos/testimonial-videos/video-10.jpg",
    "type": "video/mp4"
  },
  {
    "id": 11,
    "src": "/assets/videos/testimonial-videos/video-11.mp4",
    "poster": "/assets/videos/testimonial-videos/video-11.jpg",
    "type": "video/mp4"
  },
  {
    "id": 12,
    "src": "/assets/videos/testimonial-videos/video-12.mp4",
    "poster": "/assets/videos/testimonial-videos/video-12.jpg",
    "type": "video/mp4"
  },
  {
    "id": 13,
    "src": "/assets/videos/testimonial-videos/video-13.mp4",
    "poster": "/assets/videos/testimonial-videos/video-13.jpg",
    "type": "video/mp4"
  },
  {
    "id": 14,
    "src": "/assets/videos/testimonial-videos/video-14.mp4",
    "poster": "/assets/videos/testimonial-videos/video-14.jpg",
    "type": "video/mp4"
  },
  {
    "id": 15,
    "src": "/assets/videos/testimonial-videos/video-15.mp4",
    "poster": "/assets/videos/testimonial-videos/video-15.jpg",
    "type": "video/mp4"
  },
  {
    "id": 16,
    "src": "/assets/videos/testimonial-videos/video-16.mp4",
    "poster": "/assets/videos/testimonial-videos/video-16.jpg",
    "type": "video/mp4"
  },
  {
    "id": 17,
    "src": "/assets/videos/testimonial-videos/video-17.mp4",
    "poster": "/assets/videos/testimonial-videos/video-17.jpg",
    "type": "video/mp4"
  },
  {
    "id": 18,
    "src": "/assets/videos/testimonial-videos/video-18.mp4",
    "poster": "/assets/videos/testimonial-videos/video-18.jpg",
    "type": "video/mp4"
  },
  {
    "id": 19,
    "src": "/assets/videos/testimonial-videos/video-19.mp4",
    "poster": "/assets/videos/testimonial-videos/video-19.jpg",
    "type": "video/mp4"
  },
  {
    "id": 20,
    "src": "/assets/videos/testimonial-videos/video-20.mp4",
    "poster": "/assets/videos/testimonial-videos/video-20.jpg",
    "type": "video/mp4"
  },
  {
    "id": 21,
    "src": "/assets/videos/testimonial-videos/video-21.mp4",
    "poster": "/assets/videos/testimonial-videos/video-21.jpg",
    "type": "video/mp4"
  },
  {
    "id": 22,
    "src": "/assets/videos/testimonial-videos/video-22.mp4",
    "poster": "/assets/videos/testimonial-videos/video-22.jpg",
    "type": "video/mp4"
  }
];
