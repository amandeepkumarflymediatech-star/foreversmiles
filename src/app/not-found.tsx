import Link from "next/link";
import { HomeIcon, PhoneIcon, ToothIcon } from "@/components/Icons";

export default function NotFound() {
  return (
    <div className="thankyou-wrapper">
      <div className="thankyou-container">
        <div className="thankyou-icon">
          <ToothIcon />
        </div>
        <h1 className="thankyou-title">Page Not Found</h1>
        <p className="thankyou-message">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>
        <div className="thankyou-buttons">
          <Link href="/" className="btn-primary">
            <HomeIcon />
            Back to Home
          </Link>
          <Link href="/contact-us" className="btn-secondary">
            <PhoneIcon />
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
