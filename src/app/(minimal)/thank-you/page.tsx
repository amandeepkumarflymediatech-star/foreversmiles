import "@/styles/pages/thankyou.css";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckIcon, HomeIcon, PhoneIcon } from "@/components/Icons";
import { DEFAULT_THANKYOU_CONTENT } from "@/data/corePagesDefaults";
import { getDynamicPageMetadata, getPageContent } from "@/lib/cms";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicPageMetadata("thank-you");
}

export default async function ThankYouHyphenPage() {
  const content = await getPageContent("thank-you", DEFAULT_THANKYOU_CONTENT);

  return (
    <div className="thankyou-wrapper">
      <div className="thankyou-container">
        <div className="thankyou-icon">
          <CheckIcon />
        </div>

        <h1 className="thankyou-title">{content.title}</h1>

        <p className="thankyou-message">{content.message}</p>

        <div className="thankyou-buttons">
          <Link href="/" className="btn-primary">
            <HomeIcon />
            {content.homeLabel}
          </Link>
          <a href={content.callHref} className="btn-secondary">
            <PhoneIcon />
            {content.callLabel}
          </a>
        </div>
      </div>
    </div>
  );
}
