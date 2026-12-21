import { WhatsAppIcon } from "@/components/Icons";

export function WhatsAppFloat() {
  return (
    <a
      href="https://api.whatsapp.com/send?phone=+919888855333&text=Hi,%20I%20have%20a%20query."
      className="whatsapp-float"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  );
}
