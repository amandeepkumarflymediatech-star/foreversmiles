import type { Metadata } from "next";
import Link from "next/link";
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
          <i className="fa-solid fa-check" />
        </div>

        <h1 className="thankyou-title">{content.title}</h1>

        <p className="thankyou-message">{content.message}</p>

        <div className="thankyou-buttons">
          <Link href="/" className="btn-primary">
            <i className="fa-solid fa-home" />
            {content.homeLabel}
          </Link>
          <a href={content.callHref} className="btn-secondary">
            <i className="fa-solid fa-phone" />
            {content.callLabel}
          </a>
        </div>
      </div>
    </div>
  );
}
