import Link from "next/link";
import {
  EnvelopeIcon,
  FacebookIcon,
  InstagramIcon,
  PhoneIcon,
  YouTubeIcon,
} from "@/components/Icons";

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <img
        src="/assets/images/hero-pattern1.png"
        alt=""
        width={117}
        height={125}
        className="footer-decor-left"
        aria-hidden="true"
        loading="lazy"
        decoding="async"
      />
      <img
        src="/assets/images/hero-pattern2.png"
        alt=""
        width={150}
        height={153}
        className="footer-decor-right"
        aria-hidden="true"
        loading="lazy"
        decoding="async"
      />
      <img
        src="/assets/images/hero-pattern3.png"
        alt=""
        width={142}
        height={142}
        className="footer-decor-center"
        aria-hidden="true"
        loading="lazy"
        decoding="async"
      />
      <div className="container">
        <div className="footer-top">
          <div className="footer-logo">
            <img
              src="/assets/images/footer-logo.webp"
              alt="Forever Smiles"
              width={233}
              height={50}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="footer-top-right">
            <div className="footer-social">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.facebook.com/itanshugoel/"
                className="footer-social-link"
                aria-label="Facebook"
              >
                <FacebookIcon />
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.instagram.com/dr.itanshugoel"
                className="footer-social-link"
                aria-label="Instagram Dr. Itanshu Goel"
              >
                <InstagramIcon />
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.instagram.com/drshifali"
                className="footer-social-link"
                aria-label="Instagram Dr. Shifali Goel"
              >
                <InstagramIcon />
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.youtube.com/@ForeverSmilesDentalClinicLdh"
                className="footer-social-link"
                aria-label="YouTube"
              >
                <YouTubeIcon />
              </a>
            </div>
            <Link href="/contact-us" className="btn btn-primary footer-cta">
              Book An Appointment
            </Link>
          </div>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          <ul className="footer-nav-menu">
            <li>
              <Link href="/" className="footer-nav-link">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about-us" className="footer-nav-link">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/our-services" className="footer-nav-link">
                Our Services
              </Link>
            </li>
            <li>
              <Link href="/technologies" className="footer-nav-link">
                Technologies
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="footer-nav-link">
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/blog" className="footer-nav-link">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/contact-us" className="footer-nav-link">
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>

        <div className="footer-contact">
          <a href="tel:+919888855333" className="footer-contact-item">
            <span className="footer-contact-icon">
              <PhoneIcon />
            </span>
            <span>+91 9888855333</span>
          </a>
          <a href="tel:+919996479555" className="footer-contact-item">
            <span className="footer-contact-icon">
              <PhoneIcon />
            </span>
            <span>+91 9996479555</span>
          </a>
          <a href="mailto:dritanshu@gmail.com" className="footer-contact-item">
            <span className="footer-contact-icon">
              <EnvelopeIcon />
            </span>
            <span>dritanshu@gmail.com</span>
          </a>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2026 Copyrights Forever Smiles &nbsp;|&nbsp;{" "}
            <Link
              href="/privacy-policy"
              style={{ color: "inherit", textDecoration: "underline" }}
            >
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
